document.getElementById("btn-transfer").addEventListener("click", function () {
  let transferAcountNumber = inputMasing("transfer-number");
  if (transferAcountNumber.length !== 11) {
    alert("Please Enter Valid Agent Number");
    return;
  }

  let transferAmount = inputMasing("transfer-amount");
  if (parseInt(transferAmount) < 1) {
    alert("Please Currect Amount");
    return;
  }
  if (transferAmount.trim() == "") {
    alert("Please Inter Amount");
    return;
  }
  if (parseInt(transferAmount) > 100000) {
    alert("Max Amount 1 lakh");
    return;
  }

  let transferpin = inputMasing("transfer-pin");
  if (transferpin !== "1234") {
    alert("Please Enter Valid Pin");
    return;
  } else {
    alert("Transfer Money Success");
    SetMonyMainas(transferAmount);

    let container = document.getElementById("container");
    let newelament = document.createElement("div");
    newelament.classList.add("mb-5", "bg-base-100", "p-3", "rounded-xl");
    newelament.innerHTML = `<h1>Transfer successfull transfer Number: ${transferAcountNumber} transfer Amount: ${transferAmount} taka date: ${new Date()}</h1>`;

    container.appendChild(newelament);
  }
});
