const bcrypt = require('bcryptjs');
const prisma = require('../config/prisma');
const generateToken = require('../utils/generateToken');

const registerUser = async (userData) => {
    const { name, email, password } = userData;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
        where: { email },
    });

    if (existingUser) {
        throw new Error('User already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword,
        },
    });

    return user;
};

const loginUser = async (userData) => {
    const { email, password } = userData;

    // Find user by email
    const user = await prisma.user.findUnique({
        where: { email },
    });

    // Check user exists
    if (!user) {
        throw new Error('Invalid credentials');
    }

    // Compare password
    const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    );

    // Check password
    if (!isPasswordValid) {
        throw new Error('Invalid credentials');
    }

    // Generate token
    const token = generateToken(user.id);

    return {
        message: 'Login successful',
        token,
        user,
    };
};

const getProfile = async (userId) => {
    const user = await prisma.user.findUnique({
        where: {
            id: userId,
        },
    });

    return user;
};

module.exports = {
    registerUser,
    loginUser,
    getProfile,
};