// ================= CART SYSTEM =================

// Load cart count from localStorage
let cartCount = localStorage.getItem("cartCount")
  ? parseInt(localStorage.getItem("cartCount"))
  : 0;

// Update UI on load
document.getElementById("cart-count").innerText = cartCount;


// ===== ADD TO CART FUNCTION =====
function addToCart(button) {
  cartCount++;

  // Update UI
  document.getElementById("cart-count").innerText = cartCount;

  // Save to localStorage
  localStorage.setItem("cartCount", cartCount);

  // Button feedback
  button.innerText = "Added ✔";
  button.style.backgroundColor = "green";
  button.style.color = "white";

  setTimeout(() => {
    button.innerText = "Add to Cart";
    button.style.backgroundColor = "#f0c14b";
    button.style.color = "black";
  }, 1200);
}


// ===== CART CLICK SHOW INFO =====
document.querySelector(".cart").addEventListener("click", () => {
  alert("🛒 Items in your cart: " + cartCount);
});


// ================= SEARCH FUNCTION =================
const searchInput = document.getElementById("search");

searchInput.addEventListener("keyup", function () {
  let value = this.value.toLowerCase();
  let products = document.querySelectorAll(".product");

  products.forEach(product => {
    let name = product.querySelector("h3").innerText.toLowerCase();

    if (name.includes(value)) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
});


// ================= CONTACT FORM =================
const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    // Basic validation
    if (name === "" || email === "" || message === "") {
      alert("Please fill all fields ❗");
      return;
    }

    // Email format check
    if (!email.includes("@") || !email.includes(".")) {
      alert("Enter valid email ❗");
      return;
    }

    // Success message
    document.getElementById("successMsg").innerText =
      "✅ Message sent successfully!";

    // Save message (optional)
    let messages = JSON.parse(localStorage.getItem("messages")) || [];
    messages.push({ name, email, message });
    localStorage.setItem("messages", JSON.stringify(messages));

    // Reset form
    form.reset();
  });
}


// ================= OPTIONAL: CLEAR CART =================
function clearCart() {
  cartCount = 0;
  localStorage.setItem("cartCount", cartCount);
  document.getElementById("cart-count").innerText = cartCount;
}