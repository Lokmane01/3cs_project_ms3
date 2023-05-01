const Timetable = require('../models/timetable');

exports.getAll = async(req, res, next)=>{
    data = await Timetable.find({});
    await res.send(data);
}
exports.add = async function(req, res, next) {
    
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
}