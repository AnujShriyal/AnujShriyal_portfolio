const fs = require('node:fs')
const sharp = require('sharp')
const lines = fs.readFileSync('UI refrences/Home.svg','utf8').split(/\r?\n/)
// Preserve the outlined display lettering from the original export.
for (const [name,box,...paths] of [
  ['name','118 251 465 247',40,43],
  ['alias','120 500 445 43',52],
  ['intro','121 203 55 35',49],
  ['quote','884 1830 530 174',115,118],
  ['vie','340 3500 760 200',123],
  ['skills','74 862 98 37',85],['about','74 1734 175 40',88],
  ['s0','73 937 254 44',73],['s1','74 998 387 43',76],
  ['s2','74 1058 223 39',79],['s3','72 1116 101 38',82],
  ['journey','1165 688 238 32',112]
]){
  if(paths.some(i=>!lines[i]?.startsWith('<path '))) throw Error('Check Home.svg lettering paths')
  fs.writeFileSync('dist/art/'+name+'.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+box+'">'+paths.map(i=>lines[i]).join('')+'</svg>')
}

const work=fs.readFileSync('UI refrences/Projects.svg','utf8').split(/\r?\n/)
for(const [file,box,...paths] of [
 ['script','433 316 540 207',17,18],
 ['motto','1237 434 172 128',32,33],
 ['selected','105 580 289 47',27]
]){
 if(paths.some(i=>!work[i].startsWith('<path '))) throw Error('Check Projects.svg lettering paths')
 fs.writeFileSync('dist/art/'+file+'.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+box+'">'+paths.map(i=>work[i]).join('')+'</svg>')
}

const bio=fs.readFileSync('UI refrences/About.svg','utf8').split(/\r?\n/)
for(const [name,box,...paths] of [
 ['biotitle','394 163 650 118',16,17],
 ['experience','44 1248 626 65',54],
 ['trying','12 2840 591 302',66,67]
]){
 if(paths.some(i=>!bio[i].startsWith('<path '))) throw Error('Check About.svg lettering paths')
 fs.writeFileSync('dist/art/'+name+'.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+box+'">'+paths.map(i=>bio[i]).join('')+'</svg>')
}
const originals = {
  car:'Black race car on dark platform', portrait:'blurry guy',
  flowers:'Overlapping grayscale lily blossoms', ink:'Misty Bamboo Wanderer in Ink',
  wings:'Untitled519_20261216115304',hands:'Human and Robot Hands Drawing Together',
  ridge:'Astronaut Climbing Snowy Ridge', hero:'Untitled491_20261215210227', gate:'Untitled516_20261216001532',
  driver:'ef23048b0794479a0644fada525c1dfb', leap:'Leaping Hooded Assassin in Motion',
  frame:'965450ad-7a03-4288-a8b4-c13a87db1013',logo:'logo-white'
}
for(const [name,source] of Object.entries(originals)){
  for(const width of ({car:[960,1920],portrait:[256],flowers:[580],ink:[960,1920],wings:[1200,1920],hands:[1800],ridge:[1400],hero:[1280,1920],gate:[800,1600],logo:[180],driver:[736],frame:[1024],leap:[936]})[name]){
    const target='dist/art/'+name+width+'.webp'
    const input='images/'+source+(name==='portrait'?'.jpg':'.png')
    if(!fs.existsSync(target)||fs.statSync(input).mtimeMs>fs.statSync(target).mtimeMs)
      sharp(input).resize(width).webp({quality:name==='frame'?96:86}).toFile(target)
  }
}
