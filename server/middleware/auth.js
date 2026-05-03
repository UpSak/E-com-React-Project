function isAuth(req, res, next){
  if(!req.session.user){
    return res.status(401).json({ message: " Not logged in" });
  }
  next();
}

function isOwner(req,res, next){
  if(!req.session.user || req.session.user.role !== "owner"){
    return res.status(403).json({ message: "Access denied"});
  }
  next();
}

module.exports = { isAuth, isOwner };