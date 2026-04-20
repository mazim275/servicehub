import asyncHandler from "express-async-handler";
import bcrypt from "bcryptjs";
import User from "../models/user.js";
import generateToken from "../utils/generateToken.js";

export const Register = asyncHandler(async (req, res) => {
    const { name, email, phone, password, role } = req.body;

    if (!name || !email || !password) {
        res.status(400);
        throw new Error("name, email and password are required");
    }

    const userExist = await User.findOne({ email });
    if (userExist) {
        res.status(400);
        throw new Error("User already exists");
    }

    const hashed = await bcrypt.hash(password, 10);

    const newUser = await User.create({
        name,
        email,
        phone,
        password: hashed,
        role,
    });

    res.status(201).json({
        message: "User created",
        user: {
            id: newUser._id,
            name: newUser.name,
            email: newUser.email,
            role: newUser.role,
        },
        token: generateToken(newUser._id),
    });
});

export const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        res.status(400);
        throw new Error("email and password are required");
    }

    const existUser = await User.findOne({ email });
    if (!existUser) {
        res.status(401);
        throw new Error("invalid credentials");
    }

    const match = await bcrypt.compare(password, existUser.password);
    if (!match) {
        res.status(401);
        throw new Error("invalid credentials");
    }

    res.json({
        message: "login successful",
        user: {
            id: existUser._id,
            name: existUser.name,
            email: existUser.email,
            role: existUser.role,
        },
        token: generateToken(existUser._id),
    });
});

