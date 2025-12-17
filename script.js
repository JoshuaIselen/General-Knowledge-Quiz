document.addEventListener("DOMContentLoaded", function () {


    var originalQuiz = [
        { question: "What is the capital of Nigeria?", options: ["Lagos", "Abuja", "Ibadan", "Kano"], answer: "Abuja" },
        { question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], answer: "Mars" },
        { question: "Who painted the Mona Lisa?", options: ["Picasso", "Van Gogh", "Da Vinci", "Michelangelo"], answer: "Da Vinci" },
        { question: "What is the largest ocean?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: "Pacific" },
        { question: "How many continents are there?", options: ["5", "6", "7", "8"], answer: "7" },
        { question: "Most beautiful girl in the world", options: ["Zendaya", "Margot Robbie", "Marsai Martin", "Beyonce"], answer: "Marsai Martin" },
        { question: "The greatest player of all time", options: ["Cristiano Ronaldo", "Pele", "Maradona", "Lionel Messi"], answer: "Cristiano Ronaldo" },
        { question: "Which symbol is used for comments in Javascript", options: ["<!-- -->", "#", "//", "**"], answer: "//" },
        { question: "Best football club in the world", options: ["Barcelona", "Real Madrid", "Bayern Munich", "Chelsea"], answer: "Real Madrid" },
        { question: "What is the SI unit of electric current", options: ["Volt", "Ohm", "Ampere", "Watt"], answer: "Ampere" },
        { question: "In which year did World War 2 end?", options: ["1943", "1944", "1945", "1946"], answer: "1945" },
        { question: "What is the largest internal organ in the human body?", options: ["Heart", "Brain", "Liver", "Lungs"], answer: "Liver" }
    ];


    function shuffle(array) {
        var arr = array.slice();
        for (var i = arr.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
        return arr;
    }


    var quiz = shuffle(originalQuiz).map(function(q) {
        var shuffledOptions = shuffle(q.options);
        return {
            question: q.question,
            options: shuffledOptions,
            answer: q.answer
        };
    });


    var current = 0;
    var score = 0;
    var timeLeft = 30;
    var timerInterval = null;


    // High Score from localStorage
    var highScore = localStorage.getItem("quizHighScore") || 0;
    highScore = parseInt(highScore);


    var questionEl = document.getElementById("question");
    var timerEl = document.getElementById("timer");
    var option1 = document.querySelectorAll(".option")[0];
    var option2 = document.querySelectorAll(".option")[1];
    var option3 = document.querySelectorAll(".option")[2];
    var option4 = document.querySelectorAll(".option")[3];
    var nextBtn = document.getElementById("nextBtn");


    function startTimer() {
        timeLeft = 30;
        timerEl.textContent = "Time left: " + timeLeft + "s";


        clearInterval(timerInterval);
        timerInterval = setInterval(function () {
            timeLeft--;
            timerEl.textContent = "Time left: " + timeLeft + "s";


            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                nextQuestion();
            }
        }, 1000);
    }


    function showQuestion() {
        var q = quiz[current];
        questionEl.textContent = "Question " + (current + 1) + " of " + quiz.length + ": " + q.question;


        option1.textContent = q.options[0];
        option2.textContent = q.options[1];
        option3.textContent = q.options[2];
        option4.textContent = q.options[3];


        option1.style.backgroundColor = "#3498db";
        option2.style.backgroundColor = "#3498db";
        option3.style.backgroundColor = "#3498db";
        option4.style.backgroundColor = "#3498db";


        option1.disabled = false;
        option2.disabled = false;
        option3.disabled = false;
        option4.disabled = false;


        nextBtn.disabled = true;


        startTimer();
    }


    function checkAnswer(selected) {
        clearInterval(timerInterval);


        var correct = quiz[current].answer;


        option1.disabled = true;
        option2.disabled = true;
        option3.disabled = true;
        option4.disabled = true;
        nextBtn.disabled = false;


        if (selected === correct) {
            score++;
            if (option1.textContent === correct) option1.style.backgroundColor = "green";
            if (option2.textContent === correct) option2.style.backgroundColor = "green";
            if (option3.textContent === correct) option3.style.backgroundColor = "green";
            if (option4.textContent === correct) option4.style.backgroundColor = "green";
        } else {
            if (option1.textContent === selected) option1.style.backgroundColor = "red";
            if (option2.textContent === selected) option2.style.backgroundColor = "red";
            if (option3.textContent === selected) option3.style.backgroundColor = "red";
            if (option4.textContent === selected) option4.style.backgroundColor = "red";


            if (option1.textContent === correct) option1.style.backgroundColor = "green";
            if (option2.textContent === correct) option2.style.backgroundColor = "green";
            if (option3.textContent === correct) option3.style.backgroundColor = "green";
            if (option4.textContent === correct) option4.style.backgroundColor = "green";
        }
    }


    option1.addEventListener("click", function () { checkAnswer(this.textContent); });
    option2.addEventListener("click", function () { checkAnswer(this.textContent); });
    option3.addEventListener("click", function () { checkAnswer(this.textContent); });
    option4.addEventListener("click", function () { checkAnswer(this.textContent); });


    function nextQuestion() {
        current++;
        if (current < quiz.length) {
            showQuestion();
        } else {
            clearInterval(timerInterval);
            timerEl.style.display = "none";


            var total = quiz.length;
            var percentage = Math.round((score / total) * 100);


            var message = "";
            if (percentage === 100) {
                message = "Perfect! You're a genius! 🧠✨";
            } else if (percentage >= 80) {
                message = "Excellent! Great job! 👏";
            } else if (percentage >= 60) {
                message = "Good effort! Well done! 👍";
            } else {
                message = "Not bad! Try again to beat your score! 💪";
            }


            // Check and update high score
            var highScoreMessage = "";
            if (score > highScore) {
                highScore = score;
                localStorage.setItem("quizHighScore", highScore);
                highScoreMessage = "<br><strong>New High Score! 🏆</strong>";
            } else {
                highScoreMessage = "<br>Best: " + highScore + "/" + total;
            }


            questionEl.innerHTML = "<strong>Quiz Finished! 🎉</strong><br><br>" +
                                   "Your score: " + score + "/" + total + "<br>" +
                                   "Percentage: " + percentage + "%" + highScoreMessage + "<br><br>" +
                                   "<strong>" + message + "</strong>";


            option1.style.display = "none";
            option2.style.display = "none";
            option3.style.display = "none";
            option4.style.display = "none";
            nextBtn.textContent = "Play Again";


            nextBtn.removeEventListener("click", nextQuestion);
            nextBtn.addEventListener("click", function () {
                location.reload();
            });
        }
    }


    nextBtn.addEventListener("click", nextQuestion);


    showQuestion();
});
