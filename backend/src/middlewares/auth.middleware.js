// import jwt from "jsonwebtoken";
// const JWT_SECRET = "secret_ujikom123";

// export const verifyToken = (req, res, next) => {
//     const authHeader = req.headers["authorization"];
//     if (!authHeader) return res.status(401).json({ error: "Token tidak ditemukan" });

//     const token = authHeader.split(" ")[1]; // Bearer <token>
//     if (!token) return res.status(401).json({ error: "Token kosong" });

//     try {
//         const decoded = jwt.verify(token, JWT_SECRET);
//         req.user = decoded;
//         next();
//     } catch (err) {
//         res.status(403).json({ error: "Token tidak valid / expired" });
//     }
// };


// import jwt from "jsonwebtoken";
// const JWT_SECRET = "ujikom_secret";

// export const verifyToken = (req, res, next) => {
//   const authHeader = req.headers.authorization;
//   if (!authHeader)
//     return res.status(401).json({ message: "Token tidak ada" });

//   const token = authHeader.split(" ")[1];

//   try {
//     const decoded = jwt.verify(token, JWT_SECRET);
//     req.user = decoded;
//     next();
//   } catch {
//     res.status(403).json({ message: "Token tidak valid" });
//   }
// };

// export const adminOnly = (req, res, next) => {
//   if (req.user.role !== "admin")
//     return res.status(403).json({ message: "Akses admin saja" });
//   next();
// };

import jwt from "jsonwebtoken";
const SECRET_KEY = "ini_rahasia";

export const verifyToken = (roles = []) => (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ msg: "No token provided" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    if (roles.length && !roles.includes(decoded.role)) {
      return res.status(403).json({ msg: "Forbidden" });
    }
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ msg: "Invalid token" });
  }
};

