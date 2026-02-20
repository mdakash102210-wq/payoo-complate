document.getElementById("btn-pay").addEventListener("click", function () {
  let selectBank = inputMasing("pay-bill-select");
  if (selectBank == "Select back") {
    alert("Please Select A Bank");
    return;
  }
  let payBillAcountNumber = inputMasing("pay-bill-number");
  if (payBillAcountNumber.length !== 11) {
    alert("Please Currect Biller Account Number");
    return;
  }
  let payAmount = inputMasing("pay-bill-amount");
  if (parseInt(payAmount) < 1) {
    alert("Please Currect Amount");
    return;
  }
  if (payAmount.trim() == "") {
    alert("Please Inter Amount");
    return;
  }
  if (parseInt(payAmount) > 100000) {
    alert("Max Amount 1 lakh");
    return;
  }

  let payBillPin = inputMasing("pay-pin");
  console.log(payBillPin);
  if (payBillPin !== "1234") {
    alert("Invailed pin ");
    return;
  } else {
    alert("Pay Bill Successfull");
    SetMonyMainas(payAmount);

    let container = document.getElementById("container");
    let newelament = document.createElement("div");
    newelament.classList.add("mb-5", "bg-base-100", "p-3", "rounded-xl");
    newelament.innerHTML = `<h1>Pay Bill successfull Acount No: ${payBillAcountNumber} to ${payAmount} taka date: ${new Date()}</h1>`;

    container.appendChild(newelament);
    // newelament.innerHTML = `Pay Bill successfull Acount No: ${payBillAcountNumber} to ${payAmount} taka date: ${new Date()}`,

    // console.log(newelament);
  }
});
