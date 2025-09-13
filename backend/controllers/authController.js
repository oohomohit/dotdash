import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Advisor from "../models/Advisor.js";

export const registerAdvisor = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const advisorExists = await Advisor.findOne({ email });
    if (advisorExists) return res.status(400).json({ message: "Advisor already exists" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newAdvisor = await Advisor.create({ name, email, password: hashedPassword });

    res.status(201).json({
      _id: newAdvisor._id,
      name: newAdvisor.name,
      email: newAdvisor.email,
      token: generateToken(newAdvisor._id)
    });
  } catch (err) {
    res.status(500).json({ message: "Error registering advisor" });
  }
};

export const loginAdvisor = async (req, res) => {
  try {
    const { email, password } = req.body;

    const advisor = await Advisor.findOne({ email });
    if (!advisor) return res.status(400).json({ message: "Invalid email credentials" });

    const isMatch = await bcrypt.compare(password, advisor.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password credentials" });

    res.json({
      _id: advisor._id,
      name: advisor.name,
      email: advisor.email,
      token: generateToken(advisor._id)
    });
  } catch (err) {
    res.status(500).json({ message: "Error logging in" });
  }
};

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1h" });
};
