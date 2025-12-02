let score = JSON.parse(localStorage.getItem("TriPlayScore"));

if (!score) {
    score = {
        win: 0,
        lose: 0,
        tie: 0
    }
}

function resetscore() {
    localStorage.removeItem("TriPlayScore");
    score.win = 0;
    score.lose = 0;
    score.tie = 0;
}

function showscore() {
    alert(`
        Win : ${score.win}
        Lose : ${score.lose}
        Tie : ${score.tie}`);
}

function ComputerGenerate() {
    let ComputerChoice = '';
    let RandomValue = Math.random();
    if (RandomValue <= 1 / 3) {
        ComputerChoice = 'Rock';
    } else if (RandomValue > 1 / 3 && RandomValue <= 2 / 3) {
        ComputerChoice = 'Paper';
    } else if (RandomValue > 2 / 3 && RandomValue < 1) {
        ComputerChoice = 'Scissor';
    }
    return ComputerChoice;
}

function gameplay(UserChoice) {

    let ComputerChoice = ComputerGenerate();
    let result = '';

    if (UserChoice == 'Rock') {

        if (ComputerChoice == 'Rock') {
            result = "Tie";
        } else if (ComputerChoice == 'Paper') {
            result = "Lose";
        } else if (ComputerChoice == 'Scissor') {
            result = "Win";
        }

    } else if (UserChoice == 'Paper') {

        if (ComputerChoice == 'Rock') {
            result = "Win";
        } else if (ComputerChoice == 'Paper') {
            result = "Tie";
        } else if (ComputerChoice == 'Scissor') {
            result = "Lose";
        }

    } else if (UserChoice == 'Scissor') {

        if (ComputerChoice == 'Rock') {
            result = "Lose";
        } else if (ComputerChoice == 'Paper') {
            result = "Win";
        } else if (ComputerChoice == 'Scissor') {
            result = "Tie";
        }

    }

    if (result == "Win") {
        score.win += 1;
    } else if (result == "Lose") {
        score.lose += 1;
    } else if (result == "Tie") {
        score.tie += 1;
    }

    localStorage.setItem("TriPlayScore", JSON.stringify(score));

    console.log(`
        Your Choice : ${UserChoice}
        Computer Choice : ${ComputerChoice}
        Result : ${result}

        ---------- Score ----------

        Win : ${score.win}
        Lose : ${score.lose}
        Tie : ${score.tie}
    `);

}