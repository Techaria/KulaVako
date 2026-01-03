import { Request, Response } from "express";
import User, { IUser } from "../models/User";
import jwt from "jsonwebtoken";

// Signup
export const signup = async (req: Request, res: Response) => {
  try {
    console.log("Signup request body:", req.body);
    const { firstName, lastName, email, username, password } = req.body;
    
    // Validate required fields
    if (!firstName || !lastName || !email || !username || !password) {
      return res.status(400).json({ 
        message: "All fields are required",
        received: { firstName: !!firstName, lastName: !!lastName, email: !!email, username: !!username, password: !!password }
      });
    }
    
    const user: IUser = await User.create({ firstName, lastName, email, username, password });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET!, { expiresIn: "7d" });
    
    console.log("User created successfully:", { id: user._id, username: user.username });
    res.status(201).json({ 
      token, 
      user: { 
        id: user._id, 
        firstName: user.firstName, 
        lastName: user.lastName, 
        email: user.email, 
        username: user.username 
      } 
    });
  } catch (err: any) {
    console.error("Signup error:", err);
    
    // Handle duplicate key errors
    if (err.code === 11000) {
      const field = Object.keys(err.keyPattern)[0];
      const message = field === 'username' 
        ? 'Username already exists. Please choose a different username.'
        : field === 'email'
        ? 'Email already exists. Please use a different email.'
        : 'This account already exists.';
      return res.status(400).json({ message });
    }
    
    res.status(400).json({ message: err.message || "Signup failed" });
  }
};

// Login
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    console.log("Login attempt:", { email, passwordLength: password?.length });
    
    const user: IUser | null = await User.findOne({ email });
    if (!user) {
      console.log("User not found with email:", email);
      return res.status(401).json({ message: "Invalid credentials" });
    }

    console.log("User found:", { id: user._id, email: user.email, hasPassword: !!user.password });
    
    const isMatch = await user.matchPassword(password);
    console.log("Password match result:", isMatch);
    
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET!, { expiresIn: "7d" });
    console.log("User logged in successfully:", { id: user._id, email: user.email });
    res.json({ token, user: { id: user._id, firstName: user.firstName, lastName: user.lastName, email: user.email, username: user.username } });
  } catch (err: any) {
    console.error("Login error:", err);
    res.status(500).json({ message: err.message });
  }
};
