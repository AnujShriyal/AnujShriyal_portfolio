const {createElement:h} = require('react')
const symbols=[
  ['M12 28h76v50H12z M12 28l38 30 38-30 M12 78l28-27 M88 78L60 51','M37 19h26 M43 12h14'],
  ['M34 44V30a16 16 0 1 1 32 0v14 M25 44h50v40H25z M32 51h36v26H32z','M50 65v6 M50 57a4 4 0 1 0 .1 0'],
  ['M50 12l34 19v38L50 88 16 69V31z M16 31l34 19 34-19 M50 50v38 M33 21l34 19v39 M67 21L33 40v39','M16 69l34-19 34 19 M50 12v38']
]
module.exports = i=>h('svg',{viewBox:'0 0 100 100'},h('path',{d:symbols[i][0]}),h('path',{stroke:'#ee3745',strokeWidth:2.5,d:symbols[i][1]}))
