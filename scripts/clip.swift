// Cuts a short, silent, colour-graded web clip from a camera original, for a
// trip page. macOS only (AVFoundation and Core Image); needs no other software.
//
//   swift scripts/clip.swift <source> <out.mp4> --start <s> --duration <s>
//         [--flip] [--look film|natural|none|<name>] [--lut <file.cube>]
//         [--width 1920] [--fps 30] [--mbps 4] [--still]
//
// Writes H.264 MP4 (plays in every browser) with no sound and none of the
// source's metadata (no camera serial, no GPS), set up to start playing
// before it has fully downloaded. Also writes <out>.jpg, the first frame, as
// the poster shown until the clip plays.
//
// --flip     turns upside-down footage (a GoPro under the hood) the right way up.
// --look     the grade (default `film`, the site's look; `none` for the camera's colour):
//            first a correction measured once from the middle of the clip
//            (white balance, tone curve, highlights and shadows: Core Image's
//            auto-adjust), held for every frame so nothing flickers, then a
//            look from LOOKS below. Every clip on the site uses the same look.
// --lut      a .cube colour lookup table applied last, for a look made in
//            Final Cut Pro, Resolve or Photoshop.
// --still    writes only <out>.jpg, the graded frame at --start: for
//            comparing looks without cutting a clip.
import AVFoundation
import AppKit
import CoreImage

func fail(_ msg: String) -> Never {
	FileHandle.standardError.write((msg + "\n").data(using: .utf8)!)
	exit(1)
}

// A look on top of the per-clip correction. Values are offsets from neutral.
struct Look {
	var exposure = 0.0 // stops
	var contrast = 1.0 // 1 = unchanged
	var saturation = 1.0 // 1 = unchanged
	var vibrance = 0.0 // -1…1, lifts muted colours more than strong ones
	var warmth = 0.0 // Kelvin shift: positive warmer
	var tint = 0.0 // positive more magenta
	var highlights = 1.0 // 1 = unchanged, lower recovers bright sky
	var shadows = 0.0 // 0 = unchanged, higher opens up dark areas
	var fade = 0.0 // lifts black, 0…0.1
	var blueHue = 0.0 // degrees: negative moves blues toward teal
	var blueSaturation = 1.0 // 1 = unchanged, lower mutes the blues
}
let LOOKS: [String: Look] = [
	"none": Look(),
	// The correction alone, a touch more contrast and colour.
	"natural": Look(contrast: 1.05, vibrance: 0.15, highlights: 0.85, shadows: 0.1),
	// Warmer and richer, like late light.
	"warm": Look(contrast: 1.08, saturation: 1.02, vibrance: 0.2, warmth: 450, highlights: 0.8, shadows: 0.15),
	// The site's look (Derek chose it, 2026-12-13), matched to his photos:
	// softer contrast, lifted blacks, quieter colour, and blues moved toward
	// teal and muted, as he treats skies and water in Lightroom.
	"film": Look(exposure: 0.05, contrast: 0.94, saturation: 0.86, vibrance: 0.05, warmth: 80, tint: 3, highlights: 0.75, shadows: 0.2, fade: 0.04, blueHue: -14, blueSaturation: 0.65),
]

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
let usage = "usage: swift scripts/clip.swift <source> <out.mp4> --start <s> --duration <s> [--flip] [--look film] [--lut f.cube] [--width 1920] [--fps 30] [--mbps 4] [--still]"
let still = flag("--still")
guard let start = option("--start").flatMap(Double.init) else { fail(usage) }
let duration = option("--duration").flatMap(Double.init) ?? (still ? 0 : -1)
if duration < 0 { fail(usage) }
let width = option("--width").flatMap(Double.init) ?? 1920
let fps = option("--fps").flatMap(Int32.init) ?? 30
let mbps = option("--mbps").flatMap(Double.init) ?? 4
let flip = flag("--flip")
let lookName = option("--look") ?? "film"
guard let look = LOOKS[lookName] else { fail("no look \"\(lookName)\"; there are: \(LOOKS.keys.sorted().joined(separator: ", "))") }
let lutPath = option("--lut")
guard args.count == 2 else { fail(usage) }
let source = URL(fileURLWithPath: args[0])
let out = URL(fileURLWithPath: args[1])
let posterURL = out.pathExtension.lowercased() == "jpg" ? out : out.deletingPathExtension().appendingPathExtension("jpg")

// --- the grade ----------------------------------------------------------------

// Reads a .cube file into the data CIColorCube wants (red changing fastest).
func readCube(_ path: String) -> (Int, Data) {
	guard let text = try? String(contentsOfFile: path, encoding: .utf8) else { fail("cannot read \(path)") }
	var size = 0
	var values: [Float] = []
	for raw in text.split(whereSeparator: \.isNewline) {
		let line = raw.trimmingCharacters(in: .whitespaces)
		if line.isEmpty || line.hasPrefix("#") { continue }
		if line.hasPrefix("LUT_3D_SIZE") { size = Int(line.split(separator: " ").last!) ?? 0; continue }
		if line.first!.isLetter { continue }
		let rgb = line.split(separator: " ").compactMap { Float($0) }
		if rgb.count == 3 { values += rgb + [1] }
	}
	if size == 0 || values.count != size * size * size * 4 { fail("\(path) is not a 3D .cube LUT") }
	return (size, values.withUnsafeBufferPointer { Data(buffer: $0) })
}
let lut = lutPath.map(readCube)

// A colour cube that moves and mutes only the blues, like Lightroom's HSL
// panel: hues near 215° (sky and water) shift by `blueHue` degrees and lose
// some saturation, fading out smoothly toward cyan-green and violet.
func blueCube(_ shift: Double, _ sat: Double) -> (Int, Data) {
	let n = 32
	var values: [Float] = []
	values.reserveCapacity(n * n * n * 4)
	for b in 0..<n {
		for g in 0..<n {
			for r in 0..<n {
				let R = Double(r) / Double(n - 1), G = Double(g) / Double(n - 1), B = Double(b) / Double(n - 1)
				let mx = max(R, G, B), mn = min(R, G, B), d = mx - mn
				var h = 0.0
				if d > 0 {
					if mx == R { h = 60 * ((G - B) / d).truncatingRemainder(dividingBy: 6) }
					else if mx == G { h = 60 * ((B - R) / d + 2) }
					else { h = 60 * ((R - G) / d + 4) }
				}
				if h < 0 { h += 360 }
				var s = mx == 0 ? 0 : d / mx
				let v = mx
				let dist = abs(h - 215)
				let w = dist < 50 ? 0.5 * (1 + cos(Double.pi * dist / 50)) : 0
				h += w * shift
				s *= 1 - w * (1 - sat)
				// back to RGB
				let c = v * s, x = c * (1 - abs((h / 60).truncatingRemainder(dividingBy: 2) - 1)), m = v - c
				let (r1, g1, b1): (Double, Double, Double) = switch h {
				case ..<60: (c, x, 0)
				case ..<120: (x, c, 0)
				case ..<180: (0, c, x)
				case ..<240: (0, x, c)
				case ..<300: (x, 0, c)
				default: (c, 0, x)
				}
				values += [Float(r1 + m), Float(g1 + m), Float(b1 + m), 1]
			}
		}
	}
	return (n, values.withUnsafeBufferPointer { Data(buffer: $0) })
}
let blues = (look.blueHue != 0 || look.blueSaturation != 1) ? blueCube(look.blueHue, look.blueSaturation) : nil

// The per-clip correction: the filters Core Image's auto-adjust picks for one
// frame, kept as names and settings so each frame gets fresh filter objects.
typealias Recipe = [(String, [String: Any])]
func measure(_ frame: CIImage) -> Recipe {
	frame.autoAdjustmentFilters(options: [.redEye: false, .features: []]).map { f in
		(f.name, Dictionary(uniqueKeysWithValues: f.inputKeys.filter { $0 != kCIInputImageKey }.compactMap { k in f.value(forKey: k).map { (k, $0) } }))
	}
}

func apply(_ name: String, _ image: CIImage, _ params: [String: Any]) -> CIImage {
	image.applyingFilter(name, parameters: params)
}

func grade(_ input: CIImage, _ recipe: Recipe) -> CIImage {
	var img = input
	if lookName == "none" && lut == nil { return img }
	for (name, params) in recipe { img = apply(name, img, params) }
	if look.warmth != 0 || look.tint != 0 {
		img = apply("CITemperatureAndTint", img, [
			"inputNeutral": CIVector(x: 6500, y: 0),
			// Telling Core Image the light was cooler than it was warms the picture.
			"inputTargetNeutral": CIVector(x: 6500 - look.warmth, y: look.tint),
		])
	}
	if look.highlights != 1 || look.shadows != 0 {
		img = apply("CIHighlightShadowAdjust", img, ["inputHighlightAmount": look.highlights, "inputShadowAmount": look.shadows])
	}
	if look.exposure != 0 { img = apply("CIExposureAdjust", img, [kCIInputEVKey: look.exposure]) }
	if look.contrast != 1 || look.saturation != 1 {
		img = apply("CIColorControls", img, [kCIInputContrastKey: look.contrast, kCIInputSaturationKey: look.saturation, kCIInputBrightnessKey: 0])
	}
	if look.vibrance != 0 { img = apply("CIVibrance", img, ["inputAmount": look.vibrance]) }
	if let (size, data) = blues {
		img = apply("CIColorCubeWithColorSpace", img, ["inputCubeDimension": size, "inputCubeData": data, "inputColorSpace": CGColorSpace(name: CGColorSpace.sRGB)!])
	}
	if look.fade > 0 {
		// Lift the blacks: map 0…1 to fade…1 on each channel.
		let f = CGFloat(look.fade)
		img = apply("CIColorMatrix", img, [
			"inputRVector": CIVector(x: 1 - f, y: 0, z: 0, w: 0),
			"inputGVector": CIVector(x: 0, y: 1 - f, z: 0, w: 0),
			"inputBVector": CIVector(x: 0, y: 0, z: 1 - f, w: 0),
			"inputBiasVector": CIVector(x: f, y: f, z: f, w: 0),
		])
	}
	if let (size, data) = lut {
		img = apply("CIColorCubeWithColorSpace", img, ["inputCubeDimension": size, "inputCubeData": data, "inputColorSpace": CGColorSpace(name: CGColorSpace.sRGB)!])
	}
	return img.cropped(to: input.extent)
}

// --- the clip -----------------------------------------------------------------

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
	let scale = size.width / srcW

	// Scale and turn a source frame (already upright) to the output.
	func fit(_ image: CIImage) -> CIImage {
		var img = image.transformed(by: CGAffineTransform(translationX: -image.extent.minX, y: -image.extent.minY))
		img = img.applyingFilter("CILanczosScaleTransform", parameters: [kCIInputScaleKey: scale, kCIInputAspectRatioKey: 1])
		if flip { img = img.transformed(by: CGAffineTransform(a: -1, b: 0, c: 0, d: -1, tx: img.extent.width, ty: img.extent.height)) }
		return img.cropped(to: CGRect(origin: .zero, size: size))
	}

	// Measure the correction once, from the middle of the clip.
	let gen = AVAssetImageGenerator(asset: asset)
	gen.appliesPreferredTrackTransform = true
	gen.maximumSize = CGSize(width: 960, height: 960)
	let middle = CMTime(seconds: start + duration / 2, preferredTimescale: 600)
	let sample = try await gen.image(at: middle).image
	var probe = CIImage(cgImage: sample)
	if flip { probe = probe.transformed(by: CGAffineTransform(a: -1, b: 0, c: 0, d: -1, tx: probe.extent.width, ty: probe.extent.height)) }
	let recipe = (lookName == "none") ? [] : measure(probe)

	let context = CIContext(options: [.workingColorSpace: CGColorSpace(name: CGColorSpace.sRGB)!])
	func writePoster(_ image: CIImage) throws {
		guard let cg = context.createCGImage(image, from: image.extent),
			let jpg = NSBitmapImageRep(cgImage: cg).representation(using: .jpeg, properties: [.compressionFactor: 0.8])
		else { fail("could not write \(posterURL.path)") }
		try jpg.write(to: posterURL)
	}

	if still {
		gen.maximumSize = .zero
		gen.requestedTimeToleranceBefore = .zero
		gen.requestedTimeToleranceAfter = .zero
		let frame = try await gen.image(at: CMTime(seconds: start, preferredTimescale: 600)).image
		try writePoster(grade(fit(CIImage(cgImage: frame)), recipe))
		print("\(posterURL.lastPathComponent)  \(lookName)")
		done.signal()
		return
	}

	// Every frame goes through fit() and grade() on its way to the encoder.
	let composition = try await AVMutableVideoComposition.videoComposition(with: asset) { request in
		request.finish(with: grade(fit(request.sourceImage), recipe), context: context)
	}
	composition.renderSize = size
	composition.frameDuration = CMTime(value: 1, timescale: fps)

	let range = CMTimeRange(start: CMTime(seconds: start, preferredTimescale: 600), duration: CMTime(seconds: duration, preferredTimescale: 600))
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

	var poster: CIImage?
	// A composition with a Core Image handler keeps the source's frame rate
	// (60 on the GoPros), so drop frames to keep one every 1/fps seconds.
	let step = 1 / Double(fps)
	var next = range.start.seconds
	let queue = DispatchQueue(label: "clip")
	await withCheckedContinuation { (cont: CheckedContinuation<Void, Never>) in
		input.requestMediaDataWhenReady(on: queue) {
			while input.isReadyForMoreMediaData {
				guard let sample = output.copyNextSampleBuffer() else {
					input.markAsFinished()
					cont.resume()
					return
				}
				let t = CMSampleBufferGetPresentationTimeStamp(sample).seconds
				if t + 0.002 < next { continue }
				while next <= t + 0.002 { next += step }
				if poster == nil, let buffer = CMSampleBufferGetImageBuffer(sample) {
					poster = CIImage(cvPixelBuffer: buffer)
				}
				input.append(sample)
			}
		}
	}
	await writer.finishWriting()
	if writer.status != .completed { fail("could not write: \(writer.error?.localizedDescription ?? "?")") }
	if let poster { try writePoster(poster) }

	let bytes = (try? FileManager.default.attributesOfItem(atPath: out.path)[.size] as? Int) ?? 0
	print(String(format: "%@  %dx%d  %.1fs  %.1f MB  look %@  (+ poster %@)", out.lastPathComponent, Int(size.width), Int(size.height), duration, Double(bytes) / 1_000_000, lookName, posterURL.lastPathComponent))
	done.signal()
}
done.wait()
