
// Load products from the supplied CSV file

let products = [];

async function loadProducts() {
    try {
        const response = await fetch("practice-data.csv");

        if (!response.ok) {
            throw new Error("Unable to load product data");
        }

        const csvText = await response.text();

        const rows = csvText.trim().split(/\r?\n/);

        const headers = rows[0].split(",");

        products = rows.slice(1).map((row, index) => {
            const values = row.split(",");

            const product = {};

            headers.forEach((header, i) => {
                product[header.trim()] = values[i].trim();
            });

            return {
                ...product,
                rowId: index + 1,
                price: Number(product.price),
                stock: Number(product.stock)
            };
        });

        console.log("Products loaded:", products);

        displayProducts();

    } catch (error) {
        console.error("Error:", error.message);

        document.getElementById("products-container").textContent =
            "Unable to load products. Please check the CSV file.";
    }
}
