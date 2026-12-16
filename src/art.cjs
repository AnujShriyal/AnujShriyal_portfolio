const fs = require('node:fs')
const sharp = require('sharp')
const write = require('./write.cjs')

// Only the beginning of each Figma export contains the lettering. Stop before
// the embedded full-size bitmaps and keep the path coordinates unchanged.
function lettering(file, entries) {
  const count = 1 + Math.max(...entries.flatMap(entry=>entry.slice(2)))
  const fd = fs.openSync('UI refrences/'+file+'.svg','r')
  const chunk = Buffer.alloc(64*1024)
  let prefix = '', lines = 0
  try {
    while(lines<count){
      const read=fs.readSync(fd,chunk,0,chunk.length,null)
      if(!read) break
      const part=chunk.toString('utf8',0,read)
      prefix+=part
      lines+=part.split('\n').length-1
    }
  } finally { fs.closeSync(fd) }
  const source=prefix.split(/\r?\n/)
  for(const [name,box,...paths] of entries){
    if(paths.some(i=>!source[i]?.startsWith('<path '))) throw Error('Check '+file+'.svg lettering paths')
    write('dist/art/'+name+'.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+box+'">'+paths.map(i=>source[i]).join('')+'</svg>')
  }
}

lettering('Home',[
  ['name','118 251 465 247',40,43],
  ['alias','120 500 445 43',52],
  ['intro','121 203 55 35',49],
  ['quote','884 1830 530 174',115,118],
  ['vie','340 3500 760 200',123],
  ['skills','74 862 98 37',85],['about','74 1734 175 40',88],
  ['s0','73 937 254 44',73],['s1','74 998 387 43',76],
  ['s2','74 1058 223 39',79],['s3','72 1116 101 38',82],
  ['journey','1165 688 238 32',112]
])
lettering('Projects',[
  ['script','433 316 540 207',17,18],
  ['motto','1237 434 172 128',32,33],
  ['selected','105 580 289 47',27]
])
lettering('About',[
  ['biotitle','394 163 650 118',16,17],
  ['experience','44 1248 626 65',54],
  ['trying','12 2840 591 302',66,67]
])

const originals = {
  car:'Black race car on dark platform', portrait:'blurry guy',
  flowers:'Overlapping grayscale lily blossoms', ink:'Misty Bamboo Wanderer in Ink',
  wings:'Untitled519_20261216115304',hands:'Human and Robot Hands Drawing Together',
  ridge:'Astronaut Climbing Snowy Ridge', hero:'Untitled491_20261215210227', gate:'Untitled516_20261216001532',
  driver:'ef23048b0794479a0644fada525c1dfb', leap:'Leaping Hooded Assassin in Motion',
  frame:'965450ad-7a03-4288-a8b4-c13a87db1013',logo:'logo-white'
}

// Keep the original exports as fallbacks. Smaller variants are always made from
// the source PNG, never transcoded from a previously compressed WebP.
const variants = {
  car:[960,1920], portrait:[256], flowers:[360,580], ink:[960,1120,1920],
  wings:[1200,1920], hands:[640,1080,1440,1800], ridge:[512,896,1400],
  hero:[1280,1920], gate:[800,1600], driver:[480,736],
  leap:[384,640,936], frame:[1024], logo:[180]
}
const sizes = {
  flowers:'(max-width:740px) 36vw, 20vw',
  hands:'(max-width:740px) 128vw, 100vw',
  ridge:'(max-width:740px) 96vw, 55vw',
  driver:'(max-width:740px) 78vw, 40vw',
  leap:'(max-width:740px) 64vw, 36vw'
}
exports.responsive = file=>{
  const name=file.replace(/\d+\.webp$/,'')
  if(!sizes[name]) return {}
  return {sizes:sizes[name],srcSet:variants[name].map(w=>'art/'+name+w+'.webp '+w+'w').join(', ')}
}
const jobs=[]
for(const [name,source] of Object.entries(originals)){
  const input='images/'+source+(name==='portrait'?'.jpg':'.png')
  const widths=variants[name]
  const modified=fs.statSync(input).mtimeMs
  for(const width of widths){
    const target='dist/art/'+name+width+'.webp'
    if(fs.existsSync(target)&&fs.statSync(target).mtimeMs>=modified) continue
    const smaller=sizes[name] && width<widths.at(-1)
    const options=smaller?{quality:94,effort:6}:{quality:name==='frame'?96:86}
    jobs.push(()=>sharp(input).resize(width).webp(options).toFile(target))
  }
}
// Bound concurrent decodes to limit memory on a clean build.
async function worker(){
  while(jobs.length) await jobs.shift()()
}
Promise.all([worker(),worker(),worker()]).catch(error=>{console.error(error);process.exitCode=1})
