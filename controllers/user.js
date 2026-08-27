const User = require('../models/user');
const {v4: uuidv4} = require('uuid');
const { setUser} = require('../service/auth');

async function handleUserSignup(req, res) {
    const {name, email, password} = req.body;
    if(!name || !email || !password) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    await User.create({ name, email, password });
    return res.redirect('/'); // Redirect to login page after successful signup
}

async function handleUserLogin(req, res) {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
        return res.render('login', { error: 'Invalid credentials' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
        return res.render('login', { error: 'Invalid credentials' });
    }

    
    const token = setUser(user);
    res.cookie('uid', token);
    return res.redirect('/'); // Redirect to a dashboard or home page after successful login
}

module.exports = {
    handleUserLogin,
    handleUserSignup
};
