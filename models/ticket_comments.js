const mongooese = require('mongoose');
const ticketCommentSchema = new mongooese.Schema({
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
        required: true, 
        minlength: 1 
      }
    }, { timestamps: true });
    
const TicketComment = mongooese.model('TicketComment', ticketCommentSchema);
module.exports = TicketComment;