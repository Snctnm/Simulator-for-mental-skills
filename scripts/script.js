import {questions} from "./list-of-questions.js"

let currentQuestion = 0;
const COMPLETED_QUESTIONS = Array(questions.length).fill(false);

function shuffleQuestions() {
        for (let i = questions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temporary = questions[i];

        questions[i] = questions[j];
        questions[j] = temporary;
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
    const question = questions[currentQuestion];

    QUESTION_IMAGE.src = question.image;
    QUESTION_IMAGE.alt = question.alt;
    QUESTION_TEXT.textContent = question.text;
    ANSWER_INPUT.value = "";
    updateChangeIcon()
    QUESTION_TIP.textContent = ""
    updateNavigation();
}

NEXT_QUESTION_BUTTON.addEventListener("click", function() {
    if (ANSWER_INPUT.value.trim().toLowerCase() === questions[currentQuestion].answer) {
        COMPLETED_QUESTIONS[currentQuestion] = true;
        currentQuestion++;

        if (currentQuestion < questions.length) {
            showQuestion();
            NEXT_QUESTION_BUTTON.disabled = true;
        } else {
            window.location.href = "answersTable.html";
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

ANSWER_INPUT.addEventListener("input", () => {
    NEXT_QUESTION_BUTTON.disabled = ANSWER_INPUT.value.trim() === "";
    updateChangeIcon();
});

RESET_BUTTON.addEventListener("click", function() {
    shuffleQuestions();
    COMPLETED_QUESTIONS.fill(false);
    currentQuestion = 0;
    const QUESTION = questions[currentQuestion];
    showQuestion();
    updateChangeIcon();
});

shuffleQuestions();
showQuestion();