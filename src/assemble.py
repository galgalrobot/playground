import os
d=os.path.dirname(os.path.abspath(__file__));o=os.path.expanduser('~/Desktop/playground')
rd=lambda f:open(f,encoding='utf-8').read()
s=rd(d+'/shell2.html').replace('@@RENDERER@@',rd(d+'/renderer.js')).replace('@@BOARD@@',rd(d+'/board.js'))
open(o+'/index.html','w',encoding='utf-8').write(s)
