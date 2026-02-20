document.getElementById("btn-cashout").addEventListener("click", function () {
  let caseoutAgentNumber = inputMasing("cashout-number");
  if (caseoutAgentNumber.length !== 11) {
    alert("Please Enter Valid Agent Number");
    return;
  }

  let cashOutAmount = inputMasing("cashout-amount");
  if (parseInt(cashOutAmount) < 1) {
    alert("Please Currect Amount");
    return;
  }
  if (cashOutAmount.trim() == "") {
    alert("Please Inter Amount");
    return;
  }
  if (parseInt(cashOutAmount) > 100000) {
    alert("Max Amount 1 lakh");
    return;
  }

  let cashOutpin = inputMasing("cashout-pin");
  if (cashOutpin !== "1234") {
    alert("Please Enter Valid Pin");
    return;
  } else {
    alert("Cash Out Success");
    SetMonyMainas(cashOutAmount);

    let container = document.getElementById("container");
    let newelament = document.createElement("div");
    newelament.classList.add("mb-5", "bg-base-100", "p-3", "rounded-xl");
    newelament.innerHTML = `<h1>Cash Out Success Cast Out Number: ${caseoutAgentNumber} Cash Out Amount: ${cashOutAmount} taka date: ${new Date()}</h1>`;

    container.appendChild(newelament);
  }
});
