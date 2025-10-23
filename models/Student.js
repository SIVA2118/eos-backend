const mongoose = require('mongoose');


const StudentSchema = new mongoose.Schema({
regNo: { type: String, unique: true, required: true },
name: { type: String, required: true },
phone: { type: String },
email: { type: String },
department: { type: String },
takenBooks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Issue' }]
});


module.exports = mongoose.model('Student', StudentSchema);