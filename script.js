let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;
let lapCounter = 1;

const display =
document.getElementById("display");

const lapList =
document.getElementById("lapList");

function updateTime(){

    const currentTime =
    Date.now() - startTime + elapsedTime;

    let milliseconds =
    currentTime % 1000;

    let seconds =
    Math.floor(currentTime / 1000) % 60;

    let minutes =
    Math.floor(currentTime / 60000) % 60;

    let hours =
    Math.floor(currentTime / 3600000);

    display.textContent =
    `${String(hours).padStart(2,'0')}:` +
    `${String(minutes).padStart(2,'0')}:` +
    `${String(seconds).padStart(2,'0')}:` +
    `${String(milliseconds).padStart(3,'0')}`;
}

/* START */

document
.getElementById("startBtn")
.addEventListener("click", () => {

    if(!running){

        startTime = Date.now();

        timerInterval =
        setInterval(updateTime,10);

        running = true;
    }

});

/* PAUSE */

document
.getElementById("pauseBtn")
.addEventListener("click", () => {

    if(running){

        clearInterval(timerInterval);

        elapsedTime +=
        Date.now() - startTime;

        running = false;
    }

});

/* RESET */

document
.getElementById("resetBtn")
.addEventListener("click", () => {

    clearInterval(timerInterval);

    startTime = 0;
    elapsedTime = 0;
    running = false;
    lapCounter = 1;

    display.textContent =
    "00:00:00:000";

    lapList.innerHTML = "";

});

/* LAP */

document
.getElementById("lapBtn")
.addEventListener("click", () => {

    if(running){

        const lapItem =
        document.createElement("li");

        lapItem.classList.add("lap-item");

        const currentClock =
        new Date().toLocaleTimeString();

        lapItem.innerHTML = `

        <div>
        <strong>Lap ${lapCounter}</strong><br>
        ${display.textContent}<br>
        <small>${currentClock}</small>
        </div>

        <button class="delete-lap">
        Delete
        </button>

        `;

        lapList.prepend(lapItem);

        lapCounter++;

        lapItem
        .querySelector(".delete-lap")
        .addEventListener("click", () => {

            lapItem.remove();

        });

    }

});

/* CLEAR ALL LAPS */

document
.getElementById("clearLaps")
.addEventListener("click", () => {

    if(confirm("Delete all lap history?")){

        lapList.innerHTML = "";

        lapCounter = 1;

    }

});

/* KEYBOARD SHORTCUTS */

document.addEventListener("keydown",(e)=>{

    if(e.key==="s"){
        document.getElementById("startBtn").click();
    }

    if(e.key==="p"){
        document.getElementById("pauseBtn").click();
    }

    if(e.key==="r"){
        document.getElementById("resetBtn").click();
    }

    if(e.key==="l"){
        document.getElementById("lapBtn").click();
    }

});