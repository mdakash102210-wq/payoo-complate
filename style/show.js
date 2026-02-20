function showfunction(id) {
  let addMoney = document.getElementById("addmoney");
  addMoney.classList.add("hidden");
  let cashout = document.getElementById("cashout");
  cashout.classList.add("hidden");
  let transfer = document.getElementById("transfer");
  transfer.classList.add("hidden");
  let bouns = document.getElementById("bonus");
  bouns.classList.add("hidden");
  let pay = document.getElementById("pay");
  pay.classList.add("hidden");
  let transation = document.getElementById("transactions");
  transation.classList.add("hidden");

  let removes = document.getElementById(id);
  removes.classList.remove("hidden");
}
