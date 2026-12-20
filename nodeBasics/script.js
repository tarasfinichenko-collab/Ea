const dynamicHeading = document.getElementById("dynamicHeading");
const changeTextBtn = document.getElementById("changeTextBtn");

let isChanged = false;

changeTextBtn.addEventListener("click", () => {
    if (!isChanged) {
        dynamicHeading.textContent = "Текст успішно змінено!";
        dynamicHeading.style.color = "#c53030";
        dynamicHeading.style.fontSize = "30px";
        isChanged = true;
    } else {
        dynamicHeading.textContent = "Початковий заголовок";
        dynamicHeading.style.color = "#2c5282";
        dynamicHeading.style.fontSize = "22px";
        isChanged = false;
    }
});


const nameInput = document.getElementById("nameInput");
const greetBtn = document.getElementById("greetBtn");
const clearBtn = document.getElementById("clearBtn");
const message = document.getElementById("message");

greetBtn.addEventListener("click", () => {
    const userName = nameInput.value.trim();

    if (userName === "") {
        message.textContent = "Помилка: будь ласка, введіть ваше ім'я!";
        message.className = "message error";
    } else {
        message.textContent = `Привіт, ${userName}!`;
        message.className = "message success";
    }
});

clearBtn.addEventListener("click", () => {
    nameInput.value = "";
    message.textContent = "";
    message.className = "message";
    nameInput.focus();
});