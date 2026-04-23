const Item = require('../models/Item');

exports.addItem = async (req, res) => {
    try {
        const newItem = new Item({ ...req.body, owner: req.user.id });
        const item = await newItem.save();
        res.json(item);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

exports.getItems = async (req, res) => {
    try {
        const items = await Item.find().sort({ date: -1 }); // View all reported items [cite: 66]
        res.json(items);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

exports.getItemById = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);
        if (!item) return res.status(404).json({ msg: 'Item not found' });
        res.json(item);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

exports.updateItem = async (req, res) => {
    try {
        let item = await Item.findById(req.params.id);
        if (!item) return res.status(404).json({ msg: 'Item not found' });
        
        // Ensure only owner can update [cite: 68]
        if (item.owner.toString() !== req.user.id) return res.status(401).json({ msg: 'Unauthorized access' });

        item = await Item.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
        res.json(item);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

exports.deleteItem = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);
        if (!item.owner.toString() !== req.user.id) return res.status(401).json({ msg: 'Unauthorized access' });

        await Item.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Item removed' });
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

exports.searchItems = async (req, res) => {
    try {
        const { name } = req.query; // Search items by name [cite: 67, 70]
        const items = await Item.find({ itemName: { $regex: name, $options: 'i' } });
        res.json(items);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};