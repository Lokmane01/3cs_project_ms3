const mongoose = require('mongoose');
const Timetable = require('../models/timetable');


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
    n = await timetable.countSimilar();
    if(n == 0){
        timetable.save();
        res.json(timetable._id);
    }else
        res.json({Dupl: true,number:n});
}
exports.getAll = async(req, res, next)=>{
    data = await Timetable.find({});
    res.send(data);
}
exports.getTimetableByGroup = async(req, res, next)=>{
    data = await Timetable.find({'group_id':req.params.id});
    res.send(data);
}
exports.getTimetableByTeacher = async(req, res, next)=>{
    data = await Timetable.find({'teacher_id':req.params.id});
    res.send(data);
}
exports.getTimetableByCourse = async(req, res, next)=>{
    data = await Timetable.find({'course_id':req.params.id});
    res.send(data);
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
            n = await timetable.countSimilar();
            if(n == 0){
                timetable.save();
                res.json(timetable._id);
            }else
                res.json({Dupl: true,number:n});
        }else{
            res.json({"error":true});
        }
    }else{
        res.json({"error":true,"valid_id":false});
    }
}
exports.delete = async(req, res, next)=>{
    if(mongoose.Types.ObjectId.isValid(req.params.id)){
        timetable = await Timetable.findById(req.params.id);
        if(timetable){
            await timetable.deleteOne();
            res.json({"delete":timetable._id});
        }else{
            res.json({"error":true});
        }
    }else{
        res.json({"error":true,"valid_id":false});
    }
}
