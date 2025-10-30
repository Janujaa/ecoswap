import { useState } from "react";
import "./ItemDetails.css";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

// Import the same dummy items from Home
const dummyItems = [
  {
    id: 1,
    title: "Denim Jacket",
    condition: "Good",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=500&auto=format",
    location: "Mumbai",
    price: 899,
    ownerEmail: "rahul.sharma@gmail.com",
    ownerPhone: "9123456710",
    description: "Stylish denim jacket in good condition. Perfect for casual wear.",
  },
  {
    id: 2,
    title: "Used Books Set",
    condition: "Like New",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=500&auto=format",
    location: "Delhi",
    price: 450,
    ownerEmail: "priya.kumar@gmail.com",
    ownerPhone: "9234567810",
    description: "Collection of 5 novels in excellent condition. Great for book lovers.",
  },
  {
    id: 3,
    title: "Table Lamp",
    condition: "Fair",
    image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=500&auto=format",
    location: "Bangalore",
    price: 299,
    ownerEmail: "amit.patel@gmail.com",
    ownerPhone: "9345678910",
    description: "Functional table lamp with adjustable brightness. Minor scratches.",
  },
  {
    id: 4,
    title: "Smartphone (Old Model)",
    condition: "Fair",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format",
    location: "Pune",
    price: 5999,
    ownerEmail: "sneha.desai@gmail.com",
    ownerPhone: "9456789010",
    description: "2-year-old smartphone in working condition. Battery life is decent.",
  },
  {
    id: 5,
    title: "Guitar",
    condition: "Like New",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=500&auto=format",
    location: "Hyderabad",
    price: 3500,
    ownerEmail: "vikram.reddy@gmail.com",
    ownerPhone: "9567890110",
    description: "Acoustic guitar barely used. Comes with a carrying case.",
  },
  {
    id: 6,
    title: "Laptop (Used)",
    condition: "Good",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&auto=format",
    location: "Chennai",
    price: 25000,
    ownerEmail: "divya.krishnan@gmail.com",
    ownerPhone: "9678901210",
    description: "Dell laptop with 8GB RAM and 256GB SSD. Good for daily use.",
  },
  {
    id: 7,
    title: "Office Chair",
    condition: "Like New",
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=500&auto=format",
    location: "Mumbai",
    price: 2500,
    ownerEmail: "arjun.mehta@gmail.com",
    ownerPhone: "9789012310",
    description: "Ergonomic office chair with adjustable height and lumbar support.",
  },
  {
    id: 8,
    title: "Bicycle",
    condition: "Good",
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=500&auto=format",
    location: "Kolkata",
    price: 4500,
    ownerEmail: "soham.das@gmail.com",
    ownerPhone: "9890123410",
    description: "21-speed mountain bike in good condition. Recently serviced.",
  },
  {
    id: 9,
    title: "Microwave Oven",
    condition: "Fair",
    image: "https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=500&auto=format",
    location: "Ahmedabad",
    price: 3200,
    ownerEmail: "neha.shah@gmail.com",
    ownerPhone: "9901234510",
    description: "Working microwave oven. Some exterior wear but functions perfectly.",
  },
  {
    id: 10,
    title: "Running Shoes",
    condition: "Like New",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format",
    location: "Delhi",
    price: 1200,
    ownerEmail: "karan.singh@gmail.com",
    ownerPhone: "9012345610",
    description: "Nike running shoes, size 9. Worn only twice.",
  },
  {
    id: 11,
    title: "Coffee Maker",
    condition: "Good",
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&auto=format",
    location: "Bangalore",
    price: 1800,
    ownerEmail: "riya.verma@gmail.com",
    ownerPhone: "9123456789",
    description: "Automatic coffee maker with timer function. Makes great coffee!",
  },
  {
    id: 12,
    title: "Gaming Console",
    condition: "Fair",
    image: "https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=500&auto=format",
    location: "Pune",
    price: 15000,
    ownerEmail: "aditya.joshi@gmail.com",
    ownerPhone: "9234567890",
    description: "PlayStation 4 with 2 controllers and 5 games.",
  },
  {
    id: 13,
    title: "Study Table",
    condition: "Good",
    image: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=500&auto=format",
    location: "Jaipur",
    price: 3500,
    ownerEmail: "ananya.gupta@gmail.com",
    ownerPhone: "9345678901",
    description: "Wooden study table with drawer. Sturdy and spacious.",
  },
  {
    id: 14,
    title: "Backpack",
    condition: "Like New",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format",
    location: "Hyderabad",
    price: 800,
    ownerEmail: "rohan.nair@gmail.com",
    ownerPhone: "9456789012",
    description: "30L backpack with laptop compartment. Perfect for travel.",
  },
  {
    id: 15,
    title: "Wall Clock",
    condition: "Good",
    image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=500&auto=format",
    location: "Lucknow",
    price: 450,
    ownerEmail: "kavya.sharma@gmail.com",
    ownerPhone: "9567890123",
    description: "Elegant wall clock with silent movement. Battery included.",
  },
  {
    id: 16,
    title: "Digital Camera",
    condition: "Fair",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&auto=format",
    location: "Chennai",
    price: 12000,
    ownerEmail: "sanjay.kumar@gmail.com",
    ownerPhone: "9678901234",
    description: "Canon DSLR camera with 18-55mm lens. Some scratches on body.",
  },
  {
    id: 17,
    title: "Yoga Mat",
    condition: "Like New",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&auto=format",
    location: "Mumbai",
    price: 600,
    ownerEmail: "meera.iyer@gmail.com",
    ownerPhone: "9789012345",
    description: "Premium yoga mat with carrying strap. Used only a few times.",
  },
  {
    id: 18,
    title: "Electric Kettle",
    condition: "Good",
    image: "https://images.unsplash.com/photo-1563297007-0686b7003af7?w=500&auto=format",
    location: "Surat",
    price: 950,
    ownerEmail: "harsh.patel@gmail.com",
    ownerPhone: "9890123456",
    description: "1.5L electric kettle with auto shut-off feature. Works perfectly.",
  },
  {
    id: 19,
    title: "Headphones",
    condition: "Like New",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format",
    location: "Bangalore",
    price: 2200,
    ownerEmail: "tanya.chopra@gmail.com",
    ownerPhone: "9901234567",
    description: "Wireless headphones with noise cancellation. Excellent sound quality.",
  },
  {
    id: 20,
    title: "Bookshelf",
    condition: "Good",
    image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=500&auto=format",
    location: "Delhi",
    price: 4200,
    ownerEmail: "akash.singh@gmail.com",
    ownerPhone: "9012345678",
    description: "5-tier wooden bookshelf. Sturdy and holds plenty of books.",
  },
];

export default function ItemDetails() {
  const { id } = useParams();
  const [showContact, setShowContact] = useState(false);
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  const item = dummyItems.find((item) => item.id === parseInt(id));

  if (!item) {
    return (
      <div className="item-details-page">
        <h2>Item not found</h2>
      </div>
    );
  }

  const handleContactOwner = () => {
    setShowContact(!showContact);
  };

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      alert("Please register or login first to add items to cart!");
      return;
    }
    addToCart(item);
    alert("Item added to cart!");
  };

  return (
    <div className="item-details-page">
      <div className="item-details-content">
        <img src={item.image} alt={item.title} />
        <div className="item-info">
          <h2>{item.title}</h2>
          <p className="item-price">₹{item.price}</p>
          <p>
            <b>Condition:</b> {item.condition}
          </p>
          <p>
            <b>Location:</b> {item.location}
          </p>
          <p>
            <b>Description:</b> {item.description}
          </p>

          <div className="item-actions">
            <button onClick={handleContactOwner} className="contact-btn">
              {showContact ? "Hide Contact" : "Contact Owner"}
            </button>
            <button onClick={handleAddToCart} className="add-cart-btn">
              Add to Cart
            </button>
          </div>

          {showContact && (
            <div className="contact-info">
              <h3>Owner Contact Details</h3>
              <p>
                <b>Email:</b> {item.ownerEmail}
              </p>
              <p>
                <b>Phone:</b> {item.ownerPhone}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
