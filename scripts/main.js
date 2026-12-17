import {testQuestions} from "./list-of-questions.js";

const QUESTIONS_CONTENT = [...testQuestions];
let currentQuestion = 0;
const COMPLETED_QUESTIONS = Array(QUESTIONS_CONTENT.length).fill(false);
const USER_ANSWERS = [];

function normalizeAnswer (value) {
    return value.trim().toLowerCase().replace(/\s+/g, " ");
}

function shuffleQuestions () {
    for (let i = QUESTIONS_CONTENT.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temporaryQuestion = QUESTIONS_CONTENT[i];

        QUESTIONS_CONTENT[i] = QUESTIONS_CONTENT[j];
        QUESTIONS_CONTENT[j] = temporaryQuestion;
    }
}

const QUESTION_IMAGE = document.querySelector(".questions-image");
const QUESTION_TEXT = document.querySelector(".questions .instruction");
const ANSWER_INPUT = document.querySelector(".input-form");
const NEXT_QUESTION_BUTTON = document.querySelector(".input-button");
const CHECK_ICON = document.querySelector(".input-button img");
const RESET_BUTTON = document.querySelector(".restart-button");
const NAV_QUESTIONS_BUTTONS = document.querySelectorAll(".nav-question");

function updateNavigation () {
    NAV_QUESTIONS_BUTTONS.forEach((button, index) => {
        if (button.classList.contains("nav-table-of-results")) return;
        button.classList.toggle("current", index === currentQuestion);

        button.classList.toggle(
            "completed",
            COMPLETED_QUESTIONS[index] && index !== currentQuestion
        );
    });
}

NAV_QUESTIONS_BUTTONS.forEach((button, index) => {
    button.addEventListener("click", () => {
        if (button.classList.contains("nav-table-of-results")) {
            if (USER_ANSWERS.length === 0) {
                alert("Ни на один вопрос ещё не дан ответ.");
                return
            }
            
            if (USER_ANSWERS.length < QUESTIONS_CONTENT.length) {
                const shouldContinueTest = confirm("Тест ещё не до конца завершён. Точно хотите перейти на таблицу результатов?");

                if (shouldContinueTest) {
                    localStorage.setItem("USER_ANSWERS", JSON.stringify(USER_ANSWERS));
                    window.location.href = "answersTable.html";
                }
                return
            } 
            
            localStorage.setItem("USER_ANSWERS", JSON.stringify(USER_ANSWERS));
            window.location.href = "answersTable.html";

            return
        }
            currentQuestion = Number(button.dataset.index);
            showQuestion();
    });
});

function showQuestion () {
    const question = QUESTIONS_CONTENT[currentQuestion];

    QUESTION_IMAGE.src = question.image;
    QUESTION_IMAGE.alt = question.alt;
    QUESTION_TEXT.textContent = question.text;

    const savedAnswer = USER_ANSWERS.find(answer => answer.questionNumber === currentQuestion + 1);

    ANSWER_INPUT.value = "";
    NEXT_QUESTION_BUTTON.disabled = true;
    if (savedAnswer) {
        ANSWER_INPUT.value = savedAnswer.userAnswer;
        NEXT_QUESTION_BUTTON.disabled = false;
    } 
    updateCheckIcon();
    updateNavigation();
}

NEXT_QUESTION_BUTTON.addEventListener("click", function () {
    COMPLETED_QUESTIONS[currentQuestion] = true;

    const newAnswer = {
        questionNumber: currentQuestion + 1,
        image: QUESTIONS_CONTENT[currentQuestion].image,
        correctAnswer: QUESTIONS_CONTENT[currentQuestion].answer,
        userAnswer: ANSWER_INPUT.value.trim(),
        isCorrect: normalizeAnswer(ANSWER_INPUT.value) === normalizeAnswer(QUESTIONS_CONTENT[currentQuestion].answer)
    };

    const existingAnswerIndex = USER_ANSWERS.findIndex(answer => answer.questionNumber === currentQuestion + 1);

    if (existingAnswerIndex !== -1) {
        USER_ANSWERS[existingAnswerIndex] = newAnswer;
    } else {
        USER_ANSWERS.push(newAnswer);
    }

    currentQuestion++;

    if (currentQuestion < QUESTIONS_CONTENT.length) {
        showQuestion();
        NEXT_QUESTION_BUTTON.disabled = true;
        return
    }
        localStorage.setItem("USER_ANSWERS", JSON.stringify(USER_ANSWERS));
        window.location.href = "./answersTable.html";
});

function updateCheckIcon () {
    if (ANSWER_INPUT.value.trim() !== "") {
        CHECK_ICON.src = "./assets/icons/checkMarkGreen.svg";
        return
    } 
        CHECK_ICON.src = "./assets/icons/checkMarkGray.svg";
    
}

ANSWER_INPUT.addEventListener("input", () => {
    NEXT_QUESTION_BUTTON.disabled = ANSWER_INPUT.value.trim() === "";
    updateCheckIcon();
});

ANSWER_INPUT.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        if (!NEXT_QUESTION_BUTTON.disabled) {
            NEXT_QUESTION_BUTTON.click();
        }
    }
});

RESET_BUTTON.addEventListener("click", function () {
    shuffleQuestions();
    COMPLETED_QUESTIONS.fill(false);
    USER_ANSWERS.length = 0;
    localStorage.removeItem("USER_ANSWERS");
    currentQuestion = 0;
    showQuestion();
    updateCheckIcon();
});

shuffleQuestions();
showQuestion();
