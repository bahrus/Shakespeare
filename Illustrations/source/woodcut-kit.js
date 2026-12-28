// Shared woodcut kit: page frame, posable figures, settings and props.
const fs=require('fs'),pathm=require('path');
const W=1200,H=940,B=74,L=B,R=W-B,T=B,Bo=H-B;
const ink='#2a1c14',paper='#f1e4c6',red='#a5322a',blue='#33557a',blue2='#3f6c8f',gold='#e9b83f',cream='#f0dcb2',wood='#8a5a38',dkwood='#5b3b2a',stone='#d8c6a0',green='#4f6340',lgreen='#9fae7c',skin='#edc9a0';
const n=v=>Math.round(v*10)/10;
let o=[],seed=7,uid=0;
const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const path=(d,fill='none',sw=1.6,extra='')=>o.push(`<path d="${d}" fill="${fill}"${sw?` stroke="${ink}" stroke-width="${n(sw*10)/10}"`:''} ${extra}/>`);
const cpath=(d,c,sw,extra='')=>o.push(`<path d="${d}" fill="none" stroke="${c}" stroke-width="${n(sw)}" ${extra}/>`);
const poly=p=>'M'+p.map(q=>n(q[0])+' '+n(q[1])).join('L')+'Z';
const line=p=>'M'+p.map(q=>n(q[0])+' '+n(q[1])).join('L');
const rect=(x,y,w,h)=>`M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`;
const circ=(x,y,r,r2=r)=>`M${n(x-r)} ${n(y)}a${n(r)} ${n(r2)} 0 1 0 ${n(2*r)} 0a${n(r)} ${n(r2)} 0 1 0 ${n(-2*r)} 0Z`;
const group=(t,fn)=>{o.push(`<g transform="${t}">`);fn();o.push('</g>');};
const clip=(d,fn)=>{const id='k'+(++uid);o.push(`<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">`);fn();o.push('</g>');};
const at=(x,y,k,fn,rot=0)=>group(`translate(${n(x)} ${n(y)}) rotate(${n(rot)}) scale(${k})`,fn);
const hl=(x0,x1,y0,y1,gap,sw=.7,op=.55)=>{let d='';for(let y=y0;y<y1;y+=gap)d+=`M${n(x0)} ${n(y)}H${n(x1)}`;path(d,'none',sw,`opacity="${op}"`);};

// ================= FIGURES =================
// local frame: 400 tall, centre x=100, ground y=398, facing right
const FACE='M96 20C104 10 114 11 118 19C120 24 119 28 120 31L126 39C126 41 122 42 121 42C124 44 124 46 121.5 47.5C123.5 49 123 51.5 121 52.5C122 57 119 61 114 61C109 61 106 59 104 57L92 50Z';
const HAND={
 open:'M-3 -6C6 -11 12 -13 18 -13L29 -18C32 -18 31 -15 28 -14L22 -10L34 -12C37 -11 36 -9 33 -8L23 -6L33 -4C35 -3 33 -1 31 -1L20 -1C14 5 8 7 -3 7Z',
 flat:'M-3 -6C6 -8 10 -13 15 -13C17 -12 15 -8 14 -6L32 -6C36 -5 36 -2 33 -1L35 1C35 4 32 4 30 4L16 6C10 8 4 8 -3 6Z',
 fist:'M-3 -6C6 -10 16 -10 19 -5C21 0 19 7 14 8C8 10 3 8 -3 6Z',
 point:'M-3 -6C6 -10 14 -10 18 -8L35 -9C38 -8 38 -5 35 -5L20 -3C21 2 19 7 14 8C8 10 3 8 -3 6Z'};
function ik(S,Tg,l1,l2,bend){let dx=Tg[0]-S[0],dy=Tg[1]-S[1],d=Math.hypot(dx,dy)||1;const m=(l1+l2)*.995;if(d>m){dx*=m/d;dy*=m/d;d=m;}
 const a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-a*a));const c=[S[0]+a*dx/d,S[1]+a*dy/d];
 const e1=[c[0]-h*dy/d,c[1]+h*dx/d],e2=[c[0]+h*dy/d,c[1]-h*dx/d];
 return {e:bend==='down'?(e1[1]>e2[1]?e1:e2):bend==='up'?(e1[1]<e2[1]?e1:e2):bend==='fwd'?(e1[0]>e2[0]?e1:e2):(e1[0]<e2[0]?e1:e2),h:[S[0]+dx,S[1]+dy]};}
function limbPath(ps,rs){let d='';for(let i=0;i<ps.length-1;i++){const [a,b]=[ps[i],ps[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;
  d+=poly([[a[0]+nx*rs[i],a[1]+ny*rs[i]],[b[0]+nx*rs[i+1],b[1]+ny*rs[i+1]],[b[0]-nx*rs[i+1],b[1]-ny*rs[i+1]],[a[0]-nx*rs[i],a[1]-ny*rs[i]]]);}
 ps.forEach((p,i)=>{if(i<ps.length-1)d+=circ(p[0],p[1],rs[i]);});return d;}
function fig(a){
 const k=a.h/400,f=a.flip?-1:1,rot=a.rot||0,D=a.drop!==undefined?a.drop:a.pose==='kneel'?98:a.pose==='sit'?93:0,G=398-D;
 const q=((.75+1.35*k)/k)/2.8,p=(d,c,w,e)=>path(d,c,w*q,e),cp=(d,c,w,e)=>cpath(d,c,w*q,e);
 const man=a.garb==='doublet',piv=man?[104,200]:[102,134],lean=a.lean||0,la=lean*Math.PI/180,ra=rot*Math.PI/180;
 const toW=([lx,ly])=>{let x=lx-piv[0],y=ly-piv[1];let X=x*Math.cos(la)-y*Math.sin(la)+piv[0],Y=x*Math.sin(la)+y*Math.cos(la)+piv[1]+D;X=f*k*(X-100);Y=k*(Y-398);return [a.x+X*Math.cos(ra)-Y*Math.sin(ra),a.y+X*Math.sin(ra)+Y*Math.cos(ra)];};
 const toL=([wx,wy])=>{let x=wx-a.x,y=wy-a.y;let X=x*Math.cos(ra)+y*Math.sin(ra),Y=-x*Math.sin(ra)+y*Math.cos(ra);X=X/(f*k)+100-piv[0];Y=Y/k+398-D-piv[1];return [X*Math.cos(la)+Y*Math.sin(la)+piv[0],-X*Math.sin(la)+Y*Math.cos(la)+piv[1]];};
 const wide=a.sleeve==='wide',c1=a.c1||red,c2=a.c2||cream,tr=a.trim||gold,sk=a.skin||skin;
 let out={};
 const arm=(A,back)=>{if(!A)return;const S=back?[104,96]:[98,96];const tg=A.w?toL(A.w):A.t;const {e,h}=ik(S,tg,50,50,A.bend||'down');
  const ang=A.abs!==undefined?A.abs-lean:Math.atan2(h[1]-e[1],h[0]-e[0])*180/Math.PI+(A.hr||0);
  const wh=toW(h);out[back?'b':'f']=wh;
  const drawHand=()=>group(`translate(${n(h[0])} ${n(h[1])}) rotate(${n(ang)}) scale(1 ${A.hf?-1:1})`,()=>{if(A.under)A.under();p(HAND[A.hand||'open'],sk,1.9);if((A.hand||'open')==='fist'||A.hand==='point')p('M7 -2L18 -2M7 2L18 2','none',1.1);if(A.over)A.over();});
  if(wide||A.under)drawHand();
  const rs=wide?[14,17,20]:a.puff?[14,11,8.5]:[13,10.5,8];const u=Math.hypot(h[0]-e[0],h[1]-e[1]);const c=[h[0]-(h[0]-e[0])*.02,h[1]-(h[1]-e[1])*.02];
  const col=A.c||(a.c3||c1),d=limbPath([S,e,c],rs);
  p(d,col,5);p(d,col,0);
  // hatching on the under side + cuff
  let t='';for(const [A0,B0,r0,r1] of [[S,e,rs[0],rs[1]],[e,c,rs[1],rs[2]]]){const l=Math.hypot(B0[0]-A0[0],B0[1]-A0[1]),ux=(B0[0]-A0[0])/l,uy=(B0[1]-A0[1])/l;let nx=-uy,ny=ux;if(ny<0||(Math.abs(ny)<.2&&nx>0)){nx=-nx;ny=-ny;}for(let s=7;s<l-6;s+=k>.8?5:7){const r=r0+(r1-r0)*s/l;t+=line([[A0[0]+ux*s+nx*r,A0[1]+uy*s+ny*r],[A0[0]+ux*(s+3)+nx*r*.25,A0[1]+uy*(s+3)+ny*r*.25]]);}}
  p(t,'none',1.3);
  const cx=(h[0]-e[0])/u,cy=(h[1]-e[1])/u,r=rs[2]+1.5;p(poly([[c[0]-cx*6-cy*r,c[1]-cy*6+cx*r],[c[0]-cy*r,c[1]+cx*r],[c[0]+cy*r,c[1]-cx*r],[c[0]-cx*6+cy*r,c[1]-cy*6-cx*r]]),a.cuff||tr,1.7);
  if(a.puff){p(circ(S[0]-1,S[1]+4,17),a.puff===true?c1:a.puff,2.5);p(`M${S[0]-9} ${S[1]-6}l3 20M${S[0]-1} ${S[1]-8}l1 22M${S[0]+7} ${S[1]-6}l-2 20`,'none',1.5);}
  if(!(wide||A.under))drawHand();
 };
 if(a.shadow!==0&&!rot)o.push(`<ellipse cx="${n(a.x+f*8*k)}" cy="${n(a.y)}" rx="${n((a.pose==='kneel'?120:85)*k)}" ry="${n(11*k)}" fill="${ink}" opacity=".4"/>`);
 o.push(`<g transform="translate(${n(a.x)} ${n(a.y)}) rotate(${rot}) scale(${n(f*k*1000)/1000} ${n(k*1000)/1000}) translate(-100 ${n(-398+D)})">`);
 const tor=fn=>group(`rotate(${lean} ${piv[0]} ${piv[1]})`,fn);
 const kneel=a.pose==='kneel',sit=a.pose==='sit';
 tor(()=>{ if(a.wings)a.wings();
  if(a.cape){const c=a.cape,e=Math.min(240,G-6);p(`M88 82C64 92 56 130 50 170C46 200 40 ${e-20} 34 ${e}C60 ${e+12} 90 ${e+10} 108 ${e-4}L112 90Z`,c,2.9);p(`M34 ${e}C60 ${e+12} 90 ${e+10} 108 ${e-4}L108 ${e-13}C88 ${e} 60 ${e+2} 37 ${e-9}Z`,tr,1.6);p(`M80 96C68 130 62 180 52 ${e-6}M88 100C80 140 76 190 70 ${e-2}M66 130l-7 4M64 142l-7 4M62 154l-7 4M60 166l-7 4M58 178l-7 4M56 190l-7 4M78 150l-7 4M76 164l-7 4M75 178l-7 4M73 192l-7 4`,'none',1.6);}
  if(a.hairLong){p(`M84 24C64 50 66 90 60 130C58 160 52 176 56 196C70 190 90 180 96 150C102 120 104 90 104 60Z`,a.hair,2.4);p('M80 40C72 80 72 130 62 186M88 50C82 90 84 140 70 184M94 60C92 100 92 140 82 172','none',1.5);}
  arm(a.armB,true);if(a.sash)a.sash();});
 // ---- lower body
 if(man){
  const hose=a.hose||[c2,c2],boot=a.boot||dkwood;
  const dl=kneel?[[[90,292],[14,290]],[[196,214],[190,287]]]:sit?[[[176,214],[172,291]],[[190,212],[200,291]]]:null;
  const lg=(hip,Lg,col,df)=>{let kn,an;if(Array.isArray(Lg&&Lg[0])){[kn,an]=Lg;}else{const tg=Lg||df,dd=Math.hypot(tg[0]-hip[0],tg[1]-hip[1]),ll=Math.min(96,dd/2*1.004);const r=ik(hip,tg,ll,ll,'fwd');kn=r.e;an=r.h;}
   const d=limbPath([hip,kn,an],[17,12.5,8]);
   const ft=kneel&&an[0]<60?70:(a.foot||0);
   group(`translate(${n(an[0])} ${n(an[1])}) rotate(${ft})`,()=>p('M-10 -10L9 -10C12 -2 26 2 31 7C32 11 28 12 20 12L-9 12C-12 6 -12 -4 -10 -10Z',boot,2.4));
   p(d,col,5);p(d,col,0);let t='';for(const [A0,B0,r0,r1] of [[hip,kn,17,12.5],[kn,an,12.5,8]]){const l=Math.hypot(B0[0]-A0[0],B0[1]-A0[1]),ux=(B0[0]-A0[0])/l,uy=(B0[1]-A0[1])/l;let nx=-uy,ny=ux;if(nx>0){nx=-nx;ny=-ny;}for(let s=12;s<l-4;s+=8){const r=r0+(r1-r0)*s/l;t+=line([[A0[0]+ux*s+nx*r,A0[1]+uy*s+ny*r],[A0[0]+ux*(s+2)+nx*r*.2,A0[1]+uy*(s+2)+ny*r*.2]]);}}p(t,'none',1.3);};
  lg([100,208],a.legB||(dl&&dl[0]),hose[1],[80,384]);lg([110,208],a.legF||(dl&&dl[1]),hose[0],[122,384]);
 } else {
  const hb=a.hemB??(a.train?-34:40),hf=a.hemF??156,rb=a.garb!=='gown';let d,fo='',hem;
  if(kneel){d=`M80 132C66 180 50 220 0 ${G-22}C-24 ${G-12} -44 ${G-6} -52 ${G}C20 ${G+5} 100 ${G+4} 160 ${G}C160 ${G-40} 146 190 122 132Z`;fo=`M88 138C76 200 50 250 6 ${G-6}M95 140C90 210 74 260 50 ${G-4}M102 142C104 210 100 260 92 ${G-4}M109 142C118 200 124 250 124 ${G-5}M70 190l-10 8M64 204l-11 8M57 218l-12 8M48 232l-12 8M36 246l-12 8M84 220l-9 8M80 234l-10 8M74 248l-10 8`;hem=`M-52 ${G}C20 ${G+5} 100 ${G+4} 160 ${G}L159 ${G-10}C100 ${G-6} 20 ${G-5} -30 ${G-10}Z`;}
  else if(sit){d=`M80 132C70 160 66 190 66 226L110 240C112 270 108 ${G-20} 104 ${G}C140 ${G+4} 190 ${G+4} 226 ${G}C224 270 220 236 208 214C190 188 140 190 122 132Z`;fo=`M112 160C130 200 170 206 190 222C200 240 200 270 202 ${G-6}M104 170C120 214 150 220 168 236C176 256 174 280 172 ${G-6}M130 238C140 260 138 280 136 ${G-6}M74 170l12 8M71 184l14 8M69 198l14 8M68 212l14 8M112 250l12 5M112 264l12 5M110 278l12 5`;hem=`M104 ${G}C140 ${G+4} 190 ${G+4} 226 ${G}L226 ${G-10}C190 ${G-6} 140 ${G-6} 106 ${G-10}Z`;}
  else{d=`M${rb?79:83} 132C70 190 ${hb+22} 270 ${hb+8} ${G-60}C${hb+2} ${G-24} ${hb} ${G-10} ${hb} ${G-4}C${hb+40} ${G+3} 110 ${G+3} ${hf} ${G}C${hf+2} ${G-40} ${rb?148:142} 220 ${rb?125:121} 132Z`;
   const wv=(x0,x1,b=0)=>`M${x0} 140C${x0-4+b} 210 ${n((x0*.35+x1*.65))} 300 ${x1} ${G-10}`;const sp=hf-hb;fo=wv(89,hb+sp*.16)+wv(94,hb+sp*.3)+wv(99,hb+sp*.44)+wv(105,hb+sp*.58)+(a.panel?'':wv(111,hb+sp*.74)+wv(117,hb+sp*.88));
   for(let y=165;y<G-30;y+=k>.8?11:15){const t=(y-132)/(G-132),xb=80+(hb-80)*Math.pow(t,1.25);fo+=`M${n(xb+13+t*8)} ${y}l${n(-8-t*6)} ${n(4+t*4)}`;if(y>230)fo+=`M${n(xb+(hf-xb)*.52)} ${y}l${n(-7-t*4)} 5`;}
   hem=`M${hb} ${G-4}C${hb+40} ${G+3} 110 ${G+3} ${hf} ${G}L${hf} ${G-12}C110 ${G-9} ${hb+40} ${G-9} ${hb+2} ${G-16}Z`;}
  p(d,c1,3);
  if(a.panel&&!kneel&&!sit){p(`M112 132C124 210 ${hf-24} 320 ${hf-26} ${G+1}L${hf} ${G}C${hf+2} ${G-40} 142 220 121 132Z`,a.panel,2.1);let g='';for(let y=172;y<G-24;y+=34){const t=(y-132)/(G-132),x=117+t*(hf-130);g+=`M${n(x)} ${y-6}l5 6-5 6-5-6Z`;}p(g,tr,1.2);p(`M108 134C118 210 ${hf-34} 320 ${hf-35} ${G}L${hf-25} ${G}C${hf-24} 320 122 210 112 132Z`,tr,1.5);}
  p(fo,'none',1.9);if(a.hem!==0)p(hem,tr,1.6);
  if(a.fur&&!kneel&&!sit){p(`M116 134C130 210 138 320 138 ${G+1}L152 ${G}C152 320 140 210 126 134Z`,a.fur,1.8);let g='';for(let y=150;y<G-8;y+=16){const t=(y-132)/(G-132);g+=`M${n(122+t*20)} ${y}l3 6`;}p(g,'none',2);}
  if(a.apron&&!kneel){p(sit?`M100 134C112 200 170 206 188 226C196 250 194 270 192 ${G-24}L120 ${G-24}C124 260 124 244 116 238L96 200Z`:`M98 134C98 220 90 300 88 ${G-40}L146 ${G-40}C146 300 134 210 122 134Z`,a.apron,2);p(sit?`M116 180C140 214 160 214 172 236`:`M106 150C106 230 102 300 102 ${G-50}M116 150C122 230 126 300 128 ${G-50}`,'none',1.4);}
 }
 // ---- torso, head, near arm
 tor(()=>{
  if(man){
   p(`M86 82C96 76 110 76 118 82C130 98 132 124 124 152C130 170 136 192 138 ${sit?208:214}C120 222 98 222 82 214C82 192 86 170 90 152C82 126 80 100 86 82Z`,c1,2.8);
   p('M90 150C102 156 116 156 125 150L126 159C114 165 100 165 88 159Z',a.belt||dkwood,1.8);
   p('M96 164C92 182 90 200 90 216M104 165C102 184 102 202 102 219M112 165C114 184 116 202 116 218M120 162C124 180 128 198 129 214M90 92l12 5M88 102l13 5M88 112l13 5M89 122l12 5M90 132l11 5M92 142l10 4','none',1.7);
   let b='';for(const y of [92,102,112,122,132,142])b+=`M${n(117.5+4*Math.sin((y-80)/22))} ${y}h.1`;p(b,'none',4.2);
   if(a.sword){p('M112 200L128 182M110 186L126 204','none',5);cp('M112 200L128 182M110 186L126 204',gold,2.2);}
  } else if(a.garb==='gown'){
   p('M82 84C90 76 108 76 116 82C123 96 124 114 120 134L84 134C78 116 76 98 82 84Z',c1,2.8);
   if(!a.high){p('M96 78L98 92C104 96 112 94 116 88L112 78Z',sk,1.6);p('M95 78L97 94C104 99 113 97 118 90','none',2.6);}
   p('M83 128H121V136H83Z',a.belt||tr,2);p('M86 98l-6 4M86 106l-7 4M87 114l-6 4M88 121l-6 3','none',1.4);
  } else {
   p('M84 80C94 74 112 74 122 82C132 98 131 118 127 137L78 137C72 116 74 96 84 80Z',c1,2.8);p('M88 96l-9 5M88 105l-10 5M88 114l-10 5M89 123l-9 5M106 90C112 104 114 120 113 134','none',1.6);
   if(a.fur)p('M108 78C118 92 122 114 120 136L130 135C132 114 128 92 118 78Z',a.fur,1.8);
   if(a.rope){p('M78 130C92 137 114 137 128 130L128 137C114 144 92 144 78 137Z',cream,1.7);p('M112 138C116 170 110 200 114 234M118 138C122 164 119 180 122 206','none',4.6);cp('M112 138C116 170 110 200 114 234M118 138C122 164 119 180 122 206',cream,2.4);p(circ(112.6,176,4)+circ(112.6,206,4),cream,1.4);}
   else p('M78 130C92 136 114 136 128 130L128 138C114 143 92 143 78 138Z',a.belt||dkwood,1.7);
  }
  if(a.torso)a.torso(p);
  group(`rotate(${a.tilt||0} 102 66)`,()=>{}); 
  p('M98 48L96 80C102 88 110 86 113 80L112 58Z',sk,2);p('M98 62l7 4M97 68l7 4M97 74l6 3','none',1.1);
  if(man||a.garb==='robe')p('M92 77C100 71 112 72 118 78L117 86C108 82 98 82 91 86Z',a.collar||'#f3ead4',2);
  if(a.garb==='habit'){p('M78 86C82 72 92 68 98 72C104 82 114 84 122 80C126 90 114 100 102 100C90 100 80 96 78 86Z',c1,2.4);p('M84 88C94 94 108 94 118 88','none',1.5);}
  head(a,p,cp,sk);
  arm(a.armF,false);
 });
 o.push('</g>');
 out.head=toW([106,34]);out.top=toW([100,-6]);out.pt=(x,y)=>toW([x,y]);return out;
}
function head(a,p,cp,sk){
 const hc=a.hair||'#5a3520',tr=a.trim||gold;
 group(`rotate(${a.tilt||0} 102 66)`,()=>{
  if(a.hs==='braid'){p('M80 44C70 60 70 90 74 120C75 140 72 156 76 172C84 160 86 140 84 120C82 96 84 70 92 52Z',hc,2.2);p('M73 66l11 8M84 66l-13 14M72 86l11 8M83 86l-11 14M73 106l11 8M84 106l-10 14M75 126l10 7M85 126l-10 12M75 146l9 4M83 146l-8 10','none',1.5);}
  if(a.hs==='veil')p('M84 6C62 20 66 60 58 100C74 112 100 108 112 92C106 80 100 70 102 50Z',a.veil||'#f3ead4',2.4);
  p(FACE,sk,2.2);
  // cheek hatching, features
  p('M106 50l-4-4M109 52l-6-7M106 45l-4-4','none',.9,'opacity=".7"');
  if(a.eyes==='closed')p('M112 32Q116 36 119 33M111 27Q115 25 119 27M118 48Q116 48 115 47M121 41Q119 42 118 40','none',1.6);
  else p('M111.500 32Q116 28.500 119 32Q116 33.800 111.500 32M'+(a.eyes==='sad'?'111 28.500Q115 25 119 24.500':a.eyes==='angry'?'111 24.500Q115 25.500 119.500 28':'111 27Q115 24 119 26')+'M118 48Q116 48 115 47M121 41Q119 42 118 40','none',1.5);
  if(a.eyes!=='closed')o.push(`<circle cx="116.3" cy="31.4" r="1.7" fill="${ink}"/>`);
  if(a.mouth==='open')p('M122 46L115.500 48.500L121.500 52Z','#6a1f1a',1.1);else p('M117 48.300L122.500 47.600','none',1.8);
  if(a.old)p('M113 18l5 0M112 22l6 0M108 33l-4 2M108 36l-3 3M112 41C110 44 110 47 111 50','none',1);
  if(a.tear)p('M115 35q-3 6 0 7q3-1 0-7Z','#bcd6dc',1);
  const bd=a.beard;
  if(bd){const c=bd.c;if(bd.k==='long'){p('M103 42C106 46 110 45 114 46L122 44C124 45 124 47 122 48C126 54 126 72 120 88C116 98 108 92 104 80C98 68 98 52 103 42Z',c,2);p('M108 52C108 66 110 78 114 88M114 54C116 66 118 74 118 84M103 54C103 62 105 70 107 78M116 48L122 47','none',1.3);}
   else if(bd.k==='short'){p('M102 42C106 46 110 45 114 45L122 44C124 45 124 47 122 48C125 54 124 64 116 67C108 68 102 62 100 54Z',c,1.9);p('M106 50l3 11M111 52l3 11M116 53l2 9M116 48L122 47','none',1.2);}
   else p('M115 45L123 43.500L122 46ZM114 57C118 54 122 54 122 56C123 64 121 69 118 71C115 67 113 62 114 57Z',c,1.4);}
  // hair
  if(a.hs==='braid'||a.hs==='loose'){p('M116 17C108 2 84 2 77 18C70 34 78 54 94 56C100 52 100 42 101 36C104 28 112 24 116 17Z',hc,2.4);p('M110 14C98 10 86 16 82 28M108 19C98 18 90 24 88 38M103 25C97 28 95 36 94 46M80 40C84 46 88 50 94 51','none',1.5);
   if(a.hs==='braid'){p('M113 10C100 16 88 32 86 54','none',4.6);let c='';for(const [x,y] of [[111,11],[104,15.5],[98,21],[93,28],[89.5,36],[87,45]])c+=circ(x,y,2.6);p(c,paper,1);}}
  else if(a.hs==='caul'){p('M116 16C108 0 84 0 74 16C64 34 72 56 90 58C100 54 100 42 101 36C104 28 112 24 116 16Z',a.veil||gold,2.4);p('M80 12l18 40M72 26l22 28M92 5l10 24M100 12L74 38M108 12L78 50M100 34L86 56','none',1.2);p('M116 16C104 16 98 30 98 50','none',5);cp('M116 16C104 16 98 30 98 50',paper,2.6);p('M76 40C66 60 64 90 60 118C72 122 82 118 88 108C88 90 88 70 92 56Z','#f3ead4',2);p('M76 60C74 80 72 98 70 114M83 60C82 80 81 96 80 112','none',1.2);}
  else if(a.hs==='veil'){p('M118 16C108 -2 82 -2 76 16C70 36 78 58 94 66C100 70 108 68 112 64C104 60 100 52 101 38C104 28 112 26 118 16Z',a.veil||'#f3ead4',2.4);p('M110 10C98 8 86 18 84 36M106 18C96 22 92 36 96 56M82 50C88 60 96 64 104 66','none',1.4);}
  else if(a.hs==='tonsure'){p('M112 20C110 24 104 26 102 36C101 44 98 52 92 54C80 50 76 36 80 22C88 26 102 26 112 20Z',hc,2);p('M86 28l2 18M92 29l1 18M98 28l-1 12M82 30l3 14','none',1.3);p('M80 22C84 6 108 4 116 18C108 26 90 27 80 22Z',sk,2);}
  else if(a.hs==='bald'){p('M108 30C104 36 102 48 96 56C82 54 76 40 78 28C84 34 92 34 96 30C100 28 104 28 108 30Z',hc,2);p('M78 28C78 6 106 0 118 18C112 28 90 34 78 28Z',sk,2);}
  else {const lg=a.hs==='bob'||a.hs==='long';p(a.hs==='long'?'M116 16C104 0 84 4 78 20C70 40 74 62 72 84C86 90 98 84 100 70C104 58 101 48 102 40C104 28 112 24 116 16Z':lg?'M116 16C104 0 84 4 78 20C72 38 68 58 74 68C88 74 102 66 103 52C101 46 102 42 102 38C104 28 112 24 116 16Z':'M118 17C108 0 84 2 78 20C74 36 78 50 92 55C99 52 100 44 101 37C104 28 112 25 118 17Z',hc,2.3);
   cp('M106 10C94 16 90 30 92 46M96 10C84 20 82 34 84 50M110 16C100 20 97 28 96 40','#000',1.2,'opacity=".45"');}
  // hats
  const ht=a.hat;
  if(ht==='cap'||ht==='feather'){p('M74 26C68 8 86 -8 106 -2C122 2 126 12 122 20C106 14 90 18 74 26Z',a.hatc||blue,2.6);p('M72 28C88 16 108 12 124 19L123 25C108 19 90 23 74 34Z',tr,2);if(ht==='feather'){p('M84 14C70 0 48 -8 28 4C40 4 40 8 46 10C50 12 52 16 60 16C66 20 74 22 82 22Z',a.plume||paper,2);p('M82 18C68 8 50 2 34 4M66 9l-4-7M56 5l-5-5M70 13l-6 5M58 7l-6 6','none',1.3);}}
  if(ht==='berretto'){p('M76 24C70 2 78 -9 100 -9C122 -9 125 4 120 18C106 12 90 16 76 24Z',a.hatc||red,2.5);p('M73 28C88 16 108 12 123 18L123 26C108 20 90 24 75 35Z',a.hatc||red,2.2);p('M82 0C80 6 80 12 82 18M90 -4C88 2 88 8 90 14','none',1.5);}
  if(ht==='crown'){p('M74 26L68 -6L82 6L90 -12L100 4L114 -10L116 6L126 -2L122 20C106 12 90 16 74 26Z',gold,2.3);p('M74 26C90 16 106 12 122 20L122 27C106 19 90 22 76 33Z',a.hatc||red,1.8);p(circ(90,-14,3)+circ(114,-12,3)+circ(68,-8,3)+circ(126,-4,3),paper,1.2);}
  if(ht==='hood')p('M118 14C104 -10 76 -4 70 22C64 46 72 70 84 84C96 90 108 86 110 80C98 70 98 48 102 36C106 26 114 24 118 14Z',a.hatc||a.c1,2.5);
  if(a.mask)p('M106 26C112 24 118 26 120.500 31C122 34 119 36 116 36C110 38 106 34 104 32Z',a.mask===true?ink:a.mask,1.4),p('M112 31.500Q116 28.500 118.500 31.500Q115 34 112 31.500Z',paper,.8);
 });
}
// ---- cast: fixed costumes for the whole set
const cast={
 juliet:{garb:'gown',c1:red,c3:cream,trim:gold,panel:cream,puff:red,hs:'braid',hair:'#b9773a'},
 julietNight:{garb:'gown',c1:'#efe3c8',c3:'#efe3c8',trim:gold,hs:'loose',hairLong:1,hair:'#b9773a',belt:red},
 romeo:{garb:'doublet',c1:blue2,c2:'#ead2a4',hose:['#ead2a4','#8fa3ad'],cape:blue,trim:gold,hs:'bob',hair:'#5a3520',hat:'feather',hatc:blue,sword:1},
 mercutio:{garb:'doublet',c1:'#d49a35',hose:['#6f8f5c','#d9b56a'],cape:'#5f7d4c',trim:cream,hs:'curl',hair:'#7a4a22',hat:'feather',hatc:'#5f7d4c',plume:red,sword:1,beard:{k:'goatee',c:'#7a4a22'}},
 benvolio:{garb:'doublet',c1:'#6fa0a4',hose:['#dcd2b4','#dcd2b4'],trim:cream,hs:'bob',hair:'#8a5a2a',hat:'cap',hatc:'#3f6c70',sword:1},
 tybalt:{garb:'doublet',c1:'#7a2a22',hose:['#3a2a26','#a5322a'],trim:gold,cape:'#3a2a26',hs:'short',hair:'#1f1512',hat:'cap',hatc:'#3a2a26',beard:{k:'goatee',c:'#1f1512'},eyes:'angry',sword:1},
 paris:{garb:'doublet',c1:'#8a5f86',hose:['#e4d8c4','#b89ab4'],cape:'#5d3f5e',trim:gold,hs:'bob',hair:'#c09048',hat:'cap',hatc:'#5d3f5e',sword:1},
 nurse:{garb:'gown',c1:'#8c6a48',c3:'#8c6a48',trim:'#6d4e33',cuff:'#f3ead4',high:1,apron:'#f3ead4',hs:'veil',old:1,hem:0,belt:'#6d4e33',hemB:34,hemF:166},
 ladyC:{garb:'gown',c1:'#7f2430',c3:'#7f2430',trim:gold,panel:gold,hs:'caul',train:1},
 ladyM:{garb:'gown',c1:'#2f4c6e',c3:'#2f4c6e',trim:gold,panel:'#c9d2cc',hs:'caul',veil:'#c9d2cc',train:1},
 capulet:{garb:'robe',c1:red,trim:gold,fur:'#f3ead4',sleeve:'wide',cuff:'#f3ead4',hs:'long',hair:'#d9d2c2',hat:'berretto',hatc:'#7a2a22',beard:{k:'long',c:'#e4ddce'},old:1},
 montague:{garb:'robe',c1:blue,trim:gold,fur:'#d9d2c2',sleeve:'wide',cuff:'#d9d2c2',hs:'long',hair:'#8f8a80',hat:'berretto',hatc:'#27425f',beard:{k:'short',c:'#9a958a'},old:1},
 prince:{garb:'robe',c1:'#6a4675',trim:gold,fur:'#f3ead4',sleeve:'wide',cuff:'#f3ead4',hs:'bob',hair:'#4a3020',hat:'crown',hatc:'#6a4675',beard:{k:'short',c:'#4a3020'}},
 friar:{garb:'habit',c1:'#8d7f68',sleeve:'wide',cuff:'#8d7f68',rope:1,hs:'tonsure',hair:'#e0d8c8',beard:{k:'long',c:'#e4ddce'},old:1,hem:0,hemB:46,hemF:152},
 john:{garb:'habit',c1:'#9b7c55',sleeve:'wide',cuff:'#9b7c55',rope:1,hs:'tonsure',hair:'#5a3a22',hem:0,hemB:46,hemF:152},
 servC:{garb:'doublet',c1:red,hose:['#f0dcb2','#7a2a22'],trim:cream,hs:'short',hair:'#3a2418',hat:'cap',hatc:'#7a2a22'},
 servM:{garb:'doublet',c1:blue2,hose:['#ead2a4','#27425f'],trim:cream,hs:'short',hair:'#3a2418',hat:'cap',hatc:'#27425f'},
 apoth:{garb:'robe',c1:'#a08a5c',trim:'#6d5a38',hs:'bald',hair:'#a39a88',beard:{k:'long',c:'#b5ac98'},old:1,skin:'#dcc09a',hem:0,sleeve:'thin',eyes:'sad',hemB:52,hemF:146,belt:'#5b4a30'},
 lady:{garb:'gown',c1:'#6f8f5c',c3:cream,trim:gold,panel:cream,hs:'caul',train:1},
 gent:{garb:'doublet',c1:'#b5793a',hose:['#dcd2b4','#8c6a48'],cape:'#7a4a2a',trim:gold,hs:'bob',hat:'cap',hatc:'#7a4a2a'}};
const who=(name,x,y,h,opt={})=>fig({...cast[name],x,y,h,...opt});

// ================= SKY, LAND =================
function sky(mode='day',y1=600){const g={day:['#7fa3b0','#e9dcb8'],night:['#22384f','#6f8d95'],dawn:['#5f8299','#f0b98a'],dusk:['#55708a','#dba27a'],grey:['#8d9595','#dcd3bd']}[mode];const id='s'+(++uid);
 o.push(`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g[0]}"/><stop offset="1" stop-color="${g[1]}"/></linearGradient><rect x="${L}" y="${T}" width="${R-L}" height="${y1-T}" fill="url(#${id})"/>`);
 let d='';for(let y=T+8;y<y1;y+=7+(y-T)*0.012){let x=L+rnd()*30;while(x<R){const len=60+rnd()*170;d+=`M${n(x)} ${n(y)}q${n(len/2)} ${n(rnd()*3-1.5)} ${n(len)} 0`;x+=len+14+rnd()*46;}}
 if(mode==='night')cpath(d,'#b9cdd0',.8,'opacity=".35"');else path(d,'none',.8,'opacity=".5"');}
function star(x,y,r,c=gold){let d='';for(let i=0;i<16;i++){const a=i*Math.PI/8-Math.PI/2,q=i%2?r*.36:r;d+=(i?'L':'M')+n(x+q*Math.cos(a))+' '+n(y+q*Math.sin(a));}path(d+'Z',c,r>12?1.6:.8);if(r>12)path(circ(x,y,r*.17),paper,1.1);}
function smallStars(k,y1,x0=L+20,x1=R-20){for(let i=0;i<k;i++)star(x0+rnd()*(x1-x0),T+16+rnd()*(y1-T-16),4+rnd()*4,'#f3e2a4');}
function moon(x,y,r){let d='';for(let i=0;i<20;i++){const a=i*Math.PI/10,q=r*(i%2?1.55:1.95);d+=line([[x+r*1.22*Math.cos(a),y+r*1.22*Math.sin(a)],[x+q*Math.cos(a),y+q*Math.sin(a)]]);}cpath(d,'#f3e2a4',2);path(circ(x,y,r),'#f3e2a4',2);
 at(x,y,r/40,()=>path('M-18 -8Q-11 -14 -5 -8M6 -8Q12 -14 19 -8M0 -6C-3 2 -5 6 1 8M-11 17Q0 24 12 16M-20 -14Q-12 -20 -5 -15M6 -15Q13 -20 20 -14M24 6l-6 5M26 12l-8 6M24 19l-8 5M18 25l-6 4','none',2));}
function sun(x,y,r){for(let i=0;i<24;i++){const a=i*15;at(x,y,r/40,()=>path(i%2?'M-5 -44L0 -72L5 -44Z':'M-6 -44C-10 -56 6 -60 0 -78C14 -62 2 -56 6 -44Z',gold,1.8),a);}path(circ(x,y,r),'#f3cf6a',2);at(x,y,r/40,()=>path('M-18 -8Q-11 -14 -5 -8M6 -8Q12 -14 19 -8M0 -6C-3 2 -5 6 1 8M-11 16Q0 24 12 16','none',2));}
function cloud(x,y,s,c=paper){at(x,y,s,()=>{path('M-70 14c-14-2-16-20 0-20c0-18 26-22 34-8c8-18 40-16 42 2c16-10 36 0 32 14c18-2 22 14 6 16Z',c,2);path('M-58 4c4-8 14-8 18-2M-28-8c8-8 20-6 22 4M14-4c8-6 18-2 18 6M-60 9h100M-40 5h60','none',1.1);});}
const cypress=(x,y,h,c=green)=>path(`M${x} ${y}c${-h*.2}-${h*.24}-${h*.15}-${h*.6} 0-${h}c${h*.15} ${h*.4} ${h*.2} ${h*.76} 0 ${h}Z`,c,1.2);
function hills(y,c=lgreen,c2='#b9c08e'){path(`M${L} ${y}C${L+140} ${y-70} ${L+260} ${y-60} ${L+380} ${y-10}C${L+520} ${y-90} ${L+700} ${y-80} ${L+820} ${y-14}C${L+920} ${y-60} ${L+1000} ${y-50} ${R} ${y-30}V${y+140}H${L}Z`,c2,1.5);path(`M${L} ${y+30}C${L+200} ${y-20} ${L+420} ${y-10} ${L+560} ${y+30}C${L+760} ${y-30} ${L+940} ${y} ${R} ${y+20}V${y+200}H${L}Z`,c,1.6);
 let d='';for(let i=0;i<26;i++){const x=L+20+rnd()*(R-L-120),yy=y-20+rnd()*60;d+=`M${n(x)} ${n(yy+20)}q30 -14 ${n(50+rnd()*40)} -2`;}path(d,'none',.8,'opacity=".6"');}
function grass(y,c='#8ea16c',flowers=60){path(`M${L} ${y}C${L+300} ${y-10} ${R-300} ${y+8} ${R} ${y}V${Bo}H${L}Z`,c,1.6);let d='';for(let i=0;i<230;i++){const t=Math.sqrt(rnd()),yy=y+8+t*(Bo-y),x=L+rnd()*(R-L),s=3+t*7;d+=`M${n(x)} ${n(yy)}l${n(-s*.4)} ${n(-s)}M${n(x+2)} ${n(yy)}v${n(-s*1.3)}M${n(x+4)} ${n(yy)}l${n(s*.4)} ${n(-s)}`;}path(d,'none',1,'opacity=".7"');
 for(let i=0;i<flowers;i++){const t=Math.sqrt(rnd()),yy=y+14+t*(Bo-y-20),x=L+12+rnd()*(R-L-24),s=.35+t*.75;flower(x,yy,s,[red,paper,gold,'#7f9fc0'][i%4]);}}
function flower(x,y,s,c){at(x,y,s,()=>{path('M0 18C1 10 0 4 0 0M0 14C-8 12 -10 6 -10 4C-4 5 0 9 0 14M0 16C8 14 9 9 10 6C4 7 1 11 0 16',green,1.4);let d='';for(let i=0;i<5;i++){const a=i*72*Math.PI/180-Math.PI/2;d+=circ(4.6*Math.cos(a),4.6*Math.sin(a),3.6);}path(d,c,1.1);path(circ(0,0,2.4),gold,.9);});}
function tree(x,y,h,{fruit=red,c=green,c2='#7f955c',w=.62,nl}={}){const r=h*w/2,cy=y-h+r*.95;path(`M${n(x-h*.035)} ${y}C${n(x-h*.02)} ${n(y-h*.2)} ${n(x-h*.03)} ${n(y-h*.3)} ${n(x-h*.09)} ${n(y-h*.5)}L${n(x-h*.02)} ${n(y-h*.44)}L${n(x+h*.02)} ${n(y-h*.52)}L${n(x+h*.04)} ${n(y-h*.42)}L${n(x+h*.1)} ${n(y-h*.5)}C${n(x+h*.04)} ${n(y-h*.3)} ${n(x+h*.03)} ${n(y-h*.2)} ${n(x+h*.05)} ${y}Z`,wood,1.8);
 let t='';for(let i=0;i<8;i++)t+=`M${n(x-h*.02+rnd()*h*.03)} ${n(y-i*h*.045)}l${n(h*.03)} ${n(-h*.02)}`;path(t,'none',1);
 let d='';const m=11;for(let i=0;i<m;i++){const a=i*2*Math.PI/m,rr=r*(.72);d+=circ(x+rr*Math.cos(a),cy+rr*.86*Math.sin(a),r*.34);}path(d,c,3.4);path(d+circ(x,cy,r*.8,r*.7),c,0);
 let lf='',lf2='';const N=nl||Math.round(70+h*.12);for(let i=0;i<N;i++){const a=i*2.39996,q=r*.96*Math.sqrt((i+.5)/N),lx=x+q*Math.cos(a),ly=cy+q*.88*Math.sin(a),s=h*.024+rnd()*h*.012,b=a+rnd();const c1=Math.cos(b)*s,s1=Math.sin(b)*s;const e=`M${n(lx-c1)} ${n(ly-s1)}Q${n(lx-s1*.8)} ${n(ly+c1*.8)} ${n(lx+c1)} ${n(ly+s1)}Q${n(lx+s1*.8)} ${n(ly-c1*.8)} ${n(lx-c1)} ${n(ly-s1)}Z`;if(i%3)lf+=e;else lf2+=e;}
 path(lf,c2,.9);path(lf2,'#a9b878',.9);
 if(fruit){let g='',m2='';for(let i=0;i<13;i++){const a=i*2.4+.6,q=r*.85*Math.sqrt((i+.7)/13),fx=x+q*Math.cos(a),fy=cy+q*.85*Math.sin(a),s=h*.021;g+=circ(fx,fy,s)+poly([[fx-s*.5,fy-s*.8],[fx-s*.6,fy-s*1.7],[fx,fy-s*1.2],[fx+s*.6,fy-s*1.7],[fx+s*.5,fy-s*.8]]);}path(g,fruit,1.3);}}
const veilNight=(op=.25,c='#1c3350')=>o.push(`<rect x="${L}" y="${T}" width="${R-L}" height="${Bo-T}" fill="${c}" opacity="${op}"/>`);
const glow=(x,y,r,op=.55)=>{const id='g'+(++uid);o.push(`<radialGradient id="${id}"><stop offset="0" stop-color="#f7dc8a" stop-opacity="${op}"/><stop offset="1" stop-color="#f7dc8a" stop-opacity="0"/></radialGradient><circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="url(#${id})"/>`);};
function bricks(x0,y0,x1,y1,rh=16,bw=36,op=.65){let b='';for(let y=y0+rh,i=0;y<y1;y+=rh,i++)b+=`M${n(x0)} ${n(y)}H${n(x1)}`;for(let y=y0,i=0;y<y1;y+=rh,i++)for(let x=x0+(i%2)*bw/2+4;x<x1;x+=bw)if(rnd()>.3)b+=`M${n(x)} ${n(y)}v${n(Math.min(rh,y1-y))}`;path(b,'none',.8,`opacity="${op}"`);}

// ================= PERSPECTIVE SETTINGS =================
let cam={HY:505,F:900,EYE:2.6,CX:600};
const P=(X,Y,Z)=>[n(cam.CX+cam.F*X/Z),n(cam.HY-cam.F*(Y-cam.EYE)/Z)];
const setCam=c=>{cam={HY:505,F:900,EYE:2.6,CX:600,...c};};
function pavement(hw,Z0,Z1,{c1='#c98f68',c2='#e6d2a6',s=1.75}={}){path(poly([P(-hw*3,0,Z1),P(hw*3,0,Z1),P(hw*3,0,Z0),P(-hw*3,0,Z0)]),c2,0);const nx=Math.ceil(hw/s);let zi=0;for(let z=Z0;z<Z1;z+=s*1.15,zi++)for(let xi=-nx;xi<nx;xi++){const x=xi*s,zz=Math.min(z+s*1.15,Z1);const d=poly([P(x,0,z),P(x+s,0,z),P(x+s,0,zz),P(x,0,zz)]);if((zi+xi)&1){path(d,c1,1);if(z<Z1*.6){let h='';for(let k=1;k<7;k++){const q=z+k*(zz-z)/7;h+=line([P(x,0,q),P(x+s,0,q)]);}path(h,'none',.55,'opacity=".6"');}}else path(d,'none',1);}}
const PC={wall:'#c8694a',trim:'#f0dcb2',reveal:'#dba27a',accent:red,soffit:'#8a4a30'},PM={wall:'#a9b3a8',trim:'#ecdcb6',reveal:'#cbbf9f',accent:blue,soffit:'#6d6a58',shade:1},PO={wall:'#d9b57c',trim:'#f0e0bc',reveal:'#cda56c',accent:'#6f8f5c',soffit:'#8a6a40'};
const archPts=(f,zc,w,y0,sp)=>{const a=[f(zc-w,y0),f(zc-w,sp)];for(let t=1;t<16;t++){const g=Math.PI-t*Math.PI/16;a.push(f(zc+w*Math.cos(g),sp+w*Math.sin(g)));}a.push(f(zc+w,sp),f(zc+w,y0));return a;};
function palace(s,c,{X0=7,Z0=8,Z1=40,HT=8.6,start=10.6}={}){const X=X0*s,bay=4,Q=(y0,y1,x=X)=>poly([P(x,y0,Z0),P(x,y0,Z1),P(x,y1,Z1),P(x,y1,Z0)]);
 path(Q(0,HT),c.wall,2);let d='';for(let y=.55;y<4.2;y+=.55)d+=line([P(X,y,Z0),P(X,y,Z1)]);for(let r=0,y=0;y<4.1;y+=.55,r++)for(let z=Z0+.4+(r%2)*.6;z<Z1*.85;z+=1.2)d+=line([P(X,y,z),P(X,y+.55,z)]);path(d,'none',.8,'opacity=".75"');
 d='';if(c.shade){for(let y=.14;y<HT;y+=.16)d+=line([P(X,y,Z0),P(X,y,Z1)]);}else for(let y=7;y<7.9;y+=.13)d+=line([P(X,y,Z0),P(X,y,Z1)]);path(d,'none',.6,'opacity=".55"');
 const A=(zc,w,y0,sp,x=X)=>archPts((z,y)=>P(x,y,z),zc,w,y0,sp);
 for(let i=Math.floor((Z1-start-1.6)/bay);i>=0;i--){const zc=start+i*bay;path(poly(A(zc,1.55,0,2.3)),c.trim,1.5);const op=A(zc,1.25,0,2.3);path(poly(op),ink,1.5);const bk=A(zc,1.25,0,2.3,X+s*.8);clip(poly(op),()=>path(poly(op.slice(9).concat(bk.slice(9).reverse())),c.reveal,1.1));path(poly(op),'none',1.8);
  path(line([P(X,2.3,zc-1.7),P(X,2.3,zc-1.2)])+line([P(X,2.3,zc+1.2),P(X,2.3,zc+1.7)]),'none',2.6);path(poly(A(zc,1.12,4.95,6.2)),c.trim,1.4);for(const dz of [-.48,.48])path(poly(A(zc+dz,.4,5.05,6)),ink,1);path(poly([P(X,4.8,zc-1.3),P(X,4.8,zc+1.3),P(X,4.98,zc+1.3),P(X,4.98,zc-1.3)]),c.trim,1.3);const e=P(X,6.75,zc),r=.17*cam.F/zc;path(circ(e[0],e[1],r*.7,r),c.accent,1);}
 const box=(y0,y1,q)=>{path(poly([P(X-s*q,y0,Z0),P(X-s*q,y0,Z1),P(X,y0,Z1),P(X,y0,Z0)]),c.soffit,1.2);path(Q(y0,y1,X-s*q),c.trim,1.5);};box(4.25,4.55,.15);box(HT-.65,HT-.35,.35);box(HT-.35,HT+.05,.6);let dn='';for(let z=Z0+1;z<Z1-2;z+=.5)dn+=line([P(X-s*.35,HT-.65,z),P(X-s*.35,HT-.35,z)]);path(dn,'none',1.4);}
function cityWall(Z1=40,{hw=7,gate=1}={}){const y0=P(0,0,Z1)[1],y1=P(0,5,Z1)[1],x0=P(-hw,0,Z1)[0]-12,x1=P(hw,0,Z1)[0]+12;let d=`M${x0} ${y0}V${y1}`;for(let x=x0;x<x1;x+=17)d+=`H${n(x+2)}V${n(y1-13)}L${n(x+6.5)} ${n(y1-7)}L${n(x+11)} ${n(y1-13)}V${y1}`;path(d+`H${x1}V${y0}Z`,'#d8a878',1.5);bricks(x0,y1,x1,y0,7,16,.6);
 if(gate){const c=cam.CX;path(`M${c-40} ${y0}V${y1-14}H${c+40}V${y0}Z`,'#ead2a4',1.7);path(`M${c-46} ${y1-14}H${c+46}V${y1-21}H${c-46}ZM${c-40} ${y1-21}L${c} ${y1-40}L${c+40} ${y1-21}Z`,'#ead2a4',1.5);path(`M${c-23} ${y0}V${y0-46}a23 23 0 0 1 46 0V${y0}Z`,'#c9d6c4',1.8);path(`M${c-23} ${y0}V${y0-46}a23 23 0 0 1 23-23q-14 8-14 24V${y0}Z`,ink,0);}}
function tower(x,y,h,c='#cf8f63'){const w=h*.17;path(rect(x-w/2,y-h*.72,w,h*.72),c,1.6);path(rect(x-w*.62,y-h*.76,w*1.24,h*.05)+rect(x-w*.42,y-h*.88,w*.84,h*.13)+poly([[x-w*.5,y-h*.88],[x,y-h],[x+w*.5,y-h*.88]]),'#d9a273',1.5);path(rect(x-w*.28,y-h*.86,w*.2,h*.08)+rect(x+w*.08,y-h*.86,w*.2,h*.08),ink,0);hl(x-w/2,x+w/2,y-h*.7,y,9,.8,.8);hl(x+w*.18,x+w/2,y-h*.7,y,4.5,.8,.8);}
function church(x,y,w,c='#e6cfa0'){const h=w*1.05;path(poly([[x-w/2,y],[x-w/2,y-h*.62],[x-w*.22,y-h*.72],[x-w*.22,y-h*.84],[x,y-h],[x+w*.22,y-h*.84],[x+w*.22,y-h*.72],[x+w/2,y-h*.62],[x+w/2,y]]),c,1.8);hl(x-w/2,x+w/2,y-h*.58,y,h*.07,.7,.5);const r=w*.12,cy=y-h*.68;path(circ(x,cy,r),'#8fb0b5',1.8);let d='';for(let i=0;i<8;i++){const a=i*Math.PI/4;d+=line([[x,cy],[x+r*Math.cos(a),cy+r*Math.sin(a)]]);}path(d+circ(x,cy,r*.35),'none',1.3);path(archP(x,y,w*.27,h*.36),'#b9583c',1.6);path(archP(x,y,w*.17,h*.29),ink,1);path(`M${x} ${y-h}v${-h*.09}M${x-w*.03} ${y-h*1.05}h${w*.06}`,'none',2.2);for(const s of [-1,1])path(`M${x+s*w*.35-w*.03} ${y-h*.3}v${-h*.12}a${w*.03} ${w*.03} 0 0 1 ${w*.06} 0v${h*.12}Z`,ink,1);}
// upright arched opening in flat pixels
const archP=(x,yb,w,h)=>`M${n(x-w/2)} ${n(yb)}V${n(yb-h+w/2)}A${n(w/2)} ${n(w/2)} 0 0 1 ${n(x+w/2)} ${n(yb-h+w/2)}V${n(yb)}Z`;
function room({hw=5,ht=6.2,Zb=16,wall='#d9b57c',side='#cda56c',floor=['#c98f68','#e6d2a6'],ceil='#8a5a38',tile=1.25,Z0=5,frieze=red}={}){
 path(rect(L,T,R-L,Bo-T),side,0);
 pavement(hw,Z0,Zb,{c1:floor[0],c2:floor[1],s:tile});
 for(const s of [-1,1]){path(poly([P(s*hw,0,Z0),P(s*hw,0,Zb),P(s*hw,ht,Zb),P(s*hw,ht,Z0-2)]),side,1.8);let d='';for(let y=.12;y<ht;y+=s>0?.15:.45)d+=line([P(s*hw,y,Z0),P(s*hw,y,Zb)]);path(d,'none',.6,'opacity=".45"');if(frieze)path(poly([P(s*hw,ht-.8,Z0-2),P(s*hw,ht-.8,Zb),P(s*hw,ht-.35,Zb),P(s*hw,ht-.35,Z0-2)]),frieze,1.4);}
 path(poly([P(-hw,ht,Z0-3),P(-hw,ht,Zb),P(hw,ht,Zb),P(hw,ht,Z0-3)]),ceil,1.8);for(let z=Zb-1;z>Z0-2;z-=1.6){path(poly([P(-hw,ht,z),P(hw,ht,z),P(hw,ht-.25,z),P(-hw,ht-.25,z)]),'#a87448',1.3);let d='';}let d='';for(let x=-hw;x<=hw;x+=.8)d+=line([P(x,ht,Z0-3),P(x,ht,Zb)]);path(d,'none',.8,'opacity=".6"');
 const a=P(-hw,ht,Zb),b=P(hw,0,Zb);path(rect(a[0],a[1],b[0]-a[0],b[1]-a[1]),wall,2);const bh=b[1]-a[1];if(frieze){const y=P(0,ht-.35,Zb)[1],y2=P(0,ht-.8,Zb)[1];path(rect(a[0],y,b[0]-a[0],y2-y),frieze,1.4);let g='';for(let x=a[0]+16;x<b[0]-8;x+=26)g+=`M${n(x)} ${n(y+3)}l6 ${n((y2-y)/2-3)}-6 ${n((y2-y)/2-3)}-6 ${n(-(y2-y)/2+3)}Z`;path(g,gold,1);}
 path(rect(a[0],b[1]-10,b[0]-a[0],10),'#a87448',1.2);return {x0:a[0],y0:a[1],x1:b[0],y1:b[1]};}
function win(x,yb,w,h,view,{twin=1,frame=cream}={}){path(archP(x,yb+w*.06,w*1.24,h+w*.18),frame,1.8);clip(archP(x,yb,w,h),view);path(archP(x,yb,w,h),'none',2);if(twin){path(rect(x-w*.035,yb-h+w*.1,w*.07,h-w*.1),frame,1.3);path(`M${x-w/2} ${yb-h+w/2}H${x+w/2}`,'none',2);}path(rect(x-w*.72,yb,w*1.44,w*.1),frame,1.6);}
function viewDay(x,yb,w,h){path(rect(x-w,yb-h,w*2,h),'#a9c3c4',0);hl(x-w,x+w,yb-h,yb-h*.4,6,.6,.5);path(`M${x-w} ${yb-h*.3}Q${x-w*.3} ${yb-h*.52} ${x+w*.1} ${yb-h*.3}T${x+w} ${yb-h*.36}V${yb}H${x-w}Z`,lgreen,1.3);cypress(x-w*.28,yb-h*.12,h*.3);cypress(x+w*.24,yb-h*.1,h*.36);}
function viewNight(x,yb,w,h,m=1){path(rect(x-w,yb-h,w*2,h),'#2b4560',0);if(m){path(circ(x+w*.2,yb-h*.68,w*.13),'#f3e2a4',1.2);path(circ(x+w*.27,yb-h*.71,w*.11),'#2b4560',0);}for(let i=0;i<7;i++)star(x-w*.45+rnd()*w*.9,yb-h*.95+rnd()*h*.6,3,'#f3e2a4');path(`M${x-w} ${yb-h*.24}Q${x} ${yb-h*.4} ${x+w} ${yb-h*.2}V${yb}H${x-w}Z`,'#3f5a4a',1.2);}
function door(x,yb,w,h,open){path(archP(x,yb,w*1.22,h+w*.12),cream,1.8);path(archP(x,yb,w,h),open||ink,1.8);if(!open){clip(archP(x,yb,w,h),()=>{path(rect(x-w/2,yb-h,w,h),wood,0);let d='';for(let i=1;i<6;i++)d+=`M${n(x-w/2+i*w/6)} ${yb-h}V${yb}`;path(d,'none',1.4);path(rect(x-w/2,yb-h*.3,w*.8,h*.03)+rect(x-w/2,yb-h*.72,w*.8,h*.03),ink,0);});path(archP(x,yb,w,h),'none',1.8);path(circ(x+w*.36,yb-h*.48,w*.04),gold,1);}}
function tapestry(x,y,w,h,c,charge){path(`M${x-w*.06} ${y}H${x+w*1.06}`,'none',5);path(rect(x,y,w,h),c,1.9);path(rect(x+w*.06,y+w*.06,w*.88,h-w*.12),'none',1.3);let f='';for(let i=0;i<=w;i+=7)f+=`M${n(x+i)} ${y+h}v9`;path(f,'none',1.6);if(charge)at(x+w/2,y+h/2,w/62,()=>path(charge,gold,1.5));}

// ================= PROPS =================
const hat='M-17 10C-8 5 8 5 17 10C8 15 -8 15 -17 10ZM-9 7C-9 -9 9 -9 9 7C4 9 -4 9 -9 7Z',mts='M-19 14L-9 -3L-4 4L3 -11L10 3L13 -1L19 14Z';
function shield(x,y,k,fill,ch){at(x,y,k,()=>{path('M-25-27Q-12-22 0-29Q12-22 25-27C27-5 24 18 0 32C-24 18-27-5-25-27Z',fill,2);path(ch,gold,1.5);});}
// props drawn in hand-local units (fig local scale) – pass as `under`/`over`
const blade=(l=130)=>()=>{path(`M14 -3L${l} -1.500L${l+8} 0.500L14 4Z`,'#f3ead4',2);path(`M18 .6L${l-6} .2`,'none',.8);path('M12 -15L15 16','none',5.5);cpath('M12 -15L15 16',gold,2.6);path(circ(-8,1,4.5),gold,1.7);};
const torchP=(l=60)=>()=>{path(`M8 ${l*.8}L13 ${l*.8}L15 -34L5 -34Z`,wood,1.8);path('M10 -34C-8 -46 2 -62 4 -80C10 -72 12 -76 14 -90C24 -72 30 -52 10 -34Z',gold,1.9);path('M10 -38C2 -48 8 -56 10 -66C16 -56 20 -46 10 -38Z','#cf5a2e',1.2);};
const paperP=()=>{path('M4 -34C14 -38 28 -36 36 -32L34 14C26 10 14 10 6 14Z','#f7efd8',1.8);path('M11 -26h18M11 -20h17M10 -14h18M10 -8h15M10 -2h17M10 4h12','none',1.1);};
const vialP=()=>{path('M8 -6V-20H16V-6C24 0 24 14 12 14C0 14 0 0 8 -6Z','#9fc0a0',1.8);path('M3 4C8 1 16 7 21 4C21 12 16 14 12 14C6 14 3 10 3 4Z','#4f7a5a',1);path('M7 -20H17V-26H7Z',wood,1.4);};
const cupP=()=>{path('M-2 -26H28C28 -10 20 -6 15 -5V8H22V13H4V8H11V-5C6 -6 -2 -10 -2 -26Z',gold,1.9);path('M2 -18H24','none',1.2);};
const daggerP=()=>{path('M12 -4L62 0L12 5Z','#f3ead4',1.7);path('M11 -11V12','none',5);path('M-10 -3H11V4H-10Z',dkwood,1.5);};
const bookP=()=>{path('M-2 -30L20 -36L24 6L2 12Z',red,2);path('M20 -36L26 -34L30 7L24 6','#f7efd8',1.4);path('M8 -18l6 -2M9 -10l6 -2','none',1.6);};
function candle(x,y,h=46,s=1,lit=1){at(x,y,s,()=>{path(`M-14 0H14L8 -6H3V-14H-3V-6H-8Z`,gold,1.7);path(rect(-4,-14-h,8,h),'#f7efd8',1.5);if(lit)path(`M0 ${-16-h}C-8 ${-24-h} 0 ${-32-h} 0 ${-42-h}C4 ${-32-h} 8 ${-24-h} 0 ${-16-h}Z`,gold,1.4);});}
function table(x,y,w,h,{c=wood,cloth}={}){if(cloth){path(`M${x} ${y-h}H${x+w}L${x+w+8} ${y-h*.25}H${x-8}Z`,cloth,2);let d='';for(let i=.08;i<1;i+=.1)d+=`M${n(x+w*i)} ${y-h+12}L${n(x+w*(i*1.03-.015))} ${n(y-h*.3)}`;path(d,'none',1.4);path(`M${x-7} ${n(y-h*.32)}H${x+w+7}`,'none',4);cpath(`M${x-7} ${n(y-h*.32)}H${x+w+7}`,gold,2);path(rect(x+6,y-h*.25,12,h*.25)+rect(x+w-18,y-h*.25,12,h*.25),c,1.6);}else{path(rect(x+w*.08,y-h,w*.07,h)+rect(x+w*.85,y-h,w*.07,h)+rect(x+w*.12,y-h*.3,w*.76,h*.07),c,1.7);}path(rect(x-8,y-h-10,w+16,14),cloth||c,2);if(!cloth)hl(x-4,x+w+4,y-h-7,y-h+3,4,.8,.7);}
function jar(x,y,s,c='#6f8f5c',lab=1){at(x,y,s,()=>{path('M-14 0C-20 -10 -20 -32 -10 -38V-44H10V-38C20 -32 20 -10 14 0Z',c,1.8);path('M-12 -44H12V-50H-12Z',cream,1.5);if(lab)path('M-11 -28H11V-14H-11Z',paper,1.1);path('M12 -30C15 -20 14 -10 11 -4M8 -10l5 0M9 -34l4 1','none',1.1);});}
function skull(x,y,s){at(x,y,s,()=>{path('M-16 -8C-20 -30 12 -34 16 -14C18 -6 12 -4 12 0H-6C-6 -4 -14 -4 -16 -8Z','#f3ead4',1.8);path(circ(2,-13,4.5)+circ(12,-12,3)+'M8 -8l2 3h-4Z',ink,0);path('M-3 0v-4M1 0v-4M5 0v-4M9 0v-4','none',1.3);});}
function book(x,y,s,c=red){at(x,y,s,()=>{path('M-40 0L-36 -12C-22 -20 -8 -18 0 -12C8 -18 22 -20 36 -12L40 0C24 -6 8 -6 0 2C-8 -6 -24 -6 -40 0Z','#f7efd8',1.8);path('M-40 0C-24 -6 -8 -6 0 2C8 -6 24 -6 40 0V4C24 -2 8 -2 0 6C-8 -2 -24 -2 -40 4Z',c,1.4);path('M-30 -11C-20 -15 -12 -14 -5 -10M-32 -6C-20 -10 -12 -9 -5 -5M30 -11C20 -15 12 -14 5 -10M32 -6C20 -10 12 -9 5 -5','none',1);});}
function basket(x,y,s,fill=1){at(x,y,s,()=>{path('M-34 -34C-30 -78 30 -78 34 -34','none',6);cpath('M-34 -34C-30 -78 30 -78 34 -34','#c79a5a',3);if(fill){for(const [a,b,c] of [[-22,-36,red],[-8,-42,paper],[8,-40,gold],[22,-36,'#7f9fc0'],[0,-34,red]])at(a,b,1.2,()=>{path('M-4 8C-14 0 -12 -10 -8 -14C-2 -8 0 0 0 8M4 8C12 2 14 -8 10 -12C4 -8 2 0 2 8',lgreen,1.1);path(circ(0,-6,5),c,1.1);});}path('M-38 -34H38L30 0H-30Z','#c79a5a',2);let d='';for(let y1=-28;y1<0;y1+=7)d+=`M${-37+(y1+34)*.23} ${y1}H${37-(y1+34)*.23}`;for(let i=-30;i<=30;i+=9)d+=`M${i} -34L${i*.82} 0`;path(d,'none',1.2);});}
function herbs(x,y,s,c='#7f955c'){at(x,y,s,()=>{path('M0 -14V4','none',1.6);path('M0 0C-14 10 -18 30 -14 46C-6 38 -2 24 0 6C-2 26 -2 42 2 54C8 42 6 22 2 6C6 24 10 36 18 42C20 26 14 8 0 0Z',c,1.6);path('M-10 20l-2 14M0 20l1 22M9 18l5 14','none',1);path('M-4 -2H5V4H-4Z',cream,1.1);});}
function crucifix(x,y,s){at(x,y,s,()=>{path('M-5 -50H5V-28H26V-18H5V50H-5V-18H-26V-28H-5Z',dkwood,1.8);path('M-22 -26C-10 -22 -6 -20 0 -20C6 -20 10 -22 22 -26M-4 -20C-6 -4 -3 4 -3 12L0 34L4 12C5 4 6 -6 4 -20Z',skin,1.5);path(circ(0,-27,5),skin,1.4);path('M-5 6H6V13H-4Z',paper,1.1);});}
function shelf(x,y,w,items){path(rect(x,y,w,8),wood,1.7);items.forEach(([f,...r])=>f(...r));}
function fallenSword(x,y,s,rot){at(x,y,s,()=>{path('M-8 -4H14V5H-8Z',dkwood,1.8);blade(150)();},rot);}
function buckler(x,y,r){path(circ(x,y,r,r*.42),'#d8a878',2);path(circ(x,y-r*.06,r*.35,r*.16),gold,1.5);}
function rug(x,y,w,h,c=red){path(`M${x} ${y}L${x+w} ${y}L${x+w+h} ${y+h}L${x-h} ${y+h}Z`,c,1.8);path(`M${x+8} ${y+6}L${x+w-8} ${y+6}L${x+w+h-20} ${y+h-6}L${x-h+20} ${y+h-6}Z`,'none',1.4);let g='';for(let i=.1;i<1;i+=.1)g+=`M${n(x-h/2+(w+h)*i)} ${y+h*.3}l9 ${h*.2}-9 ${h*.2}-9 ${-h*.2}Z`;path(g,gold,1.1);}

function chair(x,y,s,c=wood,f=1){at(x,y,s,()=>{path('M-60 0V-250Q-60 -262 -50 -262V-120H50V0H38V-104H-48V0Z',c,2.4);path('M-52 -120H56V-104H-52Z',red,2);path('M-60 -262a8 8 0 1 0 14 0a8 8 0 1 0 -14 0Z',gold,1.8);path('M-48 -40H38','none',5);},0);}
function ropeLadder(pts,w,c='#d9bf86'){let a='',b='',r='';pts.forEach((p,i)=>{const q=pts[Math.min(i+1,pts.length-1)],z=pts[Math.max(i-1,0)],l=Math.hypot(q[0]-z[0],q[1]-z[1])||1,nx=-(q[1]-z[1])/l*w/2,ny=(q[0]-z[0])/l*w/2;a+=(i?'L':'M')+n(p[0]+nx)+' '+n(p[1]+ny);b+=(i?'L':'M')+n(p[0]-nx)+' '+n(p[1]-ny);r+=line([[p[0]+nx,p[1]+ny],[p[0]-nx,p[1]-ny]]);});for(const [d,k] of [[r,9],[a,7],[b,7]]){path(d,'none',k);cpath(d,c,k-3.4);}}
function lute(){path('M-4 -6C-26 -26 -44 -16 -44 0C-44 16 -26 26 -4 6L44 2V-3Z','#c98a45',2);path('M44 -4L58 -14L62 -8L48 4Z',dkwood,1.7);path(circ(-22,0,6),ink,1);path('M-34 -2H46M-34 2H46','none',.8);}

// ================= PAGE =================
function finish(file,title,desc){
 const scene=o;o=[];o.push(`<path fill-rule="evenodd" fill="${ink}" d="M14 14H${W-14}V${H-14}H14ZM${L} ${T}V${Bo}H${R}V${T}Z"/>`);
 const strip=(x,y,len,rot)=>{const cnt=Math.round(len/92),u=len/cnt;o.push(`<g transform="translate(${n(x)} ${n(y)}) rotate(${rot})" fill="none" stroke="${paper}" stroke-linecap="round">`);let d='M0 0';for(let i=0;i<cnt;i++){const s=i%2?1:-1;d+=`C${n(i*u+u*.3)} ${s*24} ${n(i*u+u*.7)} ${s*24} ${n((i+1)*u)} 0`;}o.push(`<path d="${d}" stroke-width="3.2"/>`);
  for(let i=0;i<cnt;i++){const s=i%2?1:-1,c=n(i*u+u/2);o.push(`<g transform="translate(${c} 0) scale(1 ${s})"><path d="M${n(-u*.42)} 7C-26 -6 -18 -14 -6 -14C8 -14 12 0 2 3" stroke-width="2.4"/><path d="M-5 -1C-14 -4 -13 -12 -4 -10C-4 -18 7 -17 5 -9C13 -10 13 0 5 -1C6 6 -5 7 -5 -1Z" fill="${paper}" stroke="none"/><circle cx="0" cy="-5" r="2.6" fill="${red}" stroke="none"/><path d="M14 17C22 4 34 2 42 -8C40 -20 28 -18 22 -8C18 -2 16 8 14 17ZM-14 17C-20 10 -30 8 -35 -3C-30 -12 -22 -8 -19 0C-17 6 -16 12 -14 17Z" fill="${paper}" stroke="none"/><path d="M17 11Q26 0 36 -10M-17 11Q-22 2 -30 -3" stroke="${ink}" stroke-width="1.3"/><circle cx="-2" cy="-20" r="1.8" fill="${paper}" stroke="none"/><circle cx="14" cy="-19" r="1.8" fill="${paper}" stroke="none"/></g>`);}o.push('</g>');};
 const m=44;strip(L+6,m,R-L-12,0);strip(L+6,H-m,R-L-12,0);strip(m,T+6,Bo-T-12,90);strip(W-m,T+6,Bo-T-12,90);
 const rc=(a,sw,c)=>o.push(`<rect x="${a}" y="${a}" width="${W-2*a}" height="${H-2*a}" fill="none" stroke="${c}" stroke-width="${sw}"/>`);rc(18,2,paper);rc(B-5,2.4,paper);rc(B-1,3,ink);
 for(const [x,y] of [[m,m],[W-m,m],[m,H-m],[W-m,H-m]])o.push(`<rect x="${x-28}" y="${y-28}" width="56" height="56" fill="${paper}" stroke="${ink}" stroke-width="2.4"/>`);
 for(const x of [m,W-m])at(x,m,1,()=>{for(let i=0;i<8;i++)path('M0 0C-9-9-7-20 0-23C7-20 9-9 0 0Z',i%2?gold:(x===m?red:blue),1.5,`transform="rotate(${i*45})"`);path(circ(0,0,6),paper,1.6);});
 shield(m,H-m-1,.8,red,hat);shield(W-m,H-m-1,.8,blue,mts);
 const e=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="t d">
<title id="t">${e(title)}</title>
<desc id="d">${e(desc)}</desc>
<defs><clipPath id="c"><rect x="${L}" y="${T}" width="${R-L}" height="${Bo-T}"/></clipPath>
<filter id="cut" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.9" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".7 .5" numOctaves="3" seed="9"/><feColorMatrix values="0 0 0 0 .95  0 0 0 0 .88  0 0 0 0 .74  0 0 0 2.6 -1.25"/></filter></defs>
<rect width="${W}" height="${H}" fill="${paper}"/>
<g filter="url(#cut)" stroke-linejoin="round"><g clip-path="url(#c)" stroke-linecap="round">
${scene.join('\n')}
</g>
${o.join('\n')}
</g>
<rect width="${W}" height="${H}" filter="url(#grain)" opacity=".32"/>
</svg>
`;fs.writeFileSync(file,svg);o=[];seed=7;uid=0;setCam({});return svg;}
const crescent=(x,y,r,c='#f3e2a4')=>path(`M${x+r*.35} ${y-r}A${r} ${r} 0 1 0 ${x+r*.35} ${y+r}A${r*1.12} ${r*1.12} 0 0 1 ${x+r*.35} ${y-r}Z`,c,1.6);
module.exports={raw:x=>o.push(x),crescent,chair,ropeLadder,lute,archP,W,H,B,L,R,T,Bo,ink,paper,red,blue,blue2,gold,cream,wood,dkwood,stone,green,lgreen,skin,n,rnd,path,cpath,poly,line,rect,circ,group,clip,at,hl,fig,cast,who,sky,star,smallStars,moon,sun,cloud,cypress,hills,grass,flower,tree,veilNight,glow,bricks,P,setCam,pavement,PC,PM,PO,palace,cityWall,tower,church,archP,room,win,viewDay,viewNight,door,tapestry,hat,mts,shield,blade,torchP,paperP,vialP,cupP,daggerP,bookP,candle,table,jar,skull,book,basket,herbs,crucifix,shelf,fallenSword,buckler,rug,finish};
