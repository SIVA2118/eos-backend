const mongoose = require('mongoose');


const IssueSchema = new mongoose.Schema({
book: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
issuedBy: { type: String },
issueDate: { type: Date, default: Date.now },
expectedReturnDate: { type: Date },
returnDate: { type: Date },
status: { type: String, enum: ['issued', 'returned'], default: 'issued' }
});


module.exports = mongoose.model('Issue', IssueSchema);