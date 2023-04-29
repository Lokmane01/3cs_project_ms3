var express = require('express');
var router = express.Router();
const timetable = require('../models/timetable');

/* GET home page. */
const getAll = async()=>{
    await timetable.find({},function(e,d){
        return d;
    });
}
router.get('/', async function(req, res, next) {
    res.json(await timetable.find({}).exec());
});
router.post('/', function(req, res, next) {
    
    t1 = new timetable(req.body);
    try{
        e = t1.validateSync();
    }catch{

    }
    if(e){
        res.json(e);
        return;
    }
    t1.save();
    res.json(t1._id);
});

module.exports = router;
