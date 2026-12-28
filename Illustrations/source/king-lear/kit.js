// Painterly "travelling players" kit for King Lear: brushwork, posable figures, props and colour grades.
const fs=require('fs');const n=v=>Math.round(v*10)/10;let seed=11,o=[],id=0,opt={};
const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const K='#4b3b44',SK='#e6bfa3';
const hx=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),un=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{const p=hx(a),q=hx(b);return un(p.map((v,i)=>v*(1-t)+q[i]*t));};
// colour grades: each remaps tone toward a dark/mid/light ramp by some amount
const GR={rose:null,warm:['#3f2c30','#c98f7c','#fbeadb',.22],cool:['#33303f','#92909f','#eae1dc',.3],cooler:['#2a3042','#7d889c','#dfe0e0',.5],blue:['#142338','#4c7090','#cfe0e6',.74],bluer:['#101c30','#416584','#c4d8e0',.82],thaw:['#2c3244','#8c93a0','#ecdfd4',.5],thaw2:['#3a333c','#ab9b98','#f3e3d4',.34],pale:['#37333a','#a39b98','#eee6dc',.55],drain:['#2b292c','#918c88','#ece8e1',.86]};
const grade=(s,g)=>{const G=GR[g];if(!G)return s;const [d,m,l]=G.map((c,i)=>i<3?hx(c):0),a=G[3];return s.split(/(<!--keep-->[\s\S]*?<!--end-->)/).map(t=>t.startsWith('<!--keep')?t:t.replace(/#[0-9a-f]{6}/g,c=>{const p=hx(c),L=(p[0]*.3+p[1]*.59+p[2]*.11)/255,q=L<.5?d.map((v,i)=>v+(m[i]-v)*L*2):m.map((v,i)=>v+(l[i]-v)*(L-.5)*2);return un(p.map((v,i)=>v*(1-a)+q[i]*a));})).join('');};
const keep=fn=>{o.push('<!--keep-->');fn();o.push('<!--end-->');};
function cr(p,closed=true,t){t=(t===undefined?.5:t)*(opt.round??1);const N=p.length,g=i=>closed?p[(i+N)%N]:p[Math.max(0,Math.min(N-1,i))];let d=`M${n(p[0][0])} ${n(p[0][1])}`;for(let i=0;i<(closed?N:N-1);i++){const a=g(i-1),b=g(i),c=g(i+1),e=g(i+2),k=t/3;d+=`C${n(b[0]+(c[0]-a[0])*k)} ${n(b[1]+(c[1]-a[1])*k)} ${n(c[0]-(e[0]-b[0])*k)} ${n(c[1]-(e[1]-b[1])*k)} ${n(c[0])} ${n(c[1])}`;}return d+(closed?'Z':'');}
const poly=p=>'M'+p.map(q=>n(q[0])+' '+n(q[1])).join('L')+'Z',circ=(x,y,r,q=r)=>`M${n(x-r)} ${n(y)}a${n(r)} ${n(q)} 0 1 0 ${n(2*r)} 0a${n(r)} ${n(q)} 0 1 0 ${n(-2*r)} 0Z`;
const path=(d,fill='none',st,sw,ex='')=>o.push(`<path d="${d}" fill="${fill}"${st&&st!=='none'?` stroke="${st}" stroke-width="${n(sw)}"`:''}${ex?' '+ex:''}/>`);
const clip=(d,fn)=>{const i='c'+(++id);o.push(`<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">`);fn();o.push('</g>');};
const g=(t,fn)=>{o.push(`<g transform="${t}">`);fn();o.push('</g>');};
const bb=p=>[Math.min(...p.map(q=>q[0])),Math.min(...p.map(q=>q[1])),Math.max(...p.map(q=>q[0])),Math.max(...p.map(q=>q[1]))];
const TO=['#f3dcc4','#7c5a62','#d08a7a'];
function paint(d,b,base,{ang=80,k=20,w=16,len=70,to=TO,line:ln=1,shade=0}={}){path(d,base);clip(d,()=>{const [x0,y0,x1,y1]=b;const B={};for(let i=0;i<k;i++){const x=x0+rnd()*(x1-x0),y=y0+rnd()*(y1-y0),a=(ang+rnd()*36-18)*Math.PI/180,L=len*(.5+rnd()),c=mix(base,to[Math.floor(rnd()*to.length)],.18+rnd()*.3);path(`M${n(x-Math.cos(a)*L/2)} ${n(y-Math.sin(a)*L/2)}q${n(rnd()*14-7)} ${n(rnd()*14-7)} ${n(Math.cos(a)*L)} ${n(Math.sin(a)*L)}`,'none',c,w*(.4+rnd()*.8),'opacity=".55"');}
  if(shade){const s=shade>0,W=x1-x0,e=s?x1:x0,q=f=>n(s?x1-W*f:x0+W*f);path(`M${n(e+(s?20:-20))} ${n(y0-20)}L${q(.3)} ${n(y0)}Q${q(.42)} ${n((y0+y1)/2)} ${q(.28)} ${n(y1)}L${n(e+(s?20:-20))} ${n(y1+20)}Z`,'#54445a','none',0,'opacity=".24"');}});
 if(ln){const L=ln*(opt.ink??1);path(d,'none',K,2.1*L,'opacity=".82"');path(d,'none',K,.9*L,'opacity=".5" transform="translate(1.6 -1.2)"');}}
const shape=(p,c,q={})=>paint(cr(p,true,q.t),bb(p),c,q);
const ln=(p,w=1.6,c=K,op=.8)=>path(cr(p,false),'none',c,w*(opt.ink??1),`opacity="${op}"`);
const limb=(ps,ws)=>{const l=[],r=[];ps.forEach((p,i)=>{const a=ps[Math.max(0,i-1)],b=ps[Math.min(ps.length-1,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/d,ny=(b[0]-a[0])/d;l.push([p[0]+nx*ws[i],p[1]+ny*ws[i]]);r.unshift([p[0]-nx*ws[i],p[1]-ny*ws[i]]);});return l.concat(r);};
const lozenge=(p,cols,sx=15,sy=25)=>{const d=cr(p),b=bb(p);path(d,cols[0]);clip(d,()=>{let r=0;for(let y=b[1]-sy;y<b[3]+sy;y+=sy,r++)for(let x=b[0]-sx+(r%2)*sx,i=0;x<b[2]+sx*2;x+=sx*2,i++)path(poly([[x,y-sy],[x+sx,y],[x,y+sy],[x-sx,y]]),cols[(i*2+r)%cols.length],K,.8,'opacity=".86"');path(d,'#54445a','none',0,'opacity=".1"');});path(d,'none',K,2.2*(opt.ink??1),'opacity=".85"');};
const HANDS={open:()=>{path(cr([[-4,-5],[8,-7],[20,-6],[31,-2],[32,1],[20,4],[10,7],[-4,5]],true,.5),opt.hand||SK,K,1.6);path('M14 -3L30 -1M13 1L29 1M4 -6Q12 -13 17 -12','none',K,1.1,'opacity=".8"');},
 fist:()=>{path(cr([[-4,-6],[8,-9],[17,-6],[18,3],[12,9],[-4,6]]),opt.hand||SK,K,1.6);path('M9 -4L17 -4M9 0L18 0M9 4L16 4','none',K,1,'opacity=".8"');},
 point:()=>{path(cr([[-4,-6],[8,-8],[18,-7],[34,-6],[34,-2],[18,-1],[15,7],[6,8],[-4,6]],true,.35),opt.hand||SK,K,1.6);path('M8 1L15 1M8 4L13 4','none',K,1);},
 spread:()=>{path('M-4 -6L7 -9L12 -20L16 -19L14 -8L28 -15L30 -11L18 -3L33 -2L33 2L18 3L27 11L24 14L10 8L-4 6Z',opt.hand||SK,K,1.6);}};
// ---- heads
function head(s={}){const dir=s.dir||1,sk=s.skin||SK,f=dir*5,hr=s.hair||'#6b5348',W=s.wind||0;g(`rotate(${s.tilt||0} 0 26)`,()=>{
 const Q={k:10,w:7,len:22};const hq=c=>({k:12,w:6,len:28,ang:86,to:[mix(c,'#ffffff',.5),mix(c,'#3a3440',.4),'#c9a89a']});
 if(s.hs==='long'&&!s.back)shape(W?[[0,-36],[22,-26],[28,-4],[28+W*.3,16],[40+W,24],[20+W*.6,36],[34+W*.9,52],[-8,46],[-28,30],[-28,2],[-20,-28]]:[[0,-36],[22,-26],[29,6],[33,40],[20,54],[-20,54],[-32,38],[-29,6],[-22,-26]],hr,hq(hr));
 if(s.hs==='loose'){if(s.back)shape([[0,-36],[21,-28],[27,-2],[34,44],[38,84],[0,92],[-38,84],[-34,44],[-27,-2],[-19,-28]],hr,hq(hr));}
 if(s.back)return;
 if(!s.back&&(s.hs==='bob'||s.hs==='bun'))shape([[0,-36],[20,-28],[25,-2],[21,20],[-21,20],[-25,-2],[-20,-28]],hr,hq(hr));if(s.hs==='bun'&&!s.back)shape([[0,-47],[13,-43],[15,-31],[0,-26],[-15,-31],[-13,-43]],hr,Q);
 if(s.hs==='wild'&&!s.back)shape([[0,-42],[12,-34],[26,-38],[24,-18],[36,-8],[26,6],[34,22],[20,24],[-20,26],[-32,18],[-27,2],[-37,-10],[-25,-20],[-26,-38],[-10,-34]],hr,{...hq(hr),t:.2});
 if(s.hood)shape([[0,-46],[27,-34],[34,4],[34,50],[-34,50],[-34,4],[-27,-34]],s.hood,Q);
 shape([[-9,20],[-10,46],[10,46],[9,20]],mix(sk,'#a8705f',.28),{k:4,w:6,len:20});
 shape([[0,-30],[15,-25],[20,-8],[18,8],[10,24],[f*.7,31],[-10,24],[-18,8],[-20,-8],[-15,-25]],sk,{k:12,w:7,len:20,to:['#f7e2cc','#c98a78','#d99a88'],shade:-dir});
 path(circ(f*1.1+dir*7,9,5,4),'#cf7f72','none',0,'opacity=".35"');path(circ(f*1.1-dir*9,9,5,4),'#cf7f72','none',0,'opacity=".28"');
 if(s.blind){shape([[-21,-14],[0,-11],[21,-14],[21,1],[0,4],[-21,1]],'#efe6d8',{k:8,w:5,len:26,ang:4});path(`M-20 -9Q0 -4 20 -9M-20 -2Q0 2 20 -4`,'none',K,1,'opacity=".5"');path(`M${f+8} 3l1 8M${f-7} 3l-1 6`,'none','#a4403c',2,'opacity=".6"');}
 else for(const e of [-1,1]){const ex=f+e*8.2,w=e===dir?4.4:5.4;if(s.eyes==='closed'||s.eyes==='down'){path(`M${n(ex-w)} -2Q${n(ex)} 3 ${n(ex+w)} -2`,'none',K,1.7);if(s.eyes==='down')path(`M${n(ex-w)} -6Q${n(ex)} -8.500 ${n(ex+w)} -5`,'none',K,.9,'opacity=".6"');}
  else{const u=s.eyes==='wide'?2.5:0;path(`M${n(ex-w)} -2Q${n(ex)} ${-7-u} ${n(ex+w)} -2Q${n(ex)} ${1.5+u} ${n(ex-w)} -2Z`,'#f3e3d0',K,1.2);path(circ(ex+dir*1.2+(s.look||0),-2.4-(s.up||0),2.2),'#33282f');}
  const st=s.stern;path(`M${n(ex-w-.5)} ${-11+(st&&e===1?3:0)+(s.sad&&e===-1?2:0)-(s.eyes==='wide'?3:0)}Q${n(ex)} ${-14-(s.eyes==='wide'?3:0)} ${n(ex+w+.5)} ${-11+(st&&e===-1?3:0)+(s.sad&&e===1?2:0)-(s.eyes==='wide'?3:0)}`,'none',K,1.7);}
 path(`M${n(f-dir*2.5)} -10Q${f+dir} 0 ${n(f+dir*4.5)} 8Q${f+dir*3} 11 ${f-dir} 10`,'none',K,1.5);
 if(s.old)path(`M${f-9} -19Q${f} -21 ${f+9} -19M${f-8} -23Q${f} -25 ${f+8} -23M${f-dir*11} 6l${-dir*3} 5M${f+dir*10} 7l${dir*2} 4`,'none',K,.9,'opacity=".6"');
 const op=s.mouth==='open';
 if(s.beard){const bc=s.bc||hr;if(s.beard==='long')shape(W?[[-17,8],[-8,14],[f,13],[10,14],[18,8],[22+W*.3,26],[26+W*.8,50],[14+W*.4,52],[-10,46],[-20,28]]:[[-17,8],[-8,14],[f,13],[10,14],[18,8],[20,30],[12,56],[f,74],[-12,58],[-20,30]],bc,hq(bc));else if(s.beard==='short')shape([[-15,11],[f,14],[15,11],[14,24],[f*.8,38],[-12,26]],bc,{k:8,w:4,len:14});else path(`M${f-8} 15Q${f-3} 11.500 ${f} 14Q${f+3} 11.500 ${f+8} 15Q${f} 16 ${f-8} 15Z`,bc,K,.8);}
 if(op)path(circ(f,20,4.6,s.eyes==='wide'?6.5:4.500),'#5a2a30',K,1.2);else if(s.beard&&s.beard!=='tash')path(`M${f-6} 19Q${f} 17.500 ${f+6} 19`,'none','#a5524e',2.3);else path(`M${f-6} 18.500Q${f-2} 16.500 ${f} 17.800Q${f+3} 16.500 ${f+6} 18.500Q${f} 22 ${f-6} 18.500Z`,'#b5605a',K,.8);
 if(s.tear)path(`M${f-dir*8} 3q-2.500 6 0 7q2.500 -1 0 -7Z`,'#a9c6d2',K,.7);
 // front hair
 const fr={long:[[0,-36],[-19,-28],[-26,-4],[-24,20],[-19,8],[-17,-14],[0,-24],[17,-14],[19,8],[24,20],[26,-4],[19,-28]],loose:[[2,-36],[-17,-30],[-26,-6],[-25,30],[-18,20],[-17,-8],[-3,-23],[14,-20],[19,0],[24,26],[25,-8],[17,-30]],bob:[[0,-36],[-18,-29],[-24,-6],[-19,-8],[-10,-22],[10,-22],[19,-8],[24,-6],[18,-29]],bun:[[0,-35],[-18,-28],[-23,-6],[-17,-12],[-6,-23],[8,-23],[18,-12],[23,-6],[18,-28]],wild:[[0,-40],[-12,-34],[-24,-34],[-26,-6],[-17,-10],[-12,-24],[-4,-14],[2,-25],[10,-13],[15,-24],[20,-6],[27,-8],[24,-34],[10,-36]]}[s.hs];
 if(fr&&!(s.bald&&s.hs==='long'))shape(fr,hr,{...hq(hr),k:8,t:s.hs==='wild'?.2:.5});
 // hats
 const h=s.hat;
 if(h==='crown'){path(poly([[-24,-20],[-29,-52],[-14,-37],[-4,-60],[7,-38],[23,-55],[23,-20],[0,-27]]),'#e0b364',K,2);path('M-23 -26Q0 -33 23 -26','none','#b9813c',3);}
 if(h==='coronet'){path(poly([[-21,-22],[-24,-38],[-12,-31],[0,-42],[12,-31],[24,-38],[21,-22],[0,-28]]),'#e0b364',K,1.8);}
 if(h==='bic')shape([[-34,-16],[-20,-34],[0,-46],[20,-34],[34,-16],[14,-22],[-14,-22]],s.hatc,Q);
 if(h==='cap')shape([[-23,-16],[-22,-34],[0,-44],[22,-34],[23,-16],[0,-24]],s.hatc,Q);
 if(h==='helm'){shape([[-24,-8],[-24,-32],[0,-50],[24,-32],[24,-8],[12,-18],[-12,-18]],'#8b949c',{...Q,to:['#dfe6ea','#4a5566','#a9b8c2']});path('M0 -48V-18','none',K,1.5);}
 if(h==='fool'){for(const e of [-1,1]){shape([[0,-30],[e*8,-46],[e*30,-52],[e*46,-30],[e*48,-12],[e*36,-26],[e*22,-20],[e*18,-10]],e<0?'#c9826f':'#7f93a0',Q);path(circ(e*48,-9,5),'#e0b364',K,1.4);}shape([[-7,-38],[-5,-56],[2,-50],[5,-62],[10,-50],[14,-54],[10,-36]],'#b5453f',{k:4,w:4,len:12});path('M-20 -16Q0 -28 20 -16','none','#efe0cc',5);path('M-20 -16Q0 -28 20 -16','none',K,1,'transform="translate(0 3)"');}
 if(h==='flowers'){for(let i=0;i<13;i++){const a=Math.PI*(1.08-i*.097),x=26*Math.cos(a),y=-16-20*Math.sin(a);path(`M${n(x)} ${n(y)}q${n(Math.cos(a)*16-4)} ${n(-14)} ${n(Math.cos(a)*20)} ${n(-17-rnd()*10)}`,'none','#7d8a5a',2.6);flower(x+Math.cos(a)*rnd()*8,y-rnd()*6,.8,['#c9695f','#f3e3d0','#d6a765','#8fa6b8'][i%4]);}}
 if(s.ruff)for(let i=0;i<7;i++)path(circ(-24+i*8,42+(3-Math.abs(i-3))*2,7,6),'#efe0cc',K,1.2);});}
function flower(x,y,s,c){g(`translate(${n(x)} ${n(y)}) scale(${s})`,()=>{let d='';for(let i=0;i<5;i++){const a=i*72*Math.PI/180;d+=circ(5*Math.cos(a),5*Math.sin(a),4.4);}path(d,c,K,1);path(circ(0,0,3),'#d6a765',K,.8);});}
// ---- whole figures. x,y = where the feet meet the ground; h = standing height in pixels
function fig(a){const k=a.h/478,drop=a.drop??(a.pose==='kneel'?(a.garb==='tunic'||a.garb==='motley'||a.garb==='rags'?118:150):a.pose==='sit'?112:0),GY=440-drop,dir=a.dir||1,ra=(a.rot||0)*Math.PI/180,la=(a.lean||0)*Math.PI/180,HP=195;
 const toW=([x,y])=>{let X=x*Math.cos(la)-(y-HP)*Math.sin(la),Y=x*Math.sin(la)+(y-HP)*Math.cos(la)+HP-GY;X*=k;Y*=k;return [a.x+X*Math.cos(ra)-Y*Math.sin(ra),a.y+X*Math.sin(ra)+Y*Math.cos(ra)];};
 const toL=([wx,wy])=>{const x=wx-a.x,y=wy-a.y;let X=(x*Math.cos(ra)+y*Math.sin(ra))/k,Y=(-x*Math.sin(ra)+y*Math.cos(ra))/k+GY-HP;return [X*Math.cos(la)+Y*Math.sin(la),-X*Math.sin(la)+Y*Math.cos(la)+HP];};
 const out={pt:(x,y)=>toW([x,y])},c=a.c||'#7a8c9d',sk=a.skin||SK;opt.hand=a.handc||sk;const oldInk=opt.ink??1;opt.ink=oldInk*(.62+.36/k);
 if(a.shadow!==0&&!a.rot){const w=(a.pose==='kneel'?110:80)*k;path(cr([[a.x-w*.7,a.y],[a.x,a.y-9*k],[a.x+w,a.y+3*k],[a.x+w*1.7,a.y+12*k],[a.x+w*.5,a.y+15*k],[a.x-w*.6,a.y+9*k]]),'#6a4a55','none',0,'opacity=".34"');}
 o.push(`<g transform="translate(${n(a.x)} ${n(a.y)})${a.rot?` rotate(${a.rot})`:''} scale(${n(k*1000)/1000}) translate(0 ${n(-GY)})">`);
 const up=fn=>a.lean?g(`rotate(${a.lean} 0 ${HP})`,fn):fn();
 const arm=(A,side)=>{if(!A)return;const S=[side*39,68],T=A.w?toL(A.w):A.t;let dx=T[0]-S[0],dy=T[1]-S[1],d=Math.hypot(dx,dy)||1;const m=124;if(d>m){dx*=m/d;dy*=m/d;d=m;}const l=63,q=Math.sqrt(Math.max(0,l*l-d*d/4)),M=[S[0]+dx/2,S[1]+dy/2],E1=[M[0]-dy/d*q,M[1]+dx/d*q],E2=[M[0]+dy/d*q,M[1]-dx/d*q],sc=e=>(A.up?-1:1)*(e[1]+.8*side*e[0]*(A.in?-1:1));const E=sc(E1)>sc(E2)?E1:E2,H=[S[0]+dx,S[1]+dy];
  const an=A.abs!==undefined?A.abs-(a.lean||0)-(a.rot||0):Math.atan2(H[1]-E[1],H[0]-E[0])*180/Math.PI+(A.hr||0);const flip=Math.cos(an*Math.PI/180)<0?-1:1;
  const hand=()=>g(`translate(${n(H[0])} ${n(H[1])}) rotate(${n(an)}) scale(.92 ${.92*flip})`,()=>{if(A.under)A.under();HANDS[A.hand||'open']();if(A.over)A.over();});
  const ac=A.c||(a.garb==='rags'?sk:a.arms?a.arms[side<0?0:1]:c),ws=a.big?[19,16,10]:a.wide?[14,15,13]:a.garb==='rags'?[10,8,6]:[13,11,7.5];if(A.under)hand();
  shape(limb([S,E,H],ws),ac,{k:12,w:8,len:36});const ux=(E[0]-S[0])/l*6,uy=Math.min(6,(E[1]-S[1])/l*8),r=ws[0];path(cr([[S[0]-r*.82,S[1]-r*.75],[S[0]+r*.82,S[1]-r*.75],[S[0]+r*.76+ux,S[1]+r*.7+uy],[S[0]-r*.76+ux,S[1]+r*.7+uy]]),mix(ac,'#f3dcc4',.05));
  if(!A.under)hand();out[side<0?'l':'r']=toW(H);};
 const L=a.armL,R=a.armR,order=a.over||'';// arms drawn over the body by default; name 'l'/'r' in a.behind to tuck one behind
 const beh=a.behind||'';
 if(a.cloak)up(()=>{const w=a.wind||0;shape(w?[[-20,44],[-52,70],[-60,200],[-50,GY-60],[20,GY-70],[90+w,GY-110],[70+w,200],[54,80],[20,44]]:[[-18,42],[-54,60],[-66,200],[-74,GY-26],[0,GY-16],[74,GY-26],[66,200],[54,60],[18,42]],a.cloak,{k:36,w:15,len:110,shade:1});});
 up(()=>{if(beh.includes('l'))arm(L,-1);if(beh.includes('r'))arm(R,1);});
 if(a.head&&a.head.hs==='loose')up(()=>head({...a.head,dir,back:1}));
 const legs=(fill)=>{const pr=(p,i)=>a.garb==='motley'?lozenge(p,a.m,11,21):shape(p,fill[i]||fill[0],{k:14,w:9,len:70});const sh=(x,y,s)=>{if(a.garb==='rags')path(cr([[x-8,y-6],[x+8*s,y-8],[x+26*s,y+4],[x-8,y+6]]),sk,K,1.6);else shape([[x-10,y-8],[x+10,y-8],[x+(s>0?26:10),y+8],[x-(s<0?26:10),y+8]],a.boot||'#5a4850',{k:3});};
  const wl=a.garb==='rags'?[14,10,7]:[19,14,8];
  if(a.legs){a.legs.forEach((p,i)=>{pr(limb(p,wl),i);const e=p[p.length-1];shape([[e[0]-6,e[1]+8],[e[0]-4,e[1]-14],[e[0]+4,e[1]-32],[e[0]+16,e[1]-30],[e[0]+14,e[1]+10]],a.boot||'#5a4850',{k:3});});}else if(a.pose==='kneel'){const b=limb([[-10*dir,186],[-16*dir,GY-8],[-88*dir,GY-6]],[19,14,8]),f=limb([[10*dir,190],[66*dir,206],[60*dir,GY-10]],[19,15,8]);pr(b,0);pr(f,1);sh(62*dir,GY,dir);}
  else if(a.pose==='sit'){const b=limb([[-10*dir,192],[44*dir,206],[40*dir,GY-6]],[19,15,9]),f=limb([[12*dir,194],[66*dir,210],[66*dir,GY-4]],[19,15,9]);pr(b,0);sh(42*dir,GY-2,dir);pr(f,1);sh(68*dir,GY,dir);}
  else{const s=a.step||0,l=limb([[-13,190],[-21-s*.5,310],[-19-s,GY-4]],wl),r=limb([[13,190],[21+s*.6,310],[24+s,GY-4]],wl);pr(l,0);pr(r,1);sh(-20-s,GY,s>30?dir:-1);sh(26+s,GY,s>30?dir:1);}};
 const skirt=()=>{const w=a.hem||62;let p;if(a.pose==='kneel')p=[[-25,150],[-46,220],[-86-(dir>0?34:0),GY-14],[-90-(dir>0?40:0),GY],[0,GY+6],[90+(dir<0?40:0),GY],[86+(dir<0?34:0),GY-14],[46,220],[25,150]];else if(a.pose==='sit')p=[[-26,150],[-46,196],[-50+(dir<0?-30:0),240],[-52+(dir<0?-22:0),GY],[0,GY+6],[56+(dir>0?22:0),GY],[52+(dir>0?30:0),240],[46,196],[26,150]];else p=[[-25,150],[-44,260],[-w+3,GY-12],[-w*.3,GY+1],[w*.4,GY+2],[w,GY-10],[46,260],[25,150]];
  shape(p,a.skirt||c,{k:50,w:15,len:110,ang:88,shade:1});const m=GY-150;for(const [x,q] of [[-10,-.42],[3,.04],[15,.55]])ln([[x,164],[x+q*w*.45,150+m*.5],[x+q*w*.95,GY-16]],1.4);};
 const TUN=[[-12,34],[-46,50],[-43,120],[-33,178],[-39,222],[0,230],[41,222],[33,178],[43,120],[46,50],[12,34]];
 if(a.garb==='tunic'){legs(a.hose||['#7a8794','#8a96a2']);up(()=>{shape(TUN,c,{k:38,w:14,len:80,shade:1});ln([[1,50],[4,130],[0,226]],1.3);path('M-36 172Q0 184 36 172','none',a.belt||'#8a5a44',8);if(a.armor){shape([[-36,54],[-34,120],[-24,160],[0,168],[24,160],[34,120],[36,54],[0,66]],'#8b949c',{k:18,w:9,len:50,to:['#dfe6ea','#4a5566','#a9b8c2'],shade:1});ln([[0,66],[0,166]],1.4);}});}
 else if(a.garb==='motley'){legs();up(()=>lozenge([[-12,34],[-46,50],[-40,112],[-28,165],[-34,208],[0,216],[34,208],[28,165],[40,112],[46,50],[12,34]],a.m));}
 else if(a.garb==='rags'){legs([sk]);up(()=>{shape([[-12,34],[-42,52],[-36,110],[-26,165],[-28,196],[28,196],[26,165],[36,110],[42,52],[12,34]],sk,{k:26,w:9,len:50,shade:1});path('M-22 88Q-8 94 -3 86M22 88Q8 94 3 86M-20 104Q-10 110 -3 104M20 104Q10 110 3 104M-17 120Q-8 125 -2 120M17 120Q8 125 2 120M0 60V150','none',K,1.2,'opacity=".6"');shape([[-34,176],[0,186],[34,176],[46,240],[30,262],[18,246],[4,270],[-12,248],[-28,266],[-44,240]],a.c||'#8a7466',{k:20,w:9,len:40,t:.2});if(a.blanket)shape([[-46,52],[-20,40],[14,120],[40,176],[24,190],[-14,150],[-42,110]],a.blanket,{k:14,w:9,len:50,t:.3});});}
 else if(a.big){const G=GY;shape([[-22,48],[-64,72],[-86,150],[-100,230],[-122,GY-70],[-116,GY-8],[-40,GY+4],[40,GY+2],[116,GY-8],[122,GY-70],[100,230],[86,150],[64,72],[22,48]],c,{k:100,w:20,len:110,shade:1});for(const p of [[[-46,130],[-78,220],[-84,G-14]],[[-16,150],[-28,260],[-26,G-8]],[[22,150],[34,260],[30,G-8]],[[54,130],[80,220],[82,G-14]]])ln(p,1.7);}
 else{skirt();up(()=>{shape([[-10,34],[-38,50],[-35,100],[-25,154],[0,160],[25,154],[35,100],[38,50],[10,34]],a.bod||c,{k:24,w:12,len:60,shade:1});if(a.garb==='gown'&&!a.shawl)path(cr([[-18,38],[0,60],[18,38]],false),sk,K,1.6);path('M-26 152Q0 162 26 152','none',a.belt||K,a.belt?6:1.6);if(a.garb==='robe')ln([[0,60],[2,110],[0,150]],1.3);if(a.shawl){shape([[-12,34],[-42,52],[-46,96],[-30,128],[0,140],[30,126],[44,94],[40,52],[12,34],[0,58]],a.shawl,{k:24,w:11,len:50,ang:60,shade:1});ln([[-30,70],[-8,104],[8,130]],1.2);ln([[30,66],[12,100],[4,130]],1.2);}});}
 up(()=>{if(a.torso)a.torso();
  if(a.headFirst)head({...a.head,dir});
  if(!beh.includes('l'))arm(L,-1);if(!beh.includes('r'))arm(R,1);
  if(a.ermine){shape([[-20,40],[-54,62],[-34,96],[0,106],[36,94],[54,62],[20,40],[0,48]],'#efe0cc',{k:20,w:10,len:36,shade:1});for(const [x,y] of [[-36,70],[-18,86],[4,92],[24,84],[40,70]])path(`M${x} ${y}l2 9`,'none',K,2.6);}
  if(!a.headFirst)head({...a.head,dir});if(a.after)a.after();});
 o.push('</g>');opt.ink=oldInk;return out;}
// ---- the cast
const cast={
 lear:{garb:'robe',big:1,c:'#b5524a',ermine:1,head:{hs:'long',hair:'#ddd6cf',beard:'long',bc:'#e6dfd7',hat:'crown',old:1}},
 learShirt:{garb:'robe',c:'#e4d8ca',hem:54,wide:1,belt:'#8a5a44',head:{hs:'long',hair:'#ddd6cf',beard:'long',bc:'#e6dfd7',old:1}},
 cordelia:{garb:'gown',c:'#efdfcd',shawl:'#d98f86',head:{hs:'loose',hair:'#a5654a',sad:1}},
 goneril:{garb:'gown',c:'#c9826f',head:{hs:'bun',hair:'#4a3436',stern:1}},
 regan:{garb:'gown',c:'#8fa0ab',head:{hs:'bun',hair:'#8a5a3c',stern:1}},
 kent:{garb:'tunic',c:'#6f8193',head:{hs:'bob',hair:'#6b5348',beard:'short',ruff:1}},
 caius:{garb:'tunic',c:'#9a7257',hose:['#7d6a5e','#8a766a'],belt:'#4f3a38',head:{hs:'bob',hair:'#6b5348',beard:'short',hat:'cap',hatc:'#7d6a5e'}},
 fool:{garb:'motley',m:['#d98f86','#efe0cc','#7f93a0','#d6a765'],arms:['#d98f86','#7f93a0'],head:{hs:'bob',hair:'#8a5a3c',hat:'fool',ruff:1,sad:1}},
 albany:{garb:'motley',m:['#8fa0ab','#e6c0a8','#b5616a','#efe0cc'],arms:['#b5616a','#8fa0ab'],head:{hs:'bob',hair:'#3f3034',hat:'bic',hatc:'#9a4f55',ruff:1,sad:1}},
 cornwall:{garb:'motley',m:['#c9826f','#e9d3bb','#7f93a0','#d6a765'],arms:['#c9826f','#7f93a0'],head:{hs:'bob',hair:'#3f3034',hat:'bic',hatc:'#5d6b7c',ruff:1,stern:1}},
 gloucester:{garb:'robe',c:'#b58a5c',belt:'#6b4a40',wide:1,head:{hs:'bob',hair:'#b9b1a8',beard:'short',bc:'#c4bcb2',old:1}},
 edmund:{garb:'tunic',c:'#5b4458',hose:['#4a4452','#54505e'],belt:'#c9984f',head:{hs:'bob',hair:'#2f282e',beard:'tash',bc:'#2f282e'}},
 edgar:{garb:'tunic',c:'#8a9a7c',hose:['#c9b59a','#bfa98e'],head:{hs:'bob',hair:'#c39a5c'}},
 tom:{garb:'rags',c:'#8a7466',skin:'#dcb79c',head:{hs:'wild',hair:'#a08050',eyes:'wide',skin:'#dcb79c'}},
 oswald:{garb:'tunic',c:'#cfa45a',hose:['#a8646a','#efe0cc'],head:{hs:'bob',hair:'#7a4f34',beard:'tash',bc:'#7a4f34',hat:'cap',hatc:'#a8646a',ruff:1}},
 gent:{garb:'tunic',c:'#a39488',hose:['#6f7884','#7a838e'],head:{hs:'bob',hair:'#5a4238',hat:'cap',hatc:'#6f7884'}},
 doctor:{garb:'robe',c:'#5f6a72',wide:1,belt:'#c9984f',head:{hs:'bob',hair:'#8d857c',beard:'short',bc:'#9d958c',hat:'cap',hatc:'#3f464e',old:1}},
 oldman:{garb:'robe',c:'#a3856a',belt:'#6b4a40',head:{hs:'long',hair:'#d2cac0',beard:'long',bc:'#d9d2c8',old:1,hat:'cap',hatc:'#7d6a5e'}},
 soldier:{garb:'tunic',c:'#9a7a70',armor:1,hose:['#6f7884','#7a838e'],head:{hs:'bob',hair:'#5a4238',hat:'helm'}},
 servant:{garb:'tunic',c:'#b59a84',hose:['#8a766a','#7d6a5e'],head:{hs:'bob',hair:'#6b4a38'}}};
const who=(name,x,y,h,q={})=>{const b=cast[name];return fig({...b,x,y,h,...q,head:{...b.head,...(q.head||{})}});};
// ---- settings
const PAL={rose:{sky:['#c7bfbd','#e6c4b2','#8fa5b2','#e9d3bf','#d9a898'],far:'#b99a96',gr:['#dcae8c','#c57f66','#eecfae','#b9786c','#d9945f']},dusk:{sky:['#a69aa8','#d9a08e','#6f7f98','#c9a8a8','#8a7a92'],far:'#8d7886',gr:['#c0917e','#9c6660','#d9b097','#8f6a74','#b98468']},night:{sky:['#4c5a74','#6f7f98','#33415c','#7f8ba4','#566080'],far:'#4a4e66',gr:['#7d7680','#5c5a6c','#9a8c8c','#6a6476','#8a7a7c']},storm:{sky:['#4a5e78','#2c3c56','#8199ae','#1f2c44','#66809a'],far:'#33425a',gr:['#5f6f80','#3f4c60','#8797a4','#2f3a4e','#74828e']},morn:{sky:['#dcd0ca','#f0c8b2','#b5c3cc','#f6e2cc','#e9b8a6'],far:'#c4a8a4',gr:['#e2b893','#cf8f74','#f3d8b6','#c98a7c','#e0a672']},ash:{sky:['#c4bfba','#dcd6ce','#a39e9c','#eae5dd','#b2aba6'],far:'#a09894',gr:['#bdb4a9','#9c938a','#d6cdc0','#8f8780','#c9bfb2']}};
function plain(p='rose',hz=600,far=1){const q=PAL[p];paint(poly([[0,0],[1200,0],[1200,hz+20],[0,hz+20]]),[0,0,1200,hz],q.sky[0],{ang:4,k:150,w:48,len:340,line:0,to:q.sky.slice(1)});if(far)paint(cr([[-40,hz-40],[180,hz-82],[420,hz-44],[700,hz-90],[960,hz-52],[1240,hz-96],[1240,hz+100],[-40,hz+100]]),[0,hz-90,1200,hz+60],q.far,{ang:3,k:36,w:22,len:220,line:.5,to:[mix(q.far,'#ffffff',.3),mix(q.far,'#33303f',.4),q.gr[1]]});paint(cr([[-40,hz+12],[260,hz-10],[600,hz+20],[900,hz-10],[1240,hz+12],[1240,980],[-40,980]]),[0,hz,1200,940],q.gr[0],{ang:3,k:150,w:30,len:260,line:.5,to:q.gr.slice(1)});}
function room(wall='#c9a493',floor='#c48d72',hz=640,to){paint(poly([[0,0],[1200,0],[1200,hz],[0,hz]]),[0,0,1200,hz],wall,{ang:84,k:150,w:44,len:220,line:0,to:to||['#e6c8b4','#94788a','#d99f8c','#a8a0ac']});paint(poly([[-10,hz],[1210,hz-6],[1210,960],[-10,960]]),[0,hz,1200,940],floor,{ang:3,k:120,w:28,len:240,line:.6,to:[mix(floor,'#ffffff',.35),mix(floor,'#4a3440',.4),'#d9a57c']});}
function curtain(x,y,w,h,c,c2,side=0){const p=side?[[x,y],[x+w,y],[x+w*(side>0?.62:1),y+h*.5],[x+w*(side>0?.3:1.05),y+h*.62],[x+w*(side>0?.5:1),y+h],[x+(side>0?0:w*.5),y+h],[x+(side>0?0:w*.7),y+h*.62],[x+(side>0?0:w*.38),y+h*.5]]:[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];const d=cr(p,true,.3);path(d,c);clip(d,()=>{for(let i=0;i<w/34;i+=2)path(`M${n(x+i*34)} ${y}Q${n(x+i*34+14)} ${y+h/2} ${n(x+i*34-4)} ${y+h}H${n(x+i*34+28)}Q${n(x+i*34+46)} ${y+h/2} ${n(x+i*34+34)} ${y}Z`,c2,'none',0,'opacity=".8"');for(let i=0;i<14;i++)path(`M${n(x+rnd()*w)} ${n(y+rnd()*h*.6)}q8 60 -4 130`,'none',mix(c,'#3f3040',.4),6+rnd()*8,'opacity=".25"');});path(d,'none',K,2.2,'opacity=".8"');}
function tent(x,y,w,h,c,c2){const p=[[x-w/2,y],[x-w*.44,y-h*.5],[x,y-h],[x+w*.44,y-h*.5],[x+w/2,y]],d=poly(p);path(d,c);clip(d,()=>{for(let i=-4;i<5;i+=2)path(poly([[x,y-h],[x+i*w*.11,y-h*.5],[x+i*w*.125,y],[x+(i+1)*w*.125,y],[x+(i+1)*w*.11,y-h*.5]]),c2);for(let i=0;i<20;i++)path(`M${n(x-w/2+rnd()*w)} ${n(y-rnd()*h)}q6 30 -2 60`,'none','#7c5a62',10,'opacity=".14"');path(poly([[x+w*.1,y-h*1.1],[x+w,y-h],[x+w,y+9],[x+w*.24,y+9]]),'#54445a','none',0,'opacity=".18"');});path(d,'none',K,2.2,'opacity=".8"');path(poly([[x-w*.09,y],[x-w*.02,y-h*.42],[x+w*.09,y]]),'#4f3f4c',K,1.6);path(`M${x} ${y-h}V${n(y-h*1.2)}`,'none',K,2.4);path(poly([[x,y-h*1.2],[x+w*.16,y-h*1.14],[x,y-h*1.08]]),'#b5524a',K,1.4);}
function castle(x,y,s,c='#a58c92'){g(`translate(${x} ${y}) scale(${s})`,()=>{const t=(X,W,H)=>{const p=[[X,0],[X,-H]];for(let i=0;i<3;i++)p.push([X+i*W/3+W/6,-H],[X+i*W/3+W/6,-H+9],[X+(i+1)*W/3,-H+9],[X+(i+1)*W/3,-H]);p.push([X+W,0]);paint(poly(p),[X,-H,X+W,0],c,{k:16,w:16,len:70,shade:1});path(`M${X+W*.42} ${-H*.62}v-16a5 5 0 0 1 10 0v16Z`,'#4f3f4c');};t(-96,48,130);t(52,48,150);t(-50,104,92);t(-22,44,176);path('M-16 0V-34A16 16 0 0 1 16 -34V0Z','#4f3f4c',K,1.6);});}
function bareTree(x,y,h,c='#6b5055',lean=0){const b=(x0,y0,a,l,w,d)=>{const x1=x0+Math.cos(a)*l,y1=y0+Math.sin(a)*l,m=[(x0+x1)/2+(rnd()-.5)*l*.2,(y0+y1)/2+(rnd()-.5)*l*.2];shape(limb([[x0,y0],m,[x1,y1]],[w,w*.8,w*.55]),c,{k:d>2?8:2,w:w*.6,len:l*.4,ang:a*57,line:.8});if(d>0)for(const s of d>2?[-.55,.1,.62]:[-.5,.45])b(x1,y1,a+s+(rnd()-.5)*.3,l*(.6+rnd()*.15),w*.55,d-1);};b(x,y,-Math.PI/2+lean,h*.4,h*.045,3);}
function rain(k=150,a=-.35,c='#c4d8e4'){let d='',e='';for(let i=0;i<k;i++){const x=rnd()*1300,y=rnd()*900,l=30+rnd()*60;(i%3?(d+=`M${n(x)} ${n(y)}l${n(a*l)} ${n(l)}`):(e+=`M${n(x)} ${n(y)}l${n(a*l)} ${n(l)}`));}path(d,'none',c,1.5,'opacity=".5"');path(e,'none','#1f2c44',2,'opacity=".35"');}
function bolt(x,y,s,f=1){const p=[[0,0],[26,70],[4,78],[40,160],[14,166],[62,290],[34,186],[56,180],[26,96],[48,88],[18,0]].map(q=>[x+q[0]*s*f,y+q[1]*s]);path(poly(p),'#f3ecd0',K,1.4);}
function candle(x,y,s=1){g(`translate(${x} ${y}) scale(${s})`,()=>{path('M-14 0H14L8 -6H-8Z','#b9813c',K,1.5);path('M-5 -6V-46H5V-6Z','#efe0cc',K,1.4);path('M0 -48C-8 -58 0 -66 0 -78C5 -66 9 -58 0 -48Z','#f0c060',K,1.2);});}
const glow=(x,y,r,op=.6)=>{const i='g'+(++id);o.push(`<radialGradient id="${i}"><stop offset="0" stop-color="#f6d08a" stop-opacity="${op}"/><stop offset="1" stop-color="#f6d08a" stop-opacity="0"/></radialGradient><circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="url(#${i})"/>`);};
function table(x,y,w,h,c='#8a5f4c'){shape([[x+8,y-h],[x+24,y-h],[x+22,y],[x+8,y]],c,{k:4,t:.1});shape([[x+w-24,y-h],[x+w-8,y-h],[x+w-8,y],[x+w-22,y]],c,{k:4,t:.1});shape([[x-8,y-h-8],[x+w+8,y-h-10],[x+w+8,y-h+8],[x-8,y-h+8]],mix(c,'#f3dcc4',.2),{k:8,w:7,len:60,ang:2,t:.1});}
function stool(x,y,s=1,c='#8a5f4c'){g(`translate(${x} ${y}) scale(${s})`,()=>{for(const [a,b] of [[-26,-36],[26,36],[-6,-8]])shape(limb([[a*.7,-70],[b,0]],[5,4]),c,{k:3});path(circ(0,-74,40,11),mix(c,'#f3dcc4',.25),K,2);path('M-40 -74Q0 -52 40 -74','none',K,1.2);});}
function chair(x,y,s=1,c='#7a5347'){g(`translate(${x} ${y}) scale(${s})`,()=>{for(const X of [-44,44]){shape(limb([[X,-230],[X,0]],[6,6]),c,{k:5});}shape([[-48,-226],[48,-226],[48,-190],[-48,-190]],c,{k:6,t:.1});shape([[-48,-165],[48,-165],[48,-140],[-48,-140]],c,{k:6,t:.1});shape([[-54,-112],[54,-112],[58,-94],[-58,-94]],mix(c,'#f3dcc4',.2),{k:6,t:.1});});}
function banner(x,y,h,c,sym,w=0){path(`M${x} ${y}V${y-h}`,'none','#7a5347',6);path(`M${x} ${y}V${y-h}`,'none',K,1.2,'transform="translate(3 0)"');const p=[[x+4,y-h+6],[x+60,y-h-2+w],[x+122,y-h+12],[x+104,y-h+44],[x+126,y-h+80],[x+60,y-h+70+w],[x+4,y-h+80]];paint(cr(p,true,.35),bb(p),c,{ang:5,k:14,w:12,len:60,shade:1});if(sym)g(`translate(${x+54} ${y-h+38})`,sym);}
const lily=()=>path('M0 -20C10 -8 6 2 2 8H-2C-6 2 -10 -8 0 -20ZM3 6C10 -10 24 -6 20 6C18 12 12 10 12 6M-3 6C-10 -10 -24 -6 -20 6C-18 12 -12 10 -12 6M-10 10H10M0 10V22','#e0b364',K,1.3),lion=()=>path('M-20 14C-22 0 -10 -4 -4 -6C-4 -18 14 -20 18 -8C20 2 12 4 12 8L18 18H8L4 8L-6 8L-10 18H-20Z','#e0b364',K,1.3);
function drum(x,y,s=1){g(`translate(${x} ${y}) scale(${s})`,()=>{const p=[[-60,-96],[0,-104],[60,-96],[56,-6],[0,4],[-56,-6]];paint(cr(p,true,.35),bb(p),'#7f93a0',{k:16,w:12,len:50,shade:1});for(let i=0;i<5;i++)path(`M${-54+i*22} -90L${-43+i*22} -8L${-32+i*22} -90`,'none','#efe0cc',2.6);path('M-60 -94Q0 -80 60 -94M-56 -8Q0 6 56 -8','none','#c9826f',7);path(circ(0,-98,60,10),'#efe0cc',K,1.8);});}
function horse(x,y,s,c='#c9a58c'){g(`translate(${x} ${y}) scale(${s})`,()=>{const L=(p,w,q)=>shape(limb(p,w),q||c,{k:10,w:10,len:50});path(cr([[-130,2],[0,-8],[170,4],[160,14],[-120,14]]),'#6a4a55','none',0,'opacity=".34"');L([[96,-110],[112,-62],[98,-4]],[20,11,7],mix(c,'#4b3b44',.25));L([[-66,-104],[-62,-54],[-70,-4]],[16,10,7],mix(c,'#4b3b44',.25));shape([[128,-156],[158,-130],[160,-70],[146,-40],[138,-80],[122,-120]],'#5a4238',{k:8,w:6,len:40});shape([[-112,-150],[-60,-174],[20,-166],[90,-178],[130,-150],[128,-108],[96,-90],[10,-82],[-70,-88],[-112,-112]],c,{k:40,w:18,len:90,ang:10,shade:1});L([[116,-116],[128,-60],[122,-2]],[24,12,7]);L([[-88,-110],[-92,-54],[-92,-2]],[18,10,7]);L([[-84,-138],[-116,-200],[-136,-248]],[36,26,17]);shape([[-150,-268],[-128,-272],[-122,-250],[-150,-222],[-180,-196],[-196,-200],[-190,-218],[-168,-244]],c,{k:10,w:8,len:30});path(poly([[-134,-268],[-132,-292],[-120,-270]]),c,K,1.8);path(circ(-154,-246,3),'#33282f');shape([[-122,-274],[-104,-240],[-78,-196],[-52,-172],[-66,-168],[-100,-206],[-126,-250]],'#5a4238',{k:6,w:6,len:30});path('M-186 -214L-134 -236M-164 -250L-152 -220M-152 -222Q-90 -180 -50 -150','none','#8a4a44',3);});}
function stocks(x,y,w,h){shape([[x-16,y-h-34],[x,y-h-34],[x,y],[x-16,y]],'#7a5347',{k:5,t:.1});shape([[x+w,y-h-34],[x+w+16,y-h-34],[x+w+16,y],[x+w,y]],'#7a5347',{k:5,t:.1});}
// hand-held things (drawn in hand space)
const H={letter:()=>{path(cr([[2,-24],[40,-30],[46,6],[8,12]],true,.1),'#f3e6cf',K,1.7);path('M10 -16L38 -20M11 -9L39 -13M12 -2L36 -6','none',K,1,'opacity=".7"');},sealed:()=>{path(cr([[2,-20],[44,-24],[47,4],[6,9]],true,.1),'#f3e6cf',K,1.7);path('M3 -19L26 -4L44 -23','none',K,1.2);path(circ(26,-5,5),'#a4403c',K,1);},
 sword:()=>{path('M10 -4L142 -2L150 0L142 3L10 4Z','#cfd3d4',K,1.6);path('M10 -15L12 15','none','#b9813c',5);path('M-12 -3H10V4H-12Z','#5a4038',K,1.2);},dagger:()=>{path('M10 -4L62 0L10 4Z','#cfd3d4',K,1.5);path('M10 -11L11 11','none','#b9813c',4.5);},
 torch:()=>{path('M6 60L12 -30H20L14 60Z','#7a5347',K,1.6);path('M16 -30C-6 -46 4 -66 10 -88C16 -78 20 -84 22 -98C36 -72 38 -48 16 -30Z','#eaa04e',K,1.5);path('M16 -34C8 -46 14 -56 17 -66C24 -54 26 -44 16 -34Z','#f7dc8a');},staff:()=>path('M8 170L12 -150','none','#7a5347',7),spear:()=>{path('M8 250L12 -170','none','#7a5347',5);path('M12 -204L20 -174L12 -164L4 -174Z','#cfd3d4',K,1.5);},
 purse:()=>{path(cr([[2,2],[18,2],[34,24],[26,44],[-4,44],[-12,24]]),'#9a6a48',K,1.6);path('M0 6H20','none','#e0b364',3);},ring:()=>{path(circ(22,-6,8),'none','#d6a03c',3.6);path('M22 -15l5 -6-5 -6-5 6Z','#a4403c',K,1);},coxcomb:()=>{shape([[-4,6],[-2,-22],[18,-36],[38,-24],[40,4],[18,-4]],'#d98f86',{k:6,w:5,len:16});shape([[4,-28],[4,-46],[12,-40],[18,-54],[24,-40],[33,-44],[30,-26]],'#b5453f',{k:4,w:4,len:12});path(circ(-4,10,5)+circ(40,8,5),'#e0b364',K,1.2);},
 candle:()=>g('translate(12 6) scale(.8)',()=>candle(0,0,1))};
function save(file,title,desc,gr='rose',{warp=7,stage=1}={}){const e=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');const body=grade(o.join('\n'),gr),bg=grade('#ede0cf',gr==='rose'||gr==='warm'?'rose':gr);
 fs.writeFileSync(file,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 940" width="1200" height="940" role="img" aria-labelledby="t d">
<title id="t">${e(title)}</title>
<desc id="d">${e(desc)}</desc>
<defs><filter id="p" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".022 .03" numOctaves="3" seed="5" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${warp}" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="w" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8 .9" numOctaves="2" seed="3" result="t"/><feDiffuseLighting in="t" surfaceScale=".8" lighting-color="#fff6ea"><feDistantLight azimuth="225" elevation="58"/></feDiffuseLighting></filter><clipPath id="edge"><path d="M34 38L1168 32L1164 906L38 902Z"/></clipPath></defs>
<rect width="1200" height="940" fill="${bg}"/>
<g clip-path="url(#edge)"><g filter="url(#p)" stroke-linecap="round" stroke-linejoin="round">
${body}
</g></g>
<rect width="1200" height="940" filter="url(#w)" style="mix-blend-mode:multiply" opacity=".42"/>
</svg>
`);}
const begin=(q={})=>{o=[];id=0;seed=11;opt=q;};
module.exports={horse,stocks,PAL,n,rnd,K,SK,mix,cr,poly,circ,path,clip,g,bb,paint,shape,ln,limb,lozenge,flower,fig,who,cast,plain,room,curtain,tent,castle,bareTree,rain,bolt,candle,glow,table,stool,chair,banner,lily,lion,drum,H,keep,save,begin,raw:x=>o.push(x)};
