// booking.js

// Step 1: Get form elements
const form = document.getElementById("bookingForm");
const checkIn = document.getElementById("checkIn");
const checkOut = document.getElementById("checkOut");
const guests = document.getElementById("guests");
const packageSelect = document.getElementById("package");
const promoCode = document.getElementById("promoCode");
const estimateDiv = document.getElementById("priceEstimate");
const submitBtn = document.getElementById("submitBtn");

// Step 2: Package base prices
const packagePrices = {
  goa: 3000,
  manali: 4000,
  kerala: 3500
};

// Step 3: Calculate price function
function calculatePrice() {
  const inDate = new Date(checkIn.value);
  const outDate = new Date(checkOut.value);
  const nights = (outDate - inDate) / (1000 * 60 * 60 * 24);

  if (isNaN(nights) || nights <= 0) {
    estimateDiv.textContent = "⚠️ Invalid dates!";
    submitBtn.disabled = true;
    return;
  }

  // Base price calculation
  let total = packagePrices[packageSelect.value] * nights;

  // Guests multiplier (20% extra if > 2 guests)
  if (guests.value > 2) total *= 1.2;

  // Promo codes
  switch (promoCode.value.toUpperCase()) {
    case "EARLYBIRD":
      total *= 0.9; // 10% discount
      break;
    case "FAMILY":
      total *= 0.85; // 15% discount
      break;
    default:
      break;
  }

  estimateDiv.textContent = `Estimated Total: ₹${total}`;
  submitBtn.disabled = false;
}

// Step 4: Attach event listeners
[checkIn, checkOut, guests, packageSelect, promoCode].forEach(el =>
  el.addEventListener("input", calculatePrice)
);
