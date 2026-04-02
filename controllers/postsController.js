const posts = require("../data/posts");

//index
function index(req, res) {
  res.json(posts);
}

//show
function show(req, res) {}

//store
function store(req, res) {}

//update
function update(req, res) {}

//modify
function modify(req, res) {}

//destroy
function destroy(req, res) {}

module.exports = { index, show, store, update, modify, destroy };
