const ANSWERS = JSON.parse(localStorage.getItem("USER_ANSWERS")) || [];
const T_BODY = document.querySelector(".results");
const RESET_BUTTON = document.querySelector(".restart-button");
const TABLE_HEADERS = document.querySelectorAll("th");


function highlightVowels(text) {
    const vowels = /[аёуеыоэйяиюЁУЕЫЙАОЭЯИЮ]/g;
    return text.replace(vowels, match => `<span class="vowel">${match}</span>`);
}

TABLE_HEADERS.forEach(th => {
    th.innerHTML = highlightVowels(th.textContent);
});

if (ANSWERS.length === 0) {
    T_BODY.innerHTML = `
        <tr>
            <td colspan="5" style="text-align: center;">
                Вы ещё не прошли тест. <a href="./index.html">Вернуться к тесту</a>
            </td>
        </tr>
    `;
} else {
    T_BODY.innerHTML = "";

    ANSWERS.forEach(answer => {
        const row =document.createElement("tr")
        row.innerHTML = `
            <td>${answer.questionNumber}</td>
            <td>
                <img class="question-images" src="${answer.image}" alt="Вопрос ${answer.questionNumber}">
            </td>
            <td>
                ${highlightVowels(answer.correctAnswer.toUpperCase())}
            </td>
            <td>
                ${highlightVowels(answer.userAnswer.toUpperCase())}
            </td>
            <td>
                <img class="result-icons"
                    src="${answer.isCorrect ? './assets/icons/checkMarkGreen.svg' : './assets/icons/x.svg'}" 
                    alt="${answer.isCorrect ? 'Верно' : 'Неверно'}">
            </td>
        `;
        T_BODY.appendChild(row);
    })
}

RESET_BUTTON.addEventListener("click", function() {
    localStorage.removeItem("USER_ANSWERS");
    window.location.href = "./index.html";
});