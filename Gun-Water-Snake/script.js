let round = 1;
let userScore = 0;
let compScore = 0;

function play(userChoice) {
    if (round > 10) {
        alert("Game Over! Reload to play again.");
        return;
    }

    const options = ["gun", "water", "snake"];
    const compChoice = options[Math.floor(Math.random() * 3)];

    let msg = "";

    if (userChoice === compChoice) {
        msg = "It's a Draw!";
    }
    else if (
        (userChoice === "gun" && compChoice === "snake") ||
        (userChoice === "snake" && compChoice === "water") ||
        (userChoice === "water" && compChoice === "gun")
    ) {
        msg = `You Win! ${userChoice.toUpperCase()} beats ${compChoice.toUpperCase()}`;
        userScore++;
    }
    else {
        msg = `Computer Wins! ${compChoice.toUpperCase()} beats ${userChoice.toUpperCase()}`;
        compScore++;
    }

    document.getElementById("message").innerHTML =
        `You: ${userChoice} | Computer: ${compChoice} <br>` + msg;

    if (round === 10) {
        let finalMsg = "";
        if (userScore > compScore) finalMsg = "🎉 You are the Final Winner!";
        else if (compScore > userScore) finalMsg = "💀 Computer Wins the Game!";
        else finalMsg = "🤝 Game Tied!";

        document.getElementById("result").innerHTML =
            `<br><b>Final Score:</b> You ${userScore} - ${compScore} Computer <br>${finalMsg}`;
    }

    round++;
    document.getElementById("round").innerText = `Round: ${round} / 10`;
}
