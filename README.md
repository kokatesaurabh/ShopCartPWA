# 🛒 SimpleShop — A Minimal Shopping Cart PWA

A **progressive e-commerce web application** built with **React, TypeScript, Express, and Tailwind CSS**, designed to list products, manage a shopping cart, and simulate a full checkout experience — all while maintaining clean code separation between the frontend and backend.

---

## 🚀 Project Goal

Build a minimal yet functional shopping cart application that allows users to **browse**, **add products to a cart**, **adjust quantities**, and **simulate checkout** using a mock API.

---

## 🧩 Core Features

### 🔙 Backend

#### `/api/products`
- Returns a **hardcoded JSON list** of 5–10 products with fields like `id`, `name`, `price`, and `imageUrl`.  
- No database required for this simple version.

#### `/api/checkout`
- Accepts a list of product IDs and quantities.
- Logs the order details to the console and returns a success message.

---

### 💻 Frontend

- Fetch and display products in a **responsive grid layout**.
- Add items to the cart using an **“Add to Cart”** button.
- Manage cart state on the client side with **React Query** and **custom hooks**.
- Display a **Cart Sidebar** showing:
  - Product details, quantity controls, and total price.
  - A **Checkout** button that sends data to the backend `/api/checkout` endpoint.
  - **Toast notifications** for success or error feedback.

---

## 💾 Bonus Features ✨

- Update product quantities directly within the cart.
- Persist cart data in **LocalStorage** (cart remains after page refresh).
- Backend test case for `/api/products` endpoint.
- **PWA support** with service worker and manifest for offline caching.

---

## 🧠 Evaluation Criteria

### 🧑‍💻 Dev Skills & Code Quality
- Clean separation between **frontend** and **backend**.
- **Type-safe APIs** using TypeScript and shared schema.
- Effective state management using **React Query** and **custom hooks**.
- Modern UI components built with **shadcn/ui** and **Tailwind CSS**.

### ✅ Completion
Users can:
- View products.
- Add them to the cart.
- Adjust quantities.
- Simulate a successful checkout.

---

## 🛠️ Tech Stack

| Category | Tools & Libraries |
|-----------|------------------|
| **Frontend** | React, TypeScript, Vite, TailwindCSS, shadcn/ui, Lucide Icons |
| **Backend** | Express.js, Node.js |
| **Data Handling** | TanStack React Query, Zod |
| **State & Hooks** | Custom hooks (`use-cart`, `use-toast`) |
| **Build Tools** | Vite, PostCSS, Drizzle (for future DB integration) |
| **UI/UX Enhancements** | Framer Motion, Toast Notifications, Responsive Grid |
| **PWA Support** | Manifest & Service Worker (`sw.js`) |

---

## 🧭 Folder Structure (Optional)

```

SimpleShop/
├── backend/
│   ├── server.ts
│   └── routes/
│       ├── products.ts
│       └── checkout.ts
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   └── App.tsx
│   └── public/
│       ├── manifest.json
│       └── sw.js
└── package.json

````

---

## 📦 Installation & Setup

# Clone the repository
git clone https://github.com/yourusername/SimpleShop.git
cd SimpleShop

# Install dependencies
npm install

# Start the backend server
npm run server

# Start the frontend development server
npm run dev

## 🌐 PWA Setup

* Add `manifest.json` for app metadata.
* Register `sw.js` for offline caching and install prompts.
* Test installation via **Lighthouse** or Chrome DevTools.

---

## 📸 Screenshots (Optional)

*Add screenshots or demo GIFs here for visual clarity.*

---

## 👨‍💻 Author

**Saurabh Subhash Kokate**
📍 *IT Student | Developer | Tech Enthusiast*
🔗 [GitHub](https://github.com/kokatesaurabh) | [LinkedIn](https://www.linkedin.com/in/saurabh-kokate-b839b921a) | [Instagram](https://www.instagram.com/0day.xploit_101) | [X (Twitter)](https://x.com/SaurabhKokate20)

---

## 🧾 License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.
 me to add **badges** (for build, license, and tech stack) and a **demo section** with placeholders for screenshots or deployment links? It would make your README look even more polished for GitHub.
