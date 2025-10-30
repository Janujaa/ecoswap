import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import "./ItemCard.css";

export default function ItemCard({ item }) {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert("Please register or login first to add items to cart!");
      return;
    }
    addToCart(item);
  };

  return (
    <div className="item-card">
      <Link to={`/item/${item.id}`}>
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = `https://placehold.co/600x400?text=${encodeURIComponent(
              item.title
            )}`;
          }}
        />
        <h3>{item.title}</h3>
        <p className="item-condition">{item.condition}</p>
        <p className="item-price">₹{item.price || 100}</p>
      </Link>
      <button onClick={handleAddToCart} className="add-to-cart-btn">
        Add to Cart
      </button>
    </div>
  );
}
