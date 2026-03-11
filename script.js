let userscore=0,compscore=0;
let choices = document.querySelectorAll(".choice");
let message = document.querySelector("#msg");
let uscore = document.querySelector("#uscore");
let cscore = document.querySelector("#cscore");
choices.forEach((choice) => {
    choice.addEventListener("click",() => {
        let id = choice.getAttribute("id");
        console.log ("user choice is ",id);
        playGame(id);
    });
});

const comGen = () => {
    let arr = ["rock","paper","scissors"];
    let idx = Math.floor(Math.random() * arr.length);
    return arr[idx];
}

const playGame = (userChoice) => {
    let compChoice = comGen();
    console.log ("computer choice is ",compChoice);
    if (userChoice===compChoice) {
        console.log("There is a draw");
        message.innerText = "It's a draw!";
        message.style.backgroundColor = "black";
    }
    else {
        let userWin = true;
        if (compChoice==="rock") {
            userWin = (userChoice==="paper") ? true : false;
        }
        else if (compChoice==="paper") {
            userWin = (userChoice==="scissors") ? true : false;
        }
        else {
            userWin = (userChoice==="rock") ? true : false;
        }
        if (userWin) {
            console.log("user wins");
            message.innerText = "You Win";
            message.style.backgroundColor = "green";
            userscore++;
            uscore.innerText = userscore;
        }
        else {
            console.log("computer wins");
            message.innerText = "You Lose";
            message.style.backgroundColor = "red";
            compscore++;
            cscore.innerText = compscore;
                }
    }
}