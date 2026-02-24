const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded.id; 
      req.userRole = decoded.role; 
      next();
    } catch (error) {
      return res.status(401).json({ status: false, message: "Token invalid" });
    }
  }
  if (!token) {
    return res.status(401).json({ status: false, message: "No token, authorization denied" });
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.userRole)) {
      return res.status(403).json({ 
        status: false, 
        message: `Forbidden: Role '${req.userRole}' does not have permission` 
      }); 
    }
    next();
  };
};

module.exports = { protect, authorize };