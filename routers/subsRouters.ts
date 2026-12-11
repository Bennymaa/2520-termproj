// const { ensureAuthenticated } = require("../middleware/checkAuth");
import express from "express";
import * as database from "../controller/postController";
const router = express.Router();

router.get("/list", async (req, res) => {
  // ⭐ TODO
  const subs = await database.getSubs();

  subs.sort((a, b) => a.localeCompare(b));

  res.render("subs", { subs });
});

router.get("/show/:subname", async (req, res) => {
  // ⭐ TODO
  const subname = req.params.subname;
  const posts = await database.getPosts(Infinity, subname);

  res.render("sub", {
    posts,
    subname,
    user: req.user,
  });
});

export default router;
