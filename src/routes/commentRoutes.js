const express = require("express");
const router = express.Router();
const {createComment, getPostComments, deleteComment,} = require("../controllers/commentController");
const auth = require("../middleware/authMiddleware");
const asyncHandler = require("../utils/asyncHandler");

router.post("/", auth, asyncHandler(createComment));
router.get("/:postId", auth, asyncHandler(getPostComments));
router.delete("/:id", auth, asyncHandler(deleteComment));

module.exports = router;
