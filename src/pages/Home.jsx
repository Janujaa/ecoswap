import { useState } from "react";
import ItemCard from "../components/ItemCard";
import SearchBar from "../components/SearchBar";
import "./Home.css";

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
  },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  // Filter items based on the search query
  const filteredItems = dummyItems.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="home-container">
      {/* Pass setSearchQuery to SearchBar */}
      <SearchBar onSearch={setSearchQuery} />

      <div className="item-grid">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => <ItemCard key={item.id} item={item} />)
        ) : (
          <p>No items found.</p>
        )}
      </div>
    </div>
  );
}
