const posts = require("../data/posts");

//index
function index(req, res) {
  res.json(posts);
}

//show
function show(req, res) {
  const id = parseInt(req.params.id);
  const post = posts.find((post) => post.id === id);
  if (!posts) {
    res.status(404);
    return res.json({
      status: "404",
      error: "Not found",
      message: "Post non trovato",
    });
  }
  res.json(post);
}

//store
function store(req, res) {}

//update
function update(req, res) {}

//modify
function modify(req, res) {}

//destroy
function destroy(req, res) {}

module.exports = { index, show, store, update, modify, destroy };
