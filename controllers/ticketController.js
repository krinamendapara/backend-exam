const Ticket = require("../models/ticket");
const Comment = require("../models/Comment");
const ActivityLog = require("../models/ActivityLog");

exports.createTicket = async (req, res) => {
  try {
    const { title, description, priority } = req.body;
    const ticket = await Ticket.create({
      title, description, priority,
      created_by: req.user
    });
    res.status(201).json({ status: true, data: ticket });
  } catch (error) {
    res.status(400).json({ status: false, error: error.message });
  }
};

exports.getTickets = async (req, res) => {
  try {
    let query = {};
    if (req.userRole === 'USER') query = { created_by: req.user };
    const tickets = await Ticket.find(query)
      .populate("created_by", "name email")
      .populate("assigned_to", "name email");
    res.json({ status: true, data: tickets });
  } catch (error) {
    res.status(500).json({ status: false, error: error.message });
  }
};

exports.assignTicket = async (req, res) => {
  try {
    const { assigned_to } = req.body;
    const ticket = await Ticket.findByIdAndUpdate(
      req.params.id,
      { assigned_to, status: "IN_PROGRESS" },
      { new: true }
    );
    
    if (!ticket) return res.status(404).json({ status: false, message: "Ticket not found" });

    await ActivityLog.create({
      ticket_id: req.params.id,
      action: `Ticket assigned to ${assigned_to}`,
      performed_by: req.user
    });

    res.json({ status: true, data: ticket });
  } catch (error) {
    res.status(400).json({ status: false, error: error.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const ticket = await Ticket.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!ticket) return res.status(404).json({ status: false, message: "Ticket not found" });

    await ActivityLog.create({
      ticket_id: req.params.id,
      action: `Status updated to ${status}`,
      performed_by: req.user
    });

    res.status(200).json({ status: true, data: ticket });
  } catch (error) {
    res.status(400).json({ status: false, error: error.message });
  }
};

exports.addComment = async (req, res) => {
  try {
    const { comment_text } = req.body;
    const comment = await Comment.create({
      ticket_id: req.params.id,
      user_id: req.user,
      comment_text
    });
    res.status(201).json({ status: true, data: comment });
  } catch (error) {
    res.status(400).json({ status: false, error: error.message });
  }
};

exports.getTicketComments = async (req, res) => {
  try {
    const comments = await Comment.find({ ticket_id: req.params.id }).populate("user_id", "name");
    res.json({ status: true, data: comments });
  } catch (error) {
    res.status(500).json({ status: false, error: error.message });
  }
};

exports.deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findByIdAndDelete(req.params.commentId);
    if (!comment) return res.status(404).json({ status: false, message: "Comment not found" });
    res.json({ status: true, message: "Comment deleted successfully" });
  } catch (error) {
    res.status(500).json({ status: false, error: error.message });
  }
};

exports.deleteTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findByIdAndDelete(req.params.id);
    if (!ticket) return res.status(404).json({ status: false, message: "Ticket not found" });
    res.json({ status: true, message: "Ticket deleted successfully" });
  } catch (error) {
    res.status(500).json({ status: false, error: error.message });
  }
};
exports.getActivityLogs = async (req, res) => {
  try {
    const logs = await ActivityLog.find({ ticket_id: req.params.id })
      .populate("performed_by", "name role")
      .sort({ createdAt: -1 });
    res.json({ status: true, data: logs });
  } catch (error) {
    res.status(500).json({ status: false, error: error.message });
  }
};