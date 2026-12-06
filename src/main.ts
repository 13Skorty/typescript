enum Color {
    Red = "red",
    Green = "green",
    Blue = "blue"
}

let title: string = "Анкета";
let isStarted: boolean = false;

function getYears(age: number): string {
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

function getGreeting(name: string, age: number, hobby: string, experience: number): string {
    let text = `Привіт, ${name}! Тобі ${age} ${getYears(age)}. Твоє хобі — ${hobby}. `;

    if (experience > 5) {
        text += `Вау, ти справжній експерт у ${hobby}!`;
    } else if (experience >= 1) {
        text += `Чудово, ти вже маєш досвід у ${hobby}.`;
    } else {
        text += "Все попереду! Починати нове хобі — це цікаво.";
    }

    return text;
}

const btn = document.getElementById("btn") as HTMLButtonElement;
const select = document.getElementById("colorSelect") as HTMLSelectElement;
const result = document.getElementById("result") as HTMLDivElement;
const nameInput = document.getElementById("name") as HTMLInputElement;
const ageInput = document.getElementById("age") as HTMLInputElement;
const hobbyInput = document.getElementById("hobby") as HTMLInputElement;
const experienceInput = document.getElementById("experience") as HTMLInputElement;

for (const key in Color) {
    const option = document.createElement("option");
    option.value = Color[key as keyof typeof Color];
    option.textContent = key;
    select.appendChild(option);
}

btn.addEventListener("click", () => {
    isStarted = true;

    const userName: string = nameInput.value;
    const userAge: number = Number(ageInput.value);
    const hobby: string = hobbyInput.value;
    const experience: number = Number(experienceInput.value);

    const greeting = getGreeting(userName, userAge, hobby, experience);

    let list = "";
    for (const value of Object.values(Color)) {
        list += `<li>${value}</li>`;
    }

    result.innerHTML = `<p>${greeting}</p><ul>${list}</ul>`;

    document.body.style.backgroundColor = select.value;
});