const mongoose = require('mongoose');
const Absence = require('../models/absence');

exports.create = async(req, res, next)=>{
    const absence = new Absence(req.body);
    try{
        e = absence.validateSync();
    }catch{
    }
    if(e){
        res.json(e);
        return;
    }
    absence.save();
    res.json(absence._id);
}
exports.getAbsencesByStudent = async(req, res, next)=>{
    data = await Absence.find({'student_id':req.params.id});
    res.send(data);
}
exports.getAbsencesByGroup = async(req, res, next)=>{
    res.send('To do');
}
exports.update = async(req, res, next)=>{
    if(mongoose.Types.ObjectId.isValid(req.params.id)){
        absence = await Absence.findById(req.params.id);
        if(absence){
            absence.timetable_id = req.body.timetable_id;
            absence.student_id = req.body.student_id;
            absence.status = req.body.status;
            absence.date = req.body.date;
            try{
                e = absence.validateSync();
            }catch{
            }
            if(e){
                res.json(e);
                return;
            }
            absence.save();
            res.json(absence._id);
        }else{
            res.json({"error":true});
        }
    }else{
        res.json({"error":true,"valid_id":false});
    }
}
exports.delete = async(req, res, next)=>{
    if(mongoose.Types.ObjectId.isValid(req.params.id)){
        const absence = await Absence.findById(req.params.id);
        if(absence){
            await absence.deleteOne();
            res.json({"delete":absence._id});
        }else{
            res.json({"error":true});
        }
    }
    else{
        res.json({"error":true,"valid_id":false});
    }
   
}