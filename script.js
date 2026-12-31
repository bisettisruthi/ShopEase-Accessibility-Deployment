
let cart = [];

// Display all products
function displayProducts() {
    const container = document.getElementById("products-container");

    container.innerHTML = "";

    products.forEach(product => {
        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <h3>${product.name}</h3>
            <p>Product ID: ${product.product_id}</p>
            <p>Category: ${product.category}</p>
            <p>Price: ₹${product.price.toFixed(2)}</p>
            <p>Available Stock: ${product.stock}</p>

            <button
                type="button"
                class="add-btn"
                onclick="addToCart(${product.rowId})"
                ${product.stock === 0 ? "disabled" : ""}
            >
                ${product.stock === 0 ? "Out of Stock" : "Add to Cart"}
            </button>
        `;

        container.appendChild(card);
    });
}

// Add product to cart
function addToCart(rowId) {
    const product = products.find(item => item.rowId === rowId);

    if (!product || product.stock <= 0) {
        alert("This product is out of stock!");
        return;
    }

    const cartItem = cart.find(item => item.rowId === rowId);

    if (cartItem) {
        if (cartItem.quantity < product.stock) {
            cartItem.quantity++;
        } else {
            alert("Maximum available stock reached!");
        }
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    displayCart();
}

// Increase quantity
function increaseQuantity(rowId) {
    const item = cart.find(product => product.rowId === rowId);

    if (!item) return;

    if (item.quantity < item.stock) {
        item.quantity++;
    } else {
        alert("Cannot exceed available stock!");
    }

    displayCart();
}

// Decrease quantity
function decreaseQuantity(rowId) {
    const item = cart.find(product => product.rowId === rowId);

    if (!item) return;

    item.quantity--;

    if (item.quantity <= 0) {
        removeFromCart(rowId);
        return;
    }

    displayCart();
}

// Remove product
function removeFromCart(rowId) {
    cart = cart.filter(item => item.rowId !== rowId);

    displayCart();
}

// Display shopping cart
function displayCart() {
    const cartContainer = document.getElementById("cart-items");

    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML =
            '<p class="empty-message">Your cart is empty.</p>';
    }

    cart.forEach(item => {
        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <div>
                <h3>${item.name}</h3>
                <p>Price: ₹${item.price.toFixed(2)}</p>
                <p>Item Total: ₹${(item.price * item.quantity).toFixed(2)}</p>
            </div>

            <div class="quantity-controls">
                <button
                    type="button"
                    aria-label="Decrease quantity of ${item.name}"
                    onclick="decreaseQuantity(${item.rowId})"
                >−</button>

                <span aria-live="polite">${item.quantity}</span>

                <button
                    type="button"
                    aria-label="Increase quantity of ${item.name}"
                    onclick="increaseQuantity(${item.rowId})"
                >+</button>
            </div>

            <button
                type="button"
                class="remove-btn"
                aria-label="Remove ${item.name} from cart"
                onclick="removeFromCart(${item.rowId})"
            >
                Remove
            </button>
        `;

        cartContainer.appendChild(cartItem);
    });

    calculateSubtotal();
}

// Calculate subtotal
function calculateSubtotal() {
    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });

    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);
}

// Load products when the page opens
displayCart();
loadProducts();
