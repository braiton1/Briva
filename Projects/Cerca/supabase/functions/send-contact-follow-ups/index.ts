import { createClient } from 'npm:@supabase/supabase-js@2'

type ContactLead = {
  id: string
  client_name: string
  client_email: string
  professional_name: string
  service_name: string
  review_token: string
}

const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? ''
const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
const resendApiKey = Deno.env.get('RESEND_API_KEY') ?? ''
const cronSecret = Deno.env.get('FOLLOW_UP_CRON_SECRET') ?? ''
const sender = Deno.env.get('FOLLOW_UP_FROM') ?? 'Cerca <contacto@briva.com.ar>'
const functionUrl = `${supabaseUrl}/functions/v1/send-contact-follow-ups`
const supabase = createClient(supabaseUrl, serviceRoleKey, { auth: { persistSession: false } })

const escapeHtml = (value: string) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#039;')

function page(title: string, message: string, forms = '') {
  return new Response(`<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(title)} · Cerca</title><style>body{margin:0;padding:24px;background:#07336d;color:#102033;font-family:Arial,sans-serif}.card{max-width:560px;margin:8vh auto;padding:36px;background:#fff;border-radius:24px;box-shadow:0 24px 60px #001b3c66}h1{margin:0 0 14px;font-size:32px}p{color:#52606d;line-height:1.6}.actions{display:grid;gap:10px;margin-top:26px}button{width:100%;padding:14px;border:0;border-radius:12px;background:#146344;color:#fff;font:700 16px Arial;cursor:pointer}.secondary{background:#edf3ef;color:#123d2d}</style></head><body><main class="card"><p><strong>Cerca · San Rafael</strong></p><h1>${escapeHtml(title)}</h1><p>${escapeHtml(message)}</p>${forms}</main></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8' } })
}

async function sendEmail(lead: ContactLead) {
  const token = encodeURIComponent(lead.review_token)
  const checkUrl = `${functionUrl}?token=${token}`
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${resendApiKey}`,
      'content-type': 'application/json',
      'idempotency-key': `cerca-follow-up-${lead.id}`,
    },
    body: JSON.stringify({
      from: sender,
      to: [lead.client_email],
      subject: `¿Pudiste resolver el trabajo con ${lead.professional_name}?`,
      html: `<div style="max-width:600px;margin:auto;font-family:Arial,sans-serif;color:#102033"><p style="color:#146344;font-weight:700">Cerca · San Rafael</p><h1 style="font-size:28px">Hola ${escapeHtml(lead.client_name)}, ¿cómo resultó el contacto?</h1><p style="font-size:16px;line-height:1.6">Hace unos días contactaste a <strong>${escapeHtml(lead.professional_name)}</strong> por un trabajo de ${escapeHtml(lead.service_name)}.</p><p style="font-size:16px;line-height:1.6">Contanos si el trabajo se realizó. Tu respuesta nos ayuda a habilitar únicamente opiniones vinculadas a contactos reales.</p><p style="margin:30px 0"><a href="${checkUrl}" style="display:inline-block;padding:14px 22px;border-radius:10px;background:#146344;color:white;text-decoration:none;font-weight:700">Responder seguimiento</a></p><p style="font-size:13px;color:#697783">Este correo se envió porque ingresaste esta dirección al contactar desde Cerca. El profesional no recibió tu email.</p></div>`,
    }),
  })

  if (!response.ok) throw new Error(`Resend ${response.status}: ${await response.text()}`)
}

async function sendDueFollowUps(request: Request) {
  if (!cronSecret || request.headers.get('x-cron-secret') !== cronSecret) {
    return new Response('Unauthorized', { status: 401 })
  }
  if (!resendApiKey) return new Response('RESEND_API_KEY is not configured', { status: 503 })

  const { data, error } = await supabase
    .from('contact_leads')
    .select('id, client_name, client_email, professional_name, service_name, review_token')
    .lte('follow_up_at', new Date().toISOString())
    .is('follow_up_sent_at', null)
    .order('follow_up_at')
    .limit(50)

  if (error) return new Response(error.message, { status: 500 })

  let sent = 0
  const failed: string[] = []
  for (const lead of (data ?? []) as ContactLead[]) {
    try {
      await sendEmail(lead)
      const { error: updateError } = await supabase.from('contact_leads').update({ follow_up_sent_at: new Date().toISOString() }).eq('id', lead.id).is('follow_up_sent_at', null)
      if (updateError) throw updateError
      sent += 1
    } catch (error) {
      failed.push(`${lead.id}: ${error instanceof Error ? error.message : 'unknown error'}`)
    }
  }

  return Response.json({ processed: data?.length ?? 0, sent, failed })
}

async function showFollowUp(request: Request) {
  const token = new URL(request.url).searchParams.get('token') ?? ''
  if (!token) return page('Enlace incompleto', 'No encontramos el identificador de esta consulta.')

  const { data } = await supabase.from('contact_leads').select('professional_name').eq('review_token', token).maybeSingle()
  if (!data) return page('Enlace inválido', 'La consulta no existe o el enlace dejó de ser válido.')

  const forms = `<div class="actions">${[
    ['completed', 'Sí, se realizó', ''],
    ['coordinating', 'Todavía estamos coordinando', 'secondary'],
    ['not_completed', 'No se concretó', 'secondary'],
  ].map(([status, label, className]) => `<form method="post"><input type="hidden" name="token" value="${escapeHtml(token)}"><input type="hidden" name="status" value="${status}"><button class="${className}" type="submit">${label}</button></form>`).join('')}</div>`
  return page('¿El trabajo se realizó?', `Registramos que contactaste a ${data.professional_name}. Elegí una opción para actualizar el seguimiento.`, forms)
}

async function saveFollowUp(request: Request) {
  const form = await request.formData()
  const token = String(form.get('token') ?? '')
  const status = String(form.get('status') ?? '')
  if (!['completed', 'coordinating', 'not_completed'].includes(status)) return page('Respuesta inválida', 'No pudimos reconocer la opción elegida.')

  const { data, error } = await supabase
    .from('contact_leads')
    .update({ status, email_verified_at: new Date().toISOString(), updated_at: new Date().toISOString() })
    .eq('review_token', token)
    .select('professional_name')
    .maybeSingle()

  if (error || !data) return page('No pudimos guardar la respuesta', 'Revisá el enlace o intentá nuevamente más tarde.')
  const message = status === 'completed'
    ? `Confirmamos que el trabajo con ${data.professional_name} se realizó. Este contacto ya puede habilitar una opinión verificada.`
    : 'Guardamos tu respuesta. Gracias por ayudarnos a mantener información confiable.'
  return page('¡Gracias por responder!', message)
}

Deno.serve(async (request) => {
  if (request.method === 'GET') return showFollowUp(request)
  if (request.headers.get('content-type')?.includes('application/x-www-form-urlencoded') || request.headers.get('content-type')?.includes('multipart/form-data')) return saveFollowUp(request)
  if (request.method === 'POST') return sendDueFollowUps(request)
  return new Response('Method not allowed', { status: 405 })
})
