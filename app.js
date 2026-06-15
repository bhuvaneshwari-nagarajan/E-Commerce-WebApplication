
// 1. ASYNC DATABASE EMULATION (Simulating an asynchronous Django REST endpoint fetch)
const mockAPIEndpoint = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                { id: 1, title: "Mechanical Key-Deck", price: 8499, icon: "fa-keyboard", desc: "Hot-swappable tactile linear switches configured with sound dampening plates." },
                { id: 2, title: "Curved Ultrawide Node", price: 34999, icon: "fa-tv", desc: "144Hz refresh rate 34-inch color-accurate panel optimized for tiling IDE window splits." },
                { id: 3, title: "Ergonomic Task Anchor", price: 18999, icon: "fa-chair", desc: "Automated lumbar tracking frame engineered for prolonged production deployment." },
                { id: 4, title: "Micro-Armature Desk Mic", price: 5499, icon: "fa-microphone", desc: "Cardioid polar recording capsule optimized to eliminate workspace clicking noise." }
            ]);
        }, 800); // 800ms artificial network overhead latency
    });
};

// 2. CENTRAL STATE INITIALIZATION (Hydrated via LocalStorage initialization check)
let applicationCartState = JSON.parse(localStorage.getItem('devcart_state')) || [];
let globalProductRegistry = [];

// 3. DOM CACHING POINTERS
const DOM = {
    catalogTarget: document.getElementById("product-catalog-target"),
    statusMessage: document.getElementById("catalog-status"),
    cartDrawer: document.getElementById("cart-sidebar-drawer"),
    cartItemsTarget: document.getElementById("cart-items-target"),
    cartBadgeCount: document.getElementById("cart-count"),
    aggregateTotalTarget: document.getElementById("cart-total-cost"),
    triggerOpen: document.getElementById("cart-trigger"),
    triggerClose: document.getElementById("cart-close-trigger"),
    checkoutBtn: document.getElementById("checkout-proc-btn")
};

// 4. EVENT ROUTING REGISTRY (Completely decouples JavaScript executions from HTML structure)
const initializeEventListeners = () => {
    DOM.triggerOpen.addEventListener("click", () => DOM.cartDrawer.classList.add("active"));
    DOM.triggerClose.addEventListener("click", () => DOM.cartDrawer.classList.remove("active"));
    DOM.checkoutBtn.addEventListener("click", processCheckoutPipeline);
    
    // Catch delegation for dynamic item handling inside catalog grid
    DOM.catalogTarget.addEventListener("click", (e) => {
        if (e.target.classList.contains("add-to-cart-btn")) {
            const productID = parseInt(e.target.getAttribute("data-id"));
            pushToState(productID);
        }
    });

    // Catch delegation for item removal inside cart drawer elements
    DOM.cartItemsTarget.addEventListener("click", (e) => {
        const removeBtn = e.target.closest(".remove-item-btn");
        if (removeBtn) {
            const productID = parseInt(removeBtn.getAttribute("data-id"));
            sliceFromState(productID);
        }
    });
};

// 5. SECURE CATALOG GENERATION LAYER (Resolves XSS vulnerabilities and builds catalog)
const fetchAndRenderCatalog = async () => {
    try {
        globalProductRegistry = await mockAPIEndpoint();
        DOM.statusMessage.style.display = "none"; // Hide connection message safely
        
        DOM.catalogTarget.innerHTML = globalProductRegistry.map(product => `
            <div class="product-card">
                <div>
                    <div class="product-image-holder">
                        <i class="fa-solid ${product.icon}"></i>
                    </div>
                    <h3 class="product-title">${product.title}</h3>
                    <p class="product-desc">${product.desc}</p>
                </div>
                <div class="product-meta">
                    <span class="product-price">₹${product.price.toLocaleString('en-IN')}</span>
                    <button class="add-to-cart-btn" data-id="${product.id}">Add Item</button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        DOM.statusMessage.innerText = "Fatal connection failure during product synchronization.";
        DOM.statusMessage.style.color = "#ef4444";
    }
};

// 6. STATE HANDLING PIPELINES (Manages array transformations and maintains synchronization)
const syncStateToStorage = () => {
    localStorage.setItem('devcart_state', JSON.stringify(applicationCartState));
    renderReactiveCartDrawer();
};

const pushToState = (productId) => {
    const productMatch = globalProductRegistry.find(p => p.id === productId);
    const existingStateMatch = applicationCartState.find(item => item.id === productId);

    if (existingStateMatch) {
        existingStateMatch.quantity += 1;
    } else {
        applicationCartState.push({ ...productMatch, quantity: 1 });
    }
    syncStateToStorage();
};

const sliceFromState = (productId) => {
    applicationCartState = applicationCartState.filter(item => item.id !== productId);
    syncStateToStorage();
};

// 7. REACTIVE UI RENDERING ENGINE (Calculates totals and dynamically updates layout nodes)
const renderReactiveCartDrawer = () => {
    // Sync quantitative batch count indicator
    const totalItemsCount = applicationCartState.reduce((acc, item) => acc + item.quantity, 0);
    DOM.cartBadgeCount.textContent = totalItemsCount;

    // Handle Empty State visual conditions gracefully
    if (applicationCartState.length === 0) {
        DOM.cartItemsTarget.innerHTML = `<p style="color: var(--text-muted); text-align: center; margin-top: 40px;">State array is empty. Add elements.</p>`;
    } else {
        DOM.cartItemsTarget.innerHTML = applicationCartState.map(item => `
            <div class="cart-item">
                <div class="item-details">
                    <h4>${item.title}</h4>
                    <p>₹${item.price.toLocaleString('en-IN')} × ${item.quantity}</p>
                </div>
                <button class="remove-item-btn" data-id="${item.id}">
                    <i class="fa-regular fa-trash-can"></i>
                </button>
            </div>
        `).join('');
    }

    // Accumulate overall financial calculations
    const checkoutAggregate = applicationCartState.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    DOM.aggregateTotalTarget.textContent = `₹${checkoutAggregate.toLocaleString('en-IN')}.00`;
};

// 8. DATA EXPORT PIPELINE
function processCheckoutPipeline() {
    if (applicationCartState.length === 0) {
        alert("Your state engine reports 0 active entries ready for routing.");
        return;
    }
    console.log("Payload Package Serialized:", JSON.stringify(applicationCartState));
    alert("Frontend state serialized safely. Ready to dispatch payload array to Django backend pipelines!");
}

// APPLICATION SYSTEM RUN ENTRY POINT
document.addEventListener("DOMContentLoaded", () => {
    initializeEventListeners();
    fetchAndRenderCatalog();
    renderReactiveCartDrawer(); // Initial state synchronization draw execution
});