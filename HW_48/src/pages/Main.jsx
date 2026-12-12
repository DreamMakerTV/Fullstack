import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../app/slices/cartSlice";
import "./Main.css";

const Main = () => {
  const dispatch = useDispatch();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getAllProducts = async () => {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setProducts(data.products);
    };

    getAllProducts();
  }, []);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  return (
    <div>
      <div className="grid">
        {products.map((product) => (
          <div key={product.id} className="item">
            <img src={product.thumbnail} alt={product.title} />
            <h6>{product.title}</h6>
            <p>{product.price}</p>
            <button onClick={() => handleAddToCart(product)}>
              Add to cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Main;
