const express = require("express");
const mongoose = require("mongoose");
const Photo = require("../db/photoModel");
const User = require("../db/userModel");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.use(authMiddleware);

router.post("/:photo_id", async (request, response) => {
  try {
    const photoId = request.params.photo_id;
    const commentText = request.body.comment;

    if (!mongoose.Types.ObjectId.isValid(photoId)) {
      return response.status(400).json({
        message: "Invalid photo id",
      });
    }

    if (typeof commentText !== "string" || !commentText.trim()) {
      return response.status(400).json({
        message: "Comment cannot be empty",
      });
    }

    const photo = await Photo.findById(photoId);

    if (!photo) {
      return response.status(400).json({
        message: "Photo not found",
      });
    }

    const user = await User.findById(request.session.userId)
      .select("_id first_name last_name")
      .lean();

    const newComment = {
      comment: commentText.trim(),
      user_id: request.session.userId,
      date_time: new Date(),
    };

    photo.comments.push(newComment);
    await photo.save();

    const savedComment = photo.comments[photo.comments.length - 1];

    response.status(200).json({
      _id: savedComment._id,
      photo_id: photo._id,
      comment: savedComment.comment,
      date_time: savedComment.date_time,
      user: user,
    });
  } catch (error) {
    console.error(error);

    response.status(500).json({
      message: "Unable to add comment",
    });
  }
});

module.exports = router;