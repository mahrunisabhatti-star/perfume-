// Generate Product Image Automatically
document.getElementById("product-img").src =
    "https://images.unsplash.com/photo-1594035910387-fea47794261f";

// Cart Functionality
let count = 0;

function addToCart() {
    count++;
    document.getElementById("cart-count").innerText = count;
    alert("Dirham Perfume Added to Cart!");
}