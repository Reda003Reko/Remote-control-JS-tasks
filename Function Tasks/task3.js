// 10) Parking Fee
// Calculate parking fee:- First 2 hours = 10 EGP total-
// Each extra hour = 5 EGP-
// Add 14% VAT
// Example: 5 hours → 10 + (3×5)=25 → VAT=28.5

function parkingPrice() {
  let parkingHours = +prompt("Enter Parking Hours ?");
  let basicPrice = 0;
  if (parkingHours > 2) {
    console.log("The Basic Price For 2 Hours Is 10 EGP");
    let additionalHours = parkingHours - 2;
    console.log(
      "The Additional Parking Hours Is " + additionalHours + " Hours",
    );
    basicPrice = parkingHours - additionalHours;
    basicPrice *= 5;
    additionalHours *= 5;
    basicPrice += additionalHours;
    console.log("The Additional Parking Price Is " + additionalHours + " EGP");
    console.log("The Basic Price  + Additional Hours = " + basicPrice + " EGP");
  } else if (parkingHours == 2) {
    console.log("The Basic Price For 2 Hours Is 10 EGP");

    basicPrice = 10;
  }
  let vat = basicPrice * (14 / 100);
  basicPrice += vat;
  console.log("Vat Is " + vat.toFixed(1) + " EGP");
  console.log("The Final Price Is " + basicPrice.toFixed(1) + " EGP");
  console.log("------------------------------");
}
