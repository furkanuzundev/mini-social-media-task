const Comment = require("../models/comment");
const Post = require("../models/post");

exports.createComment = async (req, res, next) => {
  try {
    const { postId, content } = req.body;
    if (!postId) {
      const error = new Error("Post ID gereklidir");
      error.status = 400;
      return next(error);
    }
    if (!content) {
      const error = new Error("Yorum içeriği boş olamaz");
      error.status = 400;
      return next(error);
    }

    const post = await Post.findById(postId);
    if (!post) {
      const error = new Error("Post bulunamadı");
      error.status = 404;
      return next(error);
    }

    const comment = await Comment.create({
      content,
      author: req.user.id,
      post: postId,
    });

    res.status(201).json(comment);
  } catch (err) {
    next(err);
  }
};

exports.getPostComments = async (req, res, next) => {
  try {
    const { postId } = req.params;
    const comments = await Comment.find({ post: postId }).populate("author", "username email").sort({ createdAt: -1 });
    res.status(200).json(comments);
  } catch (err) {
    next(err);
  }
};

exports.deleteComment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const comment = await Comment.findById(id);
    if (!comment) {
      const error = new Error("Yorum bulunamadı");
      error.status = 404;
      return next(error);
    }

    if (comment.author.toString() !== req.user.id) {
      const error = new Error("Bu yorumu silme yetkin yok");
      error.status = 403;
      return next(error);
    }

    await comment.deleteOne();
    res.status(200).json({ message: "Yorum silindi" });
  } catch (err) {
    next(err);
  }
};