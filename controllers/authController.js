const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');


exports.register = async (req, res) => {
const { username, password, role } = req.body;
try {
const exists = await User.findOne({ username });
if (exists) return res.status(400).json({ message: 'Username exists' });


const salt = await bcrypt.genSalt(10);
const passwordHash = await bcrypt.hash(password, salt);
const user = new User({ username, passwordHash, role });
await user.save();
res.json({ message: 'User registered' });
} catch (err) {
res.status(500).json({ error: err.message });
}
};


exports.login = async (req, res) => {
const { username, password } = req.body;
try {
const user = await User.findOne({ username });
if (!user) return res.status(400).json({ message: 'Invalid credentials' });


const isMatch = await bcrypt.compare(password, user.passwordHash);
if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });


const payload = { id: user._id, role: user.role };
const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.TOKEN_EXPIRY || '7d' });
res.json({ token, user: { username: user.username, role: user.role } });
} catch (err) {
res.status(500).json({ error: err.message });
}
};