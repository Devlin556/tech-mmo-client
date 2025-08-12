import fs from 'node:fs'
import path from 'node:path'

// Simple post-process: ensure default export and namespace on window if needed
const outFile = path.resolve(process.cwd(), 'src/proto/game.js')
if (fs.existsSync(outFile)) {
  let txt = fs.readFileSync(outFile, 'utf8')
  // No-op placeholder for future tweaks; currently grpc-web compatible output isn't needed
  fs.writeFileSync(outFile, txt, 'utf8')
  console.log('postgen: proto unchanged')
} else {
  // protoc with commonjs,binary will place under src/proto/proto.js if package name is used
  console.log('postgen: expected src/proto/proto.js not found, check protoc output path')
}


