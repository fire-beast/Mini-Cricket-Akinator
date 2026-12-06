(() => {
  "use strict";

  // Curated gameplay data, not a live international squad feed.
  // null means the game does not rely on that attribute to eliminate a player.
  const players = [
    {name:"Rohit Sharma",role:"Batter · Opening batter",gender:"male",over30:true,opener:true,keeper:false,allrounder:false,pacer:false,spinner:false,captain:true,iplMI:true,iplCSK:false,iplRCB:false,iplSRH:false,iplDC:false,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Virat Kohli",role:"Batter · Top order",gender:"male",over30:true,opener:false,keeper:false,allrounder:false,pacer:false,spinner:false,captain:true,iplMI:false,iplCSK:false,iplRCB:true,iplSRH:false,iplDC:false,delhi:true,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Shubman Gill",role:"Batter · Opening batter",gender:"male",over30:false,opener:true,keeper:false,allrounder:false,pacer:false,spinner:false,captain:true,iplMI:false,iplCSK:false,iplRCB:false,iplSRH:false,iplDC:false,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Ruturaj Gaikwad",role:"Batter · Opening batter",gender:"male",over30:false,opener:true,keeper:false,allrounder:false,pacer:false,spinner:false,captain:true,iplMI:false,iplCSK:true,iplRCB:false,iplSRH:false,iplDC:false,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"KL Rahul",role:"Wicketkeeper · Batter",gender:"male",over30:true,opener:true,keeper:true,allrounder:false,pacer:false,spinner:false,captain:true,iplMI:false,iplCSK:false,iplRCB:true,iplSRH:false,iplDC:true,delhi:false,karnataka:true,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Ravindra Jadeja",role:"All-rounder · Spin",gender:"male",over30:true,opener:false,keeper:false,allrounder:true,pacer:false,spinner:true,captain:false,iplMI:false,iplCSK:true,iplRCB:false,iplSRH:false,iplDC:false,delhi:false,karnataka:false,commentary:false,sword:true,worldCupHattrick:false},
    {name:"Ravichandran Ashwin",role:"All-rounder · Spin",gender:"male",over30:true,opener:false,keeper:false,allrounder:true,pacer:false,spinner:true,captain:false,iplMI:false,iplCSK:true,iplRCB:false,iplSRH:false,iplDC:false,delhi:false,karnataka:false,commentary:true,sword:false,worldCupHattrick:false},
    {name:"Hardik Pandya",role:"All-rounder · Pace",gender:"male",over30:true,opener:false,keeper:false,allrounder:true,pacer:true,spinner:false,captain:true,iplMI:true,iplCSK:false,iplRCB:false,iplSRH:false,iplDC:false,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Axar Patel",role:"All-rounder · Spin",gender:"male",over30:true,opener:false,keeper:false,allrounder:true,pacer:false,spinner:true,captain:false,iplMI:false,iplCSK:false,iplRCB:false,iplSRH:false,iplDC:true,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Washington Sundar",role:"All-rounder · Spin",gender:"male",over30:false,opener:false,keeper:false,allrounder:true,pacer:false,spinner:true,captain:false,iplMI:false,iplCSK:false,iplRCB:false,iplSRH:true,iplDC:false,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Jasprit Bumrah",role:"Bowler · Pace",gender:"male",over30:true,opener:false,keeper:false,allrounder:false,pacer:true,spinner:false,captain:false,iplMI:true,iplCSK:false,iplRCB:false,iplSRH:false,iplDC:false,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Mohammed Shami",role:"Bowler · Pace",gender:"male",over30:true,opener:false,keeper:false,allrounder:false,pacer:true,spinner:false,captain:false,iplMI:false,iplCSK:false,iplRCB:false,iplSRH:false,iplDC:false,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:true},
    {name:"Kuldeep Yadav",role:"Bowler · Spin",gender:"male",opener:false,keeper:false,allrounder:false,pacer:false,spinner:true,captain:false,iplMI:false,iplCSK:false,iplRCB:false,iplSRH:false,iplDC:true,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Arshdeep Singh",role:"Bowler · Pace",gender:"male",over30:false,opener:false,keeper:false,allrounder:false,pacer:true,spinner:false,captain:false,iplMI:false,iplCSK:false,iplRCB:false,iplSRH:false,iplDC:false,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Mohammed Siraj",role:"Bowler · Pace",gender:"male",over30:true,opener:false,keeper:false,allrounder:false,pacer:true,spinner:false,captain:false,iplMI:false,iplCSK:false,iplRCB:true,iplSRH:false,iplDC:false,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Deepak Chahar",role:"Bowler · Pace",gender:"male",over30:true,opener:false,keeper:false,allrounder:false,pacer:true,spinner:false,captain:false,iplMI:true,iplCSK:true,iplRCB:false,iplSRH:false,iplDC:false,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Shardul Thakur",role:"All-rounder · Pace",gender:"male",over30:true,opener:false,keeper:false,allrounder:true,pacer:true,spinner:false,captain:false,iplMI:false,iplCSK:true,iplRCB:false,iplSRH:false,iplDC:false,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Bhuvneshwar Kumar",role:"Bowler · Pace",gender:"male",over30:true,opener:false,keeper:false,allrounder:false,pacer:true,spinner:false,captain:false,iplMI:false,iplCSK:false,iplRCB:false,iplSRH:true,iplDC:false,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Harshal Patel",role:"Bowler · Pace",gender:"male",over30:true,opener:false,keeper:false,allrounder:false,pacer:true,spinner:false,captain:false,iplMI:false,iplCSK:false,iplRCB:false,iplSRH:true,iplDC:false,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Yuzvendra Chahal",role:"Bowler · Spin",gender:"male",over30:true,opener:false,keeper:false,allrounder:false,pacer:false,spinner:true,captain:false,iplMI:false,iplCSK:false,iplRCB:true,iplSRH:false,iplDC:false,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Rahul Tripathi",role:"Batter · Top order",gender:"male",over30:true,opener:false,keeper:false,allrounder:false,pacer:false,spinner:false,captain:false,iplMI:false,iplCSK:false,iplRCB:false,iplSRH:true,iplDC:false,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Suryakumar Yadav",role:"Batter · Middle order",gender:"male",over30:true,opener:false,keeper:false,allrounder:false,pacer:false,spinner:false,captain:true,iplMI:true,iplCSK:false,iplRCB:false,iplSRH:false,iplDC:false,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Shreyas Iyer",role:"Batter · Middle order",gender:"male",over30:true,opener:false,keeper:false,allrounder:false,pacer:false,spinner:false,captain:false,iplMI:false,iplCSK:false,iplRCB:false,iplSRH:false,iplDC:true,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Ishan Kishan",role:"Wicketkeeper · Batter",gender:"male",over30:false,opener:true,keeper:true,allrounder:false,pacer:false,spinner:false,captain:false,iplMI:true,iplCSK:false,iplRCB:false,iplSRH:false,iplDC:false,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Sanju Samson",role:"Wicketkeeper · Batter",gender:"male",over30:true,opener:true,keeper:true,allrounder:false,pacer:false,spinner:false,captain:false,iplMI:false,iplCSK:false,iplRCB:false,iplSRH:false,iplDC:false,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Rishabh Pant",role:"Wicketkeeper · Batter",gender:"male",over30:false,opener:false,keeper:true,allrounder:false,pacer:false,spinner:false,captain:true,iplMI:false,iplCSK:false,iplRCB:false,iplSRH:false,iplDC:true,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Shikhar Dhawan",role:"Batter · Opening batter",gender:"male",over30:true,opener:true,keeper:false,allrounder:false,pacer:false,spinner:false,captain:true,iplMI:false,iplCSK:false,iplRCB:false,iplSRH:false,iplDC:true,delhi:true,karnataka:false,commentary:true,sword:false,worldCupHattrick:false},
    {name:"Mayank Agarwal",role:"Batter · Opening batter",gender:"male",over30:true,opener:true,keeper:false,allrounder:false,pacer:false,spinner:false,captain:false,iplMI:false,iplCSK:false,iplRCB:false,iplSRH:true,iplDC:false,delhi:false,karnataka:true,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Prithvi Shaw",role:"Batter · Opening batter",gender:"male",over30:false,opener:true,keeper:false,allrounder:false,pacer:false,spinner:false,captain:false,iplMI:false,iplCSK:false,iplRCB:false,iplSRH:false,iplDC:true,delhi:true,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Smriti Mandhana",role:"Batter · Opening batter",gender:"female",over30:false,opener:true,keeper:false,allrounder:false,pacer:false,spinner:false,captain:true,iplMI:null,iplCSK:null,iplRCB:null,iplSRH:null,iplDC:null,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Deepti Sharma",role:"All-rounder · Spin",gender:"female",over30:false,opener:false,keeper:false,allrounder:true,pacer:false,spinner:true,captain:false,iplMI:null,iplCSK:null,iplRCB:null,iplSRH:null,iplDC:null,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Harmanpreet Kaur",role:"Batter · All-rounder",gender:"female",over30:true,opener:false,keeper:false,allrounder:true,pacer:false,spinner:false,captain:true,iplMI:null,iplCSK:null,iplRCB:null,iplSRH:null,iplDC:null,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Jemimah Rodrigues",role:"Batter · Middle order",gender:"female",over30:false,opener:false,keeper:false,allrounder:false,pacer:false,spinner:false,captain:false,iplMI:null,iplCSK:null,iplRCB:null,iplSRH:null,iplDC:null,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Richa Ghosh",role:"Wicketkeeper · Batter",gender:"female",over30:false,opener:false,keeper:true,allrounder:false,pacer:false,spinner:false,captain:false,iplMI:null,iplCSK:null,iplRCB:null,iplSRH:null,iplDC:null,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Renuka Singh",role:"Bowler · Pace",gender:"female",over30:false,opener:false,keeper:false,allrounder:false,pacer:true,spinner:false,captain:false,iplMI:null,iplCSK:null,iplRCB:null,iplSRH:null,iplDC:null,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false},
    {name:"Shafali Verma",role:"Batter · Opening batter",gender:"female",over30:false,opener:true,keeper:false,allrounder:false,pacer:false,spinner:false,captain:false,iplMI:null,iplCSK:null,iplRCB:null,iplSRH:null,iplDC:null,delhi:false,karnataka:false,commentary:false,sword:false,worldCupHattrick:false}
  ];

  const questions = [
    ["gender","PLAYER PROFILE","Is your player a man?"],
    ["opener","BATTING","Is your player usually an opening batter?"],
    ["keeper","ROLE","Is your player a wicketkeeper?"],
    ["allrounder","ROLE","Is your player an all-rounder?"],
    ["pacer","BOWLING","Is your player a fast bowler?"],
    ["spinner","BOWLING","Is your player a spin bowler?"],
    ["captain","LEADERSHIP","Has your player captained India at international level?"],
    ["iplCSK","IPL","Has your player represented Chennai Super Kings?"],
    ["iplMI","IPL","Has your player represented Mumbai Indians?"],
    ["iplRCB","IPL","Has your player represented Royal Challengers Bengaluru?"],
    ["iplSRH","IPL","Has your player represented Sunrisers Hyderabad?"],
    ["iplDC","IPL","Has your player represented Delhi Capitals?"],
    ["delhi","DOMESTIC CRICKET","Has your player represented Delhi in domestic cricket?"],
    ["karnataka","DOMESTIC CRICKET","Is your player associated with Karnataka cricket?"],
    ["sword","ICONIC MOMENT","Is your player known for celebrating milestones with a sword gesture?"],
    ["worldCupHattrick","WORLD CUP","Has your player taken a hat-trick in an ODI World Cup?"]
  ];

  const $ = (id) => document.getElementById(id);
  const panels = ["intro-panel","question-panel","guess-panel","result-panel"];
  let candidates = [];
  let asked = [];
  let history = [];
  let questionNumber = 0;
  let currentQuestion = null;
  let guessedPlayer = null;
  let eliminatedGuesses = [];

  function showPanel(id) {
    panels.forEach(panel => $(panel).classList.toggle("hidden", panel !== id));
  }
  function updateProgress() {
    $("question-count").textContent = questionNumber + " / " + questions.length;
    $("progress-fill").style.width = Math.min(100, questionNumber / questions.length * 100) + "%";
  }
  function startGame() {
    candidates = players.slice();
    asked = [];
    history = [];
    questionNumber = 0;
    guessedPlayer = null;
    eliminatedGuesses = [];
    $("round-label").textContent = "ROUND IN PROGRESS";
    updateProgress();
    nextStep();
  }
  function chooseQuestion() {
    const available = questions.filter(([key]) => !asked.includes(key));
    let best = null;
    let bestScore = Infinity;
    const total = candidates.length || 1;

    for (const question of available) {
      const key = question[0];
      const yesCount = candidates.filter(player => {
        const value = key === "gender" ? player.gender === "male" : player[key];
        return value === true;
      }).length;
      const noCount = candidates.filter(player => {
        const value = key === "gender" ? player.gender === "male" : player[key];
        return value === false;
      }).length;
      const unknownCount = total - yesCount - noCount;

      // Unknown facts stay in the candidate pool for either answer, so questions
      // with lots of missing data are less useful than clean binary splits.
      if (!yesCount || !noCount) continue;
      const expectedRemaining = (
        yesCount * (yesCount + unknownCount) +
        noCount * (noCount + unknownCount)
      ) / (total * total);
      const score = expectedRemaining + (unknownCount / total) * 0.35;

      if (score < bestScore) {
        bestScore = score;
        best = question;
      }
    }
    return best;
  }
  function nextStep() {
    candidates = candidates.filter(player => !eliminatedGuesses.includes(player.name));
    if (!candidates.length) {
      showResult("🤔","YOU'VE BEATEN ME","I couldn't find your player.","My current player pool doesn't include everyone. Try another round with a different player.");
      return;
    }
    if (candidates.length === 1 || questionNumber >= questions.length) {
      makeGuess(candidates[0]);
      return;
    }
    const question = chooseQuestion();
    if (!question) {
      makeGuess(candidates[0]);
      return;
    }
    currentQuestion = question;
    $("back-button").disabled = history.length === 0;
    $("guess-back-button").disabled = history.length === 0;
    $("question-category").textContent = question[1];
    $("question-text").textContent = question[2];
    $("round-label").textContent = "THINKING IT THROUGH";
    updateProgress();
    showPanel("question-panel");
  }
  function answer(value) {
    if (!currentQuestion) return;
    history.push({candidates:candidates.slice(), asked:asked.slice(), questionNumber, currentQuestion, eliminatedGuesses:eliminatedGuesses.slice()});
    const key = currentQuestion[0];
    asked.push(key);
    if (value !== "unsure") {
      const expected = value === "yes";
      candidates = candidates.filter(player => {
        const trait = key === "gender" ? player.gender === "male" : player[key];
        return trait === null || trait === undefined || trait === expected;
      });
    }
    questionNumber++;
    currentQuestion = null;
    nextStep();
  }
  function makeGuess(player) {
    guessedPlayer = player;
    $("round-label").textContent = "FINAL ANSWER";
    $("guess-name").textContent = player.name;
    $("guess-role").textContent = player.role + " · India";
    $("player-avatar").textContent = player.gender === "female" ? "🏏" : "🏏";
    $("question-count").textContent = questionNumber + " QUESTIONS";
    $("progress-fill").style.width = "100%";
    const others = candidates.filter(p => p.name !== player.name).slice(0,4);
    const box = $("other-guesses");
    box.innerHTML = "";
    if (others.length) {
      const label = document.createElement("p");
      label.textContent = "Or were you thinking of one of these?";
      const list = document.createElement("div");
      list.className = "candidate-list";
      others.forEach(other => {
        const button = document.createElement("button");
        button.className = "candidate-choice";
        button.textContent = other.name;
        button.addEventListener("click", () => selectAlternate(other));
        list.appendChild(button);
      });
      box.append(label,list);
      box.classList.remove("hidden");
    } else box.classList.add("hidden");
    showPanel("guess-panel");
  }
  function selectAlternate(player) {
    guessedPlayer = player;
    $("guess-name").textContent = player.name;
    $("guess-role").textContent = player.role + " · India";
  }
  function showResult(icon,kicker,title,copy) {
    $("round-label").textContent = "ROUND COMPLETE";
    $("result-icon").textContent = icon;
    $("result-kicker").textContent = kicker;
    $("result-title").textContent = title;
    $("result-copy").textContent = copy;
    showPanel("result-panel");
  }
  function correctGuess() {
    showResult("🏆","WHAT A MATCH","Got it in " + questionNumber + (questionNumber === 1 ? " question!" : " questions!"),"I knew we were on the same wavelength. Want to challenge me again?");
  }
  function wrongGuess() {
    if (guessedPlayer) eliminatedGuesses.push(guessedPlayer.name);
    const remaining = candidates.filter(player => !eliminatedGuesses.includes(player.name));
    if (!remaining.length) {
      showResult("🫡","YOU WIN THIS ROUND","You've outsmarted me!","That player may be outside my current pool. Try another round and pick someone else.");
      return;
    }
    candidates = remaining;
    nextStep();
  }
  function goBack() {
    const previous = history.pop();
    if (!previous) return;
    candidates = previous.candidates;
    asked = previous.asked;
    questionNumber = previous.questionNumber;
    currentQuestion = previous.currentQuestion;
    eliminatedGuesses = previous.eliminatedGuesses || [];
    $("back-button").disabled = history.length === 0;
    $("round-label").textContent = "ROUND IN PROGRESS";
    updateProgress();
    $("question-category").textContent = currentQuestion[1];
    $("question-text").textContent = currentQuestion[2];
    showPanel("question-panel");
  }

  $("start-button").addEventListener("click", startGame);
  document.querySelectorAll("[data-answer]").forEach(button => button.addEventListener("click", () => answer(button.dataset.answer)));
  $("back-button").addEventListener("click", goBack);
  $("guess-back-button").addEventListener("click", goBack);
  $("correct-button").addEventListener("click", correctGuess);
  $("wrong-button").addEventListener("click", wrongGuess);
  $("play-again-button").addEventListener("click", () => {
    $("round-label").textContent = "READY WHEN YOU ARE";
    $("question-count").textContent = "0 / " + questions.length;
    $("progress-fill").style.width = "0";
    showPanel("intro-panel");
  });
  document.addEventListener("keydown", event => {
    if ($("question-panel").classList.contains("hidden")) return;
    const key = event.key.toLowerCase();
    if (key === "y") answer("yes");
    if (key === "n") answer("no");
    if (key === "u") answer("unsure");
  });
})();