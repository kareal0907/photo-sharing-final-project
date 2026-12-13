const express = require("express");
const User = require("../db/userModel");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

router.post("/", async (request, response) => {
  try {
    const { login_name, password, first_name, last_name, location, description, occupation} = request.body;

    if (typeof login_name !== "string" || !login_name.trim() || typeof password !== "string" || !password.trim() || typeof first_name !== "string" || !first_name.trim() || typeof last_name !== "string" || !last_name.trim()) {
      return response.status(400).json({
        message: "login_name, password, first_name and last_name are required",
      });
    }

    const existingUser = await User.findOne({
      login_name: login_name.trim(),
    });

    if (existingUser) {
      return response.status(400).json({
        message: "login_name already exists",
      });
    }

    const newUser = await User.create({
      login_name: login_name.trim(),
      password: password,
      first_name: first_name.trim(),
      last_name: last_name.trim(),
      location: location || "",
      description: description || "",
      occupation: occupation || "",
    });

    response.status(200).json({
      _id: newUser._id,
      login_name: newUser.login_name,
      first_name: newUser.first_name,
      last_name: newUser.last_name,
    });
  } catch (error) {
    console.error(error);

    response.status(500).json({
      message: "Unable to register user",
    });
  }
});

router.use(authMiddleware);

router.get("/list", async (request, response) => {
  try{
    const users = await User.find({}).select("_id first_name last_name").lean();

    response.json(users);
  }catch(error){
    response.status(500).json({
        message: 'Cannot load users',
    });
  }
});

router.get("/:id", async (request, response) => {
    try{
        const user = await User.findById(request.params.id).select("_id first_name last_name location description occupation").lean();

        if(!user){
            return response.status(404).json({
                message: 'User not found',
            });
        }

        response.json(user);
    }catch(error){
        response.status(400).json({
            message: 'Invalid user',
        });
    }
});

module.exports = router;