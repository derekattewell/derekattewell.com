// Cuts a short, silent web clip from a camera original, for a trip page.
// macOS only (AVFoundation); needs no other software.
//
//   swift scripts/clip.swift <source> <out.mp4> --start <s> --duration <s>
//         [--flip] [--width 1920] [--fps 30] [--mbps 4]
//
// Writes H.264 MP4 (plays in every browser) with no sound and none of the
// source's metadata (no camera serial, no GPS), set up to start playing
// before it has fully downloaded. --flip turns upside-down footage (a GoPro
// mounted under the hood) the right way up. Also writes <out>.jpg, the first
// frame, as the poster shown until the clip plays.
import AVFoundation
import AppKit

func fail(_ msg: String) -> Never {
	FileHandle.standardError.write((msg + "\n").data(using: .utf8)!)
	exit(1)
}

var args = Array(CommandLine.arguments.dropFirst())
func option(_ name: String) -> String? {
	guard let i = args.firstIndex(of: name), i + 1 < args.count else { return nil }
	let v = args[i + 1]
	args.removeSubrange(i...(i + 1))
	return v
}
func flag(_ name: String) -> Bool {
	guard let i = args.firstIndex(of: name) else { return false }
	args.remove(at: i)
	return true
}
guard let start = option("--start").flatMap(Double.init),
	let duration = option("--duration").flatMap(Double.init)
else { fail("usage: swift scripts/clip.swift <source> <out.mp4> --start <s> --duration <s> [--flip] [--width 1920] [--fps 30] [--mbps 4]") }
let width = option("--width").flatMap(Double.init) ?? 1920
let fps = option("--fps").flatMap(Int32.init) ?? 30
let mbps = option("--mbps").flatMap(Double.init) ?? 4
let flip = flag("--flip")
guard args.count == 2 else { fail("give one source and one output file") }
let source = URL(fileURLWithPath: args[0])
let out = URL(fileURLWithPath: args[1])
let posterURL = out.deletingPathExtension().appendingPathExtension("jpg")

let done = DispatchSemaphore(value: 0)
Task {
	let asset = AVURLAsset(url: source)
	guard let track = try await asset.loadTracks(withMediaType: .video).first else { fail("no video in \(source.path)") }
	let natural = try await track.load(.naturalSize)
	let preferred = try await track.load(.preferredTransform)
	let length = try await asset.load(.duration).seconds
	if start + duration > length + 0.01 { fail(String(format: "the source is only %.1fs long", length)) }

	// Upright size of the source, then the output size (even numbers, as H.264 needs).
	let upright = natural.applying(preferred)
	let srcW = abs(upright.width), srcH = abs(upright.height)
	let outW = min(width, srcW)
	let even = { (v: Double) in Double(Int(v.rounded()) & ~1) }
	let size = CGSize(width: even(outW), height: even(outW * srcH / srcW))

	// Scale (and turn, for --flip) every frame through a video composition.
	var transform = preferred.concatenating(CGAffineTransform(scaleX: size.width / srcW, y: size.height / srcH))
	if flip { transform = transform.concatenating(CGAffineTransform(a: -1, b: 0, c: 0, d: -1, tx: size.width, ty: size.height)) }
	let range = CMTimeRange(start: CMTime(seconds: start, preferredTimescale: 600), duration: CMTime(seconds: duration, preferredTimescale: 600))
	let layer = AVMutableVideoCompositionLayerInstruction(assetTrack: track)
	layer.setTransform(transform, at: .zero)
	let instruction = AVMutableVideoCompositionInstruction()
	instruction.timeRange = CMTimeRange(start: .zero, duration: try await asset.load(.duration))
	instruction.layerInstructions = [layer]
	let composition = AVMutableVideoComposition()
	composition.renderSize = size
	composition.frameDuration = CMTime(value: 1, timescale: fps)
	composition.instructions = [instruction]

	let reader = try AVAssetReader(asset: asset)
	reader.timeRange = range
	let output = AVAssetReaderVideoCompositionOutput(videoTracks: [track], videoSettings: [
		kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA,
	])
	output.videoComposition = composition
	reader.add(output)

	try? FileManager.default.removeItem(at: out)
	let writer = try AVAssetWriter(outputURL: out, fileType: .mp4)
	writer.shouldOptimizeForNetworkUse = true
	let input = AVAssetWriterInput(mediaType: .video, outputSettings: [
		AVVideoCodecKey: AVVideoCodecType.h264,
		AVVideoWidthKey: size.width,
		AVVideoHeightKey: size.height,
		AVVideoCompressionPropertiesKey: [
			AVVideoAverageBitRateKey: mbps * 1_000_000,
			AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel,
			AVVideoMaxKeyFrameIntervalKey: Int(fps) * 2,
		],
	])
	input.expectsMediaDataInRealTime = false
	writer.add(input)

	guard reader.startReading() else { fail("could not read: \(reader.error?.localizedDescription ?? "?")") }
	writer.startWriting()
	writer.startSession(atSourceTime: range.start)

	var poster: CGImage?
	let queue = DispatchQueue(label: "clip")
	await withCheckedContinuation { (cont: CheckedContinuation<Void, Never>) in
		input.requestMediaDataWhenReady(on: queue) {
			while input.isReadyForMoreMediaData {
				guard let sample = output.copyNextSampleBuffer() else {
					input.markAsFinished()
					cont.resume()
					return
				}
				if poster == nil, let buffer = CMSampleBufferGetImageBuffer(sample) {
					let ci = CIImage(cvPixelBuffer: buffer)
					poster = CIContext().createCGImage(ci, from: ci.extent)
				}
				input.append(sample)
			}
		}
	}
	await writer.finishWriting()
	if writer.status != .completed { fail("could not write: \(writer.error?.localizedDescription ?? "?")") }

	if let poster, let jpg = NSBitmapImageRep(cgImage: poster).representation(using: .jpeg, properties: [.compressionFactor: 0.8]) {
		try jpg.write(to: posterURL)
	}
	let bytes = (try? FileManager.default.attributesOfItem(atPath: out.path)[.size] as? Int) ?? 0
	print(String(format: "%@  %dx%d  %.1fs  %.1f MB  (+ poster %@)", out.lastPathComponent, Int(size.width), Int(size.height), duration, Double(bytes) / 1_000_000, posterURL.lastPathComponent))
	done.signal()
}
done.wait()
