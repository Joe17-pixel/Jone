const correctAnswers = [
      "Central Processing Unit",
     "RAM",
     "Manage hardware and software resources",
     "Binary(Base 2)",
     "Hyper Text Markup Language",
     "Modem",
    "Uniquely identify a device on a network",
    "Keyboard",
     "To repeat a block of code multiple times",
    "HyperText Transfer Protocol"
];


const submitBtn = document.querySelector('button[type="submit"]');

   submitBtn.addEventListener('click', (e) => {
    e.preventDefault();

  let score = 0;
    for (let i = 1; i <= 10; i++ ) {
        const selector = `input[name="question ${i}"]:checked`;
        const selectedOption = document.querySelector(selector);

        if (selectedOption && selectedOption.value === correctAnswers[i - 1]) {
            score++;
        }
    }
    

    let message = "";
    if (score >= 8){
        message = "Excellent!";
    } else if (score >= 5) {
        message = "Good job!";
    } else {
        message = "Keep practicing!";
    }

    const modal = document.getElementById('score-modal');
    const scoreText = document.getElementById('modal-score');
    const messageText = document.getElementById('modal-message');

    scoreText.textContent = `You scored ${score} out of 10!`;
    messageText.textContent = message;

    modal.style.display = 'block';
   
});