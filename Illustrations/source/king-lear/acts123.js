const k=require('./kit');const {who,fig,H,K,SK,mix,cr,poly,circ,path,clip,g,bb,paint,shape,ln,limb,rnd,n,keep,raw}=k;const S={},M={};
const add=(id,cap,desc,gr,fn,o,sv)=>{S[id]=()=>{k.begin(o||{});fn();};M[id]=[cap,desc,gr,sv||{}];};
const storm={round:.6,ink:1.35},STV={warp:10};
const clouds=(k0=26,c=['#1f2c44','#66809a','#8199ae','#2c3c56'],y1=330)=>{for(let i=0;i<k0;i++){const x=rnd()*1200,y=40+rnd()*y1,s=60+rnd()*120;path(`M${n(x-s)} ${n(y)}Q${n(x-s*.4)} ${n(y-s*.5)} ${n(x)} ${n(y-s*.12)}T${n(x+s)} ${n(y+s*.1)}`,'none',c[i%4],14+rnd()*26,'opacity=".5"');}};
const map=(x,y,s)=>g(`translate(${x} ${y}) rotate(-2) scale(${s} ${s*.68})`,()=>{const m=[[-150,-26],[-60,-36],[40,-30],[136,-38],[172,34],[60,44],[-60,38],[-186,48]];paint(cr(m,true,.35),bb(m),'#eedbbb',{ang:4,k:24,w:10,len:80});const s1=cr([[-92,-14],[-70,-26],[-40,-20],[-20,-26],[10,-14],[46,-22],[84,-16],[104,6],[72,24],[30,20],[2,32],[-40,20],[-84,28],[-112,8]]);clip(s1,()=>{path('M-140 -50H-34L-46 60H-150Z','#c9826f');path('M-34 -50H44L38 60H-46Z','#8fa0ab');path('M44 -50H140V60H38Z','#efe0cc');});path(s1,'none',K,1.8);path('M-34 -24L-46 24M44 -22L38 22','none','#8c2f36',3,'stroke-dasharray="7 5"');});

add('1_1','Nothing, my lord','King Lear, enthroned on a circus drum, reaches toward Cordelia, who stands alone on a rose-coloured plain. Kent pleads between them; her sisters and their husbands gather behind the king, and a map lies divided in three.','rose',()=>{
 k.plain('rose',600);who('goneril',610,790,480,{dir:1,head:{tilt:4},armL:{t:[-14,160]},armR:{t:[30,150]}});who('regan',708,782,484,{dir:-1,head:{tilt:-4,eyes:'down'},armL:{t:[-20,158]},armR:{t:[24,160]}});
 who('cornwall',985,800,490,{dir:-1,armL:{t:[-52,180]},armR:{t:[52,182]}});who('albany',1098,824,480,{dir:-1,head:{eyes:'down',tilt:-5},armL:{t:[-30,190]},armR:{t:[28,190]}});
 k.drum(836,886,2.3);who('lear',836,836,610,{pose:'sit',drop:128,dir:-1,shadow:0,head:{stern:1},armL:{t:[-122,128]},armR:{t:[74,196]}});
 who('kent',440,812,490,{dir:-1,head:{sad:1},armL:{t:[-104,120]},armR:{t:[48,180]}});who('cordelia',200,872,470,{dir:1,head:{eyes:'down',tilt:7},armL:{t:[-6,166]},armR:{t:[8,168]}});map(505,858,.95);});

add('1_2','Why are you so eager to put away that letter?','Edmund tucks a letter behind his back as his father Gloucester reaches out to see it.','rose',()=>{
 k.room('#cfa694','#c08a70',660);path(poly([[770,660],[770,250],[1010,250],[1010,660]]),'#d9c3b4',K,2.4);clip(poly([[770,250],[1010,250],[1010,660],[770,660]]),()=>{paint(poly([[760,240],[1020,240],[1020,500],[760,500]]),[760,240,1020,500],'#c7bfbd',{ang:4,k:20,w:26,len:140,line:0,to:['#e6c4b2','#8fa5b2']});paint(poly([[760,490],[1020,470],[1020,670],[760,670]]),[760,480,1020,670],'#dcae8c',{ang:3,k:14,w:20,len:120,line:.5});k.castle(840,500,.42);who('edgar',958,600,150,{dir:-1,armL:{t:[-46,180]},armR:{t:[46,180]}});});
 k.curtain(60,30,210,640,'#b5616a','#d99a8f',1);
 who('gloucester',850,880,640,{dir:-1,lean:-4,head:{mouth:'open'},armL:{t:[-118,130]},armR:{t:[60,170]}});
 who('edmund',450,888,680,{dir:1,head:{tilt:-3,look:1.5},armR:{t:[70,128],hand:'open'},armL:{t:[-62,196],hand:'fist',abs:150,over:H.letter}});});

add('1_3','Put on what weary negligence you please','Goneril instructs her steward Oswald to slight her father while, through the tent opening, Lear returns from the hunt.','rose',()=>{
 k.plain('rose',520);k.castle(960,512,.6);for(const [x,y,h] of [[610,600,130],[668,610,126],[722,598,120]])who('soldier',x,y,h,{armor:0,dir:-1,armL:{t:[-50,130],hand:'fist',abs:0,under:H.spear}});who('lear',540,612,140,{dir:-1,armL:{t:[-90,150]},armR:{t:[70,190]}});
 k.curtain(30,20,330,760,'#c9826f','#efe0cc',1);k.curtain(900,20,290,760,'#c9826f','#efe0cc',-1);
 who('oswald',815,884,640,{dir:-1,lean:-13,head:{eyes:'down'},armL:{t:[-14,140]},armR:{t:[70,170]}});who('goneril',400,892,680,{dir:1,head:{mouth:'open'},armR:{t:[122,96],hand:'point'},armL:{t:[-46,166],up:0}});});

add('1_4','Here\'s my coxcomb','The Fool holds out his cap to the disguised Kent while Lear watches from his seat and Goneril glares from the doorway.','rose',()=>{
 k.room('#cba391','#c48d72',640,['#e6c8b4','#8f7f92','#d99f8c','#b5a8b0']);k.curtain(40,34,1130,120,'#b5616a','#efe0cc');path(poly([[930,640],[930,270],[1100,270],[1100,640]]),'#5a4452',K,2.4);who('goneril',1015,672,410,{dir:-1,armL:{t:[-10,150]},armR:{t:[12,152]}});
 k.drum(240,872,1.9);who('lear',240,828,600,{pose:'sit',drop:128,dir:1,shadow:0,ermine:0,armR:{t:[108,150]},armL:{t:[-60,200]}});
 who('caius',890,880,590,{dir:-1,armL:{t:[-74,176]},armR:{t:[50,184]}});who('fool',580,888,560,{dir:1,step:18,head:{tilt:6},armR:{t:[118,92],hand:'fist',abs:0,over:H.coxcomb},armL:{t:[-108,110]}});});

add('1_5','Keep me in balance. I do not want to be mad!','Under a cooling evening sky, Lear holds his head as the Fool looks up at him and a gentleman waits with a horse.','cool',()=>{
 k.plain('dusk',560);k.castle(180,556,.9);k.horse(1000,800,1.4,'#d9b8a0');who('gent',1075,850,470,{dir:-1,armL:{t:[-96,96],hand:'fist'},armR:{t:[46,184]}});
 who('lear',460,872,650,{dir:1,ermine:0,head:{sad:1,eyes:'wide',hat:0,tilt:4},armL:{t:[-32,2],up:0},armR:{t:[92,110],hand:'spread'}});k.stool(704,874,1.3);who('fool',690,888,520,{pose:'sit',shadow:0,dir:-1,head:{up:1.5,tilt:-8},armL:{t:[-52,186]},armR:{t:[34,186]}});});

add('2_1','Fly, brother!','By night, Edmund cuts his own arm as Edgar flees across the hills and Gloucester comes running with a torch.','cool',()=>{
 k.plain('night',580);path(circ(820,170,46),'#efe0cc',K,1.4);clouds(8,['#33415c','#6f7f98','#7f8ba4','#4c5a74'],200);k.castle(1000,590,1.05,'#6f6478');who('edgar',250,640,190,{dir:-1,step:50,lean:-12,armL:{t:[-90,90]},armR:{t:[80,150]}});
 k.glow(905,430,260);who('servant',1060,820,430,{dir:-1,armL:{t:[-70,60],hand:'fist',abs:0,under:H.torch}});who('gloucester',905,866,560,{dir:-1,lean:-8,head:{mouth:'open',eyes:'wide'},armL:{t:[-86,50],hand:'fist',abs:0,under:H.torch},armR:{t:[90,120]}});
 who('edmund',520,888,660,{dir:1,head:{look:2,eyes:'open',tilt:-5},armL:{t:[-6,140],c:'#5b4458'},armR:{t:[52,112],hand:'fist',abs:150,under:H.dagger},after:()=>{}});keep(()=>path('M520 470q8 8 4 22q-4 12 2 24M534 474q5 10 3 20','none','#a4403c',5));});

add('2_2','Fortune, good night. Smile once more, and turn your wheel!','Kent sleeps sitting in the stocks outside the castle, Cordelia\'s letter in his hand, with the faint wheel of Fortune turning in the night sky.','cooler',()=>{
 k.plain('night',600);path(circ(860,150,34),'#efe0cc',K,1.3);{let d=circ(470,270,170)+circ(470,270,146)+circ(470,270,26);for(let i=0;i<8;i++){const a=i*Math.PI/4+.2;d+=`M${n(470+26*Math.cos(a))} ${n(270+26*Math.sin(a))}L${n(470+186*Math.cos(a))} ${n(270+186*Math.sin(a))}`;}path(d,'none','#d9d3c4',4,'opacity=".42"');}
 k.castle(960,610,1.35,'#77707f');
 path(cr([[230,846],[600,834],[980,852],[900,872],[300,870]]),'#3f3648','none',0,'opacity=".4"');
 shape([[640,690],[664,690],[664,862],[640,862]],'#7a5347',{k:6,t:.1});
 fig({...k.cast.caius,x:420,y:850,h:760,drop:212,dir:1,shadow:0,legs:[[[4,196],[90,176],[208,196]],[[12,204],[96,196],[214,214]]],head:{...k.cast.caius.head,eyes:'closed',tilt:16},armL:{t:[-40,186]},armR:{t:[66,164],hand:'fist',abs:20,over:H.letter}});
 shape([[652,700],[700,694],[704,850],[656,858]],'#8a5f4c',{k:12,w:9,len:60,t:.1});path('M654 776L702 770','none',K,3);for(const y of [762,798])path(circ(678,y,17,14),'none',K,2.6);});

add('2_3','As Edgar, I am nothing','In a leafless wood, Edgar stands stripped of his clothes, knotting his hair to become Poor Tom.','cooler',()=>{
 k.plain('dusk',610);for(const [x,y,h] of [[120,700,480],[300,650,340],[900,660,380],[760,640,280]])k.bareTree(x,y,h,'#6d5f68');k.bareTree(1010,850,760,'#5a4850',-.06);path(cr([[985,800],[978,720],[1000,672],[1022,716],[1020,806]]),'#33282f',K,2);
 shape([[640,874],[690,846],[770,842],[830,866],[800,892],[690,896]],'#8a9a7c',{k:16,w:10,len:50});ln([[680,868],[740,860],[790,876]],1.6);
 who('tom',520,886,700,{dir:1,head:{sad:1,eyes:'open',tilt:-4},armL:{t:[-40,-8]},armR:{t:[44,-8]}});for(let i=0;i<9;i++)path(circ(380+i*36+rnd()*20,900-rnd()*30,7,3),'#a8645a',K,.9);});

add('2_4','Dear daughter, I confess that I am old','Lear kneels between Regan and Goneril, who look coldly past him, as storm clouds gather and the Fool and Kent look on.','cooler',()=>{
 k.plain('dusk',590);clouds(24,['#33415c','#6f7f98','#7f8ba4','#4c5a74'],260);k.castle(170,590,1.05,'#7d7482');who('fool',990,770,390,{dir:-1,armL:{t:[-20,150]},armR:{t:[20,150]}});who('caius',1100,780,410,{dir:-1,head:{sad:1},armL:{t:[-46,186]},armR:{t:[48,186]}});
 who('goneril',345,872,640,{dir:-1,head:{eyes:'down',tilt:-5},armL:{t:[-8,152]},armR:{t:[10,154]}});who('regan',800,876,640,{dir:1,head:{tilt:5},armL:{t:[-108,96],hand:'spread'},armR:{t:[48,170]}});
 who('lear',585,894,640,{pose:'kneel',drop:140,dir:1,ermine:0,head:{hat:0,sad:1,up:1.5,tilt:5},armL:{t:[-10,132]},armR:{t:[100,86]}});});

add('3_1','show her this ring','In the storm on the heath, Kent hands a ring and a purse to a gentleman bound for Cordelia.','blue',()=>{
 k.plain('storm',610);clouds(36);k.bolt(820,60,1.25);k.bareTree(1060,720,420,'#33304a',-.25);
 who('gent',790,884,600,{dir:-1,cloak:'#4f5a70',wind:60,lean:5,armL:{t:[-92,120]},armR:{t:[48,180]}});who('caius',420,888,630,{dir:1,cloak:'#6b5a58',wind:50,lean:4,armR:{t:[120,100],hand:'fist',abs:-10,over:H.ring},armL:{t:[-60,176],hand:'fist',abs:0,over:H.purse}});k.rain(170);},storm,STV);

add('3_2','Blow, winds, and crack your cheeks! Rage! Blow!','Bareheaded, his white hair streaming, Lear throws up his arms to the lightning while the Fool huddles at his feet.','bluer',()=>{
 k.plain('storm',680);clouds(60,['#1f2c44','#66809a','#9fb6c6','#2c3c56'],480);k.bolt(170,50,1.7);k.bolt(1010,40,1.5,-1);k.glow(200,300,260,.22);
 who('learShirt',590,900,770,{dir:1,lean:-4,cloak:'#8a4650',wind:110,head:{wind:34,mouth:'open',eyes:'wide',stern:1,tilt:-6,up:1.5},armL:{t:[-112,-22],hand:'spread'},armR:{t:[116,-34],hand:'spread'}});
 who('fool',890,898,560,{pose:'kneel',dir:-1,lean:-14,head:{sad:1,eyes:'wide',tilt:-6},armL:{t:[-70,120]},armR:{t:[36,170]}});k.rain(260,-.6);},storm,{warp:12});

add('3_3','The younger rises when the old men fall','By a single candle, Gloucester confides in Edmund, whose shadow looms on the wall behind him.','blue',()=>{
 k.room('#56687c','#4a566a',680,['#33415c','#7f93a4','#66788a','#2c3a52']);
 g('translate(930 900) scale(2.05)',()=>path(cr([[-70,0],[-62,-120],[-96,-200],[-84,-268],[-26,-290],[-20,-306],[-42,-318],[-38,-372],[0,-392],[38,-372],[42,-318],[20,-306],[26,-290],[84,-268],[96,-200],[62,-120],[70,0]]),'#1c2438','none',0,'opacity=".62"'));
 k.table(440,850,250,190,'#6b5a58');k.glow(566,560,330,.75);keep(()=>k.candle(566,652,1.5));
 who('gloucester',320,890,640,{dir:1,lean:6,head:{sad:1,mouth:'open'},armR:{t:[72,40],abs:-70},armL:{t:[-30,176]}});who('edmund',820,892,670,{dir:-1,head:{eyes:'down',tilt:-3},armL:{t:[-12,156]},armR:{t:[14,158]}});},storm);

add('3_4','You are the thing itself','Outside a hovel in the storm, Lear tears at his shirt before the half-naked Poor Tom as the Fool, Kent and Gloucester with a torch look on.','bluer',()=>{
 k.plain('storm',610);clouds(40);k.bolt(560,40,1.1);
 paint(poly([[760,820],[790,470],[960,330],[1180,440],[1180,830]]),[760,330,1180,830],'#5a5a64',{k:60,w:18,len:120,ang:70,to:['#33384a','#8a8f98','#6b7480']});path(poly([[870,820],[884,560],[960,500],[1040,560],[1050,822]]),'#151c2c',K,2.4);
 k.glow(130,470,190,.7);who('gloucester',130,790,410,{dir:1,cloak:'#4f5a70',armR:{t:[70,40],hand:'fist',abs:0,under:()=>H.torch()}});keep(()=>{});who('caius',290,830,480,{dir:1,cloak:'#6b5a58',head:{sad:1},armR:{t:[84,130]},armL:{t:[-46,186]}});
 who('tom',830,888,650,{dir:-1,blanket:'#7a6a64',lean:-6,armL:{t:[-62,170]},armR:{t:[62,170]}});who('fool',990,890,480,{dir:-1,head:{eyes:'wide'},lean:6,armL:{t:[-30,130]},armR:{t:[24,130]}});
 who('learShirt',520,892,640,{dir:1,lean:5,head:{wind:26,eyes:'wide',mouth:'open'},armL:{t:[-14,70],hand:'fist'},armR:{t:[22,76],hand:'fist'},torso:()=>path('M-12 50L2 128L16 50Z',SK,K,1.6)});k.rain(200,-.5);},storm,{warp:10});

add('3_5','it has made you Earl of Gloucester','Cornwall sets a coronet on the head of Edmund, who holds the letter that betrays his father.','blue',()=>{
 k.room('#5d6d80','#4d5a6e',670,['#3a4a64','#8799a8','#6f8193','#2f3d56']);k.curtain(40,34,250,650,'#5a4458','#8a7486',1);k.curtain(930,34,240,650,'#5a4458','#8a7486',-1);
 who('edmund',710,892,690,{pose:'kneel',dir:-1,head:{eyes:'down',tilt:-4},armL:{t:[-60,130],hand:'fist',abs:180,over:H.letter},armR:{t:[10,120]}});
 who('cornwall',430,890,690,{dir:1,lean:5,armR:{w:[668,388],hand:'fist',abs:10},armL:{t:[-46,180]}});keep(()=>g('translate(706 388) scale(1.5)',()=>path(poly([[-21,8],[-26,-12],[-12,-3],[0,-16],[12,-3],[26,-12],[21,8],[0,3]]),'#d6b064',K,1.8)));},storm);

add('3_6','I will arraign them now','In a farmhouse, mad Lear accuses an empty stool as if it were Goneril, with Poor Tom and the Fool seated as judges and Kent in tears.','blue',()=>{
 k.room('#66727e','#56606e',650,['#3f4a60','#93a0a8','#7a8490','#343f55']);for(let i=0;i<5;i++)path(`M${120+i*240} 34L${110+i*240} 640`,'none','#454a5c',16,'opacity=".8"');path('M30 210H1170','none','#454a5c',18,'opacity=".8"');
 k.glow(1010,300,200,.6);keep(()=>k.candle(1010,372,1.2));path(poly([[950,372],[1080,370],[1080,384],[950,386]]),'#5a4850',K,1.6);
 shape([[640,760],[1010,752],[1012,776],[640,784]],'#7a6458',{k:12,w:8,len:80,ang:2,t:.1});for(const x of [660,980])shape(limb([[x,778],[x,868]],[7,7]),'#6b5850',{k:3});
 who('tom',745,868,560,{pose:'sit',dir:-1,blanket:'#7a6a64',armL:{t:[-60,80],hand:'point'},armR:{t:[34,180]}});who('fool',900,868,520,{pose:'sit',dir:-1,armL:{t:[-46,170]},armR:{t:[44,176]}});
 who('caius',1085,880,540,{dir:-1,head:{tear:1,eyes:'down',tilt:-6},armL:{t:[-10,150]},armR:{t:[12,152]}});k.stool(160,866,1.7,'#8a7466');
 who('learShirt',455,892,680,{dir:-1,lean:-5,cloak:'#8a4650',head:{stern:1,mouth:'open',eyes:'wide'},armL:{t:[-118,120],hand:'point'},armR:{t:[70,30],hand:'spread'}});},storm);

add('3_7','Turn out that eyeless villain','After the blinding: a servant with linen leads the bandaged Gloucester past an empty chair and cut ropes, as Regan helps the wounded Cornwall away.','blue',()=>{
 k.room('#4f5f74','#465266',650,['#2c3a52','#7f93a4','#5d6f82','#253148']);path(poly([[60,650],[60,250],[240,250],[240,650]]),'#a9bcc8',K,2.6);clip(poly([[60,250],[240,250],[240,650],[60,650]]),()=>{for(let i=0;i<20;i++)path(`M60 ${260+i*20}q90 ${rnd()*20-10} 190 0`,'none',i%2?'#cfe0e6':'#8199ae',14,'opacity=".5"');});
 who('regan',1050,740,430,{dir:1,armL:{t:[-60,130]},armR:{t:[46,176]}});who('cornwall',960,752,430,{dir:1,lean:14,head:{eyes:'down',tilt:10,hat:0},armR:{t:[76,96]},armL:{t:[4,140]}});keep(()=>path(circ(940,520,7,11),'#8c2f36','none',0,'opacity=".8"'));
 k.chair(760,850,1.5,'#5f5560');path('M694 690Q700 740 684 790Q700 820 676 850M826 690Q836 750 824 800Q846 830 838 862','none','#cbb894',6);path('M694 690Q700 740 684 790Q700 820 676 850M826 690Q836 750 824 800Q846 830 838 862','none',K,1.2);
 who('servant',290,888,590,{dir:1,head:{sad:1},armR:{t:[100,110]},armL:{t:[-60,160],hand:'fist',over:()=>{shape([[-6,0],[26,-6],[34,40],[20,66],[4,44],[-8,54]],'#efe6d8',{k:6,w:5,len:24});}}});
 const u=who('gloucester',500,892,620,{dir:-1,lean:-5,head:{blind:1,mouth:'open',tilt:-6},armL:{t:[-100,110]},armR:{t:[94,110],hand:'spread'}});},storm);
module.exports={S,M};
