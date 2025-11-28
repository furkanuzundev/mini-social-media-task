const express = require("express");
const router = express.Router();
const {createPost, getPosts, updatePost, deletePost,} = require("../controllers/postController");
const auth = require("../middleware/authMiddleware");
const asyncHandler = require("../utils/asyncHandler");

router.post("/", auth, asyncHandler(createPost));
router.get("/", asyncHandler(getPosts));
router.put("/:id", auth, asyncHandler(updatePost));
router.delete("/:id", auth, asyncHandler(deletePost));

module.exports = router;
