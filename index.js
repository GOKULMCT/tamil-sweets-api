const express = require('express');
const cors = require('cors'); // <-- ADD THIS LINE
const app = express();
const port = 3000;

app.use(cors()); // <-- AND ADD THIS LINE

// ... (the rest of your code is the same) ...

// Your product data (a temporary database)
const products = [
  { id: 1, name: "Adhirasam", price: 250, image: "images/adhirasam.jpg" },
  { id: 2, name: "Seedai", price: 200, image: "images/seedai.jpg" },
  { id: 3, name: "Thenkuzhal Murukku", price: 180, image: "images/thenkuzhal-murukku.jpg" },
  { id: 4, name: "Kai Murukku", price: 190, image: "images/kai-murukku.jpg" },
  { id: 5, name: "Karasev", price: 170, image: "images/karasev.jpg" },
  { id: 6, name: "Thattai", price: 160, image: "images/thattai.jpg" },
  { id: 7, name: "Omapodi", price: 150, image: "images/omapodi.jpg" },
  { id: 8, name: "Mixture", price: 210, image: "images/mixture.webp" }
];

// The API endpoint to get all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// The route for the "About Us" page
app.get('/about', (req, res) => {
  res.send('This is the About Us page.');
});

// Start the server (this should only be at the end of the file)
// AFTER
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});