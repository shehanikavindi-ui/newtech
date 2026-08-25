# New Tech 🛍️

**New Tech** is a front-end e-commerce web application for an electronics/tech store, built with plain HTML, CSS, and JavaScript (Bootstrap-based UI). It includes a full customer shopping experience — browsing, searching, cart, wishlist, checkout/invoicing — alongside a dedicated admin panel for managing products, inventory, orders, and customers.

## ✨ Features

**Customer**
- Account registration & login
- Browse products on the home page with a hero/landing section
- Advanced product search
- Single product view page
- Shopping cart
- Wishlist
- Order history & invoice generation
- Editable customer profile

**Admin**
- Separate admin login
- Dashboard overview
- Product management (add / view products)
- Inventory management
- Order management
- Customer management
- Admin profile

## 🛠️ Tech Stack

- HTML5
- CSS3 (custom styling + Bootstrap)
- JavaScript (vanilla)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- Custom fonts: DM Sans, Syne

## 📁 Project Structure

```
newtech/
├── index.html              # Customer login
├── home.html                # Storefront / home page
├── advancedSearch.html      # Product search
├── singleProductView.html   # Product detail page
├── cart.html                 # Shopping cart
├── wishlist.html              # Wishlist
├── orders.html                # Order history
├── invoice.html               # Invoice view
├── profile.html                # Customer profile
├── adminLogin.html             # Admin login
├── dashboard.html               # Admin dashboard
├── css/                          # Stylesheets
├── js/                            # Scripts (main.js, Bootstrap bundle)
├── font/                           # Custom fonts
├── resources/                      # Logos, hero image, product images
└── docs/screenshots/                # App screenshots
```

## 🚀 Getting Started

This is a static site — no build step or backend required to preview the UI.

1. Clone the repo
   ```bash
   git clone https://github.com/shehanikavindi-ui/newtech.git
   ```
2. Open `index.html` (customer) or `adminLogin.html` (admin) directly in your browser, or serve the folder with a simple local server:
   ```bash
   npx serve .
   ```

## 📸 Screenshots

### Customer Experience

<p align="center">
  <img src="docs/screenshots/home1.png" width="24%" />
  <img src="docs/screenshots/home2.png" width="24%" />
  <img src="docs/screenshots/login.png" width="24%" />
  <img src="docs/screenshots/register.png" width="24%" />
</p>

<p align="center">
  <img src="docs/screenshots/search.png" width="24%" />
  <img src="docs/screenshots/product-view.png" width="24%" />
  <img src="docs/screenshots/cart.png" width="24%" />
  <img src="docs/screenshots/wishlist.png" width="24%" />
</p>

<p align="center">
  <img src="docs/screenshots/customer-order_history.png" width="24%" />
  <img src="docs/screenshots/customer-profile.png" width="24%" />
</p>

### Admin Panel

<p align="center">
  <img src="docs/screenshots/admin%20login.png" width="24%" />
  <img src="docs/screenshots/admin-dashboard.png" width="24%" />
  <img src="docs/screenshots/admin-products.png" width="24%" />
  <img src="docs/screenshots/admin-add_products.png" width="24%" />
</p>

<p align="center">
  <img src="docs/screenshots/admin-inventory.png" width="24%" />
  <img src="docs/screenshots/admin-orders.png" width="24%" />
  <img src="docs/screenshots/admin-customers.png" width="24%" />
  <img src="docs/screenshots/admin-profile.png" width="24%" />
</p>

## 📄 License

This project currently has no license specified. Add one if you plan to share or open-source it.
