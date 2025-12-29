const express = require("express");
const app = express();
const port = 5000;

app.use(express.json());

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

app.get("/", (req, res) => {
  res.send("Welcome to Product API");
});

const products = [
  { id: 1, name: "Laptop", price: 75000, image: "img1.jpg" }
];

app.post("/products", (req, res) => {
  const newProduct = req.body;
  products.push(newProduct);

  res.status(201).json({
    message: "Product added successfully",
    data: newProduct
  });
});

app.get("/products/:id", (req, res) => {
  const product = products.find(
    (p) => p.id === parseInt(req.params.id)
  );

  if (product) {
    res.json(product);
  } else {
    res.status(404).send("Product not found");
  }
});
