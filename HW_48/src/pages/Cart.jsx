import { useSelector } from "react-redux";
import "./Main.css";

const Cart = () => {
  const { items, totalCount } = useSelector((state) => state.cart);

  return (
    <div>
      <h2>Cart ({totalCount})</h2>
      {items.map((item, index) => (
        <div className="cart-item" key={`${item.id}-${index}`}>
          <h6>{item.title}</h6>
          <p>{item.price}</p>
        </div>
      ))}
    </div>
  );
};

export default Cart;
