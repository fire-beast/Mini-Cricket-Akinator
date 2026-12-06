/* Small, curated pool of well-known active Indian senior internationals.
   Retired international players and domestic-only names are intentionally excluded.
   Facts are explicit; null means unknown and is never treated as No. */
(() => {
  const rows = [
    // Men's batters and wicketkeeper-batters
    ["Virat Kohli","M","B","R","N",true,false,"Delhi",false,true,["RCB"],"2000s"],
    ["Rohit Sharma","M","B","R","N",true,true,"Mumbai",true,true,["MI"],"2000s"],
    ["Shubman Gill","M","B","R","N",false,true,"Punjab",true,true,["GT","KKR"],"2010s"],
    ["Yashasvi Jaiswal","M","B","L","N",false,true,"Mumbai",false,false,["RR"],"2020s"],
    ["Ruturaj Gaikwad","M","B","R","N",false,false,"Maharashtra",true,true,["CSK"],"2020s"],
    ["Abhishek Sharma","M","B","L","S",false,true,"Punjab",false,false,["SRH"],"2020s"],
    ["Rinku Singh","M","B","L","N",false,false,"Uttar Pradesh",false,true,["KKR"],"2020s"],
    ["Suryakumar Yadav","M","B","R","N",true,false,"Mumbai",true,true,["MI"],"2020s"],
    ["Shreyas Iyer","M","B","R","N",true,false,"Mumbai",true,true,["DC","KKR","PBKS"],"2010s"],
    ["Tilak Varma","M","B","L","N",false,false,"Hyderabad",false,false,["MI"],"2020s"],
    ["Ishan Kishan","M","K","L","N",false,true,"Jharkhand",false,true,["MI","SRH"],"2020s"],
    ["Sanju Samson","M","K","R","N",true,false,"Kerala",true,false,["DC","RR"],"2010s"],
    ["Rishabh Pant","M","K","L","N",false,false,"Delhi",true,false,["DC","LSG"],"2010s"],
    ["KL Rahul","M","K","R","N",true,true,"Karnataka",true,false,["DC","LSG","PBKS","RCB","SRH"],"2010s"],
    // Men's all-rounders
    ["Hardik Pandya","M","A","R","P",true,false,"Baroda",true,true,["GT","MI"],"2010s"],
    ["Ravindra Jadeja","M","A","L","S",true,false,"Saurashtra",true,true,["CSK","GL","RR"],"2000s"],
    ["Axar Patel","M","A","L","S",true,false,"Gujarat",false,false,["DC","PBKS"],"2010s"],
    ["Washington Sundar","M","A","L","S",false,false,"Tamil Nadu",false,false,["RCB","SRH"],"2010s"],
    ["Nitish Kumar Reddy","M","A","R","P",false,false,"Andhra",false,false,["SRH"],"2020s"],
    ["Shivam Dube","M","A","L","P",true,false,"Mumbai",false,true,["CSK","RR","RCB"],"2010s"],
    // Men's bowlers
    ["Jasprit Bumrah","M","W","R","P",true,false,"Gujarat",false,true,["MI"],"2010s"],
    ["Mohammed Siraj","M","W","R","P",true,false,"Hyderabad",false,false,["GT","RCB"],"2010s"],
    ["Mohammed Shami","M","W","R","P",true,false,"Bengal",false,true,["GT","PBKS","SRH"],"2010s"],
    ["Arshdeep Singh","M","W","L","P",false,false,"Punjab",false,false,["PBKS"],"2020s"],
    ["Kuldeep Yadav","M","W","L","S",true,false,"Uttar Pradesh",false,true,["DC","KKR"],"2010s"],
    ["Varun Chakravarthy","M","W","R","S",true,false,"Tamil Nadu",false,true,["KKR"],"2020s"],
    ["Prasidh Krishna","M","W","R","P",false,false,"Karnataka",false,false,["GT","KKR","RR"],"2020s"],
    ["Harshit Rana","M","W","R","P",false,false,"Delhi",false,true,["KKR"],"2020s"],
    // Women's senior internationals
    ["Smriti Mandhana","F","B","L","N",false,true,"Maharashtra",true,true,[],"2010s"],
    ["Harmanpreet Kaur","F","B","R","S",true,false,"Punjab",true,true,[],"2000s"],
    ["Shafali Verma","F","B","R","N",false,true,"Haryana",false,true,[],"2010s"],
    ["Jemimah Rodrigues","F","B","R","N",false,false,"Mumbai",false,true,[],"2010s"],
    ["Deepti Sharma","F","A","L","S",false,false,"Uttar Pradesh",false,true,[],"2010s"],
    ["Richa Ghosh","F","K","R","N",false,false,"Bengal",false,true,[],"2020s"],
    ["Renuka Singh","F","W","R","P",false,false,"Himachal Pradesh",false,true,[],"2020s"],
    ["Pooja Vastrakar","F","A","R","P",false,false,"Madhya Pradesh",false,true,[],"2010s"],
    ["Radha Yadav","F","W","L","S",false,false,"Baroda",false,true,[],"2010s"],
    ["Sneh Rana","F","A","R","S",true,false,"Uttarakhand",false,true,[],"2010s"],
    ["Harleen Deol","F","B","R","N",false,false,"Himachal Pradesh",false,true,[],"2010s"],
    ["Amanjot Kaur","F","A","R","P",false,false,"Punjab",false,true,[],"2020s"],
    ["Shreyanka Patil","F","A","R","S",false,false,"Karnataka",false,true,[],"2020s"],
    ["Yastika Bhatia","F","K","L","N",false,false,"Baroda",false,true,[],"2020s"]
  ];
  const players = rows.map(([name,gender,role,batting,bowling,ageOver30,opener,domesticState,captain,iplTitle,ipl,debutEra]) => ({
    name, gender, role, batting, bowling, keeper: role === "K",
    ageOver30, opener, domesticState, captain, iplTitle, ipl, debutEra,
    commentator: false, activeInternational: true,
    // High-confidence distinguishing career facts; unknowns must be added explicitly.
    captainTestODI: ["Virat Kohli","Rohit Sharma","Shubman Gill","KL Rahul","Jasprit Bumrah","Hardik Pandya","Harmanpreet Kaur","Smriti Mandhana"].includes(name),
    internationalCenturies80: name === "Virat Kohli",
    testMatches100: name === "Virat Kohli",
    iplCaptainRCB: name === "Virat Kohli"
  }));
  window.CRICKET_PLAYERS = players;
})();