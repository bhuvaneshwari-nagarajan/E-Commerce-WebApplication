##LIVE DEMO
https://amazon-e-commerce-application.netlify.app/

##Technologies Used
-Html
-css
-javascript



# Amazon.in - Ultimate Developer Store (Dark Mode) 🚀🛒

A production-ready, ultra-fast frontend e-commerce web application meticulously designed around **Amazon's signature dark mode UI architecture**. Engineered explicitly for software developers, system architects, and tech enthusiasts, this application showcases modern client-side features without traditional server dependencies.

Built as a lightweight, fully responsive **Jamstack storefront**, it operates smoothly on serverless principles using browser caches and highly modular local processing engines.

---

## 🎨 Storefront Preview & Architecture

The system coordinates product states globally, allowing near-instant operations across search boundaries. 

* **The Grid System Layout:** Emulates the Amazon product index configuration with clear ratings, stock indications, and prime eligibility criteria badges.
* **Persistent Pipelines:** Keeps the user's blueprints (the shopping cart) safe inside local caches so data won't wipe out on hard reload routines.

---

## 🛠️ Tech Stack Matrix

| Tech Layer | Specification | Functional Implementation |
| :--- | :--- | :--- |
| **Structure** | HTML5 Semantic Markups | Handles DOM layout definitions safely. |
| **Styling** | Tailwind CSS CDN Framework | Renders smooth dark palettes (`#131921`, `#232f3e`) and seamless grid layout lines. |
| **State & Logic** | Vanilla JavaScript (ES6+) | Drives data array manipulation, token indexing, and state tracking. |
| **Local Cache** | Web Storage API (`LocalStorage`) | Persists client data blocks across browser lifetime cycles. |

---

## ✨ Core Features & Micro-Engines

### 1. Advanced Multitoken Filtering Engine
Rather than relying on basic exact match string parameters, the app features an **Advanced Tokenizer Search System**. Input phrases like `"key mouse premium"` are tokenized into explicit evaluation rules via:
```javascript
searchPhrases.every(phrase => searchableBlob.includes(phrase));

This lets users look up elements cross-properties (matching items via descriptions, categories, or names instantly).
2. Live Subtotal Calculation Console
Tracks real-time variations across array mutation actions.
Formats international pricing blocks into highly synchronized Indian Rupee (INR) locale representations (en-IN).
Contextual locking mechanism: Proceed to Buy actions transition dynamically into accessible states based on cart items count arrays.
3. Quick-Filter Categories Matrix
Subheader tabs allow lightning-fast interaction models. Users can instantly filter down specific subsets of arrays such as Desk Workspaces, Cables & Hubs, or Cloud Services with a single click.
📂 Project Organization & Structure
Maintain the following structural architecture pattern in your empty repository workspace setup:

E-Commerce-WebApplication/
│🚀 Getting Started (How to Run Locally)
Since this is built with an absolute Frontend-Only Jamstack approach, you don't need to configure backend runtime environments or heavy node packages.
Method 1: Local Deployment
1. Clone this repository directly onto your desktop terminal workstation:
git clone [https://github.com/bhuvaneshwari-nagarajan/E-Commerce-WebApplication.git](https://github.com/bhuvaneshwari-nagarajan/E-Commerce-WebApplication.git)

2. Navigate directly into your structural directory block:
cd E-Commerce-WebApplication

3. Open index.html inside any modern multi-threaded user environment browser (Chrome, Brave, Firefox, or Safari).
Method 2: Instant Production Hosting
Because there's zero server-side compilation bulk, you can drop this code directly into GitHub Pages, Vercel, or Netlify for production hosting in under 30 seconds for free.
├── index.html       # Architectural layout, structural semantic components & header nodes
├── style.css        # Custom Amazon action buttons behavior overrides & keyframe tracking animations
└── app.js           # Core state machine array, inventory database array (25+ complex objects) & event binding

