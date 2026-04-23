const mongoose = require('mongoose');

const ItemSchema = new mongoose.Schema({
  itemName: { type: String, required: true },
  description: { type: String, required: true },
  type: { type: String, enum: ['Lost', 'Found'], required: true }, // 
  location: { type: String, required: true },
  date: { type: Date, default: Date.now },
  contactInfo: { type: String, required: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // To track who reported it [cite: 68]
});

module.exports = mongoose.model('Item', ItemSchema);