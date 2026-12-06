(() => {
"use strict";
const players=window.CRICKET_PLAYERS||[];
const $=id=>document.getElementById(id);
const panels=["intro-panel","question-panel","guess-panel","result-panel"];
const franchises={CSK:"Chennai Super Kings",DC:"Delhi Capitals",Deccan:"Deccan Chargers",GL:"Gujarat Lions",GT:"Gujarat Titans",KKR:"Kolkata Knight Riders",Kochi:"Kochi Tuskers Kerala",LSG:"Lucknow Super Giants",MI:"Mumbai Indians",PBKS:"Punjab Kings",PWI:"Pune Warriors India",RCB:"Royal Challengers Bengaluru",RR:"Rajasthan Royals",RPS:"Rising Pune Supergiant",SRH:"Sunrisers Hyderabad",UPW:"UP Warriorz",GG:"Gujarat Giants"};
const roleNames={B:"specialist batter",K:"wicketkeeper-batter",A:"all-rounder",W:"specialist bowler"};
const bank=[
{id:"gender",category:"PLAYER PROFILE",text:"Is your player a male cricketer?",get:p=>p.gender==="M"},
...Object.entries(roleNames).map(([code,label])=>({id:"role-"+code,category:"PLAYING ROLE",text:"Is your player primarily a "+label+"?",get:p=>p.role===code})),
{id:"bat-R",category:"BATTING",text:"Does your player bat right-handed?",get:p=>p.batting==="R"},
{id:"bat-L",category:"BATTING",text:"Does your player bat left-handed?",get:p=>p.batting==="L"},
{id:"bowl-P",category:"BOWLING",text:"Is your player primarily a pace bowler?",get:p=>p.bowling==="P"},
{id:"bowl-S",category:"BOWLING",text:"Is your player primarily a spin bowler?",get:p=>p.bowling==="S"},
{id:"bowl-N",category:"BOWLING",text:"Is your player not primarily a bowler?",get:p=>p.bowling==="N"},
{id:"opener",category:"BATTING",text:"Has your player regularly opened the batting for India?",get:p=>p.opener},
{id:"captain",category:"LEADERSHIP",text:"Has your player captained India's senior international team?",get:p=>p.captain},
{id:"meme-sara",category:"MEME CORNER 😂",text:"Does your cricketer like the word Sara? 😏",get:p=>p.memeTags?.includes("sara")||false},
{id:"meme-dance",category:"MEME CORNER 😂",text:"Is your cricketer associated with that viral dance clip featuring Dhanashree Verma? 💃",get:p=>p.memeTags?.includes("dance-dhanashree")||false},
{id:"era-pre1990",category:"CAREER ERA",text:"Did your player make their senior international debut before 1990?",get:p=>p.debutEra==="pre1990"},
{id:"era-1990s",category:"CAREER ERA",text:"Did your player make their senior international debut in the 1990s?",get:p=>p.debutEra==="1990s"},
{id:"era-2000s",category:"CAREER ERA",text:"Did your player make their senior international debut in the 2000s?",get:p=>p.debutEra==="2000s"},
{id:"era-2010s",category:"CAREER ERA",text:"Did your player make their senior international debut in the 2010s?",get:p=>p.debutEra==="2010s"},
{id:"era-2020s",category:"CAREER ERA",text:"Did your player make their senior international debut in the 2020s?",get:p=>p.debutEra==="2020s"},
...["CSK","DC","Deccan","GL","GT","KKR","Kochi","LSG","MI","PBKS","PWI","RCB","RR","RPS","SRH"].map(code=>({id:"ipl-"+code,category:"INDIAN PREMIER LEAGUE",text:"Has your player represented "+franchises[code]+" in the IPL?",get:p=>Array.isArray(p.ipl)?p.ipl.includes(code):null})),
...["GG","DC","MI","RCB","UPW"].map(code=>({id:"wpl-"+code,category:"WOMEN'S PREMIER LEAGUE",text:"Has your player represented "+franchises[code]+" in the WPL?",get:p=>Array.isArray(p.wpl)?p.wpl.includes(code):null}))
];
let candidates=[],asked=[],history=[],answerLog=[],questionNumber=0,currentQuestion=null,guessedPlayer=null,eliminated=new Set();
const maxQuestions=bank.length;
function showPanel(id){panels.forEach(p=>$(p).classList.toggle("hidden",p!==id));}
function updateProgress(){$("question-count").textContent=questionNumber+" / "+maxQuestions;$("progress-fill").style.width=Math.min(100,questionNumber/maxQuestions*100)+"%";}
function snapshot(){history.push({candidates:candidates.slice(),asked:asked.slice(),answerLog:answerLog.slice(),questionNumber,currentQuestion,eliminated:[...eliminated]});}
function restore(s){candidates=s.candidates.slice();asked=s.asked.slice();questionNumber=s.questionNumber;currentQuestion=s.currentQuestion;answerLog=s.answerLog.slice();eliminated=new Set(s.eliminated||[]);}
function startGame(){candidates=players.slice();asked=[];history=[];answerLog=[];questionNumber=0;currentQuestion=null;guessedPlayer=null;eliminated=new Set();$("round-label").textContent="ROUND IN PROGRESS";updateProgress();nextStep();}
function questionScore(q){let yes=0,no=0,unknown=0;for(const p of candidates){const v=q.get(p);if(v===true)yes++;else if(v===false)no++;else unknown++;}if(!yes||!no)return null;const n=candidates.length;return (yes*(yes+unknown)+no*(no+unknown))/(n*n)+(unknown/n)*0.45;}
function chooseQuestion(){let best=null,score=Infinity;for(const q of bank){if(asked.includes(q.id))continue;const s=questionScore(q);if(s!==null&&s<score){score=s;best=q;}}return best;}
function nextStep(){
candidates=candidates.filter(p=>!eliminated.has(p.name));
if(!candidates.length){showResult("🤔","YOU'VE BEATEN ME","I couldn't find your player.","That player may be missing from my database. You can suggest them after the round.");return;}
if(candidates.length===1||questionNumber>=maxQuestions){makeGuess(rankCandidates()[0]);return;}
const q=chooseQuestion();if(!q){makeGuess(rankCandidates()[0]);return;}
currentQuestion=q;$("back-button").disabled=history.length===0;$("guess-back-button").disabled=history.length===0;
$("question-category").textContent=q.category;$("question-text").textContent=q.text;
$("round-label").textContent="NARROWING DOWN "+candidates.length+" PLAYERS";updateProgress();showPanel("question-panel");
}
function answer(value){if(!currentQuestion)return;snapshot();const q=currentQuestion;asked.push(q.id);answerLog.push({id:q.id,value});if(value!=="unsure"){const yes=value==="yes";candidates=candidates.filter(p=>{const v=q.get(p);return v===null||v===undefined||v===yes;});}questionNumber++;currentQuestion=null;nextStep();}
function rankCandidates(){
const answered=answerLog.filter(a=>a.value!=="unsure");
return candidates.slice().map((player,index)=>{
let supported=0;
for(const answer of answered){const q=bank.find(item=>item.id===answer.id);if(!q)continue;const value=q.get(player);if(value!==null&&value!==undefined&&value===(answer.value==="yes"))supported++;}
const coverage=answered.length?supported/answered.length:0;
return {player,index,score:supported+coverage*0.2};
}).sort((a,b)=>b.score-a.score||a.index-b.index).map(x=>x.player);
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
function wrongGuess(){if(guessedPlayer)eliminated.add(guessedPlayer.name);const left=candidates.filter(p=>!eliminated.has(p.name));if(!left.length){showResult("🫡","YOU WIN THIS ROUND","You've outsmarted me!","That player may not be in my database. Try another round or suggest an addition.");return;}candidates=left;nextStep();}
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