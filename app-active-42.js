(() => {
"use strict";
const players = window.CRICKET_PLAYERS || [];
const $ = id => document.getElementById(id);
const panels = ["intro-panel","question-panel","guess-panel","result-panel"];
const roleNames = {B:"specialist batter",K:"wicketkeeper-batter",A:"all-rounder",W:"specialist bowler"};
const bank = [
  {id:"gender",category:"PLAYER PROFILE",text:"Is your player a male cricketer?",get:p=>p.gender==="M",priority:1},
  {id:"age30",category:"PLAYER PROFILE",text:"Was your player 30 or older on 1 January 2026?",get:p=>p.ageOver30,priority:2},
  {id:"keeper",category:"PLAYING ROLE",text:"Is your player a wicketkeeper-batter?",get:p=>p.role==="K",priority:3},
  {id:"allrounder",category:"PLAYING ROLE",text:"Is your player an all-rounder?",get:p=>p.role==="A",priority:4},
  {id:"bowler",category:"PLAYING ROLE",text:"Is your player primarily a bowler?",get:p=>p.role==="W",priority:5},
  {id:"left",category:"BATTING",text:"Does your player bat left-handed?",get:p=>p.batting==="L",priority:6},
  {id:"pace",category:"BOWLING",text:"Is your player primarily a pace bowler?",get:p=>p.bowling==="P",priority:7},
  {id:"spin",category:"BOWLING",text:"Is your player primarily a spin bowler?",get:p=>p.bowling==="S",priority:8},
  {id:"opener",category:"BATTING",text:"Has your player regularly opened the batting for India?",get:p=>p.opener,priority:9},
  {id:"captain-test-odi",category:"LEADERSHIP",text:"Has your player captained India in Test or ODI cricket?",get:p=>p.captainTestODI,priority:10,weight:1.3},
  {id:"centuries-80",category:"CAREER RECORDS",text:"Has your player scored 80 or more international centuries?",get:p=>p.internationalCenturies80,priority:11,weight:1.6},
  {id:"tests-100",category:"CAREER RECORDS",text:"Has your player played 100 or more Test matches for India?",get:p=>p.testMatches100,priority:12,weight:1.4},
  {id:"rcb-captain",category:"INDIAN PREMIER LEAGUE",text:"Has your player captained Royal Challengers Bengaluru in the IPL?",get:p=>p.iplCaptainRCB,priority:13,weight:1.3},
  {id:"ipl-title",category:"INDIAN PREMIER LEAGUE",text:"Has your player won an IPL title as a player?",get:p=>p.iplTitle,priority:11},
  ...["Delhi","Mumbai","Karnataka","Punjab","Maharashtra","Tamil Nadu","Baroda","Uttar Pradesh","Bengal","Gujarat","Haryana"].map((state,i)=>({id:"state-"+state,category:"DOMESTIC CRICKET",text:"Has your player represented "+state+" in domestic cricket?",get:p=>p.domesticState===state,priority:20+i})),
  ...["CSK","MI","RCB","KKR","DC","SRH","GT","RR","PBKS","LSG"].map((team,i)=>({id:"ipl-"+team,category:"INDIAN PREMIER LEAGUE",text:"Has your player represented "+({CSK:"Chennai Super Kings",MI:"Mumbai Indians",RCB:"Royal Challengers Bengaluru",KKR:"Kolkata Knight Riders",DC:"Delhi Capitals",SRH:"Sunrisers Hyderabad",GT:"Gujarat Titans",RR:"Rajasthan Royals",PBKS:"Punjab Kings",LSG:"Lucknow Super Giants"}[team])+" in the IPL?",get:p=>p.gender==="F"?false:Array.isArray(p.ipl)?p.ipl.includes(team):null,priority:40+i})),
  ...["2000s","2010s","2020s"].map((era,i)=>({id:"era-"+era,category:"CAREER ERA",text:"Did your player make their senior international debut in the "+era+"?",get:p=>p.debutEra===era,priority:60+i}))
];
let candidates=[],asked=[],history=[],answerLog=[],questionNumber=0,currentQuestion=null,guessedPlayer=null,eliminated=new Set();
function showPanel(id){panels.forEach(p=>$(p).classList.toggle("hidden",p!==id));}
function updateProgress(){$("question-count").textContent=questionNumber+" / "+bank.length;$("progress-fill").style.width=Math.min(100,questionNumber/bank.length*100)+"%";}
function snapshot(){history.push({candidates:candidates.slice(),asked:asked.slice(),answerLog:answerLog.slice(),questionNumber,currentQuestion,eliminated:[...eliminated]});}
function restore(s){candidates=s.candidates.slice();asked=s.asked.slice();answerLog=s.answerLog.slice();questionNumber=s.questionNumber;currentQuestion=s.currentQuestion;eliminated=new Set(s.eliminated||[]);}
function startGame(){candidates=players.slice();asked=[];history=[];answerLog=[];questionNumber=0;currentQuestion=null;guessedPlayer=null;eliminated=new Set();$("round-label").textContent="ROUND IN PROGRESS";updateProgress();nextStep();}
function scoreQuestion(q){let yes=0,no=0,known=0;for(const p of candidates){const v=q.get(p);if(v===true){yes++;known++;}else if(v===false){no++;known++;}}if(!yes||!no||known<2)return null;const balance=1-Math.abs(yes-no)/known;const coverage=known/candidates.length;return balance*coverage*(q.weight||1);}
function chooseQuestion(){const available=bank.filter(q=>!asked.includes(q.id)&&scoreQuestion(q)!==null);if(!available.length)return null;available.sort((a,b)=>scoreQuestion(b)-scoreQuestion(a)||a.priority-b.priority);return available[0];}
function ranked(){return candidates.map((player,index)=>({player,index,score:answerLog.reduce((s,a)=>{if(a.value==="unsure")return s;const q=bank.find(x=>x.id===a.id);if(!q)return s;const v=q.get(player);if(v===null||v===undefined)return s;return s+(v===(a.value==="yes")?2:-2);},0)})).sort((a,b)=>b.score-a.score||a.index-b.index).map(x=>x.player);}
function nextStep(){
 if(!candidates.length){showResult("🤔","NO MATCH YET","I couldn't narrow it down","Try another round or suggest a famous active Indian international.");return;}
 const q=chooseQuestion();
 if(candidates.length===1){makeGuess(candidates[0]);return;}
 if(!q){showResult("🧠","NEED ONE MORE CLUE","I can't make a confident guess yet","The remaining players share the clues I have. Try again with a more specific answer, or suggest another player to add.");return;}
 currentQuestion=q;$("back-button").disabled=history.length===0;$("guess-back-button").disabled=history.length===0;
 $("question-category").textContent=q.category;$("question-text").textContent=q.text;
 $("round-label").textContent="CRICKET CLUES · "+candidates.length+" POSSIBLE PLAYERS";updateProgress();showPanel("question-panel");
}
function answer(value){
 if(!currentQuestion)return;
 const q=currentQuestion;
 if(value!=="unsure"){
   const expected=value==="yes";
   const matching=candidates.filter(p=>{const actual=q.get(p);return actual===null||actual===undefined||actual===expected;});
   if(!matching.length){
     const helper=$("question-panel").querySelector(".helper-text");
     helper.textContent="That answer conflicts with every remaining player profile. Please recheck it, or choose Not sure.";
     helper.classList.add("answer-warning");
     return;
   }
 }
 snapshot();asked.push(q.id);answerLog.push({id:q.id,value});
 if(value!=="unsure"){const expected=value==="yes";candidates=candidates.filter(p=>{const actual=q.get(p);return actual===null||actual===undefined||actual===expected;});}
 questionNumber++;currentQuestion=null;
 const helper=$("question-panel").querySelector(".helper-text");helper.textContent="Choose the answer that fits best.";helper.classList.remove("answer-warning");
 nextStep();
}
function describe(p){const role=roleNames[p.role]||"Indian international cricketer";const hand=p.batting==="R"?"right-handed":p.batting==="L"?"left-handed":"";const bowl=p.bowling==="P"?"pace bowler":p.bowling==="S"?"spin bowler":"";return [role,hand?hand+" batter":"",bowl].filter(Boolean).join(" · ");}
function makeGuess(p){
 guessedPlayer=p;$("round-label").textContent="MY BEST MATCH";$("guess-name").textContent=p.name;$("guess-role").textContent=describe(p);$("player-avatar").textContent="🏏";$("question-count").textContent=questionNumber+" QUESTIONS";$("progress-fill").style.width="100%";
 const box=$("other-guesses");box.replaceChildren();const others=ranked().filter(x=>x.name!==p.name).slice(0,3);
 if(others.length){const label=document.createElement("p");label.textContent="Could it be one of these instead?";const list=document.createElement("div");list.className="candidate-list";others.forEach(other=>{const b=document.createElement("button");b.className="candidate-choice";b.textContent=other.name;b.addEventListener("click",()=>selectAlternate(other));list.appendChild(b);});box.append(label,list);box.classList.remove("hidden");}else box.classList.add("hidden");
 $("guess-back-button").disabled=history.length===0;showPanel("guess-panel");
}
function selectAlternate(p){guessedPlayer=p;$("guess-name").textContent=p.name;$("guess-role").textContent=describe(p);}
function showResult(icon,kicker,title,copy){$("round-label").textContent="ROUND COMPLETE";$("result-icon").textContent=icon;$("result-kicker").textContent=kicker;$("result-title").textContent=title;$("result-copy").textContent=copy;showPanel("result-panel");}
function wrongGuess(){if(guessedPlayer)eliminated.add(guessedPlayer.name);candidates=candidates.filter(p=>!eliminated.has(p.name));if(!candidates.length){showResult("🫡","YOU WIN THIS ROUND","You've outsmarted me!","That player isn't in my active-player shortlist. Try another round.");return;}nextStep();}
function goBack(){const s=history.pop();if(!s)return;restore(s);$("round-label").textContent="ROUND IN PROGRESS";updateProgress();const helper=$("question-panel").querySelector(".helper-text");helper.textContent="Choose the answer that fits best.";helper.classList.remove("answer-warning");if(currentQuestion){$("question-category").textContent=currentQuestion.category;$("question-text").textContent=currentQuestion.text;showPanel("question-panel");}else nextStep();}
function reset(){candidates=[];asked=[];history=[];answerLog=[];questionNumber=0;currentQuestion=null;guessedPlayer=null;eliminated=new Set();$("round-label").textContent="READY WHEN YOU ARE";$("question-count").textContent="0 / "+bank.length;$("progress-fill").style.width="0";showPanel("intro-panel");}
$("start-button").addEventListener("click",startGame);
document.querySelectorAll("[data-answer]").forEach(b=>b.addEventListener("click",()=>answer(b.dataset.answer)));
$("back-button").addEventListener("click",goBack);$("guess-back-button").addEventListener("click",goBack);
$("correct-button").addEventListener("click",()=>showResult("🏆","WHAT A MATCH","Got it in "+questionNumber+(questionNumber===1?" question!":" questions!"),"Challenge me again?"));
$("wrong-button").addEventListener("click",wrongGuess);$("play-again-button").addEventListener("click",reset);
document.addEventListener("keydown",e=>{if($("question-panel").classList.contains("hidden"))return;const k=e.key.toLowerCase();if(k==="y")answer("yes");else if(k==="n")answer("no");else if(k==="u")answer("unsure");});
$("question-count").textContent="0 / "+bank.length;
document.querySelector(".hero-meta").innerHTML="<span>✦ "+players.length+" active player profiles</span><span>✦ Handcrafted cricket clues</span><span>✦ Free to play</span>";
$("intro-panel").querySelector(".intro-text > p:not(.mini-label)").textContent="Think of a famous active Indian international cricketer — I'll narrow it down with cricket-specific questions.";
$("intro-panel").querySelector(".intro-text h2").textContent="Only the stars. Smarter cricket clues.";
$("intro-panel").querySelector(".intro-text .mini-label").textContent="FREE TO PLAY · NO SIGN-UP";
document.querySelector(".disclaimer").textContent="Small curated shortlist of active Indian international cricketers. Retired players and domestic-only names are excluded.";
if(!players.length){$("start-button").disabled=true;$("intro-panel").querySelector(".intro-text > p:not(.mini-label)").textContent="The player database did not load. Please refresh.";}
})();