import { Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Home from "./pages/Home/Home";
import Cart from "./pages/Cart/Cart";
import CartProvider from "../context/CartProvider";
import Checkout from "./pages/Checkout/Checkout";

const App = () => {
  return (
    <CartProvider>
      <div className="app-component">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </div>
    </CartProvider>
  );
};

export default App;
