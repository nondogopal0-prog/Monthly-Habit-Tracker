const days = 31;
const habitsCount = 7;

const tableHead = document.querySelector("#habitTable thead tr");
const tableBody = document.querySelector("#habitTable tbody");

const usernameInput = document.getElementById("usernameInput");
const monthSelect = document.getElementById("monthSelect");
const yearInput = document.getElementById("yearInput");
const pointsDisplay = document.getElementById("points");

let savedData = JSON.parse(localStorage.getItem("habitData")) || {};
let totalPoints = 0;

/* MONTHS */
const months = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
];

months.forEach(month => {
    const option = document.createElement("option");
    option.textContent = month;
    option.value = month;
    monthSelect.appendChild(option);
});

/* Load Saved */
usernameInput.value = savedData.username || "";
monthSelect.value = savedData.month || "";
yearInput.value = savedData.year || "";

function saveTopInfo() {
    savedData.username = usernameInput.value;
    savedData.month = monthSelect.value;
    savedData.year = yearInput.value;
    localStorage.setItem("habitData", JSON.stringify(savedData));
}

usernameInput.addEventListener("input", saveTopInfo);
monthSelect.addEventListener("change", saveTopInfo);
yearInput.addEventListener("input", saveTopInfo);

/* Day Header */
for (let d = 1; d <= days; d++) {
    const th = document.createElement("th");
    th.textContent = d;
    tableHead.appendChild(th);
}

/* Create Table */
for (let i = 1; i <= habitsCount; i++) {

    const row = document.createElement("tr");

    const habitCell = document.createElement("td");
    const input = document.createElement("input");

    input.type = "text";
    input.placeholder = "Enter Habit";
    input.value = savedData["habitName" + i] || "";

    input.addEventListener("input", () => {
        savedData["habitName" + i] = input.value;
        localStorage.setItem("habitData", JSON.stringify(savedData));
    });

    habitCell.appendChild(input);
    row.appendChild(habitCell);

    for (let d = 1; d <= days; d++) {

        const cell = document.createElement("td");
        const key = `h${i}d${d}`;

        if (savedData[key]) {
            cell.classList.add("active");
            totalPoints++;
        }

        cell.addEventListener("click", () => {
            cell.classList.toggle("active");

            if (cell.classList.contains("active")) {
                savedData[key] = true;
                totalPoints++;
            } else {
                delete savedData[key];
                totalPoints--;
            }

            pointsDisplay.textContent = totalPoints;
            localStorage.setItem("habitData", JSON.stringify(savedData));
            drawGraph();
        });

        row.appendChild(cell);
    }

    tableBody.appendChild(row);
}

pointsDisplay.textContent = totalPoints;

/* Graph */
function drawGraph() {

    const canvas = document.getElementById("scoreChart");
    const ctx = canvas.getContext("2d");

    canvas.width = canvas.offsetWidth;
    canvas.height = 300;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let dailyScores = [];

    for (let d = 1; d <= days; d++) {
        let score = 0;

        tableBody.querySelectorAll("tr").forEach(row => {
            if (row.children[d].classList.contains("active")) {
                score++;
            }
        });

        dailyScores.push(score);
    }

    ctx.beginPath();
    ctx.strokeStyle = "#00c3ff";
    ctx.lineWidth = 2;

    dailyScores.forEach((score, index) => {
        let x = (canvas.width / days) * index;
        let y = canvas.height - (score * 30);

        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });

    ctx.stroke();
}

drawGraph();