const jwt = require("jsonwebtoken");
module.exports = (...allowedRoles) => {
  return (req, res, next) => {
    const token = req.cookies.access_token;
    if (!token) {
      return res.status(401).render("auth/denied", { TitlePage: "Access Denied", errors: ["No token provided."] });
    }
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      if (!allowedRoles.includes(decoded.role)) {
        return res.status(403).render("auth/denied", { TitlePage: "Access Denied", errors: ["Unauthorized access."] });
      }
      req.user = decoded;
      next();
    } catch (err) {
      return res.status(403).render("auth/denied", { TitlePage: "Access Denied", errors: ["Invalid or expired token."] });
    }
  };
};
