/* Cricket Mind knowledge base.
   Curated Indian international players. ? values remain unknown, never treated as "No".
   Team affiliations are historical IPL/WPL appearances where entered.
   See README.md for data scope and source notes. */
(() => {
  const players = [];
  const add = (names, gender, role, batting, bowling) => {
    names.split("|").filter(Boolean).forEach(name => players.push({
      name, gender, role, batting, bowling, keeper: role === "K" ? true : role === "B" || role === "A" || role === "W" ? false : null,
      opener: null, captain: null, ipl: null, wpl: null
    }));
  };
  // Men's international batters
  add("Virat Kohli|Rohit Sharma|Shubman Gill|Ruturaj Gaikwad|Ajinkya Rahane|Cheteshwar Pujara|Murali Vijay|Mayank Agarwal|Prithvi Shaw|Nitish Rana|Rahul Tripathi|Shreyas Iyer|Suryakumar Yadav|Wasim Jaffer|VVS Laxman|Mohammad Azharuddin|Dilip Vengsarkar|Sunil Gavaskar|Kris Srikkanth|Navjot Singh Sidhu|Sanjay Manjrekar|Mohammad Kaif|Aakash Chopra|Hanuma Vihari|Ambati Rayudu|Manish Pandey|Yashasvi Jaiswal|Sai Sudharsan|Abhishek Sharma|Rinku Singh|Tilak Varma|Shikhar Dhawan|Gautam Gambhir|Virender Sehwag|Sachin Tendulkar", "M","B","R","N");
  add("Sourav Ganguly|Gautam Gambhir|Shikhar Dhawan|Yashasvi Jaiswal|Rinku Singh|Tilak Varma|Sai Sudharsan|Suresh Raina|Vinod Kambli|Yuvraj Singh|Robin Singh|Gautam Gambhir|Ravindra Jadeja|Rishabh Pant", "M","B","L","N");
  // Specialist wicketkeepers
  add("MS Dhoni|Dinesh Karthik|Sanju Samson|Rishabh Pant|Ishan Kishan|KL Rahul|Robin Uthappa|Parthiv Patel|Wriddhiman Saha|Naman Ojha|Kiran More|Syed Kirmani|Farokh Engineer|Nayan Mongia", "M","K","R","N");
  add("Rishabh Pant|Ishan Kishan|Parthiv Patel", "M","K","L","N");
  // Men's all-rounders
  add("Hardik Pandya|Ravichandran Ashwin|Riyan Parag|Nitish Kumar Reddy|Deepak Hooda|Kapil Dev|Yusuf Pathan|Harbhajan Singh|Ajit Agarkar|Stuart Binny|Kedar Jadhav|Vijay Shankar|Ravindra Jadeja|Axar Patel|Washington Sundar|Shardul Thakur|Shivam Dube|Krunal Pandya|Venkatesh Iyer|Irfan Pathan|Manoj Prabhakar|Madan Lal|Ravi Shastri|Yuvraj Singh|Kris Srikkanth", "M","A","R","P");
  add("Ravindra Jadeja|Axar Patel|Washington Sundar|Abhishek Sharma|Shivam Dube|Krunal Pandya|Venkatesh Iyer|Irfan Pathan|Yuvraj Singh|Robin Singh", "M","A","L","S");
  add("Pooja Vastrakar", "F","A","R","P");
  add("Ravichandran Ashwin|Harbhajan Singh|Yusuf Pathan|Riyan Parag|Deepak Hooda|Kedar Jadhav|Ravi Shastri|Kris Srikkanth", "M","A","R","S");
  add("Ravindra Jadeja|Axar Patel|Washington Sundar|Abhishek Sharma|Krunal Pandya", "M","A","L","S");
  // Men's pace bowlers
  add("Jasprit Bumrah|Mohammed Shami|Mohammed Siraj|Deepak Chahar|Bhuvneshwar Kumar|Harshal Patel|Avesh Khan|Prasidh Krishna|Mukesh Kumar|Akash Deep|Harshit Rana|Umesh Yadav|Ishant Sharma|Ashish Nehra|Munaf Patel|S Sreesanth|Praveen Kumar|Vinay Kumar|Javagal Srinath|Venkatesh Prasad|Zaheer Khan|RP Singh|T Natarajan|Arshdeep Singh|Sandeep Sharma|Irfan Pathan|Kapil Dev|Ajit Agarkar|Shardul Thakur|Venkatesh Iyer|Nitish Kumar Reddy", "M","W","R","P");
  add("Zaheer Khan|RP Singh|T Natarajan|Arshdeep Singh|Irfan Pathan", "M","W","L","P");
  // Men's spin bowlers
  add("Yuzvendra Chahal|Ravi Bishnoi|Varun Chakravarthy|Anil Kumble|Amit Mishra|Piyush Chawla|Rahul Sharma|Bhagwath Chandrasekhar|Erapalli Prasanna|Harbhajan Singh|Ravichandran Ashwin|Vinoo Mankad", "M","W","R","S");
  add("Kuldeep Yadav|Bishan Singh Bedi|Maninder Singh|Murali Kartik|Pragyan Ojha|Ravindra Jadeja|Axar Patel", "M","W","L","S");
  // Women's internationals
  add("Mithali Raj|Smriti Mandhana|Jemimah Rodrigues|Shafali Verma|Anjum Chopra|Veda Krishnamurthy|Punam Raut|Pratika Rawal|Bharti Fulmali|Mona Meshram", "F","B","R","N");
  add("Smriti Mandhana|Deepti Sharma|Radha Yadav|Ekta Bisht|Rajeshwari Gayakwad|Neetu David|Shubhangi Kulkarni|Yastika Bhatia", "F","B","L","N");
  add("Harmanpreet Kaur|Deepti Sharma|Sneh Rana|Harleen Deol|Amanjot Kaur|Shreyanka Patil|Kashvee Gautam|Diana Edulji|Shubhangi Kulkarni", "F","A","R","S");
  add("Jhulan Goswami|Renuka Singh|Arundhati Reddy|Meghna Singh|Pooja Vastrakar|Shikha Pandey", "F","W","R","P");
  add("Radha Yadav|Ekta Bisht|Rajeshwari Gayakwad|Poonam Yadav|Neetu David|Nooshin Al Khadeer|Preeti Dimri", "F","W","L","S");
  add("Richa Ghosh|Taniya Bhatia|Yastika Bhatia|Uma Chetry|Anagha Deshpande", "F","K","R","N");
  add("Yastika Bhatia", "F","K","L","N");


  // Additional major internationals missing from the first curated pass.
  add("Rahul Dravid|Ajay Jadeja|Manoj Tiwary|Dinesh Mongia|S Badrinath|Hemang Badani|Lalchand Rajput|Amit Bhandari", "M","B","R","N");
  add("Ramesh Powar|Murali Kartik|Nikhil Chopra|Amit Mishra", "M","W","R","S");
  add("Navdeep Saini|Siddarth Kaul|Irfan Pathan", "M","W","R","P");

  const unique = new Map();
  players.forEach(player => {
    const old = unique.get(player.name);
    if (!old) unique.set(player.name, player);
    else if (player.role === "K") {
      // Keep specialist keeper role but preserve a previously recorded batting hand.
      old.role = "K";
      old.keeper = true;
    } else if (player.role === "A" && old.role !== "K") {
      // Upgrade multi-skilled players to all-rounder without overwriting their batting hand.
      old.role = "A";
      old.bowling = player.bowling;
    }
  });
  const byName = Object.fromEntries([...unique.values()].map(p => [p.name,p]));
  const set = (name, values) => { if (byName[name]) Object.assign(byName[name], values); };
  // Core identification facts used by the handcrafted cricket decision path.
  const facts = {
    "Virat Kohli":{ageOver30:true,commentator:false,domesticState:"Delhi",worldCupCaptain:false,iplTitle:true},
    "Aakash Chopra":{ageOver30:true,commentator:true,domesticState:"Delhi",worldCupCaptain:false,iplTitle:false,opener:true,debutEra:"2000s"},
    "Rohit Sharma":{ageOver30:true,commentator:false,domesticState:"Mumbai",worldCupCaptain:true,iplTitle:true},
    "MS Dhoni":{ageOver30:true,commentator:false,domesticState:"Jharkhand",worldCupCaptain:true,iplTitle:true},
    "Sourav Ganguly":{ageOver30:true,commentator:true,domesticState:"Bengal",worldCupCaptain:true,iplTitle:false,debutEra:"1990s"},
    "Shikhar Dhawan":{ageOver30:true,commentator:false,domesticState:"Delhi",worldCupCaptain:false,iplTitle:true},
    "Gautam Gambhir":{ageOver30:true,commentator:true,domesticState:"Delhi",worldCupCaptain:false,iplTitle:true},
    "Shreyas Iyer":{ageOver30:false,commentator:false,domesticState:"Mumbai",worldCupCaptain:false,iplTitle:true},
    "KL Rahul":{ageOver30:true,commentator:false,domesticState:"Karnataka",worldCupCaptain:false,iplTitle:false},
    "Mayank Agarwal":{ageOver30:true,commentator:false,domesticState:"Karnataka",worldCupCaptain:false,iplTitle:false},
    "Deepak Chahar":{ageOver30:true,commentator:false,domesticState:"Rajasthan",worldCupCaptain:false,iplTitle:true},
    "Ravindra Jadeja":{ageOver30:true,commentator:false,domesticState:"Saurashtra",worldCupCaptain:false,iplTitle:true},
    "Ravichandran Ashwin":{ageOver30:true,commentator:true,domesticState:"Tamil Nadu",worldCupCaptain:false,iplTitle:true},
    "Yuzvendra Chahal":{ageOver30:true,commentator:false,domesticState:"Haryana",worldCupCaptain:false,iplTitle:true},
    "Suryakumar Yadav":{ageOver30:true,commentator:false,domesticState:"Mumbai",worldCupCaptain:false,iplTitle:true},
    "Hardik Pandya":{ageOver30:true,commentator:false,domesticState:"Baroda",worldCupCaptain:false,iplTitle:true},
    "Jasprit Bumrah":{ageOver30:true,commentator:false,domesticState:"Gujarat",worldCupCaptain:false,iplTitle:true},
    "Mohammed Shami":{ageOver30:true,commentator:false,domesticState:"Bengal",worldCupCaptain:false,iplTitle:true},
    "Shubman Gill":{ageOver30:false,commentator:false,domesticState:"Punjab",worldCupCaptain:false,iplTitle:true},
    "Yashasvi Jaiswal":{ageOver30:false,commentator:false,domesticState:"Mumbai",worldCupCaptain:false,iplTitle:true},
    "Ruturaj Gaikwad":{ageOver30:false,commentator:false,domesticState:"Maharashtra",worldCupCaptain:false,iplTitle:true},
    "Nitish Rana":{ageOver30:false,commentator:false,domesticState:"Delhi",worldCupCaptain:false,iplTitle:true},
    "Sunil Gavaskar":{ageOver30:true,commentator:true,domesticState:"Mumbai",worldCupCaptain:false,iplTitle:false},
    "Virender Sehwag":{ageOver30:true,commentator:true,domesticState:"Delhi",worldCupCaptain:false,iplTitle:true},
    "Rahul Dravid":{ageOver30:true,commentator:true,domesticState:"Karnataka",worldCupCaptain:false,iplTitle:true},
    "Yuvraj Singh":{ageOver30:true,commentator:false,domesticState:"Punjab",worldCupCaptain:false,iplTitle:true},
    "Sachin Tendulkar":{ageOver30:true,commentator:true,domesticState:"Mumbai",worldCupCaptain:false,iplTitle:true},
    "Ravichandran Ashwin":{ageOver30:true,commentator:true,domesticState:"Tamil Nadu",worldCupCaptain:false,iplTitle:true},
    "Jasprit Bumrah":{ageOver30:true,commentator:false,domesticState:"Gujarat",worldCupCaptain:false,iplTitle:true},
    "Shubman Gill":{ageOver30:false,commentator:false,domesticState:"Punjab",worldCupCaptain:false,iplTitle:true},
    "Yashasvi Jaiswal":{ageOver30:false,commentator:false,domesticState:"Mumbai",worldCupCaptain:false,iplTitle:true},
    "Ruturaj Gaikwad":{ageOver30:false,commentator:false,domesticState:"Maharashtra",worldCupCaptain:false,iplTitle:true},
    "Mohammed Shami":{ageOver30:true,commentator:false,domesticState:"Bengal",worldCupCaptain:false,iplTitle:true},
    "Shreyas Iyer":{ageOver30:false,commentator:false,domesticState:"Mumbai",worldCupCaptain:false,iplTitle:true},
    "Deepak Chahar":{ageOver30:true,commentator:false,domesticState:"Rajasthan",worldCupCaptain:false,iplTitle:true}
  };
  Object.entries(facts).forEach(([name,values])=>{if(byName[name])Object.assign(byName[name],values);});
  // Light-hearted internet-meme clues; these are jokes, not career statistics.
  set("Shubman Gill",{memeTags:["sara"]});
  set("Rahul Dravid",{role:"B",batting:"R",bowling:"N",debutEra:"1990s",opener:false,captain:true,ipl:["RCB","RR"]});
  set("Ajay Jadeja",{role:"B",batting:"R",bowling:"N",debutEra:"1990s"});
  set("Manoj Tiwary",{role:"B",batting:"R",bowling:"N",debutEra:"2000s"});
  set("Dinesh Mongia",{role:"A",batting:"L",bowling:"S",debutEra:"2000s"});
  // Explicitly correct profiles for two players users have reported the game missing.
  set("Deepak Chahar",{role:"W",batting:"R",bowling:"P",debutEra:"2010s",ipl:["CSK","MI"]});
  set("Nitish Rana",{role:"B",batting:"L",bowling:"N",debutEra:"2020s"});
  set("Shreyas Iyer",{memeTags:["dance-dhanashree"]});
  // Correct left-handed keepers whose first role record was entered with a default hand.
  set("Ishan Kishan",{batting:"L"});
  set("Rishabh Pant",{batting:"L"});
  set("Yastika Bhatia",{batting:"L"});
  set("Parthiv Patel",{batting:"L"});
  set("Ravi Shastri",{batting:"L"});
  set("Anjum Chopra",{batting:"L"});
  set("Pooja Vastrakar",{role:"A",bowling:"P"});
  set("Arundhati Reddy",{role:"A",bowling:"P"});
  set("Shubhangi Kulkarni",{role:"A",bowling:"S"});
  set("Vinoo Mankad",{role:"A",batting:"L",bowling:"S"});
  // Eligibility is known even when a specific franchise history is not.
  Object.values(byName).forEach(player => { if (player.gender === "F") player.ipl = []; else player.wpl = []; });
  // Approximate decade of first senior international appearance; unset when uncertain.
  const setEra = (era, names) => names.split("|").forEach(name => { if (byName[name]) byName[name].debutEra = era; });
  setEra("pre1990","Sunil Gavaskar|Kapil Dev|Dilip Vengsarkar|Kris Srikkanth|Navjot Singh Sidhu|Sanjay Manjrekar|Robin Singh|Venkatesh Prasad|Madan Lal|Bishan Singh Bedi|Erapalli Prasanna|Bhagwath Chandrasekhar|Maninder Singh|Farokh Engineer|Syed Kirmani|Vinoo Mankad|Ravi Shastri|Mohammad Azharuddin|Diana Edulji|Shubhangi Kulkarni");
  setEra("1990s","Sachin Tendulkar|Rahul Dravid|Sourav Ganguly|VVS Laxman|Anil Kumble|Javagal Srinath|Harbhajan Singh|Virender Sehwag|Ashish Nehra|Ajit Agarkar|Vinod Kambli|Mohammad Kaif|Anjum Chopra|Mithali Raj|Neetu David|Wasim Jaffer|Yuvraj Singh");
  setEra("2000s","MS Dhoni|Suresh Raina|Gautam Gambhir|Dinesh Karthik|Parthiv Patel|Irfan Pathan|Yusuf Pathan|Robin Uthappa|Murali Vijay|Ishant Sharma|S Sreesanth|RP Singh|Munaf Patel|Praveen Kumar|Vinay Kumar|Zaheer Khan|Rohit Sharma|Virat Kohli|Ravindra Jadeja|Shikhar Dhawan|Cheteshwar Pujara|Ravichandran Ashwin|Wriddhiman Saha|Manish Pandey|Aakash Chopra");
  setEra("2010s","Ajinkya Rahane|Bhuvneshwar Kumar|Mohammed Shami|Jasprit Bumrah|Hardik Pandya|KL Rahul|Suryakumar Yadav|Shreyas Iyer|Sanju Samson|Rishabh Pant|Kuldeep Yadav|Yuzvendra Chahal|Arshdeep Singh|Mohammed Siraj|Deepak Chahar|Shardul Thakur|Washington Sundar|Axar Patel|Mayank Agarwal|Prithvi Shaw|Shivam Dube|Krunal Pandya|Deepak Hooda|Venkatesh Iyer|Ravi Bishnoi|Avesh Khan|Prasidh Krishna|T Natarajan|Varun Chakravarthy|Smriti Mandhana|Deepti Sharma|Harmanpreet Kaur|Jemimah Rodrigues|Shafali Verma|Radha Yadav|Sneh Rana|Poonam Yadav|Rajeshwari Gayakwad|Yastika Bhatia|Harleen Deol|Arundhati Reddy|Mona Meshram|Veda Krishnamurthy|Punam Raut");
  setEra("2020s","Yashasvi Jaiswal|Ruturaj Gaikwad|Abhishek Sharma|Rinku Singh|Tilak Varma|Riyan Parag|Sai Sudharsan|Nitish Kumar Reddy|Jitesh Sharma|Dhruv Jurel|Mukesh Kumar|Akash Deep|Harshit Rana|Shubman Gill|T Natarajan|Richa Ghosh|Renuka Singh|Amanjot Kaur|Pratika Rawal|Shreyanka Patil|Kashvee Gautam|Uma Chetry|Bharti Fulmali|Pooja Vastrakar");
  // Better-known batting positions and India captaincy facts.
  ["Rohit Sharma","Shubman Gill","Ruturaj Gaikwad","KL Rahul","Shikhar Dhawan","Mayank Agarwal","Prithvi Shaw","Yashasvi Jaiswal","Abhishek Sharma","Sachin Tendulkar","Sourav Ganguly","Virender Sehwag","Gautam Gambhir","Sunil Gavaskar","Kris Srikkanth","Mithali Raj","Smriti Mandhana","Shafali Verma","Punam Raut","Pratika Rawal"].forEach(n => { if (byName[n]) byName[n].opener = true; });
  ["Rohit Sharma","Virat Kohli","Shubman Gill","Ruturaj Gaikwad","KL Rahul","Hardik Pandya","Suryakumar Yadav","MS Dhoni","Sachin Tendulkar","Rahul Dravid","Sourav Ganguly","Virender Sehwag","Gautam Gambhir","Kapil Dev","Mohammad Azharuddin","Sunil Gavaskar","Mithali Raj","Harmanpreet Kaur","Smriti Mandhana","Jhulan Goswami","Anjum Chopra"].forEach(n => { if (byName[n]) byName[n].captain = true; });
  // Franchise arrays are only supplied for players with a known recorded affiliation.
  const ipl = {
    "Sachin Tendulkar":["MI"],"VVS Laxman":["Deccan"],"Rohit Sharma":["MI"],"Virat Kohli":["RCB"],"Shubman Gill":["GT","KKR"],"Ruturaj Gaikwad":["CSK"],
    "KL Rahul":["DC","LSG","PBKS","RCB","SRH"],"Ravindra Jadeja":["CSK","GL","RR"],"Ravichandran Ashwin":["CSK","DC","PBKS","RR","RPS"],
    "Hardik Pandya":["GT","MI"],"Axar Patel":["DC","PBKS"],"Washington Sundar":["CSK","RCB","SRH"],
    "Jasprit Bumrah":["MI"],"Mohammed Shami":["GT","PBKS","SRH"],"Kuldeep Yadav":["DC","KKR"],
    "Arshdeep Singh":["PBKS"],"Mohammed Siraj":["GT","RCB"],"Deepak Chahar":["CSK","MI"],
    "Shardul Thakur":["CSK","DC","KKR","LSG","PBKS"],"Bhuvneshwar Kumar":["PWI","RCB","SRH"],
    "Harshal Patel":["DC","PBKS","RCB","SRH"],"Yuzvendra Chahal":["MI","RCB","RR"],
    "Rahul Tripathi":["CSK","KKR","RR","SRH"],"Suryakumar Yadav":["KKR","MI"],"Shreyas Iyer":["DC","KKR","PBKS"],
    "Ishan Kishan":["MI","SRH"],"Sanju Samson":["DC","RR"],"Rishabh Pant":["DC","LSG"],
    "Shikhar Dhawan":["DC","MI","PBKS","SRH"],"Mayank Agarwal":["PBKS","RCB","SRH"],"Prithvi Shaw":["DC"],
    "Yashasvi Jaiswal":["RR"],"Abhishek Sharma":["DC","PBKS","SRH"],"Rinku Singh":["KKR"],"Tilak Varma":["MI"],
    "Riyan Parag":["RR"],"Sai Sudharsan":["GT"],"Nitish Kumar Reddy":["SRH"],"Jitesh Sharma":["PBKS","RCB"],
    "Dhruv Jurel":["RR"],"Ravi Bishnoi":["LSG","PBKS","RR"],"Avesh Khan":["DC","LSG","RR"],
    "Prasidh Krishna":["GT","KKR","RR"],"Mukesh Kumar":["DC"],"Akash Deep":["RCB"],"Harshit Rana":["KKR"],
    "Varun Chakravarthy":["KKR"],"T Natarajan":["SRH"],"Shivam Dube":["CSK","RR","RCB"],
    "Krunal Pandya":["LSG","MI","RCB"],"Deepak Hooda":["CSK","LSG","RR","SRH"],"Venkatesh Iyer":["KKR","RCB"],
    "Dinesh Karthik":["DC","KKR","MI","PBKS","RCB"],"MS Dhoni":["CSK","RPS"],"Rahul Dravid":["RCB","RR"],
    "Sourav Ganguly":["DC","KKR"],"Virender Sehwag":["DC","PBKS"],"Yuvraj Singh":["DC","MI","PBKS","RCB","SRH"],
    "Suresh Raina":["CSK","GL"],"Ajinkya Rahane":["CSK","DC","KKR","MI","RR","RPS"],"Murali Vijay":["CSK","DC","PBKS"],
    "Robin Uthappa":["CSK","KKR","MI","RR","RCB"],"Yusuf Pathan":["KKR","RR","SRH"],"Irfan Pathan":["DC","KKR","PBKS","SRH"],
    "Parthiv Patel":["CSK","DC","MI","RCB","SRH"],"Wriddhiman Saha":["CSK","GT","KKR","PBKS","SRH"],
    "Anil Kumble":["RCB","RR"],"Harbhajan Singh":["CSK","KKR","MI"],"Zaheer Khan":["DC","MI","RCB"],
    "Ishant Sharma":["DC","KKR","SRH"],"Ashish Nehra":["CSK","DC","MI","SRH"],"Munaf Patel":["MI","RR","SRH"],
    "RP Singh":["DC","MI","RCB","Deccan"],"S Sreesanth":["Kochi","RR","PBKS"],"Praveen Kumar":["DC","PBKS","RCB","SRH"],
    "Umesh Yadav":["DC","KKR","RCB"],"Vinay Kumar":["KKR","MI","RCB"],"Ajit Agarkar":["DC","KKR"],
    "Mohammad Kaif":["RR"],"Ambati Rayudu":["CSK","MI","SRH"],"Kedar Jadhav":["CSK","DC","SRH"],"Stuart Binny":["MI","RR","RCB"]
  };
  Object.entries(ipl).forEach(([name,teams]) => { if (byName[name]) byName[name].ipl = teams; });
  const wpl = {
    "Harmanpreet Kaur":["MI"],"Smriti Mandhana":["RCB"],"Deepti Sharma":["UPW"],"Jemimah Rodrigues":["DC"],
    "Richa Ghosh":["RCB"],"Shafali Verma":["DC"],"Renuka Singh":["GG"],"Radha Yadav":["DC","MI"],
    "Sneh Rana":["GG"],"Poonam Yadav":["DC"],"Harleen Deol":["GG","UPW"],"Amanjot Kaur":["MI"],
    "Arundhati Reddy":["DC","MI"],"Shreyanka Patil":["RCB"],"Kashvee Gautam":["GG"],"Uma Chetry":["UPW"],
    "Bharti Fulmali":["GG"]
  };
  Object.entries(wpl).forEach(([name,teams]) => { if (byName[name]) byName[name].wpl = teams; });
  window.CRICKET_PLAYERS = Object.values(byName);
})();