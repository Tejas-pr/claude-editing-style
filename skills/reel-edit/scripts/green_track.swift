// Created by Tejas — https://github.com/Tejas-pr/claude-editing-style (Apache-2.0; keep this notice, see NOTICE)
// Face box per frame (Apple Vision, macOS) -> JSON [[x,y,w,h]|[] …] in 1080x1920 units, origin top-left. Used by green.py.
import Foundation
import AVFoundation
import Vision
let asset = AVURLAsset(url: URL(fileURLWithPath: CommandLine.arguments[1]))
let rd = try AVAssetReader(asset: asset)
let o = AVAssetReaderTrackOutput(track: asset.tracks(withMediaType: .video)[0], outputSettings: [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA])
rd.add(o); rd.startReading()
var out: [[Double]] = []
while let sb = o.copyNextSampleBuffer(), let pb = CMSampleBufferGetImageBuffer(sb) {
  let face = VNDetectFaceRectanglesRequest()
  try? VNImageRequestHandler(cvPixelBuffer: pb, options: [:]).perform([face])
  if let b = face.results?.max(by: { $0.boundingBox.width < $1.boundingBox.width })?.boundingBox {
    out.append([Double(b.minX) * 1080, Double(1 - b.maxY) * 1920, Double(b.width) * 1080, Double(b.height) * 1920]) } else { out.append([]) }
}
try JSONSerialization.data(withJSONObject: out).write(to: URL(fileURLWithPath: CommandLine.arguments[2]))
