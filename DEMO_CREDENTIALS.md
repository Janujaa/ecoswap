# 🔐 EcoSwap Demo Credentials

## Quick Start - Test Accounts

### Recommended Account for Quick Testing
```
Name: John Doe
Email: john.doe@gmail.com
Password: password123
City: Mumbai
```

### Alternative Accounts

**Account 2:**
```
Name: Jane Smith
Email: jane.smith@gmail.com
Password: password456
City: Delhi
```

**Account 3:**
```
Name: Rajesh Kumar
Email: rajesh.kumar@gmail.com
Password: test@1234
City: Bangalore
```

**Account 4:**
```
Name: Priya Sharma
Email: priya.sharma@gmail.com
Password: demo@123
City: Chennai
```

**Account 5:**
```
Name: Amit Patel
Email: amit.patel@gmail.com
Password: secure123
City: Pune
```

## 🚀 How to Use

1. **Start the application:**
   ```bash
   npm run dev
   ```

2. **Register or Login:**
   - Click "Login" in the navbar
   - New user? Click "Register here"
   - Use any credentials above

3. **Explore Features:**
   - ✅ Browse 20 pre-loaded items
   - ✅ Search for items
   - ✅ View item details with owner contact
   - ✅ Add items to cart (login required)
   - ✅ Manage your cart
   - ✅ View your profile

## 📋 Available Items

The application comes with 20 diverse items:
- Denim Jacket (₹899)
- Used Books Set (₹450)
- Table Lamp (₹299)
- Smartphone (₹5,999)
- Guitar (₹3,500)
- Laptop (₹25,000)
- Office Chair (₹2,500)
- Bicycle (₹4,500)
- Microwave Oven (₹3,200)
- Running Shoes (₹1,200)
- Coffee Maker (₹1,800)
- Gaming Console (₹15,000)
- Study Table (₹3,500)
- Backpack (₹800)
- Wall Clock (₹450)
- Digital Camera (₹12,000)
- Yoga Mat (₹600)
- Electric Kettle (₹950)
- Headphones (₹2,200)
- Bookshelf (₹4,200)

## 🎯 Testing Scenarios

### Test 1: Browse & Search
- Browse all items on home page
- Use search bar to find specific items (e.g., "laptop", "book")

### Test 2: Authentication
- Try adding to cart without login → See alert message
- Register/Login with demo account
- Now you can add items to cart

### Test 3: Cart Management
- Add multiple items to cart
- View cart page
- Update quantities
- Remove items
- See total price calculation

### Test 4: Contact Owner
- Click on any item
- View item details
- Click "Contact Owner" button
- See owner's email and phone number

### Test 5: Profile
- Login with any account
- Click "Profile" in navbar
- See your user information

## 💡 Features

✅ **Authentication:** Secure login/logout with localStorage persistence  
✅ **Cart System:** Full cart functionality with quantity management  
✅ **Search:** Real-time search filtering  
✅ **Contact Owners:** View email and phone for each item  
✅ **Responsive Design:** Works on all screen sizes  
✅ **Modern UI:** Clean, professional design with smooth animations

## 🔄 Reset Data

To start fresh:
1. Open browser DevTools (F12)
2. Go to Application → Local Storage
3. Clear all localStorage data
4. Refresh the page

## 📂 Backend Integration (Optional)

Currently, the app uses localStorage for data persistence. 

To connect to the backend API:
1. Navigate to `ecoswap-backend` directory
2. Follow setup instructions in backend README
3. Update API endpoint in frontend (if needed)

## 🎨 Tech Stack

- **React 19** - UI framework
- **React Router** - Navigation
- **Context API** - State management
- **Vite** - Build tool
- **CSS3** - Styling

---

**Enjoy exploring EcoSwap! 🌱**
