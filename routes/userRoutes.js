const express = require("express");
const router = express.Router();
const { 
  registerUser, 
  loginUser,
  getAllUsers, 
  updateUser, 
  deleteUser
} = require("../controllers/userController");

const { protect } = require("../middleware/authMiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/", protect, getAllUsers);             
router.put("/update/:id", protect, updateUser);   
router.delete("/delete/:id", protect, deleteUser);

router.get("/profile", protect, (req, res) => {
  res.json({
    message: "Protected route accessed",
    userId: req.user,
  });
});

module.exports = router;




// const express = require("express");
// const router = express.Router();
// const { registerUser, loginUser,
//   getAllUsers, 
//   updateUser, 
//   deleteUser
//  } = require("../controllers/userController");
// const protect = require("../middleware/authMiddleware");

// router.post("/register", registerUser);
// router.post("/login", loginUser);
// router.get("/", protect, getAllUsers);             
// router.put("/update/:id", protect, updateUser);   
// router.delete("/delete/:id", protect, deleteUser);

// router.get("/profile", protect, (req, res) => {
//   res.json({
//     message: "Protected route accessed",
//     userId: req.user,
//   });
// });

// module.exports = router;