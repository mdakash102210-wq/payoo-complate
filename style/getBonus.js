document.getElementById("btn-bonus").addEventListener("click", function () {
  let coupon = inputMasing("bonus-number");
  let couponAmount = "2000";
  let couponeName = "2030";
  if (coupon !== couponeName) {
    alert("your coupon is invalid");
  } else {
    alert("Your Cupon Add successfull");
    SetMonyPlass(couponAmount);

    let container = document.getElementById("container");
    let newelament = document.createElement("div");
    newelament.classList.add("mb-5", "bg-base-100", "p-3", "rounded-xl");
    newelament.innerHTML = `<h1>Cupon cleam successfull. Coupon Amount: ${couponAmount} Coupon Code: ${couponeName} taka date: ${new Date()}</h1>`;

    container.appendChild(newelament);
  }
});
