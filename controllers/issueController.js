const Issue = require('../models/Issue');


// Issue a book
exports.issueBook = async (req, res) => {
try {
const { bookId, studentId, issuedBy } = req.body;


const book = await Book.findById(bookId);
const student = await Student.findById(studentId);
if (!book || !student) return res.status(404).json({ message: 'Book or Student not found' });


// Check availability and student limit
if (book.copiesAvailable < 1) return res.status(400).json({ message: 'No copies available' });


const activeIssuesCount = await Issue.countDocuments({ student: studentId, status: 'issued' });
if (activeIssuesCount >= 4) return res.status(400).json({ message: 'Student already has 4 books' });


const issue = new Issue({ book: bookId, student: studentId, issuedBy, issueDate: new Date(), expectedReturnDate: new Date(Date.now() + 15*24*60*60*1000) });
await issue.save();


book.copiesAvailable -= 1;
await book.save();


student.takenBooks.push(issue._id);
await student.save();


res.json(issue);
} catch (err) {
res.status(500).json({ error: err.message });
}
};


// Return a book
exports.returnBook = async (req, res) => {
try {
const { issueId } = req.body;
const issue = await Issue.findById(issueId);
if (!issue || issue.status === 'returned') return res.status(400).json({ message: 'Invalid issue' });


issue.status = 'returned';
issue.returnDate = new Date();
await issue.save();


const book = await Book.findById(issue.book);
book.copiesAvailable += 1;
await book.save();


res.json(issue);
} catch (err) {
res.status(500).json({ error: err.message });
}
};


// Get issue history (optionally date range)
exports.getIssues = async (req, res) => {
const { from, to } = req.query; // optional
const filter = {};
if (from || to) filter.issueDate = {};
if (from) filter.issueDate.$gte = new Date(from);
if (to) filter.issueDate.$lte = new Date(to);


const issues = await Issue.find(filter).populate('book student').sort({ issueDate: -1 });
res.json(issues);
};