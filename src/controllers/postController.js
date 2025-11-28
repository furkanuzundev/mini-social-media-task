const Post = require("../models/post");

exports.createPost = async (req, res, next) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      const error = new Error("Başlık ve içerik boş olamaz");
      error.status = 400;
      return next(error);
    }

    const post = new Post({ title, content, author: req.user.id });
    await post.save();

    res.status(201).json(post);
  } catch (err) {
    next(err);
  }
};

exports.getPosts = async (req, res, next) => {
  try {
    const posts = await Post.find().populate("author", "username email");
    res.json(posts);
  } catch (err) {
    next(err);
  }
};

exports.updatePost = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;

    const post = await Post.findById(id);
    if (!post) {
      const error = new Error("Post bulunamadı");
      error.status = 404;
      return next(error);
    }

    if (post.author.toString() !== req.user.id) {
      const error = new Error("Yetkin yok!");
      error.status = 403;
      return next(error);
    }

    post.title = title || post.title;
    post.content = content || post.content;
    await post.save();

    res.json(post);
  } catch (err) {
    next(err);
  }
};

exports.deletePost = async (req, res, next) => {
  try {
    const { id } = req.params;

    const post = await Post.findById(id);
    if (!post) {
      const error = new Error("Post bulunamadı");
      error.status = 404;
      return next(error);
    }

    if (post.author.toString() !== req.user.id) {
      const error = new Error("Yetkin yok!");
      error.status = 403;
      return next(error);
    }

    await post.deleteOne();
    res.json({ message: "Post silindi!" });
  } catch (err) {
    next(err);
  }
};
