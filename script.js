let start = document.getElementById("start-bt");
let pause = document.getElementById("pause-bt");
let reset = document.getElementById("reset-bt");

let display = document.getElementById("timer");

let timer = 25*60;
let running = false;
let interval = null;

function updateTimer()
{
   let minute = Math.floor(timer / 60);
  let second = timer%60;
     display.textContent =String(minute).padStart(2, "0") + ":" +
        String(second).padStart(2, "0");
}

start.addEventListener
("click",function()
{
  if(running) return;

  running=true;
  interval=setInterval(function()
    {
      timer--;
      updateTimer();
    },1000
  )
}
)

pause.addEventListener("click",function()
  {
    clearInterval(interval);
    interval=null;
    running=false;
    updateTimer();
  }
)
 
reset.addEventListener("click",function()
  {
    timer=25*60;
clearInterval(interval);
    interval=null;
    running=false;
    updateTimer();
  }
)
  
