let fanStatus = false;
let fanSpeed = 0;
let fanTemp = 16;

function toggle() {
  let screenBrightness = document.querySelector(".screen");
  screenBrightness.classList.toggle("screenOn");

  let screenTogglerUP = document.querySelector(".up");
  screenTogglerUP.classList.toggle("show");

  let screenTogglerDown = document.querySelector(".down");
  screenTogglerDown.classList.toggle("show");

  if (fanStatus == false) {
    fanStatus = true;
    fanSpeed = 1;
    console.log("fan is on");
    console.log("fan speed is 1");
  } else if (fanStatus == true) {
    fanStatus = false;
    console.log("fan is off");
  }
}

function fanMove() {
  if (fanStatus == true && fanSpeed < 3) {
    fanSpeed += 1;
    console.log("fan moving is " + fanSpeed);
  } else if (fanStatus == true && fanSpeed == 3) {
    fanSpeed -= 2;
    console.log("fan moving is " + fanSpeed);
  }
}

function tempIncrease() {
  if (fanStatus == true && fanTemp <= 28) {
    fanTemp += 1;
    console.log("fan temp is " + fanTemp);
    let tempDegree = document.querySelector("#temp");
    tempDegree.innerHTML = fanTemp;
  }
}
function tempDecrease() {
  if (fanStatus == true && fanTemp >= 17) {
    fanTemp -= 1;
    console.log("fan temp is " + fanTemp);
    let tempDegree = document.querySelector("#temp");
    tempDegree.innerHTML = fanTemp;
  }
}

function auto() {
  let togglerFan = document.querySelector(".fans");
  let togglerAuto = document.querySelector(".auto");
  togglerFan.classList.toggle("active");
  togglerAuto.classList.toggle("active");
}
