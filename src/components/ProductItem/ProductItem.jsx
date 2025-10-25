import { CartContext } from "../../../context/CartContext";
import { useContext } from "react";
import Card from "../Card/Card";


const ProductItem = ({ product }) => {
    const {cart, addToCart} = useContext(CartContext);
    const handleAddToCart = (product) => {
        addToCart(product)
    }

  return (
    <div className="product-item w-[260px] ">
      <Card className="h-[400px] flex flex-col items-center justify-between">
        <img src={product.image} alt="" className="h-[200px]" />
        <div className="w-full card-content flex flex-col items-center justify-between text-center  h-[150px]">
          <div className="card-info flex flex-col items-center justify-between gap-[10px] h-[100px]">
            <h3 className="">{product.title}</h3>
            <p className="text-center font-medium text-red-700">Price: $ {product.price} </p>
          </div>
          <button onClick={() => handleAddToCart(product)} className="border px-6 py-2 bg-red-700 text-white rounded-md cursor-pointer active:bg-red-500">Add to Cart</button>
        </div>
      </Card>
    </div>
  );
};

export default ProductItem;
