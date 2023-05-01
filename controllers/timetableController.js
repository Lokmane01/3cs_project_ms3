const Timetable = require('../models/timetable');
const mongoose = require('mongoose');


exports.create = async function(req, res, next) {
    const timetable = new Timetable(req.body);
    try{
        e = timetable.validateSync();
    }catch{
    }
    if(e){
        res.json(e);
        return;
    }
    n = await timetable.findSimilar();
    if(n == 0){
        timetable.save();
        res.json(timetable._id);
    }else
        res.json({Dupl: true,number:n});
}
exports.getAll = async(req, res, next)=>{
    data = await Timetable.find({});
    await res.send(data);
}
exports.getTimetablesByGroup = async(req, res, next)=>{
    data = await Timetable.find({'group_id':req.params.id});
    await res.send(data);
}
exports.getTimetablesByTeacher = async(req, res, next)=>{
    data = await Timetable.find({'teacher_id':req.params.id});
    await res.send(data);
}
exports.getTimetablesByCourse = async(req, res, next)=>{
    data = await Timetable.find({'course_id':req.params.id});
    await res.send(data);
}
exports.update = async(req, res, next)=>{
    if(mongoose.Types.ObjectId.isValid(req.params.id)){
        timetable = await Timetable.findById(req.params.id);
        if(timetable){
            timetable = new Timetable(req.body);
            try{
                e = timetable.validateSync();
            }catch{
            }
            if(e){
                res.json(e);
                return;
            }
            n = await timetable.findSimilar();
            if(n == 0){
                timetable.save();
                res.json(timetable._id);
            }else
                res.json({Dupl: true,number:n});
        }else{
            res.json({"error":true});
        }
    }else{
        res.json({"error":true,"valid_id":mongoose.Types.ObjectId.isValid(req.params.id)});
    }
}
exports.delete = async(req, res, next)=>{
    if(mongoose.Types.ObjectId.isValid(req.params.id)){
        timetable = await Timetable.findById(req.params.id);
        if(timetable){
            timetable.deleteOne();
            res.json({"delete":timetable._id});
        }else{
            res.json({"error":true});
        }
    }else{
        res.json({"error":true,"valid_id":mongoose.Types.ObjectId.isValid(req.params.id)});
    }
}
