const http = require('node:http')
const fs = require('node:fs/promises')
const path = require('node:path')
const zlib = require('node:zlib')
const {promisify} = require('node:util')
const encode = {
  br: promisify(zlib.brotliCompress),
  gzip: promisify(zlib.gzip)
}
const types = {html:'text/html',css:'text/css',js:'text/javascript',webp:'image/webp',svg:'image/svg+xml',pdf:'application/pdf'}
const cache = new Map()

function encodingFor(header=''){
  const choices = header.split(',').map(part=>{
    const [name,q='1']=part.trim().toLowerCase().split(/\s*;\s*q=/)
    return {name,quality:Number(q)}
  })
  return choices.filter(({name,quality})=>Object.hasOwn(encode,name)&&quality>0)
    .sort((a,b)=>b.quality-a.quality||a.name.localeCompare(b.name))[0]?.name
}

async function serve(req,res){
  if(!['GET','HEAD'].includes(req.method)) return res.writeHead(405,{Allow:'GET, HEAD'}).end()
  const route=req.url.split('?')[0]
  const page=route.match(/^\/(index|projects|about)(?:\.html|\/)?$/)
  if(page){
    const canonical=page[1]==='index'?'/':'/'+page[1]
    if(route!==canonical) return res.writeHead(308,{Location:canonical+req.url.slice(route.length)}).end()
  }
  const name=page?page[1]+'.html':route.slice(1)||'index.html'
  if(!/^(art\/)?[\w-]+\.(html|css|js|webp|svg|pdf)$/.test(name)) return res.writeHead(404).end()
  const file=path.join(__dirname,'..','dist',name)
  const ext=path.extname(file).slice(1)
  const compressible=['html','css','js','svg'].includes(ext)
  const encoding=compressible && encodingFor(req.headers['accept-encoding'])
  try{
    const stat=await fs.stat(file)
    if(!stat.isFile()) return res.writeHead(404).end()
    const tag='W/"'+stat.size+'-'+stat.mtimeMs+'"'
    res.setHeader('Content-Type',types[ext]+(compressible?'; charset=utf-8':''))
    res.setHeader('ETag',tag)
    res.setHeader('Cache-Control','no-cache')
    if(compressible) res.setHeader('Vary','Accept-Encoding')
    if(req.headers['if-none-match']===tag) return res.writeHead(304).end()
    if(encoding){
      // Reuse the compressed bytes until this asset is rebuilt.
      const key=name+':'+encoding
      if(cache.get(key)?.tag!==tag){
        const options=encoding==='br'?{params:{[zlib.constants.BROTLI_PARAM_QUALITY]:5}}:{level:6}
        const data=await encode[encoding](await fs.readFile(file),options)
        cache.set(key,{tag,data})
      }
      const {data}=cache.get(key)
      res.setHeader('Content-Encoding',encoding)
      res.setHeader('Content-Length',data.length)
      return res.end(req.method==='HEAD'?undefined:data)
    }
    res.setHeader('Content-Length',stat.size)
    if(req.method==='HEAD') return res.end()
    require('node:fs').createReadStream(file).on('error',()=>res.destroy()).pipe(res)
  }catch(error){
    res.writeHead(error.code==='ENOENT'?404:500).end()
  }
}

if(require.main===module){
  http.createServer(serve).listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173'))
}
module.exports=serve
