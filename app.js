// 1. DYNAMIC DATA BASE CATALOG MATRIX (25+ COMPLEX OBJECT CONFIGURATIONS)
const CENTRAL_PRODUCT_INVENTORY = [
    { name: "Mechanical Key-Deck Pro", emoji: "⌨️", category: "Premium", desc: "Hot-swappable linear keys, premium dampening sound framework parameters.", price: 8499, rating: "★★★★★", reviews: "4.8k" },
    { name: "Curved Ultrawide Node 34\"", emoji: "🖥️", category: "Desk", desc: "144Hz color accurate pro developer aspect split framing layout grid monitor.", price: 34999, rating: "★★★★☆", reviews: "1.2k" },
    { name: "Ergonomic Task Anchor Chair", emoji: "🪑", category: "Desk", desc: "Premium lumbar tracking alignment support mesh padding for deployments.", price: 18999, rating: "★★★★★", reviews: "924" },
    { name: "Micro-Armature Studio Desk Mic", emoji: "🎙️", category: "Premium", desc: "Cardioid broadcast mic blocking physical workspace typing clicking noise waves.", price: 5499, rating: "★★★★☆", reviews: "412" },
    { name: "Active Noise Isolation ANC Nodes", emoji: "🎧", category: "Premium", desc: "Wireless ANC over-ear deep core programming focus environment headphones.", price: 14999, rating: "★★★★★", reviews: "2.3k" },
    { name: "Solid Natural Walnut Desk Block", emoji: "🪵", category: "Desk", desc: "Anti-scratch heavy timber hard wood workspace architecture bench matrix layout.", price: 24500, rating: "★★★★★", reviews: "89" },
    { name: "Precision MX Ergo Track Mouse", emoji: "🖱️", category: "Premium", desc: "Thumb scroll wheel infinite hyper scrolling productivity controller tracking device.", price: 9999, rating: "★★★★☆", reviews: "5.6k" },
    { name: "Asymmetric Monitor Bar Smart Light", emoji: "💡", category: "Desk", desc: "Screen glare protection zero reflection workspace hanging pipeline illumination.", price: 3899, rating: "★★★★☆", reviews: "884" },
    { name: "GaN Fast Charger 140W Matrix", emoji: "⚡", category: "Cable", desc: "Hyper-speed compact multi-port multi-profile silicon type-C distribution console.", price: 6200, rating: "★★★★★", reviews: "1.4k" },
    { name: "Heavy Mechanical Spring Monitor Arm", emoji: "⛓️", category: "Desk", desc: "Premium dual display 360 rotational structural desk clamp interface system.", price: 4999, rating: "★★★★☆", reviews: "703" },
    { name: "AWS Cloud Compute Credit Code ($100)", emoji: "☁️", category: "Cloud", desc: "Pre-activated server orchestration deployment code voucher for container sandboxes.", price: 8400, rating: "★★★★★", reviews: "9k" },
    { name: "2TB NVMe PCIe Gen4 SSD Node", emoji: "🗄️", category: "Premium", desc: "Super massive file systems processing core caching module operating up to 7300MB/s.", price: 16800, rating: "★★★★★", reviews: "3.1k" },
    { name: "Extended Merino Anti-Acoustic Felt Pad", emoji: "🧶", category: "Desk", desc: "Sound-absorption minimalist gray desk protection layout base tracking cloth surface.", price: 2999, rating: "★★★★☆", reviews: "521" },
    { name: "Thunderbolt 4 Hyper-Speed Dock Hub", emoji: "🔌", category: "Cable", desc: "Dual 4K video mapping array routing data up to 40Gbps stream matrix distribution.", price: 21999, rating: "★★★★★", reviews: "340" },
    { name: "Raspberry Pi Server Sandbox Kit", emoji: "🧱", category: "Premium", desc: "Self-hosted localized linux cluster computation compilation computing interface board.", price: 7200, rating: "★★★★☆", reviews: "1.1k" },
    { name: "Premium Right-Angle Braided Type-C Cable", emoji: "🧵", category: "Cable", desc: "Ultra durable high power loading delivery 240W diagnostic data cable wire cord.", price: 1199, rating: "★★★★★", reviews: "8.9k" },
    { name: "Github Copilot Pro Access Voucher", emoji: "🤖", category: "Cloud", desc: "1 Year premium contextual automated code compilation engine optimization membership.", price: 9800, rating: "★★★★★", reviews: "12k" },
    { name: "Hardware Ledger Security Auth Token", emoji: "🔑", category: "Premium", desc: "Physical cryptographic authorization device locking terminal compilation clusters safely.", price: 6499, rating: "★★★★★", reviews: "552" },
    { name: "Programmable Macro Stream Macro Deck", emoji: "🎛️", category: "Premium", desc: "Custom configuration automation quick key pad setup targeting background build processes.", price: 12500, rating: "★★★★☆", reviews: "604" },
    { name: "Adjustable Motorized Dual Stage Frame", emoji: "🏗️", category: "Desk", desc: "High load limit silent dual motor automatic height transition frame structure.", price: 28900, rating: "★★★★★", reviews: "115" },
    { name: "Docker Container Cloud Deploy Token", emoji: "🐳", category: "Cloud", desc: "Pre-allocated server instance orchestration cloud compute node deployment voucher.", price: 4500, category: "Cloud", desc: "Docker server deployment voucher.", price: 4500, rating: "★★★★☆", reviews: "830" },
    { name: "Vertical Ergonomic Anti-Strain Mouse", emoji: "🖱️", category: "Premium", desc: "Handshake angle chassis relieving prolonged wrist strain while debugging data structures.", price: 5300, rating: "★★★★★", reviews: "1.7k" },
    { name: "CAT8 Shielded 10Gbps Ethernet Wire", emoji: "📿", category: "Cable", desc: "40Gbps interference-free low ping transmission LAN pipeline backbone structural cable.", price: 1499, rating: "★★★★★", reviews: "4.2k" },
    { name: "MagSafe Smart Workspace Charging Station", emoji: "🔋", category: "Cable", desc: "3-in-1 unified fast wire charging desk ecosystem hub sorting test target units.", price: 4100, rating: "★★★★☆", reviews: "2.1k" },
    { name: "OpenAI API Token Sandbox Voucher", emoji: "🧠", category: "Cloud", desc: "Developer execution cluster credits token keys accessing language processing models.", price: 8200, rating: "★★★★★", reviews: "7.4k" }
];

// Memory Arrays Initialization
let currentActiveCatalog = [...CENTRAL_PRODUCT_INVENTORY];
let appGlobalCartArray = JSON.parse(localStorage.getItem('amazonUniversalDevCart')) || [];

// 2. RENDERING COMPILATION UTILITY INTERFACE
function compileDisplayCatalog() {
    const displayContainer = document.getElementById('dynamic-products-injector-node');
    const countLabel = document.getElementById('results-count');

    countLabel.innerText = `${currentActiveCatalog.length} Premium items matched`;

    // Query mismatch configuration safety check template
    if (currentActiveCatalog.length === 0) {
        displayContainer.innerHTML = `
            <div class="bg-[#232f3e] border border-red-900 border-dashed p-12 text-center rounded-md animate-fadeIn">
                <p class="text-xl text-orange-400 font-bold">⚠️ Data Query Missed!</p>
                <p class="text-sm text-gray-400 mt-2">"Any item search matrix" couldn't match that keyword parameter configuration.</p>
                <button onclick="resetSearchFilter()" class="mt-5 text-xs bg-[#febd69] text-[#131921] px-5 py-2.5 font-bold rounded-full hover:bg-yellow-500 shadow transition">Reload Full Inventory Catalog</button>
            </div>`;
        return;
    }

    displayContainer.innerHTML = '';
    currentActiveCatalog.forEach(product => {
        displayContainer.innerHTML += `
            <div class="bg-[#232f3e] border border-gray-800 p-5 rounded-md flex flex-col sm:flex-row gap-5 hover:border-gray-700 transition animate-fadeIn">
                <div class="w-full sm:w-44 h-36 bg-gray-900 rounded flex items-center justify-center text-4xl border border-gray-800 shrink-0 shadow-inner select-none">${product.emoji}</div>
                <div class="flex-1 flex flex-col justify-between">
                    <div>
                        <h3 class="text-lg font-bold text-white hover:text-[#febd69] cursor-pointer">${product.name}</h3>
                        <p class="text-xs text-green-400 font-semibold my-0.5">✓ Prime Eligible / In Stock</p>
                        <p class="text-sm text-gray-400 leading-relaxed mt-1">${product.desc}</p>
                        <div class="text-xs text-yellow-500 mt-1">${product.rating} <span class="text-gray-400 text-xs ml-1">(${product.reviews})</span></div>
                    </div>
                    <div class="mt-4 flex items-center justify-between border-t border-gray-800 pt-3">
                        <span class="text-xl font-black text-white">₹${product.price.toLocaleString('en-IN')}</span>
                        <button onclick="pushToApplicationCart('${product.name.replace(/'/g, "\\'")}', ${product.price})" class="amazon-btn-primary text-xs px-4 py-2 rounded-full font-bold">Add to Cart</button>
                    </div>
                </div>
            </div>`;
    });
}

// 3. COMPLETE UNIVERSAL DYNAMIC FILTER ARCHITECTURE (TRIGGERED ON KEY UP)
function executeProductSearch() {
    const rawInput = document.getElementById('universal-search-query').value.toLowerCase().trim();
    
    if (rawInput === "") {
        currentActiveCatalog = [...CENTRAL_PRODUCT_INVENTORY];
    } else {
        // Break up input strings into dynamic tracking phrases array
        const searchPhrases = rawInput.split(/\s+/); 
        
        currentActiveCatalog = CENTRAL_PRODUCT_INVENTORY.filter(item => {
            const searchableBlob = `${item.name} ${item.desc} ${item.category}`.toLowerCase();
            return searchPhrases.every(phrase => searchableBlob.includes(phrase));
        });
    }
    compileDisplayCatalog();
}

// Interface binding call alias to pass down events cleanly
function filterProducts() {
    executeProductSearch();
}

// Subheader tag query helper routine
function quickFilter(categoryTag) {
    document.getElementById('universal-search-query').value = categoryTag;
    executeProductSearch();
}

// Resets global state layout indexes back to 100% capacity
function resetSearchFilter() {
    document.getElementById('universal-search-query').value = "";
    currentActiveCatalog = [...CENTRAL_PRODUCT_INVENTORY];
    compileDisplayCatalog();
}

// 4. TRANSACTION & ACCOUNT STATE MANAGEMENT PIPELINES
function updateCartUIElements() {
    const badgeCountNode = document.getElementById('cart-count');
    const sideLabelCountNode = document.getElementById('items-count-label');
    const totalValuationTextNode = document.getElementById('total-price-label');
    const cartListContainerNode = document.getElementById('mini-cart-items');
    const processCheckoutActionBtnNode = document.getElementById('amazon-action-btn');

    badgeCountNode.innerText = appGlobalCartArray.length;
    sideLabelCountNode.innerText = `Subtotal (${appGlobalCartArray.length} items):`;

    if (appGlobalCartArray.length === 0) {
        cartListContainerNode.innerHTML = `<p class="text-gray-500 italic text-center py-4">No components inside configuration.</p>`;
        totalValuationTextNode.innerText = '₹0';
        processCheckoutActionBtnNode.disabled = true;
        processCheckoutActionBtnNode.className = "amazon-btn-disabled";
    } else {
        let accumulatedPriceSum = 0;
        cartListContainerNode.innerHTML = '';

        appGlobalCartArray.forEach((cartItem, activeIndex) => {
            accumulatedPriceSum += cartItem.price;
            cartListContainerNode.innerHTML += `
                <div class="flex justify-between items-center bg-[#1a222d] p-2.5 rounded border border-gray-800 animate-fadeIn">
                    <span class="truncate pr-2 font-medium text-gray-300 max-w-[120px]">${cartItem.name}</span>
                    <div class="flex items-center space-x-2 shrink-0">
                        <span class="font-bold text-[#febd69]">₹${cartItem.price.toLocaleString('en-IN')}</span>
                        <button onclick="spliceItemFromApplicationCart(${activeIndex})" class="text-red-400 hover:text-red-500 font-bold px-1 cursor-pointer">✕</button>
                    </div>
                </div>`;
        });

        totalValuationTextNode.innerText = '₹' + accumulatedPriceSum.toLocaleString('en-IN');
        processCheckoutActionBtnNode.disabled = false;
        processCheckoutActionBtnNode.className = "amazon-btn-enabled animate-fadeIn";
    }
    localStorage.setItem('amazonUniversalDevCart', JSON.stringify(appGlobalCartArray));
}

function pushToApplicationCart(productName, targetPrice) {
    appGlobalCartArray.push({ name: productName, price: targetPrice });
    updateCartUIElements();
}

function spliceItemFromApplicationCart(targetKeyIndex) {
    appGlobalCartArray.splice(targetKeyIndex, 1);
    updateCartUIElements();
}

function scrollToCart() {
    document.getElementById('checkout-box').scrollIntoView({ behavior: 'smooth' });
}

function executeOrder() {
    alert("Order Success! Multi-product pipeline array cleared cleanly out of serverless storage.");
    appGlobalCartArray = [];
    updateCartUIElements();
}

// SYSTEM INSTANTIATION START UP BOOT PIPELINE CALLS
compileDisplayCatalog();
updateCartUIElements();