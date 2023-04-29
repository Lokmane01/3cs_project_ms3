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
router.post('/', async function(req, res, next) {
    
    const t1 = new timetable(req.body);
    try{
        e = t1.validateSync();
    }catch{

    }
    if(e){
        res.json(e);
        return;
    }
    n = await t1.findSimilar();
    if(n == 0){
        t1.save();
        res.json(t1._id);
    }else
        res.json({Dupl: true,number:n});
});

module.exports = router;
