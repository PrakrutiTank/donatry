const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const registerUser = async (req,res) =>{
    try {
        const { name,email,password } =req.body;

        const existingUser = await User.findOne({ email});
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });

        await newUser.save();

        const token = jwt.sign(
            { userId: newUser._id, role: newUser.role },
            process.env.JWT_SECRET,
            { expiresIn: '2d' }
        );

        res.status(201).json({
        message: 'User registered successfully',
        token
        });
    }
     catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
     }
}

const loginUser = async (req,res) =>{
    try{
        const { email,password } =req.body;
        const existingUser = await User.findOne({ email});
        if (!existingUser) {
          return res.status(400).json({ message: 'User not found' });
        }

        const isMatch = await bcrypt.compare(password, existingUser.password);
            if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
            }

            const token = jwt.sign(
            { userId: existingUser._id, role: existingUser.role },
              process.env.JWT_SECRET,
            { expiresIn: '2d' }
            );

            res.status(200).json({
            message: 'Login successful',
            token,
            name: existingUser.name
            });


    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
     }
    
}

module.exports = { registerUser, loginUser };