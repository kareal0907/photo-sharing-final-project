const express = require("express");
const User = require("../db/userModel");

const router = express.Router();

router.post("/login", async (request, response) =>{
    try{
        const {login_name, password} = request.body;

        if(!login_name || !password){
            return response.status(400).json({
                message: "login name and password are required",
            });
        }

        const user = await User.findOne({
            login_name: login_name,
            password: password,
        }).lean();

        if(!user){
            return response.status(400).json({
                message: "Invalid login name or password",
            });
        }

        request.session.userId = user._id.toString();

        response.json({
            _id: user._id,
            first_name: user.first_name,
            last_name: user.last_name,
        });

    }catch(error){
        return response.status(500).json({
            message: "Unable to login",
        });
    }
});

router.post("/logout", async (request, response) =>{
    if(!request.session.userId){
        return response.status(400).json({
            message: "User isn't login",
        });
    }

    request.session.destroy((error) =>{
        if(error){
            return response.status(500).json({
                message: "Unable to logout",
            });
        }

        response.json({
            message: "Logout successful",
        });
    });
});

module.exports = router;