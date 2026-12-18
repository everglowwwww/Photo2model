// Offline Metal cinematography pass. Run inside the Photo2Model root.
import AppKit
import Foundation
import Metal
import MetalKit

let args = CommandLine.arguments
let width = Int(args[1])!, height = width * 5 / 8
let first = Int(args[2])!, end = Int(args[3])!, step = Int(args[4])!, samples = Int(args[5])!
let device = MTLCreateSystemDefaultDevice()!
let model = ProcessInfo.processInfo.environment["P2M_CUT"] == "model"
var source = try String(contentsOfFile:"tools/portfolio/film-a/shots.metal",encoding:.utf8)
if model { source = "#define MODEL_CUT 1\n" + source }
let library = try device.makeLibrary(source:source, options:nil)
let pipeline = try device.makeComputePipelineState(function:library.makeFunction(name:"cinema")!)
let queue = device.makeCommandQueue()!
let loader = MTKTextureLoader(device: device)
let options: [MTKTextureLoader.Option: Any] = [.SRGB:false,.origin:MTKTextureLoader.Origin.topLeft,.generateMipmaps:true]
func labels() -> CGImage {
    let b = NSBitmapImageRep(bitmapDataPlanes:nil,pixelsWide:2048,pixelsHigh:1024,bitsPerSample:8,samplesPerPixel:4,hasAlpha:true,isPlanar:false,colorSpaceName:.deviceRGB,bytesPerRow:0,bitsPerPixel:0)!
    let ctx = NSGraphicsContext(bitmapImageRep:b)!
    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = ctx
    NSColor.black.setFill()
    NSRect(x:0,y:0,width:2048,height:1024).fill()
    func line(_ s:String,_ y:CGFloat,_ x:CGFloat,_ size:CGFloat,_ font:String,_ kern:CGFloat = 0) {
        let attrs:[NSAttributedString.Key:Any] = [.font:NSFont(name:font,size:size) ?? NSFont.systemFont(ofSize:size,weight:.bold),.foregroundColor:NSColor.white,.kern:kern]
        (s as NSString).draw(at:NSPoint(x:x,y:1024-y-size*1.1),withAttributes:attrs)
    }
    let m="CourierNewPS-BoldMT"
    line(model ? "选一张照片" : "New York, 1936",8,4,94,m,1)
    line("Nº 01",10,1720,90,m)
    line("Photo2Model",140,4,90,m,0)
    line("PRINT  01",150,1640,68,m,3)
    line("Weathered",270,0,110,m)
    line("Diorama",406,0,110,m)
    let txt=["01   素组","02   底漆","03   上色","04   旧化"]
    for i in 0...3 {
        line(txt[i],580+CGFloat(i)*108,8,75,"PingFangSC-Semibold",4)
        line(["BARE","PRIMER","PAINTED","WEATHERED"][i],590+CGFloat(i)*108,575,66,m,3)
    }
    line("Photo2Model",254,780,148,"Baskerville-Bold",-6)
    line("MINIATURE   /   PHOTO  LAB",458,810,54,m,5)
    if model {
        for (i, caption) in ["素组","底漆","上色","旧化"].enumerated() {
            let y=575+CGFloat(i)*110
            line(caption,y,1100,85,"SongtiSC-Bold",4)
            line(["BARE","PRIMER","PAINTED","WEATHERED"][i],y+27,1380,51,m,3)
        }
        line("AI   /   模型涂装",10,950,61,"PingFangSC-Semibold",6)
    }
    NSGraphicsContext.restoreGraphicsState()
    return b.cgImage!
}
let base="output/关键画面/方向A-v1/"
let draft="output/静态图集/模型涂装-v2/PNG/01-用照片玩模型.png"
let modelCover=FileManager.default.fileExists(atPath:draft) ? draft : "展示素材/01-作品图集/PNG/01-用照片玩模型.png"
let cover=model ? modelCover : base+"01-一张相纸.png"
let inputs=[cover,base+"02-车轮转场.png",base+"03-打印机出片.png",
            "library/hotdog/original/hotdog-original.jpg"] +
           ["bare","primed","painted","weathered"].map{ "library/hotdog/outputs/"+$0+"-diorama-v1.png" } +
           ["assets/objects/printer.png","assets/objects/source-wallet-v3.png","assets/objects/photo-paper.png"]
var maps=try inputs.map{try loader.newTexture(URL:URL(fileURLWithPath:$0),options:options)}
maps.append(try loader.newTexture(cgImage:labels(),options:options))
let size = width * height * 4
let output = device.makeBuffer(length:size,options:.storageModeShared)!
let start=Date()
for i in stride(from:first,to:end,by:step) {
    autoreleasepool {
        let cb=queue.makeCommandBuffer()!
        let encoder=cb.makeComputeCommandEncoder()!
        var p = SIMD4<UInt32>(UInt32(width),UInt32(height),UInt32(i),UInt32(samples))
        encoder.setComputePipelineState(pipeline)
        encoder.setBytes(&p,length:16,index:0)
        encoder.setBuffer(output,offset:0,index:1)
        encoder.setTextures(maps,range:0..<maps.count)
        encoder.dispatchThreads(MTLSize(width:width,height:height,depth:1),threadsPerThreadgroup:MTLSize(width:16,height:8,depth:1))
        encoder.endEncoding()
        cb.commit()
        cb.waitUntilCompleted()
        if let error=cb.error {fatalError(error.localizedDescription)}
        let blob = Data(bytesNoCopy:output.contents(),count:size,deallocator:.none)
        FileHandle.standardOutput.write(blob)
        if i%60==0 {FileHandle.standardError.write(Data("frame \(i), \(Int(Date().timeIntervalSince(start))) s\n".utf8))}
    }
}
