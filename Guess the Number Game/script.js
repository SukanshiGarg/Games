let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
const maxAttempts = 5;

function checkGuess() {
    const guessInput = document.getElementById("guessinput");
    const guess = Number(guessInput.value);

    const message = document.getElementById("message");
    const tries = document.getElementById("tries");

    // Validate input
    if (!guess || guess < 1 || guess > 100) {
        message.textContent = "Please enter a number between 1 and 100.";
        message.style.color = "red";
        return;
    }

    attempts++;

    // Compare guesses
    if (attempts <= maxAttempts) {
        if (guess > randomNumber) {
            message.textContent = "Your guess is too high!";
            message.style.color = "#d9534f";
        } 
        else if (guess < randomNumber) {
            message.textContent = "Your guess is too low!";
            message.style.color = "#d9534f";
        } 
        else {
            message.textContent = `🎉 Congrats! You guessed the number ${randomNumber}!`;
            message.style.color = "green";
            disableGame();
            return;
        }
    }

    tries.textContent = `Attempts: ${attempts} / ${maxAttempts}`;

    // Game over on last attempt
    if (attempts === maxAttempts) {
        message.textContent = `❌ Game Over! The correct number was ${randomNumber}`;
        message.style.color = "red";
        disableGame();
    }
}

function disableGame() {
    document.getElementById("guessinput").disabled = true;
    document.getElementById("submit").disabled = true;
}
