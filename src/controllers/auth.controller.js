import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
    try {
  const { username, email, password } = req.body;

  if (await prisma.user.findUnique({ where: { email } }))
    return res.status(400).json({ message: "Email already in use" });
  if(!username || !email || !password)
    return res.status(400).json({ message: "All fields are required" });
  if (!/\S+@\S+\.\S+/.test(email))
    return res.status(400).json({ message: "Invalid email format" });
  if (password.length < 6)
    return res
        .status(400)
        .json({ message: "Password must be at least 6 characters long" });
  const hashed = await bcrypt.hash(password, 10);
 const isAdmin = email.endsWith("@admin.com");
const role = isAdmin ? "ADMIN" : "USER";
const user = await prisma.user.create({
  data: { username, email, password: hashed , role },
  select: {
    id: true,
    username: true,
    email: true,
    createdAt: true,
    role: true,
  },
});

res.json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }

};

export const login = async (req, res) => {
    try {
  const { email, password } = req.body;
  if(!email || !password)
    return res.status(400).json({ message: "All fields are required" });
if (!/\S+@\S+\.\S+/.test(email))
    return res.status(400).json({ message: "Invalid email format" });
if (password.length < 6)
    return res
        .status(400)
        .json({ message: "Password must be at least 6 characters long" });

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.password)))
    return res.status(401).json({ message: "Invalid credentials" });

const token = jwt.sign(
  {
    id: user.id,
    role: user.role,
  },
  process.env.JWT_SECRET,
  { expiresIn: "7d" }
);
res.json({ token });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};
