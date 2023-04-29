const mongoose = require('mongoose');
const { Schema } = mongoose;

const timetableSchema = new Schema({
    //_id: mongoose.ObjectId, 
    group_id: {
        type: String, 
        required: [true]
    },
    course_id: {
        type: String, 
        required: [true]
    },
    teacher_id: {
        type: String, 
        required: [true]
    },
    day: {
        type: Number, 
        enum: [1,2,3,4,5,6,7],
        required: [true]
    },
    start_time: {
        type: String, 
        required: [true]
    },
    end_time: {
        type: String, 
        required: [true]
    }
    },{
        versionKey:false
    }
);

const timetable = mongoose.model("timetable", timetableSchema);

module.exports = timetable;
