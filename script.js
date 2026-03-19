const products = [
  {
    id: 1,
    name: "Rituel Féminin",
    price: 50000,
    image: "./images/Rituelfeminin.png",
    description: "Infusion bien-être féminin, apaisante et équilibrante."
  },
  {
    id: 2,
    name: "Harmonie des Plaines",
    price: 45000,
    image: "./images/Harmonie.png",
    description: "Relaxation profonde et sérénité naturelle."
  },
  {
    id: 3,
    name: "Secret de Framboisier",
    price: 35000,
    image: "./images/Secretdeframboisier.png",
    description: "Infusion fruitée revitalisante."
  }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const catalogue = document.getElementById("catalogue");

/* AFFICHAGE PRODUITS */
products.forEach(p => {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <img src="${p.image}">
    <div class="card-body">
      <h3>${p.name}</h3>
      <p class="price">${p.price} F CFA</p>
      <button class="btn-primary" onclick="addToCart(${p.id})">Ajouter</button>
      <button class="btn-outline" onclick="showDetails(${p.id})">Voir</button>
    </div>
  `;

  catalogue.appendChild(card);
});

/* PANIER */
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartUI() {
  const cartItems = document.getElementById("cart-items");
  const count = document.getElementById("cart-count");
  const totalEl = document.getElementById("cart-total");

  cartItems.innerHTML = "";
  let total = 0;
  let qty = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;
    qty += item.quantity;

    cartItems.innerHTML += `
      <div class="cart-item">
        ${item.name} x${item.quantity}
        <button onclick="removeFromCart(${item.id})">❌</button>
      </div>
    `;
  });

  count.textContent = qty;
  totalEl.textContent = total;
}

function addToCart(id) {
  const item = cart.find(i => i.id === id);
  const product = products.find(p => p.id === id);

  if (item) item.quantity++;
  else cart.push({...product, quantity: 1});

  saveCart();
  updateCartUI();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartUI();
}

/* MODAL */
function showDetails(id) {
  const p = products.find(p => p.id === id);
  document.getElementById("modal-title").textContent = p.name;
  document.getElementById("modal-description").textContent = p.description;
  document.getElementById("modal").style.display = "flex";
}

document.getElementById("close-modal").onclick = () => {
  document.getElementById("modal").style.display = "none";
};

/* PANIER TOGGLE */
document.getElementById("cart-icon").onclick = () => {
  document.getElementById("cart-panel").classList.toggle("active");
};

/* CHECKOUT WHATSAPP */
document.getElementById("checkout-btn").onclick = () => {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const address = document.getElementById("address").value;

  if (!name || !phone || !address) {
    alert("Veuillez remplir tous les champs");
    return;
  }

  let message = "🌿 *Commande - Les Infusions Lunaires* 🌿\n\n";
  let total = 0;

  cart.forEach(item => {
    message += `• ${item.name} x${item.quantity} = ${item.price * item.quantity} F\n`;
    total += item.price * item.quantity;
  });

  message += `\n💰 Total: ${total} F CFA\n\n`;
  message += `👤 Nom: ${name}\n📞 Téléphone: ${phone}\n📍 Adresse: ${address}`;

  const url = `https://wa.me/221770000000?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
};

/* INIT */
updateCartUI();