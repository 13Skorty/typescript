"use strict";
var Color;
(function (Color) {
    Color["Red"] = "red";
    Color["Green"] = "green";
    Color["Blue"] = "blue";
})(Color || (Color = {}));
let title = "Анкета";
let isStarted = false;
function getYears(age) {
    const lastDigit = age % 10;
    const lastTwoDigits = age % 100;
    if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
        return "років";
    }
    if (lastDigit === 1) {
        return "рік";
    }
    if (lastDigit >= 2 && lastDigit <= 4) {
        return "роки";
    }
    return "років";
}
function getGreeting(name, age, hobby, experience) {
    let text = `Привіт, ${name}! Тобі ${age} ${getYears(age)}. Твоє хобі — ${hobby}. `;
    if (experience > 5) {
        text += `Вау, ти справжній експерт у ${hobby}!`;
    }
    else if (experience >= 1) {
        text += `Чудово, ти вже маєш досвід у ${hobby}.`;
    }
    else {
        text += "Все попереду! Починати нове хобі — це цікаво.";
    }
    return text;
}
const btn = document.getElementById("btn");
const select = document.getElementById("colorSelect");
const result = document.getElementById("result");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const hobbyInput = document.getElementById("hobby");
const experienceInput = document.getElementById("experience");
for (const key in Color) {
    const option = document.createElement("option");
    option.value = Color[key];
    option.textContent = key;
    select.appendChild(option);
}
btn.addEventListener("click", () => {
    isStarted = true;
    const userName = nameInput.value;
    const userAge = Number(ageInput.value);
    const hobby = hobbyInput.value;
    const experience = Number(experienceInput.value);
    const greeting = getGreeting(userName, userAge, hobby, experience);
    let list = "";
    for (const value of Object.values(Color)) {
        list += `<li>${value}</li>`;
    }
    result.innerHTML = `<p>${greeting}</p><ul>${list}</ul>`;
    document.body.style.backgroundColor = select.value;
});
