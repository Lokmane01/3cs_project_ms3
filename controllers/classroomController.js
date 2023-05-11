const mongoose = require('mongoose');
const Classroom = require('../models/classroom');
const classroom = require('../models/classroom');
const { body } = require('express-validator');

exports.getAll = async function(req, res, next){
    classrooms = await Classroom.find({});
    res.send(classrooms);
}
exports.create = async function(req, res, next){
    classroom = new Classroom(req.body);
    try{
        e = classroom.validateSync();
    }catch{
    }
    if(e){
        res.json(e);
        return;
    }
    n = await classroom.countSimilar();
    if(n == 0){
        classroom.save();
        res.json(classroom._id);
    }else
        res.json({Dupl: true});
}
exports.update = async function(req, res, next){
    if(mongoose.Types.ObjectId.isValid(req.params.id)){
        classroom = Classroom.findById(req.params.id);
        classroom.name = body.name;
        try{
            e = classroom.validateSync();
        }catch{
        }
        if(e){
            res.json(e);
            return;
        }
        n = await classroom.countSimilar();
        if(n == 0){
            await classroom.save();
            res.json(classroom._id);
        }else
            res.json({Dupl: true});
    }else
        res.json({"error":true,"valid_id":false});
}
exports.delete = async function(req, res, next){
    if(mongoose.Types.ObjectId.isValid(req.params.id)){
        classroom = Classroom.findById(req.params.id);
        classroom.name = body.name;
        try{
            e = classroom.validateSync();
        }catch{
        }
        if(e){
            res.json(e);
            return;
        }
        await classroom.deleteOne();
        res.json(classroom._id);
    }else
        res.json({"error":true,"valid_id":false});
}