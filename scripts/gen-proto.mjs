import { execSync } from 'node:child_process'
import path from 'node:path'

const root = path.resolve(process.cwd(), '..')
const proto = path.join(root, 'proto', 'game.proto')
const outDir = path.resolve(process.cwd(), 'src/proto')
execSync(`protoc -I ${path.dirname(proto)} --js_out=import_style=commonjs,binary:${outDir} ${proto}`, { stdio: 'inherit' })
console.log('gen:proto done')


