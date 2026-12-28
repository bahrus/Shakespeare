const K=require('./woodcut-kit');const {L,R,T,Bo,ink,paper,red,blue,gold,cream,wood,dkwood,lgreen,green,path,cpath,poly,line,rect,circ,group,clip,at,hl,who,rnd,P,n}=K;
const S={};
const cellRoom=(o={})=>K.room({hw:5,ht:5.8,Zb:12.5,wall:'#cfc0a0',side:'#bfae8c',ceil:'#8d7f68',frieze:0,floor:['#b09a78','#d3c39c'],...o});
const jars=(x,y,w,k=1)=>{K.shelf(x,y,w,[[K.jar,x+24*k,y,.8*k,'#6f8f5c'],[K.jar,x+62*k,y,.65*k,'#b9583c'],[K.jar,x+100*k,y,.85*k,'#7f9fa8'],[K.jar,x+140*k,y,.6*k,gold]]);};
S['3_1']=()=>{K.sky('day',560);K.sun(600,165,46);K.pavement(7,6,40);K.hills(480);K.pavement(7,6,40);K.cityWall(40);K.palace(-1,K.PC);K.palace(1,K.PM);
 who('servC',985,700,230,{flip:0,legF:[160,384],legB:[40,384],lean:10});who('servC',1060,716,240,{legF:[160,384],legB:[40,384],lean:10,armF:{t:[170,120]}});
 who('tybalt',900,790,390,{lean:8,legF:[172,384],legB:[34,376],tilt:-4,armF:{t:[186,120],hand:'fist',under:K.blade(130),abs:-28},armB:{t:[150,150]}});
 who('gent',150,720,240,{armF:{t:[140,60]},armB:{t:[170,110]}});
 who('romeo',270,830,430,{eyes:'sad',mouth:'open',armF:{t:[184,110]},armB:{t:[176,72]}});
 const m={x:590,y:840};who('benvolio',462,832,430,{eyes:'sad',lean:14,armB:{t:[190,130]},armF:{t:[176,168]},legF:[132,384]});
 who('mercutio',m.x,m.y,430,{pose:'kneel',lean:-14,tilt:-14,mouth:'open',eyes:'angry',sword:0,armB:{t:[176,34],bend:'down',hand:'fist'},armF:{t:[122,140],hand:'flat',abs:200},torso:p=>p('M112 128C124 124 128 138 122 150C126 164 118 172 114 160C106 156 104 136 112 128Z','#a5322a',1.6)});
 K.fallenSword(730,850,1,-4);};
S['3_2']=()=>{K.sky('dusk',620);K.cloud(430,180,1.1,'#f0cda6');K.cloud(700,230,.8,'#f0cda6');K.hills(500);path(rect(74,480,1052,130),'#d8a878',2);K.bricks(74,480,1126,610,18,42);path(rect(74,464,1052,20),'#ead2a4',2);K.grass(604,'#8ea16c',100);
 K.tree(560,680,430,{w:.6});path(rect(900,T,240,640),'#c8694a',2.4);K.bricks(900,T,1126,714,20,46);path(rect(888,T,22,640),cream,2);path(K.archP(1020,714,150,330),cream,2);path(K.archP(1020,714,116,310),ink,2);
 path(`M74 740L900 714H1126V${Bo}H74Z`,'#d9c79a',1.8);
 who('nurse',810,846,540,{flip:1,eyes:'sad',mouth:'open',tear:1,armF:{t:[158,128],hand:'fist',abs:-40},armB:{t:[160,124],hand:'fist',abs:-20}});
 who('juliet',300,846,540,{eyes:'sad',mouth:'open',lean:-5,armF:{t:[176,130]},armB:{t:[150,76],hand:'open'}});
 const c=[];for(let i=0;i<34;i++){const a=i*.62;c.push([560+(104-i*1.6)*Math.cos(a),800-i*.9+(34-i*.5)*Math.sin(a)]);}K.ropeLadder([[430,846],[450,832],[478,822],...c.slice(4)],24);};
S['3_3']=()=>{const b=cellRoom();K.win(330,400,80,150,()=>K.viewNight(330,400,80,150));K.crucifix(600,330,1.3);jars(690,360,170,1);jars(690,440,170,1);for(const x of [470,510,550])K.herbs(x,212,1.1);K.door(890,b.y1,110,260,ink);
 K.table(440,690,210,100,{});K.book(520,582,.9);K.candle(610,580,30,1);K.skull(470,580,.9);K.glow(610,520,130);
 K.veilNight(.14);
 who('nurse',930,828,500,{flip:1,eyes:'sad',mouth:'open',armF:{t:[172,120],hand:'fist',abs:0,over:()=>{path(circ(24,-8,8),'none',4.6);cpath(circ(24,-8,8),gold,2.4);path('M24 -17l5 -6-5 -6-5 6Z',red,1.3);}},armB:{t:[150,160]}});
 who('friar',680,836,510,{flip:1,tilt:8,armF:{t:[178,150],hand:'point'},armB:{t:[150,90],hand:'open'}});
 who('romeo',210,842,520,{pose:'kneel',lean:44,tilt:22,hat:0,eyes:'closed',tear:1,sword:0,armB:{t:[176,184],bend:'fwd',hand:'flat'},armF:{t:[150,70],bend:'fwd',hand:'flat',abs:-150}});
 at(480,848,1.5,()=>{path('M-34 0C-38 -26 -8 -34 14 -28C32 -24 36 -10 32 0Z',blue,1.8);path('M-36 2L34 2L34 9L-36 9Z',gold,1.4);path('M-30 -4C-50 -20 -74 -20 -86 -8C-70 -8 -56 4 -32 4Z',paper,1.4);});};
S['3_4']=()=>{const b=K.room({hw:5,ht:5.8,Zb:13,wall:'#c98f68',side:'#b9805c',frieze:red});for(const x of [420,780])K.win(x,440,100,190,()=>K.viewNight(x,440,100,190,x<600));K.tapestry(545,300,110,180,'#7f2430',K.hat);
 K.table(440,730,330,130,{cloth:'#7f2430'});K.candle(604,592,54,1.4);K.glow(604,500,240,.6);K.book(700,590,.8);at(500,590,1.1,()=>K.cupP());K.veilNight(.12);
 who('ladyC',232,838,470,{armB:{t:[160,150]},armF:{t:[158,110],hand:'fist',abs:0,over:()=>at(10,-4,.62,()=>K.candle(0,0,60,1.4))},mouth:0});K.glow(318,480,90);
 const m=[668,566];who('capulet',540,846,500,{mouth:'open',armB:{t:[170,64],hand:'point',abs:-60},armF:{w:[m[0]-12,m[1]],hand:'flat',abs:4}});who('paris',806,846,500,{flip:1,armF:{w:[m[0]+22,m[1]-2],hand:'flat',abs:4},armB:{t:[122,120],hand:'flat',abs:180}});};
S['3_5']=()=>{K.sky('dawn',700);K.sun(960,520,46);for(const [x,y,s] of [[820,200,1.3],[1000,290,1.2],[760,330,.9]])K.cloud(x,y,s,'#f6d3a4');let d='';for(let i=0;i<7;i++)d+=`M${680+i*20} ${392+i*13}h${420-i*34}`;cpath(d,'#f6d3a4',3.5,'opacity=".8"');K.hills(580,'#7f957c','#a9b78e');K.grass(720,'#7f9468',60);
 K.tree(1010,800,430,{w:.66});at(1000,392,1.5,()=>{path('M-22 4C-14 -12 6 -14 14 -10C16 -18 28 -18 30 -8L40 -6L29 -2C24 12 4 14 -8 8L-34 14Z','#a8793f',1.6);path('M-8 0C2 -8 10 -4 14 2C6 8 -4 8 -8 0Z',dkwood,1.1);path(circ(24,-8,1.6),ink,0);path('M22 -17l-3 -7M26 -17l1 -7M0 10v8M7 10v8M46 -12l8 -4M47 -6h9M46 0l8 4','none',1.4);});
 path(rect(74,T,500,800),'#a8604a',2.4);K.bricks(74,T,574,Bo,24,52,.6);path(rect(560,T,22,800),'#cdbb95',2);
 path(K.archP(370,632,330,470),cream,2.4);path(K.archP(370,632,286,446),'#6b4a3a',2.2);hl(232,508,200,630,7,.8,.6);path(K.archP(300,632,60,0+140),'none',0);
 clip(rect(74,T,1000,558),()=>who('juliet',352,1010,700,{shadow:0,eyes:'sad',armB:{w:[522,474],hand:'flat',abs:-6},tilt:4}));
 K.candle(262,632,10,1.6,0);cpath('M262 596C254 580 270 566 260 548',paper,2);
 const lad=[];for(let i=0;i<9;i++)lad.push([566+4*Math.sin(i*.8),632+i*34]);
 const r=who('romeo',672,964,640,{flip:1,shadow:0,eyes:'sad',tilt:-6,armB:{t:[186,170],hand:'fist'},legF:[[156,270],[160,346]],legB:[[136,300],[140,392]]});
 path(rect(180,632,410,26),'#ead9b4',2.4);path('M196 658H574L556 676H214Z','#d8c6a0',2);K.ropeLadder(lad,42);
 const m=[556,470];who('romeo',672,964,640,{flip:1,shadow:0,eyes:'sad',tilt:-6,legF:[[156,270],[160,346]],legB:[[136,300],[140,392]],armF:{w:[566,476],hand:'flat',abs:-6}});
 path('M440 560L470 524','none',0);};
S['4_1']=()=>{const b=cellRoom();K.win(600,380,90,160,()=>K.viewDay(600,380,90,160));jars(690,330,170,1);jars(690,420,170,1);for(const x of [690,735,780])K.herbs(x,205,1.1);K.crucifix(478,300,.9);
 path(K.archP(350,b.y1,150,280),cream,2);clip(K.archP(350,b.y1,124,264),()=>{K.viewDay(350,b.y1,150,280);});path(K.archP(350,b.y1,124,264),'none',2);who('paris',345,b.y1+6,215,{flip:1,legF:[140,384],legB:[62,384],shadow:0});
 K.table(870,790,230,170,{});K.book(960,612,1.1);K.skull(1060,610,1.2);K.jar(890,610,1,'#6f8f5c');
 who('friar',760,848,560,{flip:1,tilt:4,mouth:'open',armB:{t:[150,86],hand:'point',abs:-70},armF:{t:[178,128],hand:'fist',abs:0,over:()=>at(10,-2,1.15,K.vialP)}});
 who('juliet',440,848,540,{eyes:'sad',armF:{t:[184,122],hand:'open',abs:0},armB:{t:[178,146],hand:'flat'}});};
S['4_2']=()=>{const b=K.room({hw:6,ht:6.4,Zb:15,frieze:red,tile:1.4});K.win(420,450,90,190,()=>K.viewDay(420,450,90,190));K.win(780,450,90,190,()=>K.viewDay(780,450,90,190));K.tapestry(540,300,120,190,red,K.hat);
 K.table(300,660,250,90,{cloth:'#f3ead4'});for(const x of [330,390,520])at(x,556,1,()=>K.cupP());at(456,558,1,()=>{path('M-36 -6C-30 6 30 6 36 -6Z',gold,1.7);path(circ(-16,-14,9)+circ(0,-20,10)+circ(16,-14,9),'#d9803a',1.4);});
 who('servM',250,700,280,{c1:'#c9a06a',hatc:paper,hose:['#dcd2b4','#dcd2b4'],armF:{t:[160,110],hand:'flat',over:()=>{path('M-10 -14H56L50 -4H-4Z',gold,1.7);path('M4 -16C6 -40 40 -40 44 -16Z','#c98a45',1.6);}}});
 who('ladyC',1000,820,440,{flip:1,armF:{t:[150,140],hand:'flat'}});who('nurse',170,824,400,{armF:{t:[150,120],hand:'flat',abs:-60},armB:{t:[154,124],hand:'flat',abs:-60}});
 who('capulet',790,846,510,{flip:1,mouth:'open',armF:{t:[182,150],hand:'flat'},armB:{t:[176,80]}});
 who('juliet',470,850,520,{pose:'kneel',tilt:-8,eyes:'sad',mouth:'open',armF:{t:[172,108],hand:'flat',abs:-50},armB:{t:[176,106],hand:'flat',abs:-52}});};
const bed=(x,y,w,h,tH,back,fr)=>{path(rect(x,y-tH,w,tH-h),back,2);let d='';for(let i=1;i<16;i++)d+=`M${n(x+i*w/16)} ${y-tH}C${n(x+i*w/16-6)} ${y-tH*.7} ${n(x+i*w/16+6)} ${y-tH*.5} ${n(x+i*w/16)} ${y-h}`;path(d,'none',1.4,'opacity=".7"');
 path(rect(x-14,y-tH,18,tH)+rect(x+w-4,y-tH,18,tH),wood,2);path(rect(x-24,y-tH-26,w+48,34),red,2.2);let f='';for(let i=0;i<w+48;i+=30)f+=`M${x-24+i} ${y-tH+8}q15 26 30 0Z`;path(f,gold,1.6);path(rect(x-30,y-tH-36,w+60,12),wood,2);
 path(`M${x-2} ${y-h}H${x+w+2}V${y-h*.25}H${x-2}Z`,'#f3ead4',2.2);path(`M${x-2} ${y-h*.62}H${x+w+2}V${y-h*.2}H${x-2}Z`,red,2);let g='';for(let i=.05;i<1;i+=.075)g+=`M${n(x+w*i)} ${n(y-h*.42-9)}l8 9-8 9-8 -9Z`;path(g,gold,1.2);path(rect(x-14,y-h*.24,w+28,h*.24),wood,2);hl(x-10,x+w+10,y-h*.2,y-4,5);};
S['4_3']=()=>{const b=K.room({hw:5,ht:6,Zb:12,wall:'#8d7468',side:'#7d655c',floor:['#9a6a55','#c9b48c'],ceil:'#5b3b2a',frieze:'#7f2430'});K.win(300,400,90,180,()=>K.viewNight(300,400,90,180));
 bed(650,770,420,210,530,'#7f2430');path('M940 566C930 536 1000 528 1050 536C1070 546 1066 566 1056 572H950Z','#fbf5e4',2);
 K.veilNight(.2);
 o_ghost();
 K.table(130,800,170,170,{});K.candle(210,622,60,1.4);K.glow(210,520,260,.6);
 K.fallenSword;at(720,556,1.4,K.daggerP,4);
 who('juliet',410,848,580,{tilt:-10,eyes:'normal',armF:{t:[142,82],hand:'fist',abs:0,under:()=>at(4,0,1.1,K.vialP)},armB:{t:[146,166],hand:'open'}});};
function o_ghost(){K.raw('<g opacity=".5">');who('tybalt',586,640,350,{c1:'#cdd8d4',hose:['#cdd8d4','#b9c6c4'],cape:'#a9b9ba',hatc:'#a9b9ba',hair:'#8b9a9c',beard:{k:'goatee',c:'#8b9a9c'},skin:'#e3e8e0',trim:'#dfe6e0',belt:'#8b9a9c',boot:'#a9b9ba',shadow:0,flip:1,eyes:'sad',mouth:'open',armF:{t:[136,190]},armB:{t:[146,176]}});K.raw('</g>');}
S['4_4']=()=>{const b=K.room({hw:6,ht:5.8,Zb:14,wall:'#cdb28a',side:'#bfa27a',frieze:0,floor:['#a98a6a','#cdb996'],tile:1.2});
 path('M390 640V380H350L420 250H780L850 380H810V640Z','#c9b594',2.4);K.bricks(392,384,808,640,20,44,.5);path('M340 380H860V404H340Z','#ead9b4',2.2);path(K.archP(600,640,320,220),ink,2.2);K.glow(600,590,190,.8);
 for(const [x,s] of [[540,1.3],[600,1.8],[660,1.4]])at(x,626,s,()=>{path('M0 0C-26 -6 -26 -34 -10 -52C-10 -40 -2 -40 0 -66C12 -46 24 -34 18 -14C16 -4 8 0 0 0Z',gold,1.4);path('M0 0C-12 -6 -10 -22 0 -34C10 -20 12 -6 0 0Z','#cf5a2e',1.1);});path(rect(510,622,180,14)+rect(530,612,150,12),wood,1.8);
 path('M430 512H770','none',6);cpath('M430 512H770','#cdbb95',2.6);for(const x of [530,600,670])path(`M${x-26} 512C${x-30} 494 ${x+10} 488 ${x+22} 500L${x+36} 494L${x+34} 508L${x+24} 514C${x+14} 530 ${x-24} 530 ${x-26} 512Z`,'#b9703a',1.8);path('M430 512V640M770 512V640M770 512v24h20','none',4);
 for(let i=0;i<5;i++)at(900+i*38,330,1,()=>{path('M0 -24V0','none',2);path(i%2?'M-13 0H13L10 22H-10Z':circ(0,14,14)+'M-4 28V58H4V28Z',i%2?gold:'#b98a5a',1.7);});path('M880 306H1070','none',5);
 K.shelf(170,360,150,[[K.jar,200,360,.8,'#b9583c'],[K.jar,245,360,.8,gold],[K.jar,290,360,.7,'#7f9fa8']]);
 who('servC',840,740,330,{legF:[150,384],legB:[56,384],hat:0,armF:{t:[158,150]},armB:{t:[160,120]},c1:'#c9a06a',over:0});at(906,606,1.1,()=>{for(const [a,b] of [[0,0],[0,-20],[0,-40],[6,-60]]){path(`M${a-50} ${b-9}H${a+50}V${b+9}H${a-50}Z`,wood,1.8);path(circ(a+50,b,6,9)+circ(a+50,b,2.5,4),'#d9b57c',1.3);path(`M${a-40} ${b-3}h30M${a-20} ${b+4}h40`,'none',1);}});who('servC',840,740,330,{shadow:0,legF:[150,384],legB:[56,384],hat:'cap',hatc:'#8a5a38',c1:'#c9a06a',armF:{t:[166,168],hand:'flat'}});
 who('servM',1030,846,360,{flip:1,c1:'#8a9a6a',hatc:'#5f7d4c',hose:['#dcd2b4','#8c6a48'],armF:{t:[158,160],hand:'fist'}});K.basket(985,756,1.25);at(985,712,1,()=>path(circ(-24,0,13)+circ(0,-8,14)+circ(24,0,13),'#d9b53f',1.7));
 who('servC',610,760,300,{hatc:paper,c1:'#dcd2b4',flip:1,armF:{t:[180,120],hand:'fist',abs:-160,under:()=>path('M0 -3H120V3H0Z',wood,1.6)}});
 who('nurse',150,836,420,{armF:{t:[164,130],hand:'fist',abs:70,over:()=>{path(circ(20,0,9),'none',4);path('M29 0H52V7M44 0V6M22 8L34 26L28 30','none',3.4);}}});
 who('capulet',360,848,480,{mouth:'open',armF:{t:[188,106],hand:'point'},armB:{t:[176,60],hand:'open'}});};
S['4_5']=()=>{const b=K.room({hw:5.4,ht:6,Zb:12.5,wall:'#d9b57c',frieze:red});K.win(290,420,90,190,()=>{path(rect(230,220,120,210),'#f3d9a4',0);K.viewDay(290,420,90,190);});
 K.setCam({});bed(360,740,500,190,480,'#8a3a30');path('M372 552C362 520 420 508 470 522C486 536 480 556 470 560H384Z','#fbf5e4',2);
 K.fig({...K.cast.juliet,x:840,y:556,h:440,rot:-90,eyes:'closed',hemB:62,hemF:140,armB:{t:[120,176],hand:'flat',abs:86},armF:{t:[112,180],hand:'flat',abs:86}});
 for(const [x,y] of [[520,640],[590,652],[680,644],[760,655]])K.flower(x,y,1.5,paper);
 who('nurse',236,836,470,{eyes:'sad',mouth:'open',tear:1,tilt:-10,armF:{t:[150,14],bend:'fwd'},armB:{t:[176,40],bend:'fwd'}});
 who('ladyC',590,852,390,{pose:'kneel',eyes:'closed',tear:1,tilt:12,armF:{t:[176,96],hand:'flat'},armB:{t:[180,82],hand:'flat'}});
 who('friar',1064,800,400,{flip:1,armF:{t:[150,110],hand:'flat',abs:-65},armB:{t:[154,112],hand:'flat',abs:-65}});
 who('capulet',800,848,450,{flip:1,eyes:'sad',tear:1,tilt:10,armF:{t:[172,150],hand:'open'},armB:{t:[140,150]}});
 who('paris',952,846,430,{flip:1,eyes:'sad',tilt:10,armF:{t:[140,150],hand:'fist',abs:-60,under:()=>{for(const [a,b,c] of [[26,-14,paper],[34,2,red],[20,8,gold],[44,-10,'#7f9fc0']])K.flower(a,b,1.3,c);}}});};
S['5_1']=()=>{K.setCam({CX:330,HY:470});K.sky('grey',560);K.cloud(300,170,1.1);K.hills(450);K.tower(300,520,200);K.church(396,520,100);path('M200 506H480V530H200Z','#9db8ba',1.4);K.pavement(6,5,40,{c1:'#a98a72',c2:'#cfc0a0'});K.palace(-1,{...K.PO,wall:'#b9ad94'},{X0:5});
 path(rect(560,T,580,700),'#a08a6c',2.4);K.bricks(560,T,1126,260,20,46);path('M548 250H1126V286H548Z','#cdbb95',2.2);
 path(rect(600,300,526,440),'#3f3026',2.4);hl(604,1122,306,736,7,.8,.6);
 for(const [y,xs] of [[420,[0,1,2,3]],[520,[0,1,3]]]){path(rect(880,y,246,9),wood,1.8);xs.forEach(i=>i==2?at(1000,y,1,()=>path('M-18 0V-24H18V0ZM-18 -24L-10 -32H26L18 -24M26 -32V-8L18 0','#b99a6a',1.6)):K.jar(912+i*58,y,.95,'#5f7d4c'));}
 path('M700 300V330M850 300V330','none',2);at(740,338,1.3,()=>{path('M-92 8C-70 -4 -50 -10 -30 -12C0 -18 30 -14 46 -10L84 -14C98 -14 100 -6 88 -2L50 8C30 18 -20 20 -40 12C-60 10 -76 14 -92 8Z','#6d8a4c',2);path('M52 2L90 -6M58 0l2 -4M66 -1l2 -4M74 -3l2 -4M-26 16l-8 12M-14 18l-2 13M24 16l8 12M34 13l12 10M-60 -4l3 -6 5 4 4 -7 6 4 5 -7 6 5 5 -7 7 5 6 -6 7 5 7 -5 6 6','none',1.7);path(circ(46,-11,3.4),gold,1.2);});
 path('M930 300V322','none',2);at(948,346,1,()=>{path('M-34 6C-30 -26 30 -26 34 6Z','#8a7a45',2);path('M-20 4L-10 -14L8 -16L20 4M-10 -14L0 4L8 -16','none',1.4);path('M34 4C46 -4 52 4 44 10L30 8ZM-26 8l-6 10h10l4 -9M18 9l4 10h9l-3 -11','#a8a068',1.6);});
 for(const x of [1030,1070])K.herbs(x,308,1);
 path(rect(600,600,526,0),'none',0);
 who('apoth',790,856,470,{flip:1,tilt:12,lean:6,armF:{t:[176,130],hand:'fist',abs:0,over:()=>at(10,-2,1.05,K.vialP)},armB:{t:[172,164],hand:'open'},torso:p=>p('M84 112l8 6-4 8ZM98 122l8 -2-2 8Z',cream,1.3)});
 path(rect(870,664,256,202),wood,2.4);path(rect(858,650,268,18),'#a87448',2.2);hl(872,1124,684,860,24,1.2,.8);K.skull(920,650,1.1);at(1010,650,1.1,()=>path('M-26 0C-30 -10 -20 -16 0 -16C20 -16 30 -10 26 0Z','#b98a8a',1.6));K.jar(1080,650,1.1,'#5f7d4c');
 who('romeo',420,850,520,{eyes:'sad',mouth:'open',legF:[140,384],armF:{t:[182,150],hand:'fist',abs:10,over:()=>{path('M-4 4C-20 24 -14 44 8 44C30 44 34 22 18 6Z','#a8713c',1.9);path('M-4 6H19','none',2.4);path(circ(4,28,5)+circ(14,34,5),gold,1.2);}},armB:{t:[166,96]}});};
S['5_2']=()=>{K.sky('day',560);K.cloud(500,190,1);K.hills(440);K.cypress(420,560,170);K.cypress(780,560,190);K.church(600,548,150);K.grass(540,'#8ea16c',50);
 K.setCam({HY:470});K.pavement(8,5,17,{c1:'#b09a78',c2:'#dccba2',s:1.5});
 // cloister arcade
 let d=`M${L} ${T}H${R}V640H${R-30}V400`;
 path('M74 74H1126V640H1084V440A150 170 0 0 0 784 440V640H746V440A146 170 0 0 0 454 440V640H416V440A150 170 0 0 0 116 440V640H74Z','#d8c6a0',2.4);for(const x of [266,600,934])path(`M${x-162} 440A162 184 0 0 1 ${x+162} 440`,'none',1.6);K.bricks(74,80,1126,250,26,70,.35);path('M74 244H1126V256H74Z','#ead9b4',1.8);
 for(const x of [95,435,765,1105]){path(`M${x-30} 440H${x+30}V424H${x-30}Z`,'#ead9b4',2);path(`M${x-15} 440H${x+15}V620H${x-15}Z`,'#ead9b4',2);hl(x+3,x+15,444,618,5,.8,.7);path(`M${x-26} 620H${x+26}V644H${x-26}Z`,'#ead9b4',2);}path('M74 640H1126V664H74Z','#cdbb95',2);
 K.crucifix(600,160,1.1);
 who('john',390,846,540,{eyes:'sad',mouth:'open',tilt:6,armF:{t:[186,136],hand:'fist',abs:0,over:()=>{path('M4 -26L58 -32L62 6L8 12Z','#f7efd8',1.9);path('M4 -26L34 -8L58 -32','none',1.5);path(circ(34,-7,6),red,1.4);}},armB:{t:[150,166]}});
 who('friar',800,846,550,{flip:1,eyes:'sad',mouth:'open',lean:-3,armF:{t:[172,84]},armB:{t:[176,120]}});};
S['5_3']=()=>{K.setCam({HY:430});path(rect(74,74,1052,792),'#8f8573',0);K.bricks(74,74,1126,640,30,74,.5);
 path(K.archP(600,560,340,430),'#d8c6a0',2.4);clip(K.archP(600,560,300,408),()=>{path(rect(440,140,320,430),'#8d9ba0',0);hl(440,760,150,560,7,.8,.4);path('M440 500Q520 450 600 490T760 480V570H440Z','#7f957c',1.6);K.cypress(490,540,120);K.cypress(716,540,140);K.star(578,212,24);K.star(626,212,24);});path(K.archP(600,560,300,408),'none',2.4);
 for(const x of [230,970]){path(K.archP(x,560,190,300),'#6f6655',2.2);path(rect(x-80,500,160,60),'#a89c84',2);path(rect(x-88,490,176,14),'#cdbb95',1.8);}
 path(`M74 560H1126V${Bo}H74Z`,'#b0a48a',2);K.pavement(9,4.6,18,{c1:'#8f8068',c2:'#b9ab8c',s:1.5});K.veilNight(.14);
 for(const x of [395,805]){at(x,400,1.5,()=>K.torchP(40)());K.glow(x+14,310,120,.6);}
 who('ladyC',200,740,350,{eyes:'closed',tear:1,tilt:14,armF:{t:[130,70],hand:'flat',abs:-90}});who('friar',1010,740,360,{flip:1,eyes:'sad',tilt:12,armF:{t:[150,120],hand:'flat',abs:-60},armB:{t:[154,122],hand:'flat',abs:-60}});who('servM',900,720,330,{flip:1,eyes:'sad',tilt:12,hat:0,armF:{t:[140,170]}});who('gent',306,716,330,{eyes:'sad',tilt:12,cape:0,armF:{t:[150,110],hand:'fist',abs:0,under:()=>{path('M8 230L12 -90H16L18 230Z',wood,1.8);path('M14 -130L24 -92L14 -80L4 -92Z','#cdd3cf',1.8);}}});
 who('prince',602,600,330,{eyes:'sad',tilt:8,armF:{t:[126,140],hand:'flat'},shadow:0});
 const m=[602,526];who('capulet',502,740,420,{eyes:'sad',tear:1,tilt:8,armF:{w:[m[0]-14,m[1]],hand:'flat',abs:4}});who('montague',706,740,420,{flip:1,eyes:'sad',tear:1,tilt:8,armF:{w:[m[0]+20,m[1]-2],hand:'flat',abs:4}});
 path('M250 690H950L990 740H210Z','#e6dabd',2.4);path('M210 740H990V850H210Z','#cdbb95',2.4);path('M196 850H1004V866H196ZM196 736H1004V752H196Z','#ead9b4',2.2);for(let i=0;i<7;i++){const x=270+i*110;path(circ(x,800,34),'#ead9b4',1.8);at(x,800,.95,()=>i%2?path(K.mts,blue,1.6):path(K.hat,red,1.6));}
 K.fig({...K.cast.romeo,x:890,y:664,h:560,rot:-90,hat:0,eyes:'closed',sword:0,legF:[118,384],legB:[92,384],cape:0,armF:{t:[116,190],hand:'flat',abs:86}});
 K.fig({...K.cast.juliet,x:870,y:704,h:540,rot:-90,eyes:'closed',hemB:60,hemF:142,armB:{t:[124,152],hand:'flat'},armF:{t:[128,160],hand:'flat'}});
 for(const [x,y,c] of [[250,724,red],[300,732,paper],[420,734,gold],[640,734,paper],[760,736,red],[920,728,paper],[950,734,'#7f9fc0']])K.flower(x,y,1.3,c);};
const META={'3_1':['A plague on both your houses!','Wounded, Mercutio sinks into Benvolio\'s arms and shakes his fist as Romeo looks on in horror and Tybalt flees.'],
'3_2':['Ah me! What news? Why do you wring your hands?','The Nurse wrings her hands before Juliet, the rope ladder thrown down between them.'],
'3_3':['There on the ground, made drunk with his own tears','Romeo weeps on the floor of the cell while Friar Laurence points him out to the Nurse, who holds up Juliet\'s ring.'],
'3_4':['She shall be married to this noble earl','By candlelight, Capulet clasps hands with Count Paris on the marriage as Lady Capulet watches.'],
'3_5':['It was the lark, the herald of the morning','At daybreak, Romeo on the rope ladder reaches back to Juliet at her window; a lark sings in the pomegranate tree.'],
'4_1':['Take this small vial','Friar Laurence holds out the sleeping potion to Juliet in his cell while Paris departs through the door.'],
'4_2':['Pardon, I beseech you!','Juliet kneels before her father to beg his pardon as Lady Capulet, the Nurse and a servant look on.'],
'4_3':['Romeo, I come! This do I drink to you','Alone at night by candlelight, Juliet raises the vial, her dagger laid on the bed, as Tybalt\'s pale ghost appears.'],
'4_4':['You there, fetch drier logs','Capulet directs the wedding cooking: a spit turns at the fire while servants carry logs and quinces and the Nurse holds the keys.'],
'4_5':['Death lies on her like an untimely frost','Juliet lies as if dead on her bed, mourned by the Nurse, her parents and Paris, while Friar Laurence prays.'],
'5_1':['Come here, man. I can see that you are poor','In Mantua, Romeo offers a purse of gold to a ragged apothecary, whose shop is hung with an alligator and a tortoise.'],
'5_2':['I could not send it (here it is again)','In a cloister, Friar John hands the undelivered letter back to a dismayed Friar Laurence.'],
'5_3':['O brother Montague, give me your hand','Over the tomb where Romeo and Juliet lie side by side, Capulet and Montague clasp hands before the Prince.']};
module.exports={S,META};
