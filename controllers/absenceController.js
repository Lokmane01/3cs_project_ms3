const mongoose = require('mongoose');
const Absence = require('../models/absence');
const Timetable = require('../models/session');

exports.create = async(req, res, next)=>{
    const absence = new Absence(req.body);
    try{
        e = absence.validateSync();
        if(e){
            res.json(e);
            return;
        }
    }catch{
    }
    n = await absence.countSimilar();
    if(n == 0){
        absence.save();
        res.json(absence._id);
    }else
        res.json({Dupl: true});
}
exports.createMulti = async(req, res, next)=>{
    let nb = 0;
    absences = req.body
    for(i in absences){
        let absence = new Absence(absences[i]);
        try{
            e = absence.validateSync();
            if(e){
                continue;
            }
        }catch{
        }
        n = await absence.countSimilar();
        if(n == 0){
            nb += 1;
            await absence.save();
        }
    }
    res.json({"nb":nb});
}
exports.getAbsencesByStudent = async(req, res, next)=>{
    data = await Absence.find({'student_id':req.params.id});
    res.send(data);
}
exports.getAbsencesBySession = async(req, res, next)=>{
    if(mongoose.Types.ObjectId.isValid(req.params.id)){
        data = await Absence.find({'session_id':req.params.id})
        res.send(data);
    }else
        res.json({"e":true})
}
exports.getAbsencesBySessionAndDate = async(req, res, next)=>{
    if(mongoose.Types.ObjectId.isValid(req.params.id)){
        data = await Absence.find({'session_id':req.params.id,'date':req.params.date})
        res.send(data);
    }else
        res.json({"e":true})
}
exports.getAbsencesByGroup = async(req, res, next)=>{
    data = await Timetable.aggregate()
        .project({'group_id':1})
        .match({'group_id':req.params.id})
        .lookup({from: 'absences', localField: '_id', foreignField: 'session_id', as: 'absences'});
    res.send(data);
}
exports.update = async(req, res, next)=>{
    if(mongoose.Types.ObjectId.isValid(req.params.id)){
        absence = await Absence.findById(req.params.id);
        if(absence){
            absence.session_id = req.body.session_id;
            absence.student_id = req.body.student_id;
            absence.status = req.body.status;
            absence.date = req.body.date;
            try{
                e = await absence.validate();
                if(e){
                    res.json(e);
                    return;
                } 
            }catch{
            }
            n = await absence.countSimilar();
            if(n == 0){
                await absence.save();
                res.json(absence._id);
            }else
                res.json({Dupl: true});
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