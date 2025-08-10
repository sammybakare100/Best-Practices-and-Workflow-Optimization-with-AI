// Reusable function to generate pricing cards
function createPricingCard({ title, price, features }) {
  const card = document.createElement("div");
  card.className = "pricing-card";

  card.innerHTML = `
      <h2>${title}</h2>
      <p class="price">${price}</p>
      <ul>
        ${features.map((feature) => `<li>${feature}</li>`).join("")}
      </ul>
      <button>Choose Plan</button>
    `;

  const button = card.querySelector("button");
  button.addEventListener("click", () => {
    alert(`${title} selected!`);
  });

  return card;
}

// Example plans
const plans = [
  {
    title: "Starter Plan",
    price: "$9.99/month",
    features: ["1 Project", "Basic Support", "1GB Storage"],
  },
  {
    title: "Pro Plan",
    price: "$29.99/month",
    features: ["10 Projects", "Priority Support", "Unlimited Storage"],
  },
  {
    title: "Enterprise Plan",
    price: "$99.99/month",
    features: ["Unlimited Projects", "24/7 Support", "Custom Solutions"],
  },
];

// Render all cards
const container = document.getElementById("pricing-container");
plans.forEach((plan) => {
  const card = createPricingCard(plan);
  container.appendChild(card);
});
