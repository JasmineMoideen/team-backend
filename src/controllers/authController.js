const { registerUser, loginUser, getProfile } = require('../services/authService');

const register = async (req, res) => {
    try {
        const user = await registerUser(req.body);

        res.status(201).json({
            message: 'User registered successfully',
            user,
        });
    } catch (error) {
        res.status(400).json({
            error: error.message,
        });
    }
};



const login = async (req, res) => {
    try {
        const data = await loginUser(req.body);

        res.status(200).json(data);
    } catch (error) {
        res.status(400).json({
            error: error.message,
        });
    }
};

const profile = async (req, res) => {
    try {
        const user = await getProfile(req.user.id);

        res.status(200).json(user);
    } catch (error) {
        res.status(400).json({
            error: error.message,
        });
    }
};
module.exports = {
    register,
    login,
    profile,
};