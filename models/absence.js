const mongoose = require('mongoose');
const { Schema } = mongoose;

const absenceSchema = new Schema(
    {
        timetable_id: {
            type: String, 
            required: [true]
        }, 
        student_id: {
            type: String, 
            required: [true]
        }, 
        status: {
            type: Number, 
            required: [true]
        }, 
        date: {
            type: Date, 
            required: [true]
        }, 
    },
    {
        versionKey:false,
    }
);
const absence = mongoose.model('absence',absenceSchema);
module.exports = absence;