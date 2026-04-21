let cart = JSON.parse(localStorage.getItem("cart")) || [];

function openPage(page){
  window.location.href = page;
}

function addToCart(name, price){
  cart.push({name, price});
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added!");
}

function goCart(){
  window.location.href = "cart.html";
}

function showCart(){
  let container = document.getElementById("cartItems");
  let total = 0;

  cart.forEach(item => {
    let div = document.createElement("div");
    div.innerHTML = item.name + " - ₹" + item.price;
    container.appendChild(div);
    total += item.price;
  });

  document.getElementById("total").innerText = "Total: ₹" + total;
}

function goCheckout(){
  window.location.href = "checkout.html";
}