const express = require('express');
const { body, validationResult } = require('express-validator');
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const Task = require('../models/Task');

const router = express.Router();

// Create task
router.post('/', auth, [body('title').isLength({ min: 1 })], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const task = new Task({ title: req.body.title, description: req.body.description || '', owner: req.user._id });
    await task.save();
    res.status(201).json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get tasks (admin: all, user: own)
router.get('/', auth, async (req, res) => {
  try {
    const query = req.user.role === 'admin' ? {} : { owner: req.user._id };
    const tasks = await Task.find(query).populate('owner', 'name email');
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single
router.get('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate('owner', 'name email');
    if (!task) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'admin' && !task.owner._id.equals(req.user._id)) return res.status(403).json({ message: 'Forbidden' });
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update
router.put('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'admin' && !task.owner.equals(req.user._id)) return res.status(403).json({ message: 'Forbidden' });
    task.title = req.body.title ?? task.title;
    task.description = req.body.description ?? task.description;
    await task.save();
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete
router.delete('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'admin' && !task.owner.equals(req.user._id)) return res.status(403).json({ message: 'Forbidden' });
    await task.deleteOne();
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
