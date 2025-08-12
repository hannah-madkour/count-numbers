function processNumber() {
  // getting the user input
  const userNum = document.getElementById("numberInput").value;
  // count up
  let countUpText = "";
  let i = 0;

  while (i <= userNum) {
    countUpText += `<p>${i}</p>`;
    i++;
  }
  // count down
  let countDownText = "";
  i = userNum;
  do {
    countDownText += `<p>${i}</p>`;
    i--;
  } while (i != -1);

  document.getElementById("countUp").innerHTML = countUpText;
  document.getElementById("countDown").innerHTML = countDownText;
}
