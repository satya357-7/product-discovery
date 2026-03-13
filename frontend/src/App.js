import React, { useEffect, useState } from "react";

function App() {
const [products, setProducts] = useState([]);

useEffect(() => {
fetch("http://localhost:5000/products")
.then((res) => res.json())
.then((data) => setProducts(data));
}, []);

return (
<div style={{ padding: "40px" }}>
<h1>Product Discovery</h1>
{products.map((product) => (
<div key={product.id}>
<h3>{product.name}</h3>
<p>Price: ₹{product.price}</p>
</div>
))}
</div>
);
}

export default App;
