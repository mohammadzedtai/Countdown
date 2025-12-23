let timer;
let totalSeconds;

const display = document.getElementById("timeDisplay");
const input = document.getElementById("timeInput");
const message = document.getElementById("statusMsg");
const music = document.getElementById("endMusic");
const body = document.body;

function formatTime(sec){
  let m = Math.floor(sec / 60);
  let s = sec % 60;
  return `${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
}

document.getElementById("startBtn").addEventListener("click",()=>{
  clearInterval(timer);
  music.pause();
  music.currentTime = 0;

  totalSeconds = input.value;

  if(!totalSeconds || totalSeconds <= 0){
    message.textContent = "Enter valid seconds!";
    return;
  }

  message.textContent = "";
  display.textContent = formatTime(totalSeconds);

  timer = setInterval(()=>{
    totalSeconds--;
    display.textContent = formatTime(totalSeconds);

    if(totalSeconds <= 0){
      clearInterval(timer);
      music.play();         
      message.textContent = "Time Finished!";
    }
  },1000);
});

document.getElementById("stopBtn").addEventListener("click",()=>{
  clearInterval(timer);
  display.textContent = "00:00";
  music.pause();             
  music.currentTime = 0;
  message.textContent = "Timer stopped";
});

document.getElementById("themeBtn").addEventListener("click",()=>{
  body.classList.toggle("light");
  body.classList.toggle("dark");
});