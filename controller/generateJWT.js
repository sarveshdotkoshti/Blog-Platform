const jwt = require('jsonwebtoken');
const User = require("../model/user.js");

async function generateJWT (req, res) {
    const { identifier, password } = req.body;
    try {
        // Find user by email
        console.log(req.body);
        const user = await User.findOne({
            $or: [{ email: identifier }, { username: identifier }]
        });

        if (!user) return res.status(404).send('User not found');

        if(user.password!=password ) res.status(500).send('invalid password');

        // Generate JWT
        const token = jwt.sign({ _id: user._id, email: user.email, username: user.username }, 'yourSecretKey');

        // Set the JWT in an HTTP only cookie
        res.cookie('token', token);

        return res.status(200).json({ message: 'Login successful' });

    } catch (error) {
        res.status(500).send('Server error');
    }
}

module.exports = {generateJWT};