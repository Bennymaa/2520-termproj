import * as db from "../fake-db";

// Make calls to your db from this file!
async function getPosts(n = 5, sub?: string) {
  const posts = db.getPosts(n, sub);

  return posts.map((post) => db.decoratePost(post));
}

async function getPost(id: number) {
  return db.getPost(id);
}

async function addPost(
  title: string,
  link: string,
  creator: number,
  description: string,
  subgroup: string
) {
  return db.addPost(
    title,
    link,
    creator,
    description,
    subgroup
  );
}

async function editPost(
  post_id: number,
  changes: {
    title: string;
    link: string;
    description: string;
    subgroup: string;
  }
) {
  return db.editPost(post_id, changes);
}

async function deletePost(post_id: number) {
  return db.deletePost(post_id);
}

async function getSubs() {
  return db.getSubs();
}

async function addComment(
  post_id: number,
  creator: number,
  description: string
) {
  return db.addComment(
    post_id,
    creator,
    description
  );
}

async function setVote(
  user_id: number,
  post_id: number,
  value: number
) {
  return db.setVote(user_id, post_id, value);
}

export { 
  getPosts,
  getPost,
  addPost,
  editPost,
  deletePost,
  getSubs,
  addComment,
  setVote,
};
