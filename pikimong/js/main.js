const $ = (s) => document.querySelector(s);
const cart = {};

$("#grid").innerHTML = PRODUCTS.map(p => `
  <article class="card">
    <img src="images/${p.id}.webp" alt="${p.name} polvoron">
    <h3>${p.name}</h3>
    <p>${p.desc}</p>
    <div class="row"><strong>₱${p.price}</strong><button class="add" data-id="${p.id}">Add</button></div>
  </article>`).join("");

const chosen = () => PRODUCTS.filter(p => cart[p.id]);
const total = () => chosen().reduce((sum, p) => sum + p.price * cart[p.id], 0);

function render() {
  $("#cart").innerHTML = chosen().map(p =>
    `<li><span>${p.name} × ${cart[p.id]}</span><button data-remove="${p.id}" aria-label="Remove one ${p.name}">−</button></li>`).join("");
  $("#total").textContent = total() ? `Total: ₱${total()}` : "No boxes yet. Add a flavor above.";
  $("#copy").disabled = !total();
  $("#status").textContent = "";
}

document.addEventListener("click", (e) => {
  const { id, remove } = e.target.dataset;
  if (id) {
    cart[id] = (cart[id] || 0) + 1;
    render();
    e.target.textContent = "Added";
    setTimeout(() => (e.target.textContent = "Add"), 800);
    $("#total").classList.remove("bump");
    void $("#total").offsetWidth;
    $("#total").classList.add("bump");
  }
  if (remove) { cart[remove]--; render(); }
});

$("#copy").addEventListener("click", async () => {
  const text = "PIKIMONG order:\n" + chosen().map(p => `${p.name} x${cart[p.id]}`).join("\n") + `\nTotal: ₱${total()}`;
  try {
    await navigator.clipboard.writeText(text);
    $("#status").textContent = "Order copied. Paste it in a message to us.";
  } catch {
    $("#status").textContent = "Copy this and send it to us:\n" + text;
  }
});

$(".menu-btn").addEventListener("click", (e) => {
  e.target.setAttribute("aria-expanded", $(".links").classList.toggle("open"));
});
$(".links").addEventListener("click", () => {
  $(".links").classList.remove("open");
  $(".menu-btn").setAttribute("aria-expanded", "false");
});

// Falling powdered sugar over the hero image
for (let i = 0; i < 18; i++) {
  const dot = document.createElement("i");
  dot.className = "sugar";
  dot.style.left = `${10 + Math.random() * 80}%`;
  dot.style.animationDelay = `${Math.random() * 4}s`;
  $(".hero-art").appendChild(dot);
}

$("#year").textContent = new Date().getFullYear();
render();
