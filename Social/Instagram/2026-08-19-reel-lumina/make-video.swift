import AVFoundation
import CoreGraphics
import CoreVideo
import Foundation
import ImageIO

let base = URL(fileURLWithPath: "/Users/braianarriola/Documents/Briva/Social/Instagram/2026-08-19-reel-lumina")
let framesDirectory = base.appendingPathComponent("frames")
let outputURL = base.appendingPathComponent("reel-lumina.mp4")

try? FileManager.default.removeItem(at: outputURL)

let writer = try AVAssetWriter(outputURL: outputURL, fileType: .mp4)
let settings: [String: Any] = [
    AVVideoCodecKey: AVVideoCodecType.h264,
    AVVideoWidthKey: 1080,
    AVVideoHeightKey: 1920,
    AVVideoCompressionPropertiesKey: [
        AVVideoAverageBitRateKey: 8_000_000,
        AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel
    ]
]

let input = AVAssetWriterInput(mediaType: .video, outputSettings: settings)
input.expectsMediaDataInRealTime = false

let attributes: [String: Any] = [
    kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32ARGB,
    kCVPixelBufferWidthKey as String: 1080,
    kCVPixelBufferHeightKey as String: 1920
]
let adaptor = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: input, sourcePixelBufferAttributes: attributes)

guard writer.canAdd(input) else { fatalError("No se pudo preparar el video") }
writer.add(input)
guard writer.startWriting() else { fatalError(writer.error?.localizedDescription ?? "No se pudo iniciar") }
writer.startSession(atSourceTime: .zero)

func pixelBuffer(from url: URL) -> CVPixelBuffer? {
    guard let source = CGImageSourceCreateWithURL(url as CFURL, nil),
          let image = CGImageSourceCreateImageAtIndex(source, 0, nil) else { return nil }

    var buffer: CVPixelBuffer?
    let status = CVPixelBufferCreate(kCFAllocatorDefault, 1080, 1920, kCVPixelFormatType_32ARGB, attributes as CFDictionary, &buffer)
    guard status == kCVReturnSuccess, let buffer else { return nil }

    CVPixelBufferLockBaseAddress(buffer, [])
    defer { CVPixelBufferUnlockBaseAddress(buffer, []) }

    guard let context = CGContext(
        data: CVPixelBufferGetBaseAddress(buffer),
        width: 1080,
        height: 1920,
        bitsPerComponent: 8,
        bytesPerRow: CVPixelBufferGetBytesPerRow(buffer),
        space: CGColorSpaceCreateDeviceRGB(),
        bitmapInfo: CGImageAlphaInfo.noneSkipFirst.rawValue
    ) else { return nil }

    context.interpolationQuality = .high
    context.translateBy(x: 0, y: 1920)
    context.scaleBy(x: 1, y: -1)
    context.draw(image, in: CGRect(x: 0, y: 0, width: 1080, height: 1920))
    return buffer
}

let frameRate: Int32 = 12
var timeline: [Int] = Array(repeating: 0, count: 18)
timeline += Array(0...103)
timeline += Array(repeating: 103, count: 22)

for (position, frameNumber) in timeline.enumerated() {
    while !input.isReadyForMoreMediaData { Thread.sleep(forTimeInterval: 0.01) }
    let name = String(format: "frame-%03d.png", frameNumber)
    let url = framesDirectory.appendingPathComponent(name)
    guard let buffer = pixelBuffer(from: url) else { fatalError("No se pudo leer \(name)") }
    let time = CMTime(value: CMTimeValue(position), timescale: frameRate)
    guard adaptor.append(buffer, withPresentationTime: time) else {
        fatalError(writer.error?.localizedDescription ?? "No se pudo agregar un cuadro")
    }
}

input.markAsFinished()
let semaphore = DispatchSemaphore(value: 0)
writer.finishWriting { semaphore.signal() }
semaphore.wait()

guard writer.status == .completed else {
    fatalError(writer.error?.localizedDescription ?? "No se pudo terminar el video")
}

print(outputURL.path)
