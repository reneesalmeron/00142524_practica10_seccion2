import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import bodyParser from "body-parser";
import cors from "cors";

const app = express();
const PORT = 5000;
const JWT_SECRET = "your_jwt_secret";

app.use(bodyParser.json());
app.use(cors());

// Usuario de prueba (password: 123456)
const users = [
  {
    id: 1,
    email: "test@test.com",
    password: "$2b$10$Boh08.TgVB8/gPf1D7Eaau0iWgm9Rn6GA2Q806LB/IcbPntAkpuFy"
  }
];

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader)
    return res.status(401).json({ message: "Unauthorized" });

  const token = authHeader.split(" ")[1];

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    req.user = user;
    next();
  });
};

app.post("/signin", async (req, res) => {
  const { email, password } = req.body;

  console.log("EMAIL:", email);
  console.log("PASSWORD:", password);

  const user = users.find((u) => u.email === email);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  try {
    const isValid = await bcrypt.compare(password, user.password);
    console.log("COMPARE RESULT:", isValid);

    if (!isValid) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: "1h" });
    return res.status(200).json({ token });

  } catch (err) {
    console.error("ERROR EN COMPARE:", err);
    return res.status(500).json({ message: "Error interno" });
  }
});

app.get("/protected", verifyToken, (req, res) => {
  return res.status(200).json({
    message: "Protected data accessed",
    user: req.user
  });
});

app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
