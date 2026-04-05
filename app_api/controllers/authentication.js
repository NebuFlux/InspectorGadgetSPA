const passport = require('passport');
const User = require('../models/user');
const validationResult = require('express-validator');

const register = async(req, res) => {

    // Check validationResults
    const result = validationResult(req);
    if (!result.isEmpty()){
        return res.status(401).json({"message": result.message, "type": result.type});
    }
    
    try{
        const user = await User.register(new User({username: req.body.username}), req.body.password);
        token = user.generateJWT();
        return res.status(200).json({token});
        
    } catch (err){
        return res.status(409).json({"message": err.message});
    }
};

const login = async (req, res) => {

    // Check validationResults
    const result = validationResult(req);
    if (!result.isEmpty()){
        return res.status(401).json({"message": result.message, "type": result.type});
    }

    // Delegate authentication to passport module
    passport.authenticate('local', (err, user, info) => {
        if (err) {
            // Error in Authentication Process
            return res
                .status(404)
                .json(err);
        }

        if (user) { // Auth succeeded - generate JWT and return to caller
            const token = user.generateJWT();
            return res
                .status(200)
                .json({token});
        } else { // Auth failed return error
            res
            .status(401)
            .json(info);
        }
    }) (req, res);
};

module.exports = {
    register, 
    login
};