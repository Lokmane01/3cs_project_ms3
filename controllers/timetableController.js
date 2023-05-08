const mongoose = require('mongoose');
const Session = require('../models/session');


exports.create = async function(req, res, next) {
    const session = new Session(req.body);
    try{
        e = session.validateSync();
    }catch{
    }
    if(e){
        res.json(e);
        return;
    }
    n = await session.countSimilar();
    if(n == 0){
        session.save();
        res.json(session._id);
    }else
        res.json({Dupl: true,number:n});
}
exports.getAll = async(req, res, next)=>{
    data = await Session.find({});
    res.send(data);
}
exports.getTimetableByGroup = async(req, res, next)=>{
    data = await Session.find({'group_id':req.params.id});
    res.send(data);
}
exports.getTimetableByTeacher = async(req, res, next)=>{
    data = await Session.find({'teacher_id':req.params.id});
    res.send(data);
}
exports.getTimetableByCourse = async(req, res, next)=>{
    data = await Session.find({'course_id':req.params.id});
    res.send(data);
}
exports.update = async(req, res, next)=>{
    if(mongoose.Types.ObjectId.isValid(req.params.id)){
        session = await Session.findById(req.params.id);
        if(session){
            session = new Session(req.body);
            try{
                e = session.validateSync();
            }catch{
            }
            if(e){
                res.json(e);
                return;
            }
            n = await session.countSimilar();
            if(n == 0){
                session.save();
                res.json(session._id);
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
        session = await Session.findById(req.params.id);
        if(session){
            await session.deleteOne();
            res.json({"delete":session._id});
        }else{
            res.json({"error":true});
        }
    }else{
        res.json({"error":true,"valid_id":false});
    }
}
