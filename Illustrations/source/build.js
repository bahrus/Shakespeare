// Redraws the scene illustrations: node build.js [act_scene ...]   e.g. node build.js 2_2 5_3
// (The Act 1 Prologue picture was drawn separately and is not rebuilt here.)
const path=require('path'),kit=require('./woodcut-kit');
const only=process.argv.slice(2);
for(const {S,META} of [require('./scenes-acts-1-2'),require('./scenes-acts-3-5')])
  for(const key in S){
    if(only.length&&!only.includes(key))continue;
    const [act,scene]=key.split('_');
    S[key]();
    kit.finish(path.join(__dirname,'..',`Romeo_and_Juliet_Act_${act}_Scene_${scene}.svg`),...META[key]);
  }
