import {questions} from "./list-of-questions.js"

let currentQuestion = 0;
const COMPLETED_QUESTIONS = Array(questions.length).fill(false);

function shuffleQuestions() {
        for (let i = questions.length - 1; i > 0; i--) {
        const J = Math.floor(Math.random() * (i + 1));
        const TEMPORARY = questions[i];

        questions[i] = questions[J];
        questions[J] = TEMPORARY;
    }
}

const QUESTION_IMAGE = document.querySelector(".questions img");
const QUESTION_TEXT = document.querySelector(".questions .instruction");
const ANSWER_INPUT = document.querySelector(".input-form");
const NEXT_QUESTION_BUTTON = document.querySelector(".input-button");
const QUESTION_TIP = document.querySelector(".questions .tip")
const CHECK_ICON = document.querySelector(".input-button img")
const RESET_BUTTON = document.querySelector(".restart-button")
const NAV_QUESTIONS_BUTTONS = document.querySelectorAll(".nav-question");

function updateNavigation() {
    NAV_QUESTIONS_BUTTONS.forEach((button, index) => {
        button.classList.toggle("current", index === currentQuestion);

        button.classList.toggle(
            "completed",
            COMPLETED_QUESTIONS[index] && index !== currentQuestion
        );
    });
}

NAV_QUESTIONS_BUTTONS.forEach((button, index) => {
    button.addEventListener("click", () => {
        currentQuestion = Number(button.dataset.index);
        showQuestion();
    });
});

function showQuestion() {
    const QUESTION = questions[currentQuestion];

    QUESTION_IMAGE.src = QUESTION.image;
    QUESTION_IMAGE.alt = QUESTION.alt;
    QUESTION_TEXT.textContent = QUESTION.text;
    ANSWER_INPUT.value = "";
    updateChangeIcon()
    QUESTION_TIP.textContent = ""
    updateNavigation();
}

shuffleQuestions();
showQuestion();

ANSWER_INPUT.addEventListener("input", () => {
    NEXT_QUESTION_BUTTON.disabled = ANSWER_INPUT.value.trim() === "";
});

NEXT_QUESTION_BUTTON.addEventListener("click", function() {
    if (ANSWER_INPUT.value.trim().toLowerCase() === questions[currentQuestion].answer) {
        COMPLETED_QUESTIONS[currentQuestion] = true;
        currentQuestion++;

        if (currentQuestion < questions.length) {
            showQuestion();
            NEXT_QUESTION_BUTTON.disabled = true;
        } else {
            QUESTION_TEXT.textContent = "Все вопросы пройдены!";
        }

    } else {
        QUESTION_TIP.textContent = "Неправильно введенный ответ, попробуйте снова!";
    }
});

function updateChangeIcon() {
    if (ANSWER_INPUT.value.trim() !== "") {
        CHECK_ICON.src = "./assets/icons/checkMarkGreen.svg";
    } else {
        CHECK_ICON.src = "./assets/icons/checkMarkGray.svg";
    }
}

ANSWER_INPUT.addEventListener("input", updateChangeIcon);

RESET_BUTTON.addEventListener("click", function() {
    shuffleQuestions();
    currentQuestion = 0;
    const QUESTION = questions[currentQuestion];
    showQuestion();
    updateChangeIcon();
});