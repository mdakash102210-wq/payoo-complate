document.getElementById("btn-admoney").addEventListener("click", function () {
  let admoneySelectBank = inputMasing("addmoney-bank-select");
  if (admoneySelectBank == "Select back") {
    alert("Please Select A Bank");
    return;
  }

  let admoneyAcNumber = inputMasing("addmoney-number");
  if (admoneyAcNumber.length !== 11) {
    alert("Please Currect Bank Acount Number");
    return;
  }

  let addmoneyAmount = inputMasing("addmoney-amount");
  if (parseInt(addmoneyAmount) < 1) {
    alert("Please Currect Amount");
    return;
  }
  if (addmoneyAmount.trim() == "") {
    alert("Please Inter Amount");
    return;
  }
  if (parseInt(addmoneyAmount) > 100000) {
    alert("Max Amount 1 lakh");
    return;
  }
  let currentbalance = innertextMasing("current-balance");
  //   console.log(currentbalance);

  let addmoneyPin = inputMasing("admoney-pin");
  if (addmoneyPin !== "1234") {
    alert("Invailed pin ");
    return;
  } else {
    alert("Add Money Successfull");
    SetMonyPlass(addmoneyAmount);

    let container = document.getElementById("container");
    let newelament = document.createElement("div");
    newelament.classList.add("mb-5", "bg-base-100", "p-3", "rounded-xl");
    newelament.innerHTML = `<h1>Add Money Successfull Bank Acount Number: ${admoneyAcNumber} Add Amount: ${addmoneyAmount} taka date: ${new Date()}</h1>`;

    container.appendChild(newelament);
  }
});
