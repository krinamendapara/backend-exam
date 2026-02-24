const mongooese = require('mongoose');
const ticketStatusLogSchema= new mongooese.Schema({
     id:{
        type: Number,
        required: true,
        unique: true
    },
    ticket_id:{
        type: Number,
        required: true
    },
    old_status:{
        type: String,
        enum:["open", "in_progress", "closed"],
        required: true
    },
    new_status:{
        type: String,
        enum:["open", "in_progress", "closed"],
        required: true
    },
    changed_by:{
        type: Number,
        required: true
    },
    changed_at:{
        type: Date,
        default: Date.now
    }
});
const TicketStatusLog = mongooese.model('TicketStatusLog', ticketStatusLogSchema);
module.exports = TicketStatusLog;