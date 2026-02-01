const products = [
  {id:1,name:"Laptop",price:900,category:"electronics",rating:4.5,img:"https://picsum.photos/200?1"},
  {id:2,name:"Smartphone",price:600,category:"electronics",rating:4.7,img:"https://picsum.photos/200?2"},
  {id:3,name:"Headphones",price:120,category:"electronics",rating:4.3,img:"https://picsum.photos/200?3"},
  {id:4,name:"T-Shirt",price:25,category:"fashion",rating:4.1,img:"https://picsum.photos/200?4"},
  {id:5,name:"Jeans",price:45,category:"fashion",rating:4.4,img:"https://picsum.photos/200?5"},
  {id:6,name:"Sneakers",price:90,category:"fashion",rating:4.6,img:"https://picsum.photos/200?6"},
  {id:7,name:"Sofa",price:400,category:"home",rating:4.2,img:"https://picsum.photos/200?7"},
  {id:8,name:"Lamp",price:35,category:"home",rating:4.0,img:"https://picsum.photos/200?8"},
  {id:9,name:"Chair",price:80,category:"home",rating:4.3,img:"https://picsum.photos/200?9"},
  {id:10,name:"Watch",price:150,category:"fashion",rating:4.5,img:"https://picsum.photos/200?10"},
  {id:11,name:"Tablet",price:300,category:"electronics",rating:4.4,img:"https://picsum.photos/200?11"},
  {id:12,name:"Backpack",price:40,category:"fashion",rating:4.2,img:"https://picsum.photos/200?12"}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

const productsDiv = document.getElementById("products");
const cartItems = document.getElementById("cartItems");

function renderProducts(list) {
  productsDiv.innerHTML = "";
  list.forEach(p => {
    productsDiv.innerHTML += `
      <div class="product">
        <img src="${p.img}">
        <h3>${p.name}</h3>
        <p>$${p.price}</p>
        <p>⭐ ${p.rating}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
        <button onclick="addToWishlist(${p.id})">❤️ Wishlist</button>
      </div>
    `;
  });
}

function addToCart(id) {
  const item = cart.find(i => i.id === id);
  if(item) item.qty++;
  else cart.push({...products.find(p=>p.id===id), qty:1});
  saveCart();
}

function addToWishlist(id) {
  if(!wishlist.includes(id)) wishlist.push(id);
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  alert("Added to wishlist ❤️");
}

function renderCart() {
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    cartItems.innerHTML += `
      <div class="cart-item">
        <span>${item.name} (${item.qty})</span>
        <button onclick="remove(${item.id})">❌</button>
      </div>
    `;
  });
  document.getElementById("total").innerText = total;
  document.getElementById("cartCount").innerText = cart.length;
}

function remove(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function toggleCart() {
  document.getElementById("cart").classList.toggle("hidden");
}

function filterCategory(cat) {
  if(cat === "all") renderProducts(products);
  else renderProducts(products.filter(p=>p.category===cat));
}

document.getElementById("search").addEventListener("input", e => {
  renderProducts(products.filter(p => p.name.toLowerCase().includes(e.target.value.toLowerCase())));
});

document.getElementById("sort").addEventListener("change", e => {
  let sorted = [...products];
  if(e.target.value === "low") sorted.sort((a,b)=>a.price-b.price);
  if(e.target.value === "high") sorted.sort((a,b)=>b.price-a.price);
  renderProducts(sorted);
});

function toggleDark() {
  document.body.classList.toggle("dark");
}

function checkout() {
  alert("Order placed successfully 🎉");
  cart = [];
  saveCart();
}

renderProducts(products);
renderCart();
