const mongoose = require('mongoose');
const { Schema } = mongoose;

const absenceSchema = new Schema(
    {
        timetable_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'timetable',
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
        methods: {
            async countSimilar(){
                return await  mongoose.model('absence').count({
                    $and:[
                        {
                            timetable_id:this.timetable_id
                        },
                        {
                            student_id:this.student_id
                        },
                        {
                            date:this.date
                        }
                    ]
                });
            }
            
        }
    }
);
const absence = mongoose.model('absence',absenceSchema);
module.exports = absence;