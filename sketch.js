let button;
let stopButton;
let hours;
let minutes;
let seconds;

let alarms = [];
let triggered = {};

let mySound;

function preload() {
  mySound = loadSound("toy.mp3");
}

function setup() {
  createCanvas(400, 400);

  hours = createInput();
  hours.size(20);
  hours.position(20, 65);

  minutes = createInput();
  minutes.size(20);
  minutes.position(50, 65);

  seconds = createInput();
  seconds.size(20);
  seconds.position(80, 65);

  button = createButton("submit");
  button.position(130, 65);
  button.mousePressed(addAlarm);

  stopButton = createButton("stop");
  stopButton.position(190, 65);
  stopButton.mousePressed(stopAlarm);
}

function draw() {
  background(220);
  textSize(20);
  text("Alarm clock", 20, 40);

  let h = hour();
  let m = minute();
  let s = second();

  text("Current time: " + h + ":" + m + ":" + s, 20, 120);
  text("List of set alarms:", 20, 160);


  for (let i = 0; i < alarms.length; i++) {
    let a = alarms[i];
    text(`${i + 1}) ${a.h}:${a.m}:${a.s}`, 20, 190 + i * 25);


    if (h === a.h && m === a.m && s === a.s && !triggered[i]) {
      mySound.play();
      triggered[i] = true;
    }
  }
}

function addAlarm() {
  let h = int(hours.value());
  let m = int(minutes.value());
  let s = int(seconds.value());

  let index = alarms.length;

  let alarm = {
    h, m, s,
    delBtn: null
  };

  alarm.delBtn = createButton("X");
  alarm.delBtn.position(200, 185 + index * 25);
  alarm.delBtn.mousePressed(() => {
    deleteAlarm(index);
  });

  alarms.push(alarm);

  function deleteAlarm(i) {
  alarms[i].delBtn.remove();  // 删除按钮
  alarms.splice(i, 1);       
}

}



function stopAlarm() {
  mySound.stop();
  for (let key in triggered) {
    triggered[key] = false;
  }
}
