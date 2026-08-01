const members = [
    "KnightMaster",
    "ChessWizard",
    "PurplePawn",
    "CheckmateKing",
    "QueenAttack"
    ];
    
    
    function pickMember(){
    
    let random =
    members[Math.floor(Math.random()*members.length)];
    
    
    document.getElementById("member").innerHTML =
    "⭐ " + random;
    
    }