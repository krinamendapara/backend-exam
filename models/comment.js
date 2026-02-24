const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  ticket_id: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Ticket', 
    required: true 
  },
  user_id: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  comment_text: { 
    type: String, 
    required: true 
  }
}, { timestamps: true });

module.exports = mongoose.model("Comment", commentSchema);