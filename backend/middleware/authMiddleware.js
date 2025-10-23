// backend/middleware/authMiddleware.js
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// ✅ Protect routes (JWT validation)
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select("-password");
      if (!req.user) {
        return res.status(401).json({ error: "User not found" });
      }
      next();
    } catch (err) {
      console.error("Auth error:", err.message);
      return res.status(401).json({ error: "Not authorized, token failed" });
    }
  } else {
    return res.status(401).json({ error: "No token, authorization denied" });
  }
};

// ✅ Allow only Clients to post, edit, or delete gigs
const clientOnly = (req, res, next) => {
  if (req.user && req.user.role === "client") {
    next();
  } else {
    res.status(403).json({ error: "Access denied. Only clients can post gigs." });
  }
};

// ✅ Allow only Freelancers (for other endpoints later)
const freelancerOnly = (req, res, next) => {
  if (req.user && req.user.role === "freelancer") {
    next();
  } else {
    res.status(403).json({ error: "Access denied. Only freelancers can perform this action." });
  }
};

module.exports = { protect, clientOnly, freelancerOnly };
