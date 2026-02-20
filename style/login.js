document.getElementById("btn-login").addEventListener("click", function () {
  let inputNumber = inputMasing("input-number");
  let inputPin = inputMasing("input-pin");
  if (inputNumber.length !== 11) {
    alert("Please Enter 11 Digit Number");
    return;
  }
  if (inputPin.length !== 4) {
    alert("Invalid Pin");
    return;
  }
  if (inputNumber == "01815582214" && inputPin == "1234") {
    alert("login successfull");
    window.location.assign("home.html");
  } else {
    alert("Please Enter Valid Mobile Number and Pin");
    return;
  }
});
