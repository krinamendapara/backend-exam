const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middleware/authMiddleware");

const { 
  createTicket, 
  getTickets, 
  assignTicket, 
  updateStatus, 
  addComment, 
  getTicketComments,
  deleteComment // <--- Aa add karvu jaruri che
} = require("../controllers/ticketController");
const { getActivityLogs } = require("../controllers/ticketController");

router.post("/", protect, authorize("USER", "MANAGER"), createTicket);
router.get("/", protect, authorize("USER", "SUPPORT", "MANAGER"), getTickets);
router.patch("/:id/assign", protect, authorize("MANAGER"), assignTicket);
router.patch("/:id/status", protect, authorize("SUPPORT", "MANAGER"), updateStatus);

router.post("/:id/comments", protect, authorize("USER", "SUPPORT", "MANAGER"), addComment);
router.get("/:id/comments", protect, authorize("USER", "SUPPORT", "MANAGER"), getTicketComments);
router.delete("/comments/:commentId", protect, authorize("MANAGER"), deleteComment);


router.get("/:id/logs", protect, authorize("MANAGER", "SUPPORT"), getActivityLogs);

module.exports = router;