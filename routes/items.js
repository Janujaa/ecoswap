import express from 'express';
import Item from '../models/Item.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/items
// @desc    Get all items
// @access  Public
router.get('/', async (req, res) => {
  try {
    const items = await Item.find().populate('owner', 'name email').sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/items/:id
// @desc    Get single item
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id).populate('owner', 'name email');
    
    if (item) {
      res.json(item);
    } else {
      res.status(404).json({ message: 'Item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/items
// @desc    Create a new item
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { title, description, condition, price, image, location, ownerPhone } = req.body;

    const item = await Item.create({
      title,
      description,
      condition,
      price,
      image,
      location,
      owner: req.user._id,
      ownerEmail: req.user.email,
      ownerPhone,
    });

    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/items/:id
// @desc    Update an item
// @access  Private
router.put('/:id', protect, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (item) {
      // Check if user is the owner
      if (item.owner.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized to update this item' });
      }

      item.title = req.body.title || item.title;
      item.description = req.body.description || item.description;
      item.condition = req.body.condition || item.condition;
      item.price = req.body.price || item.price;
      item.image = req.body.image || item.image;
      item.location = req.body.location || item.location;
      item.ownerPhone = req.body.ownerPhone || item.ownerPhone;

      const updatedItem = await item.save();
      res.json(updatedItem);
    } else {
      res.status(404).json({ message: 'Item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/items/:id
// @desc    Delete an item
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (item) {
      // Check if user is the owner
      if (item.owner.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized to delete this item' });
      }

      await item.deleteOne();
      res.json({ message: 'Item removed' });
    } else {
      res.status(404).json({ message: 'Item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
