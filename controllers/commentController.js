const Comment = require("../models/comment");
const Ticket = require("../models/ticket");

exports.addComment = async (req, res) => {
  try {
    const { comment_text } = req.body;
    const { id: ticket_id } = req.params;

    // 1. Check karo ke Ticket exist kare che ke nahi
    const ticketExists = await Ticket.findById(ticket_id);
    if (!ticketExists) {
      return res.status(404).json({ status: false, message: "Ticket not found" });
    }

   
    const comment = await Comment.create({
      ticket_id,
      user_id: req.user,
      comment_text
    });

    res.status(201).json({ status: true, message: "Comment added", data: comment });
  } catch (error) {
    res.status(400).json({ status: false, error: error.message });
  }
};

exports.getTicketComments = async (req, res) => {
  try {
    const comments = await Comment.find({ ticket_id: req.params.id })
      .populate("user_id", "name role") 
      .sort({ createdAt: 1 }); 

    res.status(200).json({ status: true, data: comments });
  } catch (error) {
    res.status(500).json({ status: false, error: error.message });
  }
};

exports.deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findByIdAndDelete(req.params.commentId);
    if (!comment) {
      return res.status(404).json({ status: false, message: "Comment not found" });
    }
    res.status(200).json({ status: true, message: "Comment deleted" });
  } catch (error) {
    res.status(500).json({ status: false, error: error.message });
  }
};