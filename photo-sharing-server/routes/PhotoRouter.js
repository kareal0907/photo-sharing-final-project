const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const multer = require("multer");

const Photo = require("../db/photoModel");
const User = require("../db/userModel");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (request, file, callback) => {
    callback(null, path.join(__dirname, "../images"));
  },

  filename: (request, file, callback) => {
    const extension = path.extname(file.originalname);
    const fileName =
      Date.now() + "-" + Math.round(Math.random() * 1000000000) + extension;

    callback(null, fileName);
  },
});

const upload = multer({
  storage: storage,
});

router.use(authMiddleware);

router.post("/new", upload.single("photo"), async (request, response) => {
  try {
    if (!request.file) {
      return response.status(400).json({
        message: "No photo uploaded",
      });
    }

    const photo = await Photo.create({
      file_name: request.file.filename,
      date_time: new Date(),
      user_id: request.session.userId,
      comments: [],
    });

    response.status(200).json({
      _id: photo._id,
      user_id: photo.user_id,
      file_name: photo.file_name,
      date_time: photo.date_time,
      comments: [],
    });
  } catch (error) {
    console.error(error);

    response.status(500).json({
      message: "Unable to upload photo",
    });
  }
});

router.get("/:id", async (request, response) => {
  try {
    const userId = request.params.id;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return response.status(400).json({
        message: "Invalid user id",
      });
    }

    const user = await User.findById(userId).lean();

    if (!user) {
      return response.status(400).json({
        message: "User not found",
      });
    }

    const photos = await Photo.find({
      user_id: userId,
    }).lean();

    const result = [];

    for (const photo of photos) {
      const comments = [];

      for (const comment of photo.comments || []) {
        const commentUser = await User.findById(comment.user_id)
          .select("_id first_name last_name")
          .lean();

        comments.push({
          _id: comment._id,
          photo_id: photo._id,
          comment: comment.comment,
          date_time: comment.date_time,
          user: commentUser,
        });
      }

      result.push({
        _id: photo._id,
        user_id: photo.user_id,
        file_name: photo.file_name,
        date_time: photo.date_time,
        comments: comments,
      });
    }

    response.json(result);
  } catch (error) {
    console.error(error);

    response.status(500).json({
      message: "Unable to retrieve photos",
    });
  }
});

module.exports = router;