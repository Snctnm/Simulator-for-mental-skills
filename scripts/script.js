const questions = [
    {
        image: "./assets/img/salad.svg",
        text: "Напечатай: Зелень",
        alt: "Салат зелень",
        answer: "зелень"
    },
    {
        image: "./assets/img/roadRoller.svg",
        text: "Напечатай: Каток",
        alt: "Каток для дорог",
        answer: "каток"
    },
    {
        image: "./assets/img/tyumen.svg",
        text: "Напечатай: Тюмень",
        alt: "Город Тюмень",
        answer: "тюмень"
    },
    {
        image: "./assets/img/auchan.svg",
        text: "Напечатай: Ашан",
        alt: "Магазин Ашан",
        answer: "ашан"
    },
    {
        image: "./assets/img/iceRink.svg",
        text: "Напечатай: Каток",
        alt: "Каток для хоккея или коньков",
        answer: "каток"
    }
]

let currentQuestion = 0;

for (let i = questions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temporary = questions[i];

    questions[i] = questions[j];
    questions[j] = temporary;
}

const questionImage = document.querySelector(".questions img");
const questionText = document.querySelector(".questions .instruction");
const answerInput = document.querySelector(".input-form");
const nextQuestionButton = document.querySelector(".input-button");
const questionTip = document.querySelector(".questions .tip")

function showQuestion() {
    const question = questions[currentQuestion];

    questionImage.src = question.image;
    questionImage.alt = question.alt;
    questionText.textContent = question.text;
    answerInput.value = "";
}

showQuestion();

nextQuestionButton.addEventListener("click", function() {
    if (answerInput.value.trim().toLowerCase() === questions[currentQuestion].answer) {
        currentQuestion++;

        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            questionText.textContent = "Все вопросы пройдены!"
        }
        
    } else {
        questionTip.textContent = "Неправильно введенный ответ, попробуйте снова!"
    }
});