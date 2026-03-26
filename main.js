let userscore = 0;
let compscore = 0;
let handsigns = document.querySelectorAll(".handsigncon");
let youscore = document.querySelector("#userscore");
let botscore = document.querySelector("#botscore");
let msg = document.querySelector(".msg");
let happy = document.querySelector(".happy");
let sad = document.querySelector(".sad");


// getting user choice
handsigns.forEach(handsign =>{
    handsign.addEventListener("click",() => {
        const userChoice = handsign.getAttribute("id");
        playgame(userChoice);
        
    })
})

//getting comp choice
const compchoice = ()=>{
    let options = ["rock","paper","scissors"]
    let val = Math.floor(Math.random()*3);
    return options[val]
    
}

//the game
const playgame = (you) =>{
    console.log("user choice:",you)
    const bot = compchoice();
    console.log("com choice:",bot)
    if (you === bot){

    }else if ((you === "rock" && bot === "paper") ||(you === "paper" && bot === "scissors") || (you === "scissors" && bot === "rock")){
        compscore++;
        showcompscores();
    }else if ((bot === "rock" && you === "paper") ||(bot === "paper" && you === "scissors") || (bot === "scissors" && you === "rock")){
        userscore++;
        showuserscores();
    }
    
}

// computer score
const showcompscores = ()=>{
    botscore.innerHTML = compscore
    // msg.innerHTML = "YOU LOST"
    sad.classList.remove("hide")
    happy.classList.add("hide")
    msg.classList.add("hide")
}

//user score
const showuserscores = ()=>{
    youscore.innerHTML = userscore
    // msg.innerHTML = "YOU WON"
    happy.classList.remove("hide")
    sad.classList.add("hide")
    msg.classList.add("hide")
}




