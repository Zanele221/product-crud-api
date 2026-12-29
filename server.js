const express = require("express");

const app = express();

app.use(express.json());

let products = [];

let nextId = 1;

const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Welcome to the Product CRUD API!");
});

app.post("/products", (req, res) => {
    const newProduct = {
        id: nextId++,
        name: req.body.name,
        price: req.body.price,
        category: req.body.category
    };

    products.push(newProduct);

    res.status(201).json({
        message: "Product created successfully",
        product: newProduct
    });
});

app.get("/products", (req, res) => {
    res.status(200).json(products);
});

app.get("/products/:id", (req, res) => {
    const productId = Number(req.params.id);

    const product = products.find(p => p.id === productId);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.status(200).json(product);
});

app.put("/products/:id", (req, res) => {
    const productId = Number(req.params.id);

    const product = products.find(p => p.id === productId);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    product.name = req.body.name;
    product.price = req.body.price;
    product.category = req.body.category;

    res.status(200).json({
        message: "Product updated successfully",
        product: product
    });
});

app.delete("/products/:id", (req, res) => {
    const productId = Number(req.params.id);

    const productIndex = products.findIndex(p => p.id === productId);

    if (productIndex === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    products.splice(productIndex, 1);

    res.status(200).json({
        message: "Product deleted successfully"
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});