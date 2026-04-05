const passport = require('passport');
const User = require('../models/user');

const register = async(req, res) => {
    // Validate message to insure all parameters are present
    if (!req.body.username || !req.body.password) {
        return res
            .status(400)
            .json({"message": "ALL fields required"});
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
    // Validate message to ensure that username and password are present.
    if(!req.body.username|| !req.body.password) {
        return res
            .status(400)
            .json({"message": "All fields required"});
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