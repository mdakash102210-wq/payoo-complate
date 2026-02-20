function inputMasing(id) {
  let inputvalue = document.getElementById(id).value;
  return inputvalue;
}
function innertextMasing(id) {
  let innertext = document.getElementById(id).innerText;
  innertextnumber = parseInt(innertext);
  return innertextnumber;
}

function SetMonyPlass(id) {
  let currentBalance = document.getElementById("current-balance").innerText;
  let currentBalanceparden = parseInt(currentBalance);
  let newBalance = currentBalanceparden + parseInt(id);
  let newbalance = document.getElementById("current-balance");
  newbalance.innerText = newBalance;
}
function SetMonyMainas(id) {
  let currentBalance = document.getElementById("current-balance").innerText;
  let currentBalanceparden = parseInt(currentBalance);
  let newBalance = currentBalanceparden - parseInt(id);
  let newbalance = document.getElementById("current-balance");
  newbalance.innerText = newBalance;
}
