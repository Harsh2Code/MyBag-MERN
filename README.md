<h1 align="center">🧠 MyBag: Full Stack E-Commerce Platform</h1>

<p align="center"><i>"I didn't choose the bug life. The bug life chose me."</i></p>

<p align="center">
  <a href="https://mybag-ui-mern.onrender.com/"><b>👉 Take me to the live project</b></a>
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white" />
  <img alt="Redux Toolkit" src="https://img.shields.io/badge/Redux_Toolkit-2-764ABC?logo=redux&logoColor=white" />
  <img alt="Bootstrap" src="https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap&logoColor=white" />
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js-Express_4-339933?logo=nodedotjs&logoColor=white" />
  <img alt="MongoDB" src="https://img.shields.io/badge/MongoDB-Mongoose_8-47A248?logo=mongodb&logoColor=white" />
  <img alt="PayPal" src="https://img.shields.io/badge/PayPal-Checkout-00457C?logo=paypal&logoColor=white" />
  <img alt="Cloudinary" src="https://img.shields.io/badge/Cloudinary-images-3448C5?logo=cloudinary&logoColor=white" />
</p>

---

## Table of Contents

- [What is this?](#-what-is-this)
- [Why did I do this to myself?](#-why-did-i-do-this-to-myself)
- [Features](#-features)
- [Architecture](#-architecture)
- [Tech stack](#-tech-stack)
- [Project structure](#-project-structure)
- [Getting started](#-getting-started)
- [Scripts](#-scripts)
- [What I learned](#-what-i-learned)
- [Final thoughts](#-final-thoughts)

---

## 🚀 What is this?

MyBag is a full-stack e-commerce platform built with the MERN stack. Shoppers can browse products, fill a cart, save addresses, pay with PayPal and check their order history. Admins can add and manage products, with images uploaded to Cloudinary.

It's a personal project and a showcase of my web development skills. Think of it as my digital gladiator arena, where I fought carts, payments and my own sanity.

If you're a mentor, future colleague, client or random internet wanderer: hey, I know my way around a full-stack app. Please be gentle with my code.

## 🤯 Why did I do this to myself?

Because a to-do list wasn't scary enough. An online store has everything that breaks at 2 AM: authentication, state that must stay in sync, money, and files that need to go somewhere. I wanted to build all of it end to end and see it hold together.

## ✨ Features

| Area | What you can do |
| --- | --- |
| **Product discovery** | Browse the catalog from the home page and open a product details view. |
| **Cart** | Add products to a cart whose contents are stored on the server and checked against the product catalog. |
| **Checkout and payment** | Check out with PayPal. Order and payment capture are handled by the API. |
| **Address book** | Save and reuse delivery addresses from your account page. |
| **Order history** | See your past orders on a dedicated orders page. |
| **Authentication** | Register and sign in with JWT cookies and bcrypt-hashed passwords. Sign-in state lives in Redux. |
| **Admin panel** | Administrators manage products from a separate admin view, with image uploads via Cloudinary. |
| **Persistent state** | Redux Persist keeps parts of the app state across page reloads. |
| **Feedback** | Toast notifications for the things that go right (and wrong). |

## 🏗️ Architecture

The React app talks to an Express API. The API mounts one router per area (auth, cart, address, catalog, orders, admin products) and stores everything in MongoDB through Mongoose. Orders go through PayPal, and admin product images go to Cloudinary.

```mermaid
flowchart TD

subgraph group_ui["Web application (React + Redux)"]
  node_app["App routing<br/>App.jsx"]
  node_catalog_ui["Product discovery<br/>home.jsx"]
  node_product_detail["Product details"]
  node_checkout["Checkout and payment<br/>Checkout.jsx"]
  node_account_ui["Account and address<br/>account.jsx"]
  node_orders_ui["Order history<br/>orders.jsx"]
  node_auth_ui["Sign-in state<br/>authSlice.js"]
  node_product_state["Product state<br/>ProductSlice.js"]
  node_cart_state["Cart state<br/>cart-Slice.js"]
  node_address_state["Address state<br/>Address-Slice.js"]
  node_order_state["Order state<br/>OrderSlice.js"]
end

subgraph group_shop["Shopping services (Express)"]
  node_cart_routes["Cart routes<br/>Cart-routes.js"]
  node_cart_controller["Cart operations<br/>Cart-controller.js"]
  node_cart_model[("Cart records<br/>Cart.js")]
  node_address_routes["Address routes<br/>address-routes.js"]
  node_address_controller["Address operations"]
  node_product_routes["Catalog routes<br/>Product-Routes.js"]
  node_product_controller["Catalog operations"]
  node_product_model[("Product records<br/>Product.js")]
  node_order_routes["Order and payment routes<br/>order-routes.js"]
  node_order_controller["Order and PayPal"]
  node_payment_capture["Payment capture<br/>capturePayment.js"]
  node_order_model[("Order records<br/>Order.js")]
end

subgraph group_admin["Administration"]
  node_admin_products["Product management<br/>Products.jsx"]
  node_admin_product_state["Admin product state<br/>productSlice.js"]
  node_admin_product_routes["Admin product routes<br/>products-routes.js"]
  node_admin_product_controller["Product administration"]
  node_image_storage["Image upload<br/>Cloudinary.js"]
end

subgraph group_identity["Identity and data"]
  node_server["HTTP API server<br/>server.js"]
  node_auth_routes["Authentication routes<br/>auth-routes.js"]
  node_auth_controller["Authentication"]
  node_user_model[("User records<br/>User.js")]
end

node_shopper(("Shopper"))
node_admin_actor(("Administrator"))

node_shopper -->|"opens"| node_app
node_admin_actor -->|"opens"| node_app
node_app -->|"routes to"| node_catalog_ui
node_app -->|"routes to"| node_checkout
node_app -->|"routes to"| node_account_ui
node_app -->|"routes to"| node_orders_ui
node_app -->|"routes to"| node_admin_products
node_app -->|"dispatches"| node_auth_ui
node_catalog_ui -->|"dispatches"| node_product_state
node_catalog_ui -->|"renders"| node_product_detail
node_catalog_ui -->|"dispatches"| node_cart_state
node_product_detail -->|"dispatches"| node_cart_state
node_checkout -.->|"uses"| node_address_state
node_checkout -.->|"uses"| node_order_state
node_account_ui -.->|"uses"| node_address_state
node_orders_ui -.->|"uses"| node_order_state
node_server -->|"mounts"| node_auth_routes
node_server -->|"mounts"| node_cart_routes
node_server -->|"mounts"| node_address_routes
node_server -->|"mounts"| node_product_routes
node_server -->|"mounts"| node_order_routes
node_server -->|"mounts"| node_admin_product_routes
node_auth_routes -->|"routes to"| node_auth_controller
node_auth_controller -->|"reads and writes"| node_user_model
node_cart_routes -->|"routes to"| node_cart_controller
node_cart_controller -->|"reads and writes"| node_cart_model
node_cart_controller -->|"reads"| node_product_model
node_address_routes -->|"routes to"| node_address_controller
node_product_routes -->|"routes to"| node_product_controller
node_product_controller -->|"reads"| node_product_model
node_order_routes -->|"routes to"| node_order_controller
node_order_routes -->|"routes to"| node_payment_capture
node_order_controller -->|"reads and writes"| node_order_model
node_order_controller -->|"reads"| node_cart_model
node_order_controller -->|"reads"| node_product_model
node_admin_products -->|"uses"| node_admin_product_state
node_admin_product_routes -->|"routes to"| node_admin_product_controller
node_admin_product_controller -->|"reads and writes"| node_product_model
node_admin_product_controller -->|"uploads images"| node_image_storage

classDef toneBlue fill:#dbeafe,stroke:#2563eb,stroke-width:1.5px,color:#172554
classDef toneAmber fill:#fef3c7,stroke:#d97706,stroke-width:1.5px,color:#78350f
classDef toneMint fill:#dcfce7,stroke:#16a34a,stroke-width:1.5px,color:#14532d
classDef toneRose fill:#ffe4e6,stroke:#e11d48,stroke-width:1.5px,color:#881337
classDef toneIndigo fill:#e0e7ff,stroke:#4f46e5,stroke-width:1.5px,color:#312e81
class node_app,node_catalog_ui,node_product_detail,node_checkout,node_account_ui,node_orders_ui,node_auth_ui,node_product_state,node_cart_state,node_address_state,node_order_state toneBlue
class node_cart_routes,node_cart_controller,node_cart_model,node_address_routes,node_address_controller,node_product_routes,node_product_controller,node_product_model,node_order_routes,node_order_controller,node_payment_capture,node_order_model toneAmber
class node_admin_products,node_admin_product_state,node_admin_product_routes,node_admin_product_controller,node_image_storage toneMint
class node_server,node_auth_routes,node_auth_controller,node_user_model toneRose
class node_shopper,node_admin_actor toneIndigo
```

**The short version of a shopper's journey:**

1. The shopper opens the app and browses products. Redux slices fetch data from the API.
2. Adding to cart saves the cart in MongoDB, checked against the product records.
3. At checkout, the order service reads the cart and products, creates an order and takes payment through PayPal.
4. The order shows up in order history.

Admins follow a different path: the admin product page calls the admin routes, which write products to MongoDB and upload images to Cloudinary.

## 🧪 Tech stack

**🎨 Frontend** (`MyBag/UI`)

- React 19 with Vite 6 for a fast dev loop
- Redux Toolkit, React Redux and Redux Persist for state
- React Router 7 for routing
- Bootstrap 5 and React Bootstrap for the layout
- Axios for API calls
- React Toastify for notifications
- Lucide, React Icons and Bootstrap Icons, because one icon set is never enough

**🛠️ Backend** (`MyBag/BackEnd`)

- Node.js and Express 4
- MongoDB with Mongoose 8
- JWT and bcryptjs for authentication, `cookie-parser` for cookies
- `express-validator` for input validation
- PayPal Checkout Server SDK for payments
- Cloudinary and Multer for image uploads
- `cors` and `dotenv` for the usual suspects, `nodemon` for dev

## 📁 Project structure

```text
mybag-mern/
└── MyBag/
    ├── UI/                    # React + Vite frontend
    │   └── src/
    │       ├── App.jsx
    │       ├── pages/         # Shopping-View (home, Checkout, account, orders), Admin-View (Products)
    │       ├── Components/    # shopping components such as product details
    │       └── store/         # Redux slices (auth, product, cart, address, order, admin product)
    └── BackEnd/               # Express API
        ├── server.js
        ├── routers/           # auth, Shop (cart, address, product, order), admin
        ├── Controllers/       # auth, Shop (cart, address, product, order, payment capture), admin
        ├── models/            # User, Product, Cart, Order
        └── helpers/           # Cloudinary
```

## 🏁 Getting started

**Prerequisites:** Node.js, a MongoDB database, a PayPal developer account and a Cloudinary account.

```bash
git clone https://github.com/Harsh2Code/MyBag-MERN.git
cd MyBag-MERN/MyBag
```

**1. Backend**

```bash
cd BackEnd
npm install
# create a .env file with your MongoDB, JWT, PayPal and Cloudinary credentials
npm run dev
```

**2. Frontend**

```bash
cd ../UI
npm install
npm run dev
```

Open the URL Vite prints in your terminal, and try not to break anything on the first click.

## 📜 Scripts

**Backend** (`MyBag/BackEnd`)

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the API with nodemon |
| `npm start` | Start the API with Node |

**Frontend** (`MyBag/UI`)

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## 📚 What I learned

- Keeping cart, address, order and sign-in state in sync across a whole app is harder than it looks.
- Taking payments makes you read the docs very carefully.
- Splitting the API into routes, controllers and models pays off the moment something breaks.
- Every bug is a teacher. Every crash is a lesson. Every "why isn't this working?!" is a rite of passage.

## 🙌 Final thoughts

If you're here to judge my code, please be gentle. If you're here to learn, welcome aboard. If you're here by accident, congratulations, you've discovered MyBag.

---

<p align="center">
  Built by <b>Harsh</b> ·
  <a href="https://github.com/Harsh2Code">GitHub</a> ·
  <a href="https://www.linkedin.com/in/harsh2code/">LinkedIn</a> ·
  <a href="https://harsh2code.vercel.app/">Portfolio</a>
</p>
