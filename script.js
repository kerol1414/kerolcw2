// 1. Data Object
const products = [
    { 
        id: 1, 
        name: "CoreGen Z1 CPU", 
        price: 299.99, 
        tag: "Ethically Sourced",
        image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?q=80&w=400&auto=format&fit=crop" 
    },
    { 
        id: 2, 
        name: "Logix RTX 4070", 
        price: 599.99, 
        tag: "Certified Refurbished",
        image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=400&auto=format&fit=crop"
    },
    { 
        id: 3, 
        name: "HyperRAM 16GB", 
        price: 89.99, 
        tag: "Plastic Neutral",
        image: "https://images.unsplash.com/photo-1562976540-1502c2145186?q=80&w=400&auto=format&fit=crop"
    }
];

let cart = [];

// 2. Load Products into the Grid
function displayProducts() {
    const productList = document.getElementById('product-list');
    if (!productList) return; // Safety check
    
    productList.innerHTML = ''; // Clear the grid first

    products.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image-container">
                <img src="${p.image}" alt="${p.name}" class="product-img">
            </div>
            <div class="tag">${p.tag}</div>
            <h3>${p.name}</h3>
            <p class="price">$${p.price}</p>
            <button class="add-btn" data-id="${p.id}">Add to Cart</button>
        `;
        productList.appendChild(card);
    });

    // Add event listeners to all buttons
    const buttons = document.querySelectorAll('.add-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            addToCart(productId);
        });
    });
}

// 3. Cart Logic
function addToCart(id) {
    const item = products.find(p => p.id === id);
    if (item) {
        cart.push(item);
        updateCartUI();
        console.log("Added to cart:", item.name); // Check your browser console (F12)
    }
}

function updateCartUI() {
    // Update the counter in the Nav
    const countSpan = document.getElementById('cart-count');
    if (countSpan) countSpan.innerText = cart.length;

    // Update the Modal content
    const cartItemsDiv = document.getElementById('cart-items');
    const totalSpan = document.getElementById('total-price');
    
    if (cartItemsDiv) {
        cartItemsDiv.innerHTML = '';
        let total = 0;
        
        cart.forEach((item, index) => {
            cartItemsDiv.innerHTML += `
                <div style="display:flex; justify-content:space-between; margin-bottom:10px; border-bottom:1px solid #333; padding-bottom:5px;">
                    <span>${item.name}</span>
                    <span>$${item.price}</span>
                </div>
            `;
            total += item.price;
        });
        
        if (totalSpan) totalSpan.innerText = total.toFixed(2);
    }
}

// 4. Modal Display Controls
const modal = document.getElementById("cart-modal");
const cartBtn = document.getElementById("cart-btn");
const closeBtn = document.querySelector(".close");

if (cartBtn) {
    cartBtn.onclick = () => {
        modal.style.display = "flex";
    };
}

if (closeBtn) {
    closeBtn.onclick = () => {
        modal.style.display = "none";
        document.getElementById('checkout-msg').style.display = "none";
    };
}

window.onclick = (event) => {
    if (event.target == modal) {
        modal.style.display = "none";
        document.getElementById('checkout-msg').style.display = "none";
    }
};

// 5. Checkout Message Logic
const checkoutBtn = document.getElementById('checkout-btn');
if (checkoutBtn) {
    checkoutBtn.onclick = () => {
        const gdpr = document.getElementById('gdpr-check').checked;
        const msg = document.getElementById('checkout-msg');
        
        if (gdpr) {
            msg.style.display = "block";
        } else {
            alert("Legal Requirement: You must accept the GDPR terms to proceed.");
        }
    };
}

// Initialize the site
window.onload = displayProducts;
