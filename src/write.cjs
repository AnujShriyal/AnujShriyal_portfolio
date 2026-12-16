const fs = require('node:fs')

// Keep timestamps and HTTP validators stable across unchanged builds.
module.exports = function write(file, content){
  const bytes = Buffer.isBuffer(content) ? content : Buffer.from(content)
  if(fs.existsSync(file) && fs.readFileSync(file).equals(bytes)) return
  fs.writeFileSync(file,bytes)
}
