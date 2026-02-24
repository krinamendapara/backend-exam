const mongoose = require('mongoose');
const roleSchema = new mongoose.Schema({
    id:{
        type: Number,
        required: true,
        autoIncrement: true,
        primaryKey: true
    },
    name:{
        type: String,
        required: true,
        enum:["MANAGER", "SUPPORT", "USER"],
        unique: true
    }
});
const Role = mongoose.model('Role', roleSchema);
module.exports = Role;