(() => {
"use strict";
const players=window.CRICKET_PLAYERS||[];
const $=id=>document.getElementById(id);
const panels=["intro-panel","question-panel","guess-panel","result-panel"];
const franchises={CSK:"Chennai Super Kings",DC:"Delhi Capitals",Deccan:"Deccan Chargers",GL:"Gujarat Lions",GT:"Gujarat Titans",KKR:"Kolkata Knight Riders",Kochi:"Kochi Tuskers Kerala",LSG:"Lucknow Super Giants",MI:"Mumbai Indians",PBKS:"Punjab Kings",PWI:"Pune Warriors India",RCB:"Royal Challengers Bengaluru",RR:"Rajasthan Royals",RPS:"Rising Pune Supergiant",SRH:"Sunrisers Hyderabad",UPW:"UP Warriorz",GG:"Gujarat Giants"};
const roleNames={B:"specialist batter",K:"wicketkeeper-batter",A:"all-rounder",W:"specialist bowler"};
const bank=[
{id:"gender",category:"PLAYER PROFILE",text:"Is your player a male cricketer?",get:p=>p.gender==="M",priority:1},
{id:"age30",category:"PLAYER PROFILE",text:"Was your player already 30 or older on 1 January 2026?",get:p=>p.ageOver30,priority:2},
{id:"commentator",category:"OFF-FIELD",text:"Has your player worked as a cricket commentator?",get:p=>p.commentator,priority:3},
{id:"domestic-delhi",category:"DOMESTIC CRICKET",text:"Has your player represented Delhi in domestic cricket?",get:p=>p.domesticState==="Delhi",priority:4},
{id:"domestic-maharashtra",category:"DOMESTIC CRICKET",text:"Has your player represented Maharashtra in domestic cricket?",get:p=>p.domesticState==="Maharashtra",priority:5},
{id:"domestic-karnataka",category:"DOMESTIC CRICKET",text:"Has your player represented Karnataka in domestic cricket?",get:p=>p.domesticState==="Karnataka",priority:6},
{id:"wc-captain",category:"LEADERSHIP",text:"Has your player captained India at a Cricket World Cup?",get:p=>p.worldCupCaptain,priority:7},
{id:"ipl-title",category:"INDIAN PREMIER LEAGUE",text:"Has your player won an IPL title as a player?",get:p=>p.iplTitle,priority:8},
{id:"role-K",category:"PLAYING ROLE",text:"Is your player primarily a wicketkeeper-batter?",get:p=>p.role==="K",priority:9},
{id:"role-A",category:"PLAYING ROLE",text:"Is your player an all-rounder?",get:p=>p.role==="A",priority:10},
{id:"role-W",category:"PLAYING ROLE",text:"Is your player primarily a bowler?",get:p=>p.role==="W",priority:11},
{id:"bat-L",category:"BATTING",text:"Does your player bat left-handed?",get:p=>p.batting==="L",priority:12},
{id:"bowl-P",category:"BOWLING",text:"Is your player primarily a pace bowler?",get:p=>p.bowling==="P",priority:13},
{id:"bowl-S",category:"BOWLING",text:"Is your player primarily a spin bowler?",get:p=>p.bowling==="S",priority:14},
{id:"opener",category:"BATTING",text:"Has your player regularly opened the batting for India?",get:p=>p.opener,priority:15},
{id:"captain",category:"LEADERSHIP",text:"Has your player captained India's senior international team?",get:p=>p.captain,priority:16},
{id:"meme-sara",category:"MEME CORNER 😂",text:"Does your cricketer like the word Sara? 😏",get:p=>p.memeTags?.includes("sara")||false,priority:80},
{id:"meme-dance",category:"MEME CORNER 😂",text:"Has your cricketer been spotted dancing with Yuzi Chahal’s ex-wife, Dhanashree? 💃",get:p=>p.memeTags?.includes("dance-dhanashree")||false,priority:81},
...["pre1990","1990s","2000s","2010s","2020s"].map((era,i)=>({id:"era-"+era,category:"CAREER ERA",text:"Did your player make their senior international debut "+({pre1990:"before 1990", "1990s":"in the 1990s","2000s":"in the 2000s","2010s":"in the 2010s","2020s":"in the 2020s"}[era])+"?",get:p=>p.debutEra===era,priority:30+i})),
...["CSK","DC","Deccan","GL","GT","KKR","Kochi","LSG","MI","PBKS","PWI","RCB","RR","RPS","SRH"].map((code,i)=>({id:"ipl-"+code,category:"INDIAN PREMIER LEAGUE",text:"Has your player represented "+franchises[code]+" in the IPL?",get:p=>Array.isArray(p.ipl)?p.ipl.includes(code):null,priority:40+i})),
...["GG","DC","MI","RCB","UPW"].map((code,i)=>({id:"wpl-"+code,category:"WOMEN'S PREMIER LEAGUE",text:"Has your player represented "+franchises[code]+" in the WPL?",get:p=>Array.isArray(p.wpl)?p.wpl.includes(code):null,priority:60+i}))
];;
let candidates=[],asked=[],history=[],answerLog=[],questionNumber=0,currentQuestion=null,guessedPlayer=null,eliminated=new Set();
const maxQuestions=bank.length;
function showPanel(id){panels.forEach(p=>$(p).classList.toggle("hidden",p!==id));}
function updateProgress(){$("question-count").textContent=questionNumber+" / "+maxQuestions;$("progress-fill").style.width=Math.min(100,questionNumber/maxQuestions*100)+"%";}
function snapshot(){history.push({candidates:candidates.slice(),asked:asked.slice(),answerLog:answerLog.slice(),questionNumber,currentQuestion,eliminated:[...eliminated]});}
function restore(s){candidates=s.candidates.slice();asked=s.asked.slice();questionNumber=s.questionNumber;currentQuestion=s.currentQuestion;answerLog=s.answerLog.slice();eliminated=new Set(s.eliminated||[]);}
function startGame(){candidates=players.slice();asked=[];history=[];answerLog=[];questionNumber=0;currentQuestion=null;guessedPlayer=null;eliminated=new Set();$("round-label").textContent="ROUND IN PROGRESS";updateProgress();nextStep();}
function questionScore(q){
let yes=0,no=0,unknown=0;
for(const p of candidates){const v=q.get(p);if(v===true)yes++;else if(v===false)no++;else unknown++;}
const known=yes+no;if(!yes||!no||known<2)return null;
return (1-Math.abs(yes-no)/known)*(known/candidates.length);
}
function chooseQuestion(){
const available=bank.filter(q=>!asked.includes(q.id)&&questionScore(q)!==null);
if(!available.length)return null;
available.sort((a,b)=>a.priority-b.priority||questionScore(b)-questionScore(a));
return available[0];
}
function rankCandidatesWithScores(){
return candidates.map((player,index)=>({player,index,score:answerLog.reduce((s,a)=>{
if(a.value==="unsure")return s;
const q=bank.find(x=>x.id===a.id);if(!q)return s;
const v=q.get(player);if(v===null||v===undefined)return s;
return s+(v===(a.value==="yes")?1:-1);
},0)})).sort((a,b)=>b.score-a.score);
}
function rankCandidates(){return rankCandidatesWithScores().map(x=>x.player);}
function nextStep(){
if(!candidates.length){showResult("🤔","YOU'VE BEATEN ME","I couldn't find your player.","I ran out of matching profiles. Try another round or suggest a player to add.");return;}
const ranked=rankCandidatesWithScores();
const answeredCount=answerLog.filter(a=>a.value!=="unsure").length;
const q=chooseQuestion();
if((candidates.length===1&&answeredCount>=5)||!q||questionNumber>=maxQuestions){makeGuess(ranked[0].player);return;}
currentQuestion=q;$("back-button").disabled=history.length===0;$("guess-back-button").disabled=history.length===0;
$("question-category").textContent=q.category;$("question-text").textContent=q.text;
$("round-label").textContent="FOLLOWING THE CRICKET CLUES · "+candidates.length+" POSSIBLE PLAYERS";updateProgress();showPanel("question-panel");
}
function answer(value){
if(!currentQuestion)return;
snapshot();const q=currentQuestion;asked.push(q.id);answerLog.push({id:q.id,value});
if(value!=="unsure"){
const expected=value==="yes";
const matching=candidates.filter(p=>{const actual=q.get(p);return actual===null||actual===undefined||actual===expected;});
if(matching.length)candidates=matching;
}
questionNumber++;currentQuestion=null;nextStep();
}
function describe(p){const role=roleNames[p.role]||"Indian international cricketer";const hand=p.batting==="R"?"right-handed":p.batting==="L"?"left-handed":"";const bowl=p.bowling==="P"?"pace bowler":p.bowling==="S"?"spin bowler":"";return [role,hand?hand+" batter":"",bowl].filter(Boolean).join(" · ");}
function makeGuess(p){
guessedPlayer=p;$("round-label").textContent="MY BEST MATCH";$("guess-name").textContent=p.name;$("guess-role").textContent=describe(p);$("player-avatar").textContent="🏏";$("question-count").textContent=questionNumber+" QUESTIONS";$("progress-fill").style.width="100%";
const box=$("other-guesses");box.replaceChildren();const others=rankCandidates().filter(x=>x.name!==p.name).slice(0,5);
if(others.length){const label=document.createElement("p");label.textContent="Could it be one of these instead?";const list=document.createElement("div");list.className="candidate-list";others.forEach(other=>{const b=document.createElement("button");b.className="candidate-choice";b.textContent=other.name;b.addEventListener("click",()=>selectAlternate(other));list.appendChild(b);});box.append(label,list);box.classList.remove("hidden");}else box.classList.add("hidden");
$("guess-back-button").disabled=history.length===0;showPanel("guess-panel");
}
function selectAlternate(p){guessedPlayer=p;$("guess-name").textContent=p.name;$("guess-role").textContent=describe(p);}
function showResult(icon,kicker,title,copy){$("round-label").textContent="ROUND COMPLETE";$("result-icon").textContent=icon;$("result-kicker").textContent=kicker;$("result-title").textContent=title;$("result-copy").textContent=copy;showPanel("result-panel");}
function wrongGuess(){if(guessedPlayer)eliminated.add(guessedPlayer.name);candidates=candidates.filter(p=>!eliminated.has(p.name));if(!candidates.length){showResult("🫡","YOU WIN THIS ROUND","You've outsmarted me!","That player may not be in my database. Try another round or suggest an addition.");return;}nextStep();}
function goBack(){const s=history.pop();if(!s)return;restore(s);$("round-label").textContent="ROUND IN PROGRESS";$("back-button").disabled=history.length===0;$("guess-back-button").disabled=history.length===0;updateProgress();if(currentQuestion){$("question-category").textContent=currentQuestion.category;$("question-text").textContent=currentQuestion.text;showPanel("question-panel");}else nextStep();}
function reset(){candidates=[];asked=[];history=[];answerLog=[];questionNumber=0;currentQuestion=null;guessedPlayer=null;eliminated=new Set();$("round-label").textContent="READY WHEN YOU ARE";$("question-count").textContent="0 / "+maxQuestions;$("progress-fill").style.width="0";showPanel("intro-panel");}
$("start-button").addEventListener("click",startGame);
document.querySelectorAll("[data-answer]").forEach(b=>b.addEventListener("click",()=>answer(b.dataset.answer)));
$("back-button").addEventListener("click",goBack);$("guess-back-button").addEventListener("click",goBack);
$("correct-button").addEventListener("click",()=>showResult("🏆","WHAT A MATCH","Got it in "+questionNumber+(questionNumber===1?" question!":" questions!"),"Challenge me again?"));
$("wrong-button").addEventListener("click",wrongGuess);$("play-again-button").addEventListener("click",reset);
document.addEventListener("keydown",e=>{if($("question-panel").classList.contains("hidden"))return;const k=e.key.toLowerCase();if(k==="y")answer("yes");else if(k==="n")answer("no");else if(k==="u")answer("unsure");});
$("question-count").textContent="0 / "+maxQuestions;
document.querySelector(".hero-meta").innerHTML="<span>✦ "+players.length+" player profiles</span><span>✦ Adaptive questions</span><span>✦ Free to play</span>";
$("intro-panel").querySelector(".intro-text > p:not(.mini-label)").textContent="Think of an Indian international cricketer in the database — men or women, across generations. I'll use smart questions to narrow it down.";
$("intro-panel").querySelector(".intro-text h2").textContent="A bigger cricket brain. A tougher challenge.";
$("intro-panel").querySelector(".intro-text .mini-label").textContent="FREE TO PLAY · NO SIGN-UP";
document.querySelector(".disclaimer").textContent="Curated offline knowledge base. Career and franchise details are incomplete where marked unknown. No paid APIs, accounts, subscriptions or in-game purchases.";
if(!players.length){$("start-button").disabled=true;$("intro-panel").querySelector(".intro-text > p:not(.mini-label)").textContent="The player database did not load. Please refresh.";}
})();