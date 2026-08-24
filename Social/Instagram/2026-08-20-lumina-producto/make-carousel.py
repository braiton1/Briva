from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path("/Users/braianarriola/Documents/Briva")
OUT = ROOT / "Social/Instagram/2026-08-20-lumina-producto"
ASSETS = OUT / "assets"

S = 2
W, H = 1080 * S, 1350 * S
CREAM = "#F5F1E9"
PAPER = "#FFFDF9"
INK = "#111827"
MUTED = "#596274"
PURPLE = "#6957FF"
TERRA = "#B97B65"
GREEN = "#727C65"
LINE = "#D9D5CD"

ARIAL = "/System/Library/Fonts/Supplemental/Arial.ttf"
ARIAL_BOLD = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
GEORGIA = "/System/Library/Fonts/Supplemental/Georgia.ttf"
GEORGIA_BOLD = "/System/Library/Fonts/Supplemental/Georgia Bold.ttf"

def font(path, size):
    return ImageFont.truetype(path, size * S)

def pt(values):
    return tuple(int(value * S) for value in values)

def rounded_mask(size, radius):
    mask = Image.new("L", size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, size[0], size[1]), radius=radius, fill=255)
    return mask

def fit_crop(img, size):
    return ImageOps.fit(img.convert("RGB"), size, method=Image.Resampling.LANCZOS)

def paste_rounded(canvas, img, box, radius=28, border=0, border_color=INK):
    x, y, w, h = pt(box)
    radius *= S
    border *= S
    if border:
        ImageDraw.Draw(canvas).rounded_rectangle((x-border, y-border, x+w+border, y+h+border), radius=radius+border, fill=border_color)
    fitted = fit_crop(img, (w, h))
    canvas.paste(fitted, (x, y), rounded_mask((w, h), radius))

def wrap(draw, text, fnt, max_width):
    max_width *= S
    lines, line = [], ""
    for word in text.split():
        test = f"{line} {word}".strip()
        if draw.textbbox((0, 0), test, font=fnt)[2] <= max_width:
            line = test
        else:
            if line:
                lines.append(line)
            line = word
    if line:
        lines.append(line)
    return lines

def draw_wrapped(draw, xy, text, fnt, fill, max_width, spacing=12):
    x, y = pt(xy)
    lines = wrap(draw, text, fnt, max_width)
    for line in lines:
        draw.text((x, y), line, font=fnt, fill=fill)
        y += draw.textbbox((x, y), line, font=fnt)[3] - y + spacing * S
    return y / S

def base(slide):
    img = Image.new("RGB", (W, H), CREAM)
    d = ImageDraw.Draw(img)
    d.text(pt((72, 50)), "Briva", font=font(ARIAL_BOLD, 34), fill=INK)
    return img, d

def footer(draw):
    draw.text(pt((72, 1290)), "@somos_briva", font=font(ARIAL_BOLD, 21), fill=MUTED)
    draw.text(pt((815, 1290)), "briva.com.ar", font=font(ARIAL_BOLD, 21), fill=MUTED)

desktop = Image.open(ROOT / "frontend/src/assets/portfolio/lumina-site.png")
mobile_hero = Image.open(ASSETS / "mobile-hero.png")
mobile_services = Image.open(ASSETS / "mobile-services.png")
mobile_contact = Image.open(ASSETS / "mobile-contact.png")

# 1 — El producto primero
img, d = base(1)
d.text(pt((72, 138)), "DEMO PARA ESTÉTICA Y BIENESTAR", font=font(ARIAL_BOLD, 22), fill=TERRA)
y = draw_wrapped(d, (72, 190), "Una página web que presenta tu negocio antes de la primera consulta.", font(ARIAL_BOLD, 59), INK, 930, 8)
d.text(pt((72, y + 24)), "Lúmina · Proyecto conceptual creado por Briva", font=font(ARIAL, 28), fill=MUTED)
# browser frame
d.rounded_rectangle(pt((70, 550, 1010, 1185)), radius=28*S, fill=INK)
d.rounded_rectangle(pt((82, 600, 998, 1173)), radius=18*S, fill=PAPER)
d.ellipse(pt((104, 570, 118, 584)), fill="#FF796B")
d.ellipse(pt((128, 570, 142, 584)), fill="#F2C14E")
d.ellipse(pt((152, 570, 166, 584)), fill="#61C785")
screen = fit_crop(desktop, pt((916, 573)))
img.paste(screen, pt((82, 600)), rounded_mask(pt((916, 573)), 18*S))
footer(d)
img.save(OUT / "01-portada.png", quality=95)

# 2 — Responsive real, sin iconos genéricos
img, d = base(2)
d.text(pt((72, 138)), "LA MISMA WEB, EN CADA PANTALLA", font=font(ARIAL_BOLD, 22), fill=GREEN)
y = draw_wrapped(d, (72, 190), "Diseñada para verse y funcionar bien desde el celular.", font(ARIAL_BOLD, 58), INK, 930, 8)
d.text(pt((72, y + 22)), "La mayoría de las consultas empieza ahí.", font=font(ARIAL, 28), fill=MUTED)
for x, source in [(105, mobile_hero), (585, mobile_services)]:
    d.rounded_rectangle(pt((x, 510, x+390, 1195)), radius=48*S, fill=INK)
    d.rounded_rectangle(pt((x+15, 548, x+375, 1170)), radius=34*S, fill=PAPER)
    clean_source = source.crop((0, 0, source.width, source.height - 75))
    shot = fit_crop(clean_source, pt((360, 622)))
    img.paste(shot, pt((x+15, 548)), rounded_mask(pt((360, 622)), 34*S))
    d.rounded_rectangle(pt((x+148, 525, x+242, 535)), radius=5*S, fill="#657083")
footer(d)
img.save(OUT / "02-celular.png", quality=95)

# 3 — Qué resuelve el producto
img, d = base(3)
d.text(pt((72, 138)), "INFORMACIÓN QUE AYUDA A DECIDIR", font=font(ARIAL_BOLD, 22), fill=PURPLE)
y = draw_wrapped(d, (72, 190), "Todo lo importante, claro y fácil de encontrar.", font(ARIAL_BOLD, 58), INK, 910, 8)
items = [
    ("01", "Servicios y precios", "La propuesta se entiende sin tener que preguntar todo."),
    ("02", "Confianza", "Una presentación cuidada, testimonios y respuestas frecuentes."),
    ("03", "Ubicación y horarios", "La información práctica aparece cuando se necesita."),
    ("04", "Consulta por WhatsApp", "El siguiente paso queda a un toque de distancia."),
]
iy = y + 55
for num, title, body in items:
    d.text(pt((82, iy)), num, font=font(ARIAL_BOLD, 22), fill=PURPLE)
    d.text(pt((150, iy-4)), title, font=font(ARIAL_BOLD, 31), fill=INK)
    draw_wrapped(d, (150, iy+40), body, font(ARIAL, 24), MUTED, 760, 6)
    d.line(pt((82, iy+116, 998, iy+116)), fill=LINE, width=2*S)
    iy += 145
d.text(pt((82, 1100)), "No es solo estética.", font=font(GEORGIA_BOLD, 38), fill=TERRA)
draw_wrapped(d, (82, 1155), "Es información pensada para generar consultas.", font(ARIAL_BOLD, 27), INK, 880, 6)
footer(d)
img.save(OUT / "03-informacion.png", quality=95)

# 4 — Cierre sin falso botón
img, d = base(4)
d.rounded_rectangle(pt((72, 145, 1008, 530)), radius=34*S, fill=TERRA)
d.text(pt((120, 205)), "LÚMINA", font=font(ARIAL_BOLD, 21), fill="#F9EDE7")
draw_wrapped(d, (120, 260), "Un ejemplo de cómo Briva adapta una página web a la identidad y las necesidades de cada negocio.", font(GEORGIA_BOLD, 43), PAPER, 825, 10)
d.text(pt((72, 640)), "El diseño cambia.", font=font(ARIAL_BOLD, 56), fill=INK)
d.text(pt((72, 715)), "El objetivo es el mismo:", font=font(ARIAL_BOLD, 56), fill=INK)
draw_wrapped(d, (72, 810), "que te encuentren, entiendan tu propuesta y puedan consultarte fácilmente.", font(ARIAL, 37), MUTED, 890, 12)
d.line(pt((72, 1075, 1008, 1075)), fill=LINE, width=2*S)
d.text(pt((72, 1125)), "RECORRÉ LA DEMO COMPLETA", font=font(ARIAL_BOLD, 21), fill=PURPLE)
d.text(pt((72, 1172)), "www.briva.com.ar", font=font(ARIAL_BOLD, 42), fill=INK)
footer(d)
img.save(OUT / "04-cierre.png", quality=95)

print(OUT)
