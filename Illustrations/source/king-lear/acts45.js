const k=require('./kit');const {who,fig,H,K,SK,mix,cr,poly,circ,path,clip,g,bb,paint,shape,ln,limb,rnd,n,keep,flower}=k;const S={},M={};
const add=(id,cap,desc,gr,fn,o,sv)=>{S[id]=()=>{k.begin(o||{});fn();};M[id]=[cap,desc,gr,sv||{}];};
const flag=(x,y,h)=>k.banner(x,y,h,'#7f93b4',k.lily),brit=(x,y,h)=>k.banner(x,y,h,'#b5524a',k.lion);
const grass=(N,y0,y1)=>{for(let i=0;i<N;i++){const x=50+rnd()*1100,y=y0+rnd()*(y1-y0);path(`M${n(x)} ${n(y)}q-3 -16 -8 -24M${n(x)} ${n(y)}q2 -18 6 -30`,'none','#8a9468',2,'opacity=".8"');if(rnd()<.55)flower(x+6,y-32,.55,['#c9695f','#f3e3d0','#d6a765','#8fa6b8'][i%4]);}};
const spear=(x,y,h,q={})=>who('soldier',x,y,h,{dir:-1,armL:{t:[-52,120],hand:'fist',abs:0,under:H.spear},armR:{t:[44,184]},...q});

add('4_1','Poor Tom shall lead you.','On the empty heath at daybreak, Poor Tom takes the hand of blind, bandaged Gloucester, while the Old Man who led him turns away in tears.','thaw',()=>{
 k.plain('ash',560);k.bareTree(1070,660,360,'#6d5f68',-.12);who('oldman',930,800,430,{dir:1,head:{tear:1,eyes:'down',tilt:8},armL:{t:[-46,184]},armR:{t:[70,130],hand:'fist',abs:0,under:H.staff}});
 who('gloucester',640,886,640,{dir:-1,head:{blind:1,tilt:-5,sad:1},armL:{t:[-112,126]},armR:{t:[52,182]}});who('tom',330,890,650,{dir:1,step:10,blanket:'#8a7466',head:{sad:1,tear:1},armL:{t:[-56,176]},armR:{w:[474,476],hand:'open'}});},{round:.8,ink:1.2});

add('4_2','Wear this. Spare speech.','Goneril hangs a chain about Edmund\'s neck as Oswald keeps watch and Albany approaches from the palace.','thaw',()=>{
 k.plain('dusk',570);k.castle(960,566,1.15);who('albany',965,640,170,{dir:-1,step:12,armL:{t:[-46,170]},armR:{t:[50,176]}});who('oswald',1050,836,450,{dir:1,head:{look:2},armL:{t:[-46,186]},armR:{t:[46,186]}});
 const e=who('edmund',690,890,650,{dir:-1,lean:-4,head:{eyes:'down',tilt:-7},armL:{t:[-46,184]},armR:{t:[56,180]}});const a=e.pt(-26,48),b=e.pt(26,48),m=e.pt(-4,112);path(`M${n(a[0])} ${n(a[1])}Q${n(m[0]-26)} ${n(m[1]-20)} ${n(m[0])} ${n(m[1])}Q${n(m[0]+34)} ${n(m[1]-24)} ${n(b[0])} ${n(b[1])}`,'none','#d6a765',7);path(`M${n(a[0])} ${n(a[1])}Q${n(m[0]-26)} ${n(m[1]-20)} ${n(m[0])} ${n(m[1])}Q${n(m[0]+34)} ${n(m[1]-24)} ${n(b[0])} ${n(b[1])}`,'none',K,1.4,'stroke-dasharray="5 6"');path(circ(m[0],m[1]+8,11),'#b5524a',K,2);
 who('goneril',450,888,640,{dir:1,lean:4,head:{tilt:5,stern:0},armL:{t:[-46,166]},armR:{w:[640,440]}});});

add('4_3','Sunshine and rain at once: her smiles and tears','In the French camp near Dover, a gentleman tells Kent how Cordelia wept over the letters; sun and rain share the sky.','thaw2',()=>{
 k.plain('morn',580);path(circ(860,190,56),'#f0c98a',K,1.4);for(let i=0;i<14;i++){const a=i*Math.PI/7;path(`M${n(860+72*Math.cos(a))} ${n(190+72*Math.sin(a))}L${n(860+100*Math.cos(a))} ${n(190+100*Math.sin(a))}`,'none','#e0b364',4,'opacity=".7"');}for(let i=0;i<70;i++){const x=60+rnd()*420,y=60+rnd()*400;path(`M${n(x)} ${n(y)}l-7 26`,'none','#7f93b4',2,'opacity=".6"');}
 k.tent(210,650,250,230,'#7f93b4','#efe0cc');k.tent(1010,660,290,270,'#c9826f','#efe0cc');flag(590,640,250);
 who('caius',400,888,650,{dir:1,head:{sad:1,eyes:'down',tilt:5},armL:{t:[-46,186]},armR:{t:[18,96],up:0}});who('gent',790,888,650,{dir:-1,head:{mouth:'open'},armL:{t:[-106,120],hand:'open'},armR:{t:[52,176],hand:'fist',abs:20,over:H.sealed}});});

add('4_4','Seek, seek for him','Cordelia, among the lily banners of France, sends searchers out to find her father while the Doctor stands by.','thaw2',()=>{
 k.plain('morn',560);k.tent(960,640,300,280,'#7f93b4','#efe0cc');flag(120,720,480);flag(690,680,430);for(const [x,y,h,d] of [[210,650,190,-1],[290,640,180,-1]])spear(x,y,h,{dir:d,step:16});
 spear(1070,850,470);spear(960,836,460);who('doctor',760,872,570,{dir:-1,armL:{t:[-12,154]},armR:{t:[14,156]}});who('soldier',300,884,540,{dir:-1,lean:-6,step:24,armL:{t:[-90,130]},armR:{t:[60,170]}});
 who('cordelia',540,890,630,{dir:-1,head:{hat:'coronet',mouth:'open',tilt:-4},armL:{t:[-116,86],hand:'point'},armR:{t:[16,110]}});k.drum(1000,890,.95);});

add('4_5','Let me unseal the letter.','Regan reaches for the sealed letter that Oswald holds away from her.','thaw',()=>{
 k.room('#b8a0a0','#a08a84',650,['#d0b4ac','#7f8598','#c09a94','#98a0ae']);k.curtain(40,34,220,640,'#7f93a0','#d9d0cc',1);k.curtain(950,34,220,640,'#7f93a0','#d9d0cc',-1);
 who('oswald',790,888,640,{dir:-1,lean:7,head:{eyes:'wide',tilt:4},armL:{t:[-56,170],hand:'spread'},armR:{t:[92,60],hand:'fist',abs:-20,over:H.sealed}});who('regan',470,890,680,{dir:1,lean:5,head:{tilt:3},armL:{t:[-46,166]},armR:{t:[122,92],hand:'spread'}});});

add('4_6','Yes, every inch a king.','Lear, crowned with wild flowers, stands with outspread arms over blind Gloucester, who kneels; Edgar, in peasant clothes, looks on near the cliffs of Dover.','thaw2',()=>{
 k.plain('morn',580);paint(poly([[34,560],[330,540],[300,600],[330,650],[34,690]]),[34,540,330,690],'#efe6da',{ang:80,k:20,w:12,len:60});path('M34 560L330 540L300 600L330 650','none',K,1.8);grass(60,690,890);
 who('edgar',985,860,560,{dir:-1,c:'#a3856a',hose:['#8a766a','#94806f'],head:{sad:1,hat:'cap',hatc:'#7d6a5e'},armL:{t:[-10,60]},armR:{t:[62,140],hand:'fist',abs:0,under:H.staff}});
 who('gloucester',730,890,640,{pose:'kneel',dir:-1,head:{blind:1,up:1,sad:1,tilt:-6},armL:{t:[-96,96]},armR:{t:[-4,150]}});
 who('learShirt',430,892,740,{dir:1,cloak:'#b5786a',head:{hat:'flowers',tilt:-4,mouth:'open'},armL:{t:[-108,70],hand:'spread'},armR:{t:[106,44],hand:'fist',abs:0,under:()=>{path('M0 60Q4 -30 -2 -110','none','#7d8a5a',5);for(let i=0;i<8;i++)path(`M0 ${-40-i*9}l${i%2?12:-12} -10`,'none','#c9a94f',3.4);}}});grass(14,880,896);});

add('4_7','Sir, do you know me?','Rose light returns: Lear, waking in fresh garments, rests his hand in Cordelia\'s as she kneels before him; Kent, the Doctor and a gentleman watch.','rose',()=>{
 k.room('#e0b3a0','#cf987c',650,['#f0cfbc','#d9a094','#ecc0a8','#c9a9a8']);k.curtain(36,34,300,690,'#d98f86','#f3e3d0',1);k.curtain(880,34,290,690,'#d98f86','#f3e3d0',-1);k.glow(560,330,300,.5);
 who('caius',790,800,500,{dir:-1,head:{sad:1,tear:1},armL:{t:[-10,150]},armR:{t:[12,152]}});who('doctor',930,812,500,{dir:-1,armL:{t:[-60,130]},armR:{t:[46,180]}});who('gent',1060,820,490,{dir:-1,armL:{t:[-44,186]},armR:{t:[44,186]}});
 k.chair(330,860,1.95);const l=who('learShirt',340,884,690,{pose:'sit',drop:120,dir:1,c:'#f0e2d2',belt:'#c9826f',cloak:'#c9695f',head:{sad:1,tilt:7},armL:{t:[-40,176]},armR:{t:[112,150]}});
 who('cordelia',650,890,640,{pose:'kneel',dir:-1,head:{tear:1,up:.5,tilt:-5},armL:{w:[l.r[0]+14,l.r[1]+14]},armR:{t:[-30,140]}});});

add('5_1','Which shall I take?','Edmund, armed for battle, stands between Regan and Goneril beneath the British banners as Albany waits with his soldiers.','pale',()=>{
 k.plain('ash',560);brit(110,740,500);brit(735,700,400);k.tent(450,606,170,160,'#c9826f','#efe0cc');for(const x of [1000,1130])spear(x,676,240);who('albany',1070,770,390,{dir:-1,head:{eyes:'down'},armL:{t:[-46,180]},armR:{t:[46,180]}});
 who('regan',300,888,640,{dir:1,head:{tilt:5,stern:0},armL:{t:[-44,166]},armR:{t:[104,130]}});who('goneril',880,888,640,{dir:-1,head:{tilt:-4},armL:{t:[-108,126]},armR:{t:[46,166]}});
 who('edmund',590,892,700,{dir:1,armor:1,head:{look:2.5,tilt:-3},armL:{t:[-72,178]},armR:{t:[72,178]}});});

add('5_2','Ripeness is all. Come on.','Edgar reaches down to raise blind Gloucester from beneath a tree while a lost battle smokes on the horizon.','pale',()=>{
 k.plain('ash',560);for(let i=0;i<16;i++){const x=640+rnd()*480,y=380+rnd()*150;path(cr([[x-60,y],[x-20,y-34],[x+40,y-24],[x+66,y+8],[x,y+22]]),'#6b6068','none',0,'opacity=".28"');}for(let i=0;i<9;i++)spear(680+i*52,590+rnd()*24,96,{shadow:0,lean:rnd()*20-10});brit(820,586,130);flag(960,590,130);
 k.bareTree(230,820,740,'#5a4850',.04);
 shape([[330,790],[470,784],[500,850],[470,884],[320,886],[296,840]],'#8b8088',{k:14,w:10,len:50});const f=who('gloucester',410,886,620,{pose:'sit',drop:120,dir:1,head:{blind:1,sad:1,tilt:8},armL:{t:[-38,178]},armR:{t:[104,110]}});
 who('edgar',716,888,660,{dir:-1,lean:-6,step:14,c:'#a3856a',hose:['#8a766a','#94806f'],head:{sad:1},armL:{w:[f.r[0]+16,f.r[1]]},armR:{t:[80,70],hand:'point'}});});

add('5_3','Howl, howl, howl, howl!','Lear enters carrying the dead Cordelia, the only colour left in a grey world, as Kent kneels and Edgar and Albany stand helpless; her sisters lie shrouded behind.','drain',()=>{
 k.plain('ash',560);for(const [x,y] of [[385,712],[775,712]])shape([[x-78,y],[x-80,y-24],[x-62,y-42],[x-44,y-26],[x,y-34],[x+50,y-22],[x+66,y-36],[x+78,y-20],[x+78,y]],'#e9e0d8',{k:12,w:8,len:50,ang:4});
 who('albany',1070,836,500,{dir:-1,head:{eyes:'down',hat:0,tilt:-8},armL:{t:[-10,154]},armR:{t:[12,156]}});who('edgar',935,820,500,{dir:-1,armor:1,head:{sad:1,tear:1},armL:{t:[-46,184]},armR:{t:[46,184]}});
 who('caius',185,884,560,{pose:'kneel',dir:1,head:{sad:1,hat:0,tear:1},armL:{t:[-12,130]},armR:{t:[70,110]}});
 who('learShirt',590,892,760,{dir:-1,cloak:'#8a4650',head:{mouth:'open',up:1.5,sad:1,tilt:-8,tear:1},armL:{t:[-92,150]},armR:{t:[92,150]}});
 keep(()=>who('cordelia',866,512,560,{rot:-78,lean:-20,dir:1,shadow:0,head:{eyes:'closed'},armR:{t:[8,150]},armL:{t:[-118,92],abs:92}}));});
module.exports={S,M};
