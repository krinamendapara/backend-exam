const mongoose = require("mongoose");

const activityLogSchema = new mongoose.Schema({
  ticket_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Ticket', required: true },
  action: { type: String, required: true }, // e.g., "Status changed to RESOLVED"
  performed_by: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

module.exports = mongoose.model("ActivityLog", activityLogSchema);