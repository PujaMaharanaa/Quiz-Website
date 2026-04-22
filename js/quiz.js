let i = 0;
let score = 0;

showQuestion();

function showQuestion() {
    let q = quizData[i];

    quiz.innerHTML =
        `<h2>${i + 1}. ${q.question}</h2>` +
        q.options.map(opt =>
            `<button onclick="nextQuestion('${opt}')">${opt}</button>`
        ).join("");
}

function nextQuestion(ans) {
    if (ans === quizData[i].correct) {
        score++;
    }

    i++;

    if (i < quizData.length) {
        showQuestion();
    } else {
        localStorage.setItem("score", score);
        location = "result.html";
    }
}