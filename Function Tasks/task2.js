// 8) Fuel Cost
// Calculate fuel cost:- Enter liters and price per liter (e.g. 12 EGP)- Apply 5% discount if paying cash- Add 14% VAT
// Example: 40 liters ×12=480 → Cash -5% =456 → VAT=519.84

function CalculateFuelCost() {
  let enterLiters = +prompt("Enter Number Of Liters ?");
  let pricePerLiter = 12;
  finalPrice = enterLiters * pricePerLiter;
  console.log("Price Is " + finalPrice + " EGP");

  let cash = confirm("Paying Cash ?");
  if (cash == true) {
    let discount = finalPrice * (5 / 100);
    finalPrice -= discount;
    console.log("Discount is " + discount + " EGP");
    console.log("Price After Discount is " + finalPrice + " EGP");
  } else {
    console.log("No Discount");
  }

  let vat = finalPrice * (14 / 100);
  finalPrice += vat;
  console.log("VAT Is " + vat.toFixed() + " EGP");
  console.log("Final Price Is " + finalPrice + " EGP");
}
console.log("------------------------------");
