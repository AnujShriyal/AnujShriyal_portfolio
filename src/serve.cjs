const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const types = {html:'text/html',css:'text/css',js:'text/javascript',webp:'image/webp',svg:'image/svg+xml',pdf:'application/pdf'}
http.createServer((req,res)=>{
  let file=req.url.split('?')[0].slice(1)||'index.html'
  if(!/^(art\/)?[\w-]+\.(html|css|js|webp|svg|pdf)$/.test(file)) return res.writeHead(404).end()
  fs.readFile(path.join('dist',file),(error,data)=>{
    if(error) return res.writeHead(404).end()
    res.setHeader('Content-Type',types[file.split('.').pop()])
    res.end(data)
  })
}).listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173'))
