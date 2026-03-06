import React, { useState } from "react";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {

  const [cart, setCart] = useState([]);

  const products = [
    { id:1, name:"Laptop", price:50000, rating:4 },
    { id:2, name:"Mobile", price:25000, rating:5 },
    { id:3, name:"Headphones", price:2000, rating:3 },
    { id:4, name:"Keyboard", price:1500, rating:4 },
    { id:5, name:"Mouse", price:800, rating:4 },
    { id:6, name:"Smart Watch", price:3500, rating:5 },
    { id:7, name:"Tablet", price:18000, rating:4 },
    { id:8, name:"Bluetooth Speaker", price:2500, rating:3 }
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div>
      <Header cartCount={cart.length} />

      <ProductList
        products={products}
        addToCart={addToCart}
      />

      <Cart
        cart={cart}
        setCart={setCart}
      />
    </div>
  );
}

export default App;