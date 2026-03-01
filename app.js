

let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll('.choice');

const msg = document.getElementById('message');

const userscore_para = document.getElementById('user-score');
const computerscore_para = document.getElementById('computer-score');



const generateComputerChoice = () => {

    // generate random number between 0 and 2
    const options = ['rock', 'paper', 'scissors'];
    const randindx = Math.floor(Math.random() * 3);
    return options[randindx];
}

const drawgame = () => {
    msg.innerText = "It's a draw!";
    msg.style.backgroundColor = "#081b31";
}

const showwinner = (userwin,userchoice,computerChoice) => {
    if (userwin) {
        userScore++;
        userscore_para.innerText = userScore;
        msg.innerText = `You win! ${userchoice} beats ${computerChoice}`;
        msg.style.backgroundColor = "green";
    }

    else {
        computerScore++;
        computerscore_para.innerText = computerScore;
        msg.innerText = `You lose! ${computerChoice} beats ${userchoice}`;
        msg.style.backgroundColor = "red";
    }

}

const playgame = (userChoice) => {
    console.log("user choice is " + userChoice);
    //generate comp choice ->  modular
    const computerChoice = generateComputerChoice();
    

    if (userChoice === computerChoice) {
        drawgame();
    }
    else {
        let userwin = true;
        if (userChoice === 'rock' && computerChoice === 'paper') {
            userwin = false;
        }
        else if (userChoice === 'paper' && computerChoice === 'scissors') {
            userwin = false;
        }
        else if (userChoice === 'scissors' && computerChoice === 'rock') {
            userwin = false;
        }
        showwinner(userwin,userChoice,computerChoice);
    }
};
choices.forEach(choice => {
    choice.addEventListener('click', () => {
    const userChoice = choice.getAttribute('id');
    playgame(userChoice);
    });
});