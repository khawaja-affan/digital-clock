var clockBox = document.getElementById("clockBox");
var dateBox = document.getElementById("dateBox");
var dayBox = document.getElementById("dayBox");

function runClock() {
  var now = new Date();

  var hours = now.getHours();
  var minutes = now.getMinutes();
  var seconds = now.getSeconds();
  var day = now.getDay();
  var date = now.getDate();
  var month = now.getMonth() + 1;
  var year = now.getFullYear();
  var amPm;


  //if (hours >= 12) {
    //amPm = "PM";
   //else {
    //amPm = "AM";
  

  hours = hours % 12;
  if (hours === 0) {
    hours = 12;
  }

  if (hours < 10) { hours = "0" + hours; }
  if (minutes < 10) { minutes = "0" + minutes; }
  if (seconds < 10) { seconds = "0" + seconds; }
  if (date < 10) { date = "0" + date; }
  if (month < 10) { month = "0" + month; }

   //ya code gpt sa liya ha 
  // clock me text dikhana
  clockBox.innerText = hours + " : " + minutes + " : " + seconds + " " + amPm;
  dateBox.innerText = date + "/" + month + "/" + year;

  var days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  dayBox.innerText = days[day];
}

// har second update karo
setInterval(runClock, 1000);
runClock();
