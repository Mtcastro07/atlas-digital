// ferramentas/mascara-vision.swift — a máscara do contorno de uma foto, pelo Vision do macOS, na máquina, sem rede.
// Origem: escrito para o kit do Atlas Digital em 10.11.2026 (sem código de terceiros; usa só os frameworks do sistema).
//
// O recortar-contorno.mjs compila este arquivo uma vez (swiftc, das ferramentas de linha de comando da Apple) e o
// chama com a foto já girada em PNG. Ele só calcula a máscara: nunca grava um pixel da foto.
//
//   mascara-vision <foto.png> <mascara.png>
//
// - A máscara: VNGenerateForegroundInstanceMaskRequest ("class agnostic"; macOS 14 ou mais), todas as instâncias de
//   primeiro plano juntas, na resolução da foto (generateScaledMaskForImage), gravada em PNG de cinza de 8 bits
//   (0 = fundo, 255 = a pessoa ou o objeto; a borda suave é a da própria máscara).
// - Os rostos: VNDetectFaceRectanglesRequest, para o recorte 1:1 da conferência.
// - Na saída padrão, uma linha de JSON: {"largura","altura","instancias","rostos":[{"x","y","largura","altura"}]},
//   em pixels, com a origem no alto à esquerda.
// Sai com 2 no uso errado, 3 se o Vision não achar primeiro plano, 4 se a máscara não se gravar.
import CoreGraphics
import CoreVideo
import Foundation
import ImageIO
import UniformTypeIdentifiers
import Vision

func falhar(_ mensagem: String, _ codigo: Int32) -> Never {
  FileHandle.standardError.write((mensagem + "\n").data(using: .utf8)!)
  exit(codigo)
}

let argumentos = CommandLine.arguments
if argumentos.count != 3 { falhar("Uso: mascara-vision <foto.png> <mascara.png>", 2) }
let entrada = URL(fileURLWithPath: argumentos[1])
let saida = URL(fileURLWithPath: argumentos[2])

guard let fonte = CGImageSourceCreateWithURL(entrada as CFURL, nil),
  let imagem = CGImageSourceCreateImageAtIndex(fonte, 0, nil)
else { falhar("mascara-vision: não consegui ler \(entrada.path)", 2) }
let largura = imagem.width
let altura = imagem.height

let tratador = VNImageRequestHandler(cgImage: imagem, orientation: .up, options: [:])
let pedidoDaMascara = VNGenerateForegroundInstanceMaskRequest()
let pedidoDosRostos = VNDetectFaceRectanglesRequest()
do {
  try tratador.perform([pedidoDaMascara, pedidoDosRostos])
} catch {
  falhar("mascara-vision: o Vision falhou: \(error.localizedDescription)", 3)
}
guard let observacao = pedidoDaMascara.results?.first, !observacao.allInstances.isEmpty else {
  falhar("mascara-vision: o Vision não achou primeiro plano nesta foto", 3)
}

let buffer: CVPixelBuffer
do {
  buffer = try observacao.generateScaledMaskForImage(forInstances: observacao.allInstances, from: tratador)
} catch {
  falhar("mascara-vision: a máscara não se gerou: \(error.localizedDescription)", 3)
}

// O buffer vem em um componente de ponto flutuante (0 a 1), na resolução da foto.
CVPixelBufferLockBaseAddress(buffer, .readOnly)
let bw = CVPixelBufferGetWidth(buffer)
let bh = CVPixelBufferGetHeight(buffer)
let passo = CVPixelBufferGetBytesPerRow(buffer)
let formato = CVPixelBufferGetPixelFormatType(buffer)
guard let base = CVPixelBufferGetBaseAddress(buffer) else { falhar("mascara-vision: buffer vazio", 4) }
var cinza = [UInt8](repeating: 0, count: bw * bh)
for y in 0..<bh {
  let linha = base.advanced(by: y * passo)
  for x in 0..<bw {
    let v: Float
    if formato == kCVPixelFormatType_OneComponent32Float {
      v = linha.assumingMemoryBound(to: Float.self)[x]
    } else if formato == kCVPixelFormatType_OneComponent8 {
      v = Float(linha.assumingMemoryBound(to: UInt8.self)[x]) / 255
    } else {
      falhar("mascara-vision: formato de buffer inesperado (\(formato))", 4)
    }
    cinza[y * bw + x] = UInt8(max(0, min(255, (v * 255).rounded())))
  }
}
CVPixelBufferUnlockBaseAddress(buffer, .readOnly)
if bw != largura || bh != altura {
  falhar("mascara-vision: a máscara saiu com \(bw) × \(bh), e a foto tem \(largura) × \(altura)", 4)
}

let espaco = CGColorSpaceCreateDeviceGray()
guard let provedor = CGDataProvider(data: Data(cinza) as CFData),
  let mascara = CGImage(
    width: bw, height: bh, bitsPerComponent: 8, bitsPerPixel: 8, bytesPerRow: bw, space: espaco,
    bitmapInfo: CGBitmapInfo(rawValue: CGImageAlphaInfo.none.rawValue), provider: provedor, decode: nil,
    shouldInterpolate: false, intent: .defaultIntent),
  let destino = CGImageDestinationCreateWithURL(saida as CFURL, UTType.png.identifier as CFString, 1, nil)
else { falhar("mascara-vision: não consegui montar a máscara", 4) }
CGImageDestinationAddImage(destino, mascara, nil)
if !CGImageDestinationFinalize(destino) { falhar("mascara-vision: não consegui gravar \(saida.path)", 4) }

// Os rostos: o Vision dá a caixa normalizada, com a origem embaixo à esquerda.
var rostos: [[String: Int]] = []
for rosto in pedidoDosRostos.results ?? [] {
  let c = rosto.boundingBox
  rostos.append([
    "x": Int((c.minX * CGFloat(largura)).rounded()),
    "y": Int(((1 - c.maxY) * CGFloat(altura)).rounded()),
    "largura": Int((c.width * CGFloat(largura)).rounded()),
    "altura": Int((c.height * CGFloat(altura)).rounded()),
  ])
}
let resumo: [String: Any] = [
  "largura": largura, "altura": altura, "instancias": observacao.allInstances.count, "rostos": rostos,
]
let json = try! JSONSerialization.data(withJSONObject: resumo, options: [.sortedKeys])
print(String(data: json, encoding: .utf8)!)
