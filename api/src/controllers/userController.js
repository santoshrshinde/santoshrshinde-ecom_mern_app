const User = require('../models/user');
const bcrypt = require('bcryptjs');
const generateToken = require('../utils/generateToken');

class UserController {
    // Register a new user
    async register(req, res) {
        try {
            const { name, email, password, mobile } = req.body;
            if (!name || !email || !password) {
                return res.status(400).json({ message: 'All fields are required' });
            }
            const existingUser = await User.findOne({ email });
            console.log('existingUser', existingUser);
            if (existingUser) {
                return res.status(400).json({ message: 'User already exists' });
            }
            const passwordHash = await bcrypt.hash(password, 10);
            const user = new User({
                name,
                email,
                passwordHash,
                address: {},
                mobile
                // Optionally add mobile if your schema supports it
            });
            await user.save();
            // const token = generateToken({ _id: user._id, email: user.email });
            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                // token
            });
        } catch (err) {
            console.log('ERRRROR', err);
            if(err && err.code === 11000){
                return res.status(400).json({ message: 'Email already registered' });

            }
            res.status(500).json({ message: err.message });
        }
    }

    // Login user
    async login(req, res) {
        try {
            const { email, password } = req.body;
            const user = await User.findOne({ email });
            if (!user) {
                return res.status(400).json({ message: 'Invalid credentials' });
            }
            const isMatch = await bcrypt.compare(password, user.passwordHash);
            if (!isMatch) {
                return res.status(400).json({ message: 'Invalid credentials' });
            }
            const token = generateToken({ _id: user._id, email: user.email });
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                token
            });
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    }

    // Get current user details
    async getUserDetails(req, res) {
        try {
            const user = await User.findById(req.user.id || req.user._id).select('-passwordHash');
            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }
            res.json(user);
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    }
}

module.exports = UserController;