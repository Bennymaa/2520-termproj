// @ts-nocheck
import express from "express";
import * as database from "../controller/postController";
const router = express.Router();
import { ensureAuthenticated } from "../middleware/checkAuth";

router.get("/", async (req, res) => {
  const posts = await database.getPosts(20);
  const user = await req.user;
  res.render("posts", { posts, user });
});

router.get("/create", ensureAuthenticated, (req, res) => {
  res.render("createPosts");
});

router.post("/create", ensureAuthenticated, async (req, res) => {
  // ⭐ TODO
  const { title, link, description, subgroup } = req.body;

  if (!title?.trim() || !subgroup?.trim()) {
    return res.status(400).send("Title and subgroup are required");
  }

  if (!link?.trim() && !description?.trim()) {
    return res.status(400).send("A link or description is required");
  }

  if (link && !/^https?:\/\//i.test(link)) {
    return res.status(400).send("Invalid link");
  }

  const post = await database.addPost(
    title.trim(),
    link || "",
    req.user.id,
    description || "",
    subgroup.trim()
  );

  res.redirect(`/posts/show/${post.id}`);
});

router.get("/show/:postid", async (req, res) => {
  // ⭐ TODO
  const postid = Number(req.params.postid);
  const post = await database.getPost(postid);

  if (!post) {
    return res.status(404).send("Post not found");
  }

  res.render("individualPost", {
    post,
    user: req.user,
  });
});

router.get("/edit/:postid", ensureAuthenticated, async (req, res) => {
  // ⭐ TODO
  const postid = Number(req.params.postid);
  const post = await database.getPost(postid);

  if (!post) {
    return res.status(404).send("Post not found");
  }

  if (post.creator.id !== req.user.id) {
    return res.status(403).send("Unauthorized");
  }

  res.render("editPost", { post });
});

router.post("/edit/:postid", ensureAuthenticated, async (req, res) => {
  // ⭐ TODO
  const postid = Number(req.params.postid);
  const post = await database.getPost(postid);

  if (!post) {
    return res.status(404).send("Post not found");
  }

  if (post.creator.id !== req.user.id) {
    return res.status(403).send("Unauthorized");
  }

  const { title, link, description, subgroup } = req.body;

  if (!title?.trim() || !subgroup?.trim()) {
    return res.status(400).send("Title and subgroup are required");
  }

  if (!link?.trim() && !description?.trim()) {
    return res.status(400).send("A link or description is required");
  }

  if (link && !/^https?:\/\//i.test(link)) {
    return res.status(400).send("Invalid link");
  }

  await database.editPost(postid, {
    title: title.trim(),
    link: link || "",
    description: description || "",
    subgroup: subgroup.trim(),
  });

  res.redirect(`/posts/show/${postid}`);
});

router.get("/deleteconfirm/:postid", ensureAuthenticated, async (req, res) => {
  // ⭐ TODO
  const postid = Number(req.params.postid);
  const post = await database.getPost(postid);

  if (!post) {
    return res.status(404).send("Post not found");
  }

  if (post.creator.id !== req.user.id) {
    return res.status(403).send("Unauthorized");
  }

  res.render("deleteConfirm", { post });
});

router.post("/delete/:postid", ensureAuthenticated, async (req, res) => {
  // ⭐ TODO
  const postid = Number(req.params.postid);
  const post = await database.getPost(postid);

  if (!post) {
    return res.status(404).send("Post not found");
  }

  if (post.creator.id !== req.user.id) {
    return res.status(403).send("Unauthorized");
  }

  if (req.body.action === "cancel") {
    return res.redirect(`/posts/show/${postid}`);
  }

  const subgroup = post.subgroup;

  await database.deletePost(postid);

  res.redirect(`/subs/show/${encodeURIComponent(subgroup)}`);
});

router.post(
  "/comment-create/:postid",
  ensureAuthenticated,
  async (req, res) => {
    // ⭐ TODO
    const postid = Number(req.params.postid);
    const post = await database.getPost(postid);
    const { description } = req.body;

    if (!post) {
      return res.status(404).send("Post not found");
    }

    if (!description || !description.trim()) {
      return res.status(400).send("Comment cannot be empty");
    }

    await database.addComment(
      postid,
      req.user.id,
      description.trim()
    );

    res.redirect(`/posts/show/${postid}`);
  }
);

router.post("/vote/:postid", ensureAuthenticated, async (req, res) => {
  const postid = Number(req.params.postid);
  const value = Number(req.body.setvoteto);

  const post = await database.getPost(postid);

  if (!post) {
    return res.status(404).send("Post not found");
  }

  if (
    req.body.setvoteto === undefined ||
    ![-1, 0, 1].includes(value)
  ) {
    return res.status(400).send("Invalid vote");
  }

  await database.setVote(
    req.user.id,
    postid,
    value
  );

  res.redirect(`/posts/show/${postid}`);
});

export default router;