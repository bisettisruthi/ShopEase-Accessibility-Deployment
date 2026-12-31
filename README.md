# ShopEase – Accessibility Testing and Deployment

## Project Overview
ShopEase is a sample online shopping website developed as part of a Frontend Development Internship task at Swynex Technologies.

The project focuses on improving website accessibility, keyboard navigation, responsive design, and basic shopping cart functionality.

## Technologies Used
- HTML5
- CSS3
- JavaScript
- CSV
- GitHub

## Project Features
- Displays sample products.
- Shows product details such as ID, category, price, and available stock.
- Allows users to add products to the shopping cart.
- Supports increasing and decreasing product quantities.
- Allows users to remove products from the cart.
- Calculates the cart subtotal.
- Includes a skip navigation link.
- Provides visible keyboard focus indicators.
- Uses semantic HTML sections and headings.
- Includes a responsive layout for smaller screens.

## Input Data
The project uses `practice-data.csv`, which contains synthetic practice product information.

The fields are:
- `product_id` – Product identifier.
- `name` – Product name.
- `category` – Product category.
- `price` – Product price in Indian Rupees (INR).
- `stock` – Available stock in units.

## How to Run the Project
1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Open the terminal in the project folder.
4. Run:

```bash
py -m http.server 5500
```

5. Open `http://localhost:5500` in your browser.

## Testing and Validation
The project is intended to be checked for:
- Normal product and cart operations.
- Empty or missing input handling.
- Invalid values such as negative stock.
- Keyboard navigation and visible focus.
- Responsive layout on mobile screen sizes.

Actual test results and supporting screenshots will be added after testing.

## Limitations
- This is a frontend practice project.
- It does not use a real database or backend.
- It does not support real payments or checkout.
- The product data is synthetic and intended for learning and testing.

## Conclusion
This task demonstrates frontend development, accessibility improvements, responsive design, and basic validation practices using HTML, CSS, and JavaScript.
