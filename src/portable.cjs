// Single-file offline copy for review. Deploy dist/ for responsive image loading.
const fs = require('node:fs')
const read = name=>fs.readFileSync('dist/'+name,'utf8').trimStart()
const mime = {svg:'image/svg+xml',webp:'image/webp',pdf:'application/pdf'}
for(const [source,dest] of [['index','Portfolio'],['projects','Projects'],['about','About']]){
const page = read(source+'.html')
  .replaceAll('href="index.html"','href="Portfolio.html"')
  .replaceAll('href="projects.html"','href="Projects.html"')
  .replaceAll('href="about.html"','href="About.html"')
  .replace(/<link rel="preload"[^>]*>/g,'')
  .replace(/ srcSet="[^"]*"/gi,'')
  .replace('<link rel="stylesheet" href="style.css"/>',()=>'<style>'+read('style.css')+'</style>')
  .replace('<script defer="" src="interact.js"></script>','')
  .replace('</body>',()=>'<script>'+read('interact.js')+'</script></body>')
  .replace('download=""','download="Anuj_Shriyal_resume.pdf"')
  .replace(/art\/[\w-]+\.(?:webp|svg)|Anuj_Shriyal_resume\.pdf(?=" download)/g,file=>
    'data:'+mime[file.split('.').pop()]+';base64,'+fs.readFileSync('dist/'+file).toString('base64'))
fs.writeFileSync(dest+'.html',page)
}

