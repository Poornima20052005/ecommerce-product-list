import React from "react";
import ProductCard from "./ProductCard";

function ProductList({ products, addToCart }) {

  return (
    <div style={{
      display:"flex",
      flexWrap:"wrap",
      gap:"20px",
      padding:"20px"
    }}>

      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
        />
      ))}

    </div>
  );
}

export default ProductList;