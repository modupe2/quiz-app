const questions = [
    {
        question: "Which is d largest animal in the world",
        answers: [
            { text: "Sahrk", correct: false },
            { text: "blue whale", correct: true },
            { text: "Elephant", correct: false },
            { text: "Giraffe", correct: false }

        ]
    },

    {
        question: "Whats my name",
        answers: [
            { text: "Modupe", correct: true },
            { text: "jerry", correct: false },
            { text: "David", correct: false },
            { text: "femi", correct: false }

        ]
    },
    {
        question: "Whats my age",
        answers: [
            { text: "17", correct: false },
            { text: "23", correct: false },
            { text: "37", correct: false },
            { text: "22", correct: true }

        ]
    },

];




const questionBox = document.querySelector("#question");
const nextButton = document.querySelector(".button");
const options = document.querySelector("#answer-buttons")
const remove = document.querySelectorAll(".remove")

let currentQuestionIndex = 0
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0
    nextButton.innerHTML = "Next"
    showQuestion()
}
function showQuestion() {
    resetState()
    let currentQuestion = questions[currentQuestionIndex]
    let questionNo = currentQuestionIndex + 1;
    questionBox.innerHTML = questionNo + "." + currentQuestion.question

    // currentQuestion.answers.forEach((answer) => {
    //     const list = document.createElement("LI")
    //     list.innerHTML = answer.text;
    //     list.classList.add("btn")
    //     options.append(list)
    // })

    currentQuestion.answers
    for (answer of currentQuestion.answers) {
        const list = document.createElement("LI")
        list.innerHTML = answer.text;
        list.classList.add("btn")
        options.append(list)

        if (answer.correct) {
            list.dataset.correct = answer.correct
        }
        list.addEventListener("click", selectAnswer)
    }
}
function resetState() {
    nextButton.style.display = "none"
    // while (options.children) {
    //     options.removeChild()
    // }
    remove.forEach(elts => {
        elts.remove()
    })
}
function selectAnswer(e) {
    const selectedBtn = e.target
    const isCorrect = selectedBtn.dataset.correct === "true"
    if (isCorrect) {
        selectedBtn.classList.add("correct")
        score++
    }
    else {
        selectedBtn.classList.add("incorrect")
    }
    Array.from(options.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    }
    )
    nextButton.style.display = "block"
}
function showScore() {
    resetState()
    questionElement.innerHTML = `You sccore ${score} out of ${questions.length}!`
    nextButton.innerHTML = "Play Again "
    nextButton.style.display = "block"
}
function handleNextButton() {
    currentQuestionIndex++
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    }
    else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton()
    } else {
        startQuiz();
    }
})
startQuiz()