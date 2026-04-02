const express = require("express");
const postsRouter = express.Router();

//index
postsRouter.get("/", (req, res) => {});

//show
postsRouter.get("/:id", (req, res) => {});

//store
postsRouter.post("/", (req, res) => {});

//update
postsRouter.put("/:id", (req, res) => {});

//modify
postsRouter.patch("/:id", (req, res) => {});

//destroy
postsRouter.delete("/:id", (req, res) => {});

module.exports = postsRouter;
