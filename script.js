let cartCount = 0;

function addToCart() {
    cartCount++;
    document.getElementById("cart-count").textContent = cartCount;
}

function goToPage() {
    window.location.href = "products.html";
}