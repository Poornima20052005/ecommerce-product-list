import React from "react";

function ProductCard({ product, addToCart }) {

  const ratingColor =
    product.rating >= 4 ? "green" :
    product.rating === 3 ? "orange" : "red";

  const buyNow = () => {
    alert(`You bought ${product.name} for ₹${product.price}`);
  };

  return (
    <div style={{
      border:"1px solid gray",
      padding:"15px",
      width:"200px",
      borderRadius:"10px"
    }}>

      <h3>{product.name}</h3>
      <p>Price: ₹{product.price}</p>
      <p style={{color:ratingColor}}>
        Rating: {product.rating}
      </p>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>

      <br/><br/>

      <button
        onClick={buyNow}
        style={{background:"green", color:"white"}}
      >
        Buy Now
      </button>

    </div>
  );
}

export default ProductCard;