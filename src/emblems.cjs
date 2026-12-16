const {createElement:h}=require('react')
// Fine-line marks for security, illustration, creative direction and engineering.
const drawings=[
 ['M40 10 65 20v17c0 16-10 25-25 34C25 62 15 53 15 37V20Z M40 17l18 7v13c0 11-6 19-18 26-12-7-18-15-18-26V24Z','M29 39l8 8 15-17'],
 ['M13 67l9-34 24-11 12 12-11 24Z M42 18l7-7 20 20-7 7Z M13 67l21-21','M43 41a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z M13 73h53'],
 ['M9 41Q40 1 71 41 40 81 9 41Z M54 41a14 14 0 1 1-28 0 14 14 0 1 1 28 0Z M40 9v8M20 15l4 7M60 15l-4 7','M40 32q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9Z'],
 ['M5 30 40 14l35 16-35 16Z M18 37v18q22 16 44 0V37 M18 48q22 16 44 0','M40 30l30 6v18l-3 7h6l-3-7']
]
module.exports=function Icon({index}){
 const [outline,detail]=drawings[index]||drawings[3]
 return h('svg',{className:'emblem',viewBox:'0 0 80 80','aria-hidden':true,fill:'none',stroke:'currentColor',strokeLinecap:'round',strokeLinejoin:'round',strokeWidth:2},
   h('path',{d:outline}),h('path',{d:detail,stroke:'#ed394e',strokeWidth:3,pathLength:1}))
}
