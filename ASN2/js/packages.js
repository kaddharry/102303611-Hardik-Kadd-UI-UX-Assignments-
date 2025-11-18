// packages.js

// Step 1: Array of package objects
const packages = [
  { id: 1, destination: "Goa", durationDays: 5, basePrice: 10000, season: "peak" },
  { id: 2, destination: "Paris", durationDays: 7, basePrice: 25000, season: "off" },
  { id: 3, destination: "Manali", durationDays: 4, basePrice: 8000, season: "weekend" },
  { id: 4, destination: "Bali", durationDays: 6, basePrice: 20000, season: "peak" }
];

// Step 2: Calculate final price based on season
function calculateFinalPrice(pkg) {
  let multiplier = 1;

  switch (pkg.season) {
    case "peak":
      multiplier = 1.5;  // 50% more
      break;
    case "off":
      multiplier = 0.8;  // 20% discount
      break;
    case "weekend":
      multiplier = 1.2;  // 20% surcharge
      break;
    default:
      multiplier = 1;
  }

  return pkg.basePrice * multiplier;
}

// Step 3: Render table rows dynamically
function renderPackages() {
  const tbody = document.querySelector("#packagesTable tbody");

  packages.forEach(pkg => {
    const finalPrice = calculateFinalPrice(pkg);

    const row = `
      <tr>
        <td>${pkg.id}</td>
        <td>${pkg.destination}</td>
        <td>${pkg.durationDays} Days</td>
        <td>₹${pkg.basePrice}</td>
        <td>${pkg.season}</td>
        <td><strong>₹${finalPrice}</strong></td>
      </tr>
    `;

    tbody.insertAdjacentHTML("beforeend", row);
  });
}

// Step 4: Call render function on page load
renderPackages();
