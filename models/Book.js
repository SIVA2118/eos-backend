const mongoose = require('mongoose');


const BookSchema = new mongoose.Schema({
title: { type: String, required: true },
authors: { type: [String], default: [] },
isbn: { type: String, unique: true, required: true },
price: { type: Number },
publisher: { type: String },
publishedYear: { type: Number },
edition: { type: String },
entryDate: { type: Date, default: Date.now },
majorDepartment: { type: String },
copiesTotal: { type: Number, default: 1 },
copiesAvailable: { type: Number, default: 1 }
});


module.exports = mongoose.model('Book', BookSchema);