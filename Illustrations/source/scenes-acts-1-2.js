const K=require('./woodcut-kit');const {L,R,T,Bo,ink,paper,red,blue,gold,cream,wood,dkwood,lgreen,green,path,cpath,poly,line,rect,circ,group,clip,at,hl,who,rnd,P,n}=K;
const S={};
S['1_1']=()=>{K.sky('day',560);K.sun(600,170,34);K.cloud(410,200,.75);K.cloud(800,215,.8);K.hills(470);
 K.pavement(7,6,40);K.church(528,574,165);K.tower(712,572,250);K.palace(-1,K.PC);K.palace(1,K.PM);
 path('M440 690H760L790 716H410Z','#d8c6a0',2);path('M410 716H790V730H410ZM470 668H730L756 690H444Z','#ead9b4',2);hl(412,788,719,730,4);
 who('gent',520,668,190,{armF:{t:[150,170]}});who('gent',690,668,190,{flip:1,armF:{t:[150,170]},c1:'#5f7d4c',cape:0});
 who('prince',600,692,262,{armF:{t:[196,70],hand:'point'},armB:{t:[150,150],hand:'fist'},mouth:'open',eyes:'angry'});
 who('tybalt',150,742,250,{armF:{t:[140,170],hand:'fist',under:K.blade(110),abs:60}});who('benvolio',1040,742,250,{flip:1,armF:{t:[150,175],hand:'fist',under:K.blade(110),abs:60}});
 const c=who('capulet',290,800,300,{armF:{t:[180,96],hand:'open'},eyes:'angry',mouth:'open'});who('ladyC',212,812,284,{armF:{w:[c.pt(98,130)[0],c.pt(98,130)[1]]},armB:{t:[170,120]},eyes:'sad'});
 const m=who('montague',910,800,300,{flip:1,armF:{t:[184,110],hand:'fist'},eyes:'angry'});who('ladyM',988,812,284,{flip:1,armF:{w:m.pt(98,130)},armB:{t:[170,120]},eyes:'sad'});
 who('servC',452,824,270,{pose:'kneel',armF:{t:[165,190],hand:'open'},lean:14});who('servM',748,824,270,{pose:'kneel',flip:1,armF:{t:[165,190]},lean:14});
 K.fallenSword(520,846,.95,-9);K.fallenSword(690,838,.95,188);K.buckler(600,808,34);K.buckler(400,850,26);K.fallenSword(800,852,.8,-4);};
S['1_2']=()=>{K.setCam({CX:640,HY:470});K.sky('day',560);K.cloud(560,190,1);K.cloud(780,260,.7);K.hills(440);K.tower(690,505,240);K.pavement(6,6,44);K.cityWall(44,{hw:6});K.palace(-1,K.PO,{X0:6});K.palace(1,{...K.PC,wall:'#cf8f6a',shade:1},{X0:6});
 const l=[588,585];who('benvolio',892,838,440,{flip:1,armF:{t:[150,150]},armB:{t:[165,120],hand:'point'}});
 const r=who('romeo',720,846,450,{flip:1,tilt:10,armB:{t:[178,132],hand:'fist'}, armF:{t:[176,140],hand:'fist',abs:0,under:()=>at(8,-6,1.7,()=>K.torch||0)}});
 const h=r.f;path(`M${h[0]-86} ${h[1]-66}C${h[0]-60} ${h[1]-76} ${h[0]-36} ${h[1]-58} ${h[0]-8} ${h[1]-66}L${h[0]-2} ${h[1]+40}C${h[0]-30} ${h[1]+50} ${h[0]-60} ${h[1]+34} ${h[0]-80} ${h[1]+44}Z`,'#f7efd8',2.2);let d='';for(let i=0;i<9;i++)d+=`M${n(h[0]-74)} ${n(h[1]-52+i*10)}q28 -6 ${50+i*7%13} 1`;path(d,'none',1.4);path('M0 -8C8 -10 14 -6 13 0C12 6 4 8 0 6Z',K.skin,1.8,`transform="translate(${n(h[0]-14)} ${n(h[1]+10)}) scale(-1.2 1.2)"`);
 who('servC',430,846,420,{lean:6,mouth:'open',armF:{t:[178,150]},armB:{t:[132,30],bend:'fwd'}});
 at(250,856,1,()=>{path('M-40 0Q-30 -50 0 -46C10 -66 40 -58 38 -42C46 -36 40 -30 30 -32C30 -14 26 -6 26 0H18L14 -18H-14L-20 0H-28L-26 -18Z','#c9a06a',2);path('M-38 -6C-56 -14 -56 -36 -46 -42','none',4);path('M26 -56L18 -40M31 -47h.1M40 -44h1','none',3);});};
S['1_3']=()=>{const b=K.room({hw:4.6,ht:5.6,Zb:13,frieze:red});
 K.win(510,470,130,200,()=>{K.viewDay(510,470,130,200);at(538,450,.9,()=>{path('M-22 0V-60H22V0ZM-28 -60L0 -88L28 -60Z','#e6cfa0',1.6);path(circ(-9,-42,4)+circ(9,-42,4)+circ(-9,-24,4)+circ(9,-24,4),ink,0);path('M-40 -84q8 -8 12 0q6 -8 12 0','none',1.8);path('M26 -100q8 -8 12 0q6 -8 12 0','none',1.8);});});
 K.tapestry(306,310,92,170,red,K.hat);K.tapestry(740,300,110,190,'#8a3a30',K.hat);
 K.rug(300,770,600,70,'#7f2430');
 K.table(900,700,150,120,{cloth:'#8a3a30'});K.candle(930,570,34,1,0);at(1000,568,1,()=>{path('M-6 0H6V-20H-6ZM-16 0H16V6H-16Z',gold,1.6);path(circ(0,-52,32,36),gold,2);path(circ(0,-52,24,28),'#bcd0d2',1.6);path('M-12 -60L4 -76M-10 -46L14 -70','none',1);});
 K.chair(292,822,1.18);who('nurse',290,832,470,{pose:'sit',mouth:'open',armF:{t:[176,64],hr:-20},armB:{t:[178,150]},shadow:0});
 who('juliet',640,838,440,{flip:1,armF:{t:[136,156],hand:'flat'},armB:{t:[142,150]},tilt:6});who('ladyC',880,846,490,{flip:1,armF:{t:[150,150],hand:'flat'},eyes:'normal'});};
S['1_4']=()=>{K.sky('night',600);K.smallStars(26,330);K.setCam({HY:540});K.pavement(7,6,40,{c1:'#8d6a58',c2:'#b7a988'});K.cityWall(40);K.palace(-1,K.PC,{HT:7.6});K.palace(1,K.PO,{HT:7.6});K.veilNight(.42);
 // the dream of Queen Mab
 const c='#e9e3cf';path('M250 330C200 330 190 280 240 272C230 226 300 206 330 232C350 176 440 170 462 206C500 150 600 150 630 192C670 150 780 156 796 206C850 180 910 214 890 256C950 262 940 326 890 330C880 366 800 372 770 350C720 384 620 380 590 354C540 386 440 382 410 352C370 376 270 370 250 330Z',c,3);path('M268 316C252 312 250 292 266 288M330 250C340 236 356 236 364 246M470 224C484 206 510 206 522 220M640 210C660 192 690 194 700 210M806 224C826 216 846 224 850 240M880 312C896 306 900 288 888 280M430 340C450 352 480 352 496 342M620 344C650 356 690 354 706 342','none',1.8);
 path('M590 420a16 10 0 1 0 32 0a16 10 0 1 0 -32 0ZM604 454a9 6 0 1 0 18 0a9 6 0 1 0 -18 0Z',c,2);
 at(400,300,1,()=>{who('julietNight',-6,14,150,{shadow:0,hairLong:1,pose:'sit',hat:'crown',hatc:gold,armF:{t:[176,110],hand:'fist'},wings:()=>{path('M92 90C40 20 -10 10 -20 50C-10 100 50 110 92 104C40 116 10 150 30 176C60 180 90 140 96 108Z','#cfdcd4',5);path('M90 94C50 50 10 40 -10 52M90 100C50 90 20 84 -2 70M92 106C64 126 48 150 38 166','none',3);}});
  path('M-74 -44C-78 10 -40 40 6 38C52 36 82 6 76 -40C50 -26 -44 -26 -74 -44Z','#a8713c',2.6);path('M-62 -30C-60 0 -30 26 0 32M-36 -26C-30 4 -14 24 6 34M-6 -24C-4 4 4 24 14 34M28 -26C28 0 28 20 26 32M56 -32C56 -10 48 10 42 24','none',1.5);
  for(const x of [-42,44]){path(circ(x,42,21),'none',5.5);cpath(circ(x,42,21),gold,2.6);let d='';for(let i=0;i<8;i++){const a=i*Math.PI/4;d+=`M${x} 42L${n(x+21*Math.cos(a))} ${n(42+21*Math.sin(a))}`;}path(d+circ(x,42,4),gold,1.6);}
  path('M-42 42H44','none',1);});
 for(let i=0;i<4;i++){const x=572+i*72,y=304+(i%2)*14;path(`M${x-22} ${y-4}L470 ${290}`,'none',1.1);at(x,y,1.15,()=>{path('M-8 -10C-26 -40 -10 -48 -2 -14ZM0 -12C-4 -44 16 -46 6 -12Z','#cfdcd4',1.4);path(circ(-14,0,11,7)+circ(2,-1,7,6)+circ(15,-3,7,6),'#5b4a3a',1.7);path('M-4 4L-10 18M2 5L1 19M8 3L14 17M18 -8Q24 -20 30 -18M16 -9Q18 -20 24 -24','none',1.7);});}
 path('M470 268C500 220 560 230 596 264','none',1.8);
 const tor=(x,y)=>K.glow(x,y,130);
 who('gent',180,800,320,{mask:1,armF:{t:[158,100],hand:'fist',abs:0,under:K.torchP()}});tor(230,570);
 who('gent',1040,800,320,{flip:1,mask:1,c1:'#7a4a6a',cape:'#4a2a46',hatc:'#4a2a46',armF:{t:[158,100],hand:'fist',abs:0,under:K.torchP()}});tor(990,570);
 who('romeo',330,838,390,{eyes:'sad',tilt:8,armF:{t:[156,110],hand:'fist',abs:0,under:K.torchP()}});tor(390,560);
 who('mercutio',640,846,420,{flip:1,mouth:'open',tilt:-14,lean:-4,armF:{t:[176,24],bend:'fwd'},armB:{t:[196,120]},legF:[146,384]});
 who('benvolio',850,838,390,{flip:1,armF:{t:[150,160],hand:'fist',under:()=>{}},mask:0,tilt:-8});};
S['1_5']=()=>{K.setCam({HY:450});const b=K.room({hw:7,ht:7.4,Zb:19,wall:'#d9b57c',frieze:red,tile:1.6});
 path(rect(b.x0,346,b.x1-b.x0,12),'#a87448',1.8);for(let i=0;i<5;i++)who(['gent','servC','gent','servM','gent'][i],b.x0+110+i*110,346,110,{shadow:0,flip:i%2,c1:['#5f7d4c',red,'#b5793a','#6fa0a4','#8a5f86'][i],armB:{t:[160,120]},armF:{t:[146,130],hand:'fist',over:()=>at(0,0,1.3,K.lute,-30)}});
 let d='';for(let x=b.x0+8;x<b.x1;x+=17)d+=`M${n(x)} 346v-34`;path(d,'none',4);cpath(d,cream,2);path(rect(b.x0,306,b.x1-b.x0,8),cream,1.8);
 for(const x of [330,470,730,870])K.tapestry(x-28,378,56,84,x<600?red:'#7f2430',K.hat);K.door(600,b.y1,74,130);
 // hanging lights
 for(const x of [440,760]){path(`M${x} 74V190`,'none',2.4);path(`M${x-64} 190Q${x} 226 ${x+64} 190L${x+58} 206Q${x} 240 ${x-58} 206Z`,gold,2);for(let i=-2;i<=2;i++)K.candle(x+i*27,200+(2-Math.abs(i))*6,14,.8);K.glow(x,190,120,.4);}
 const pr=(x,y,h,a,c)=>{const u=who('lady',x-h*.32,y,h,{c1:a,armF:{t:[186,70],hand:'flat'}});who('gent',x+h*.36,y,h,{flip:1,c1:c,cape:0,armF:{w:u.f,hand:'flat'},legF:[146,384]});};
 pr(330,650,190,'#6f8f5c','#b5793a');pr(860,650,190,'#8a5f86','#6fa0a4');pr(190,740,230,'#b5793a','#5f7d4c');
 const c=who('capulet',1040,790,330,{flip:1,eyes:'angry',armF:{w:[948,560]}});who('tybalt',930,800,330,{flip:1,armF:{t:[136,196],hand:'fist'},armB:{t:[176,130],hand:'point'}});
 const m=[602,512];who('juliet',496,850,490,{armF:{w:[m[0]-11,m[1]+14],hand:'flat',abs:-78},armB:{t:[128,160]}});who('romeo',712,852,510,{flip:1,mask:1,armF:{w:[m[0]+11,m[1]+14],hand:'flat',abs:-78},armB:{t:[128,170]}});};
S['2_1']=()=>{K.sky('night',640);K.smallStars(30,380);K.moon(250,180,40);K.hills(560,'#5f7a5c','#7f957c');
 path(rect(850,220,276,420),'#8d6a5c',2);K.bricks(850,220,1126,640,18,40,.6);path(rect(838,206,300,18),'#cdbb95',1.8);for(const x of [920,1050])K.win(x,400,60,120,()=>{path(rect(x-40,270,80,140),'#f0cf7a',0);});
 K.grass(620,'#6d8463',30);path(`M${L} 640L560 640L640 ${Bo}H${L}Z`,'#b7a988',1.8);let d='';for(let i=0;i<60;i++){const x=L+rnd()*480,y=655+rnd()*200;d+=`M${n(x)} ${n(y)}q10 -5 20 0`;}path(d,'none',1,'opacity=".6"');
 K.tree(760,700,400,{c:'#3f5a4a',c2:'#6d8a62'});K.tree(1050,760,470,{c:'#3f5a4a',c2:'#6d8a62'});
 path('M640 400L520 500V640L640 850Z','#b98a68',2.2);d='';for(let i=1;i<10;i++)d+=`M640 ${400+i*45}L520 ${500+i*14}`;for(let i=1;i<6;i++){const x=640-i*20;d+=`M${x} ${400+i*16.6}V${850-i*35}`;}path(d,'none',1.3,'opacity=".8"');
 path(rect(640,400,58,450),'#d8a878',2.2);K.bricks(640,400,698,850,22,34);path('M632 384H706V404H632ZM632 384L512 488V504L632 404Z','#ead2a4',2);
 path('M636 392C600 440 590 520 600 560M620 420q-18 2 -20 16M606 470q-18 0 -22 14M600 520q14 4 16 18','none',3);for(const [x,y] of [[606,440],[592,488],[612,470],[604,540],[586,520],[618,512],[632,430]])path(`M${x} ${y}c-12 -8 -14 4 -6 10c-8 6 2 14 8 6c8 6 14 -6 6 -10c4 -8 -4 -12 -8 -6Z`,green,1.3);
 K.veilNight(.24);
 who('benvolio',420,806,370,{mouth:'open',armF:{t:[128,58],abs:-10},armB:{t:[180,100]}});who('mercutio',220,826,390,{mouth:'open',lean:-6,armF:{t:[190,90]},armB:{t:[184,60]},tilt:-6});
 who('romeo',830,846,360,{pose:'kneel',flip:1,armF:{t:[150,170]},armB:{t:[136,60],hand:'point',abs:-80},eyes:'normal',tilt:-4});};
S['2_2']=()=>{K.sky('night',700);K.smallStars(34,420,90,640);K.moon(440,190,50);K.hills(600,'#5f7a5c','#7f957c');K.cypress(560,660,250,'#3f5a4a');K.cypress(614,660,190,'#3f5a4a');K.grass(660,'#6d8463',44);K.tree(170,740,420,{c:'#3f5a4a',c2:'#6d8a62',w:.5});
 path(rect(660,T,480,800),'#a8604a',2.4);K.bricks(660,T,1126,Bo,22,48,.55);let d='';for(let y=T;y<Bo;y+=6)d+=`M1010 ${y}H1126`;path(d,'none',.8,'opacity=".5"');
 path(rect(652,T,22,800),'#cdbb95',1.8);
 K.veilNight(.26);
 path(K.archP(860,560,250,440),cream,2.4);path(K.archP(860,560,206,416),'#f0cf7a',2.2);K.glow(860,360,230,.7);
 clip(rect(660,T,466,574),()=>who('juliet',850,756,540,{flip:1,tilt:12,shadow:0,armB:{t:[150,150]},armF:{t:[128,100],abs:-84,hand:'flat'}}));
 // balcony
 path('M690 556H1040V536H690Z','#ead9b4',2.4);path('M700 666H1030V648H700Z','#ead9b4',2.4);for(let x=716;x<1020;x+=33)path(`M${x} 556H${x+18}C${x+14} 572 ${x+26} 590 ${x+20} 612C${x+16} 628 ${x+14} 636 ${x+18} 648H${x}C${x+4} 636 ${x+2} 628 ${x-2} 612C${x-8} 590 ${x+4} 572 ${x} 556Z`,'#ead9b4',2);path('M688 666H1042L1024 690H706Z','#d8c6a0',2.2);for(const x of [740,960])path(`M${x} 690H${x+40}C${x+38} 720 ${x+26} 744 ${x+2} 756Z`,'#d8c6a0',2);
 
 path('M676 866C690 780 670 740 700 690C716 650 690 620 712 580C722 560 706 548 716 530M690 790q-22 -8 -26 -24M694 706q20 6 30 -6M702 640q-18 -4 -24 -18','none',4);cpath('M676 866C690 780 670 740 700 690C716 650 690 620 712 580C722 560 706 548 716 530','#6d8a4c',1.6);
 for(let i=0;i<22;i++){const y=850-i*15,x=692+16*Math.sin(i*1.7)+(i%2?16:-14);path(`M${n(x)} ${y}c-16 -10 -18 6 -8 12c-10 8 4 18 10 8c10 8 18 -8 8 -13c6 -10 -6 -16 -10 -7Z`,green,1.4);if(i%4==1){path(circ(x+4,y-6,6),paper,1.3);}}
 const r=who('romeo',400,848,500,{tilt:-24,lean:-3,eyes:'normal',armF:{t:[188,44],bend:'fwd'},armB:{t:[128,150]},legF:[140,384]});};
S['2_3']=()=>{K.sky('dawn',620);K.sun(720,430,44);K.smallStars(8,170,100,420);K.crescent(180,160,28);K.cloud(480,200,.9,'#f3d9b4');K.cloud(900,230,1,'#f3d9b4');K.hills(500);K.church(1056,545,100);
 K.grass(590,'#8ea16c',110);
 path('M74 250L270 330V690L74 760Z','#d8c6a0',2.2);let d='';for(let i=1;i<14;i++)d+=`M74 ${250+i*36}L270 ${330+i*26}`;path(d,'none',1.2,'opacity=".6"');path('M74 210L300 316V340L74 244Z','#b9583c',2.2);path('M112 744V470C112 400 204 404 204 482V712Z',cream,2);path('M124 740V474C124 414 194 416 194 486V716Z',ink,2);K.crucifix(236,400,.6);
 path(`M74 790L270 700C500 690 640 740 760 ${Bo}H74Z`,'#d9c79a',1.6);
 for(const [x,y,s] of [[330,720,1.6],[380,770,1.9],[300,800,2]])at(x,y,s,()=>{path('M0 0C-6 -20 -20 -24 -22 -36C-8 -34 0 -24 0 -10C2 -30 10 -40 20 -44C20 -28 10 -14 2 0Z',lgreen,1.2);K.flower(0,-46,1,'#7f9fc0');});
 who('romeo',950,790,400,{flip:1,armF:{t:[176,110]},armB:{t:[140,160]},legF:[140,384]});
 const f=who('friar',560,846,500,{tilt:12,armB:{t:[150,186],hand:'fist'},armF:{t:[176,104],hand:'fist',abs:-10,under:()=>K.flower(12,-30,1.9,'#8a5f86')}});K.basket(f.b[0]+12,f.b[1]+76,1.35);path(`M${f.b[0]-6} ${f.b[1]+2}h28`,'none',0);
 for(const [x,y] of [[760,820],[850,846],[1060,830]])K.flower(x,y,1.7,[red,gold,paper][x%3]);};
S['2_4']=()=>{K.setCam({CX:520,HY:480});K.sky('day',560);K.sun(330,150,30);K.cloud(560,220,1);K.cloud(720,170,.7);K.hills(450);K.church(520,532,150);K.tower(430,532,220);K.pavement(8,6,46);K.palace(-1,K.PO,{X0:7});K.palace(1,{...K.PC,wall:'#c9a06a',shade:1},{X0:8});
 // awning stall
 who('benvolio',210,800,370,{armF:{t:[150,140]},armB:{t:[176,110],hand:'point'}});who('romeo',330,822,390,{armF:{t:[140,150]}});
 who('mercutio',500,846,410,{hat:0,lean:42,tilt:-34,mouth:'open',legF:[170,384],legB:[62,384],armF:{t:[70,190],bend:'fwd',hand:'fist',over:()=>at(24,6,1,()=>{path('M-14 14C-20 -8 0 -22 22 -16C40 -10 42 2 38 10Z','#5f7d4c',2);path('M-16 18L40 8L40 15L-14 25Z',cream,1.7);path('M-6 0C-20 -14 -38 -18 -54 -6C-40 -4 -28 8 -8 8Z',red,1.8);})},armB:{t:[190,150]}});
 who('servC',1016,836,380,{flip:1,c1:'#c9a06a',hatc:'#8a5a38',hose:['#dcd2b4','#dcd2b4'],armF:{t:[158,130],hand:'fist',abs:-30,under:()=>path('M10 0L20 -30C-10 -44 -14 -78 20 -96C60 -84 60 -48 28 -30L16 2Z',gold,2)},armB:{t:[150,170]}});
 who('nurse',820,846,450,{flip:1,hemB:-14,hemF:186,tilt:-6,lean:-4,armF:{t:[168,150],hand:'fist',abs:60},armB:{t:[178,110]}});};
S['2_5']=()=>{K.sky('day',620);K.cloud(300,170,1.1);K.cloud(780,170,.9);K.sun(600,190,38);K.hills(500);
 path(rect(74,470,1052,130),'#d8a878',2);K.bricks(74,470,1126,600,18,42);path(rect(74,454,1052,20),'#ead2a4',2);K.grass(594,'#8ea16c',120);
 K.tree(210,700,560,{});K.tree(1000,690,540,{fruit:'#d9803a'});
 path('M250 846V738H720V846H690V766H280V846Z','#d8c6a0',2.2);path('M236 716H736V742H236Z','#ead9b4',2.2);hl(240,732,722,740,5);
 who('nurse',480,838,560,{pose:'sit',eyes:'sad',mouth:'open',tilt:-8,shadow:0,armF:{t:[66,150],bend:'fwd',hand:'flat'},armB:{t:[136,44],bend:'fwd',hand:'flat',abs:-110}});
 who('juliet',792,850,560,{pose:'kneel',flip:1,tilt:-10,eyes:'sad',mouth:'open',armF:{w:[640,640]},armB:{w:[628,600]}});};
S['2_6']=()=>{K.setCam({HY:480});const b=K.room({hw:4.2,ht:6.4,Zb:13,wall:'#cfc0a0',side:'#bfae8c',ceil:'#8d7f68',frieze:0,floor:['#b98a68','#dccba2']});
 path(K.archP(600,b.y1,360,470),'#ead9b4',2.2);path(K.archP(600,b.y1,320,446),'#4a6a86',2.2);for(let i=0;i<26;i++)K.star(462+rnd()*276,240+rnd()*200,5,gold);
 for(const x of [370,830])K.win(x,470,70,170,()=>K.viewDay(x,470,70,170));
 K.crucifix(600,272,.9);K.table(470,670,260,120,{cloth:'#f3ead4'});K.candle(500,540,46,1.2);K.candle(700,540,46,1.2);K.glow(500,470,70);K.glow(700,470,70);
 path('M380 716H820L860 760H340Z','#d8c6a0',2);path('M340 760H860V776H340Z','#ead9b4',2);
 who('friar',604,758,430,{tilt:6,armF:{t:[148,52],hand:'open',abs:-80},armB:{t:[130,130],hand:'flat'}});
 const m=[600,568];who('romeo',712,850,520,{flip:1,hat:0,armF:{w:[m[0]+16,m[1]],hand:'flat',abs:10},armB:{t:[128,150]}});who('juliet',488,850,500,{armF:{w:[m[0]-18,m[1]+4],hand:'flat',abs:6},armB:{t:[126,152]},torso:0});};
const META={'1_1':['Throw to the ground your weapons, forged in anger','Prince Escalus, on the steps of the square, commands the brawling Capulets and Montagues to drop their swords.'],
'1_2':['Please, sir, can you read?','On a Verona street, Capulet\'s servant asks Romeo to read the guest list aloud while Benvolio looks on.'],
'1_3':['It\'s eleven years now since the earthquake came','The Nurse, seated, tells her story to Juliet and Lady Capulet; a dovehouse stands beyond the window.'],
'1_4':['Oh, then I see Queen Mab has been with you','By torchlight, Mercutio conjures Queen Mab, riding in her hazelnut chariot across a cloud, for Romeo, Benvolio and the maskers.'],
'1_5':['And palm to palm is holy pilgrims\' kiss','Romeo and Juliet touch palms at the Capulet ball while guests dance, musicians play, and Capulet restrains Tybalt.'],
'2_1':['Romeo! My cousin Romeo!','Benvolio and Mercutio call for Romeo in the moonlit lane while he hides on the other side of the orchard wall.'],
'2_2':['It is the east, and Juliet is the sun','Under the moon, Romeo reaches up toward Juliet, who stands on the balcony above with a hand raised to her chin.'],
'2_3':['The gray-eyed morning smiles on frowning night','At sunrise, Friar Laurence gathers herbs into a basket outside his cell as Romeo arrives.'],
'2_4':['A sail, a sail!','Mercutio sweeps off his hat in a mocking bow to the Nurse and Peter, who carries her fan, as Romeo and Benvolio watch.'],
'2_5':['Sweet, sweet, sweet nurse, tell me, what says my love?','In the orchard, Juliet kneels and pleads for news while the Nurse, on a bench, complains of her aching head and back.'],
'2_6':['Till holy church has joined the two in one','Friar Laurence blesses Juliet and Romeo, who join hands before the altar of his cell.']};
module.exports={S,META};
