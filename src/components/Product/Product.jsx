import axios from "axios";
import { useState, useEffect } from "react";
import ProductItem from "../ProductItem/ProductItem";

const Product = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [products, setProducts] = useState([]);
  const ApiUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await axios.get(`${ApiUrl}/products`);
        setProducts(response.data);
        setIsLoading(false);
      } catch (error) {
        setIsError(true);
        console.log(error);
      }
    }
    fetchProducts();
  }, [ApiUrl]);

  if (isLoading)
    return (
      <p className="text-center text-gray-600 py-10">Loading products...</p>
    );
  if (isError)
    return (
      <p className="text-center text-red-600 py-10">
        Failed to load products 😞
      </p>
    );

  return (
    <div className="products-container flex flex-wrap justify-center gap-[20px]">
      {products.map((product) => (
        <ProductItem key={product.id} product={product} />
      ))}
    </div>
  );
};

export default Product;
