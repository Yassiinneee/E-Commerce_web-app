import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { connectDB, getDbStatus } from "./server/db.js";
import { UserModel, ProductModel, OrderModel } from "./server/models.js";
import { INITIAL_PRODUCTS } from "./server/seedData.js";

const JWT_SECRET = process.env.JWT_SECRET || "aura_super_secure_jwt_secret_key_2026";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Connect to MongoDB
  await connectDB();

  // Seed initial products if DB is connected and empty
  try {
    if (getDbStatus()) {
      const count = await ProductModel.countDocuments();
      if (count === 0) {
        await ProductModel.insertMany(INITIAL_PRODUCTS);
        console.log("Seeded initial products into MongoDB.");
      }
    }
  } catch (err) {
    console.error("Error seeding products into MongoDB:", err);
  }

  // --- Auth Middleware ---
  const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Access token required' });

    jwt.verify(token, JWT_SECRET, (err, user) => {
      if (err) return res.status(403).json({ error: 'Invalid or expired token' });
      req.user = user;
      next();
    });
  };

  // --- Auth Routes ---
  app.post("/api/auth/register", async (req, res) => {
    try {
      const { name, email, password } = req.body;
      if (!name || !email || !password) {
        return res.status(400).json({ error: "All fields are required" });
      }

      if (getDbStatus()) {
        const existing = await UserModel.findOne({ email });
        if (existing) {
          return res.status(400).json({ error: "Email already registered" });
        }
        const passwordHash = await bcrypt.hash(password, 10);
        const newUser = await UserModel.create({ name, email, passwordHash });
        const token = jwt.sign({ userId: newUser._id, email: newUser.email, name: newUser.name }, JWT_SECRET, { expiresIn: '7d' });
        return res.json({ token, user: { name: newUser.name, email: newUser.email } });
      } else {
        const passwordHash = await bcrypt.hash(password, 10);
        const token = jwt.sign({ userId: 'demo-user-id', email, name }, JWT_SECRET, { expiresIn: '7d' });
        return res.json({ token, user: { name, email } });
      }
    } catch (error) {
      console.error("Register error:", error);
      res.status(500).json({ error: error.message || "Registration failed" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ error: "Email and password required" });
      }

      if (getDbStatus()) {
        const user = await UserModel.findOne({ email });
        if (!user) {
          return res.status(400).json({ error: "Invalid email or password" });
        }
        const validPassword = await bcrypt.compare(password, user.passwordHash);
        if (!validPassword) {
          return res.status(400).json({ error: "Invalid email or password" });
        }
        const token = jwt.sign({ userId: user._id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
        return res.json({ token, user: { name: user.name, email: user.email } });
      } else {
        const token = jwt.sign({ userId: 'demo-user-id', email, name: 'Valued Customer' }, JWT_SECRET, { expiresIn: '7d' });
        return res.json({ token, user: { name: 'Valued Customer', email } });
      }
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ error: error.message || "Login failed" });
    }
  });

  app.get("/api/auth/me", authenticateToken, async (req, res) => {
    res.json({ user: req.user });
  });

  // --- Products API ---
  app.get("/api/products", async (req, res) => {
    try {
      if (getDbStatus()) {
        const products = await ProductModel.find({});
        if (products.length > 0) {
          const mapped = products.map((p) => ({
            id: p.productId || p._id.toString(),
            name: p.name,
            category: p.category,
            price: p.price,
            originalPrice: p.originalPrice,
            rating: p.rating,
            reviewCount: p.reviewCount,
            image: p.image,
            secondaryImage: p.secondaryImage,
            description: p.description,
            features: p.features,
            colors: p.colors,
            sizes: p.sizes,
            inStock: p.inStock,
            isNew: p.isNewItem,
            isBestSeller: p.isBestSeller,
            reviews: p.reviews,
          }));
          return res.json(mapped);
        }
      }
      res.json(INITIAL_PRODUCTS.map((p) => ({ ...p, id: p.productId })));
    } catch (error) {
      console.error("Get products error:", error);
      res.json(INITIAL_PRODUCTS.map((p) => ({ ...p, id: p.productId })));
    }
  });

  // --- Orders API ---
  const memoryOrders = [];

  app.get("/api/orders", async (req, res) => {
    try {
      const email = req.query.email;
      if (getDbStatus()) {
        const query = email ? { userEmail: email } : {};
        const orders = await OrderModel.find(query).sort({ _id: -1 });
        return res.json(orders);
      }
      res.json(memoryOrders);
    } catch (error) {
      console.error("Get orders error:", error);
      res.json(memoryOrders);
    }
  });

  app.post("/api/orders", async (req, res) => {
    try {
      const orderData = req.body;
      if (getDbStatus()) {
        const newOrder = await OrderModel.create(orderData);
        return res.json(newOrder);
      } else {
        memoryOrders.unshift(orderData);
        return res.json(orderData);
      }
    } catch (error) {
      console.error("Create order error:", error);
      res.status(500).json({ error: error.message || "Failed to create order" });
    }
  });

  // --- Gemini AI Chat API ---
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY || "",
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  app.post("/api/ai/chat", async (req, res) => {
    try {
      const { message, contextProducts } = req.body;
      
      const systemInstruction = `You are Aura AI, an expert, friendly, and stylish shopping concierge for Aura & Co. Boutique. 
      You help customers find products from our catalog, offer personalized styling tips, answer questions about materials and shipping, and recommend items based on their preferences.
      Here is our current product catalog summary:
      ${JSON.stringify(contextProducts || [])}
      Be concise, helpful, warm, and sophisticated. Keep responses under 3 paragraphs.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: message,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ reply: response.text || "I'm here to help you find the perfect piece for your home or wardrobe!" });
    } catch (error) {
      console.error("AI Chat Error:", error);
      res.status(500).json({ error: error.message || "Failed to communicate with AI assistant" });
    }
  });

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", mongoConnected: getDbStatus() });
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
