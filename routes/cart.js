import express from 'express';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// In-memory cart storage (in production, use database)
const carts = {};

// @route   GET /api/cart
// @desc    Get user's cart
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const userId = req.user._id.toString();
    const cart = carts[userId] || [];
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/cart
// @desc    Add item to cart
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const userId = req.user._id.toString();
    const item = req.body;

    if (!carts[userId]) {
      carts[userId] = [];
    }

    // Check if item already exists in cart
    const existingItemIndex = carts[userId].findIndex((i) => i.id === item.id);

    if (existingItemIndex > -1) {
      // Increase quantity
      carts[userId][existingItemIndex].quantity += 1;
    } else {
      // Add new item
      carts[userId].push({ ...item, quantity: 1 });
    }

    res.json(carts[userId]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/cart/:itemId
// @desc    Update cart item quantity
// @access  Private
router.put('/:itemId', protect, async (req, res) => {
  try {
    const userId = req.user._id.toString();
    const { itemId } = req.params;
    const { quantity } = req.body;

    if (!carts[userId]) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    const itemIndex = carts[userId].findIndex((i) => i.id === parseInt(itemId));

    if (itemIndex > -1) {
      if (quantity <= 0) {
        // Remove item if quantity is 0 or less
        carts[userId].splice(itemIndex, 1);
      } else {
        carts[userId][itemIndex].quantity = quantity;
      }
      res.json(carts[userId]);
    } else {
      res.status(404).json({ message: 'Item not found in cart' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/cart/:itemId
// @desc    Remove item from cart
// @access  Private
router.delete('/:itemId', protect, async (req, res) => {
  try {
    const userId = req.user._id.toString();
    const { itemId } = req.params;

    if (!carts[userId]) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    carts[userId] = carts[userId].filter((i) => i.id !== parseInt(itemId));
    res.json(carts[userId]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/cart
// @desc    Clear cart
// @access  Private
router.delete('/', protect, async (req, res) => {
  try {
    const userId = req.user._id.toString();
    carts[userId] = [];
    res.json({ message: 'Cart cleared' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
