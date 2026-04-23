const express = require('express');
const router = express.Router();
const userCtrl = require('../controllers/userController');
const itemCtrl = require('../controllers/itemController');
const auth = require('../middleware/auth');

// Auth APIs
router.post('/register', userCtrl.register);
router.post('/login', userCtrl.login);

// Item APIs (Protected routes)
router.post('/items', auth, itemCtrl.addItem);
router.get('/items', itemCtrl.getItems); // View all items
router.get('/items/search', itemCtrl.searchItems); // Search API
router.get('/items/:id', itemCtrl.getItemById);
router.put('/items/:id', auth, itemCtrl.updateItem); // Update own entry
router.delete('/items/:id', auth, itemCtrl.deleteItem); // Delete own entry

module.exports = router;