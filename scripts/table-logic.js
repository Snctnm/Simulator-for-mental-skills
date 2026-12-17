const RAW_ANSWERS = localStorage.getItem("USER_ANSWERS");

function loadAnswers () {
    if (!RAW_ANSWERS) return [];

    try {
        const parsedData = JSON.parse(RAW_ANSWERS);

        if (!Array.isArray(parsedData)) return [];

        return parsedData.filter(item =>
            item && typeof item === "object" &&
            typeof item.questionNumber === "number" &&
            typeof item.correctAnswer === "string" &&
            typeof item.userAnswer === "string" &&
            typeof item.image === "string" &&
            typeof item.isCorrect === "boolean"
        );
    } catch (err) {
        console.warn("Не получилось прочитать USER_ANSWERS из localStorage", err);
        localStorage.removeItem("USER_ANSWERS");

        return [];
    }
}

const ANSWERS = loadAnswers().sort((a, b) => a.questionNumber - b.questionNumber);
const RESULTS_TABLE_BODY = document.querySelector(".results");
const RESET_BUTTON = document.querySelector(".restart-button");
const TABLE_HEADERS = document.querySelectorAll("th");

function highlightVowels (text) {
    const fragment = document.createDocumentFragment();
    const vowels = /[аёуеыоэяиюЁУЕЫАОЭЯИЮ]/g;
    let lastIndex = 0;
    let match;

    while ((match = vowels.exec(text)) !== null) {
        if (match.index > lastIndex) {
            fragment.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
        }

        const span = document.createElement("span");

        span.className = "vowel";
        span.textContent = match[0];
        fragment.appendChild(span);
        lastIndex = match.index + match[0].length;
    }

    if (lastIndex < text.length) {
        fragment.appendChild(document.createTextNode(text.slice(lastIndex)));
    }
    return fragment;
}

TABLE_HEADERS.forEach(th => {
    const text = th.textContent;

    th.textContent = "";
    th.appendChild(highlightVowels(text));
});

if (ANSWERS.length === 0) {
    RESULTS_TABLE_BODY.innerHTML = "";
    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.colSpan = 5;
    cell.className = "empty-row";
    cell.appendChild(document.createTextNode("Тест ещё не до конца пройден."));

    const link = document.createElement("a");

    link.href = "index.html";
    link.textContent = "Вернуться к тесту";
    cell.appendChild(link);
    row.appendChild(cell);
    RESULTS_TABLE_BODY.appendChild(row);
} else {
    const fragment = document.createDocumentFragment();

    ANSWERS.forEach(answer => {
        const row = document.createElement("tr");
        const numberCell = document.createElement("td");

        numberCell.textContent = String(answer.questionNumber);
        row.appendChild(numberCell);

        const imageCell = document.createElement("td");
        const img = document.createElement("img");

        img.className = "question-images-table";
        img.src = answer.image;
        img.alt = `Вопрос ${answer.questionNumber}`;
        imageCell.appendChild(img);
        row.appendChild(imageCell);

        const correctCell = document.createElement("td");

        correctCell.appendChild(highlightVowels(answer.correctAnswer.toUpperCase()));
        row.appendChild(correctCell);

        const userCell = document.createElement("td");

        userCell.appendChild(highlightVowels(answer.userAnswer.toUpperCase()));
        row.appendChild(userCell);

        const resultCell = document.createElement("td");
        const resultIcon = document.createElement("img");

        resultIcon.className = "result-icons";
        resultIcon.src = answer.isCorrect ? "./assets/icons/checkMarkGreen.svg" : "./assets/icons/x.svg";
        resultIcon.alt = answer.isCorrect ? "Верно" : "Неверно";
        resultCell.appendChild(resultIcon);
        row.appendChild(resultCell);
        fragment.appendChild(row);
    });
    RESULTS_TABLE_BODY.innerHTML = "";
    RESULTS_TABLE_BODY.appendChild(fragment);
}

RESET_BUTTON.addEventListener("click", function () {
    localStorage.removeItem("USER_ANSWERS");
    window.location.href = "./index.html";
});
