const mongoose = require('mongoose');
const Event = require('../models/event');
const event = require('../models/event');

exports.getAll = async function(req, res, next){
    event1s = await Event.find({});
    res.send(event1s);
}
exports.getEventsByYear = async function(req, res, next){
    event1s = await Event.find({years:req.params.id});
    res.send(event1s);
}
exports.create = async function(req, res, next){
    event1 = new Event(req.body);
    try{
        e = event1.validateSync();
        if(e){
            res.json(e);
            return;
        }
    }catch{
    }
    n = 0;//await event1.countSimilar();
    if(n == 0){
        event1.save();
        res.json(event1._id);
    }else
        res.json({Dupl: true});
}
exports.update = async function(req, res, next){
    if(mongoose.Types.ObjectId.isValid(req.params.id)){
        event1 = await Event.findById(req.params.id);
        if(event1){
            event1.title = req.body.title;
            event1.description = req.body.description;
            //to do image
            event1.image_name = req.body.image_name;
            event1.years = req.body.years;
            event1.date = req.body.date;
            event1.start_time = req.body.start_time;
            event1.end_time = req.body.end_time;
            try{
                e = event1.validateSync();
                if(e){
                    res.json(e);
                    return;
                }
            }catch{
            }
            n = 0;//await event1.countSimilar();
            if(n == 0){
                await event1.save();
                res.json(event1._id);
            }else
                res.json({Dupl: true});
        }else
            res.json({"error":true});
    }else
        res.json({"error":true,"valid_id":false});
}
exports.delete = async function(req, res, next){
    if(mongoose.Types.ObjectId.isValid(req.params.id)){
        event1 = await Event.findById(req.params.id);
        if(event1){
            await event1.deleteOne();
            res.json(event1._id);
        }else
            res.json({"error":true});
    }else
        res.json({"error":true,"valid_id":false});
}