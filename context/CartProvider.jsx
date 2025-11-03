import { CartContext } from "./CartContext";
import { useState } from "react";

function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  function addToCart(product) {
    const foundProduct = cart.find((item) => item.id == product.id);
    if (!foundProduct) {
      const newProduct = { ...product, quantity: 1, total: product.price };
      setCart([...cart, newProduct]);
    } else {
      const updatedCart = cart.map((item) =>
        item.id == product.id
          ? {
              ...item,
              quantity: item.quantity + 1,
              total: item.price * (item.quantity + 1),
            }
          : item
      );

      setCart(updatedCart);
    }
  }
  function increaseQuantity(id){
    const updatedCart = cart.map((item) => item.id == id ? {...item, quantity: item.quantity + 1} : item);
    setCart(updatedCart)
  }
  function decreaseQuantity(id){
    const updatedCart = cart.map((item) => item.id == id && item.quantity > 1 ? {...item, quantity: item.quantity - 1} : item);
    setCart(updatedCart)
  }
  function removeFromCart(id) {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart)
  }
  function clearCart (){
    setCart([])
  }
  return (
    <CartContext.Provider value={{ cart, addToCart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;
