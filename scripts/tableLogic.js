const ANSWERS = JSON.parse(localStorage.getItem("USER_ANSWERS")) || [];
const tbody = document.querySelector(".results");
const RESET_BUTTON = document.querySelector(".restart-button");

if (ANSWERS.length === 0) {
    tbody.innerHTML = `
        <tr>
            <td colspan="5" style="text-align: center;">
                Вы ещё не прошли тест. <a href="index.html">Вернуться к тесту</a>
            </td>
        </tr>
    `;
} else {
    tbody.innerHTML = "";

    ANSWERS.forEach(answer => {
        const row =document.createElement("tr")
        row.innerHTML = `
            <td>${answer.questionNumber}</td>
            <td><img src="${answer.image}" alt="Вопрос ${answer.questionNumber}" style="width: 50px;"></td>
            <td>${answer.correctAnswer}</td>
            <td>${answer.userAnswer}</td>
            <td>
                <img 
                src="${answer.isCorrect ? './assets/icons/checkMarkGreen.svg' : './assets/icons/x.svg'}" 
                alt="${answer.isCorrect ? 'Верно' : 'Неверно'}" 
                style="width: 30px;">
            </td>
        `;
        tbody.appendChild(row);
    })
}

RESET_BUTTON.addEventListener("click", function() {
    localStorage.removeItem("USER_ANSWERS");
    window.location.href = "index.html";
});