import React from "react";

function Cart({ cart, setCart }) {

  const removeItem = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
  };

  const buyCart = () => {
    alert("Purchase successful!");
    setCart([]);
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price,
    0
  );

  return (
    <div style={{padding:"20px"}}>

      <h2>Cart Items</h2>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <div>

          {cart.map((item, index) => (
            <div key={index}>

              {item.name} - ₹{item.price}

              <button
                onClick={() => removeItem(index)}
                style={{marginLeft:"10px"}}
              >
                Remove
              </button>

            </div>
          ))}

          <h3>Total: ₹{totalPrice}</h3>

          <button
            onClick={buyCart}
            style={{background:"green", color:"white"}}
          >
            Buy Cart Items
          </button>

        </div>
      )}

    </div>
  );
}

export default Cart;