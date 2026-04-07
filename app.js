const express = require("express");
const app = express();
const port = 3000;

app.use(express.static("public"));
const postsRouter = require("./routers/postsRouter.js");

app.use(express.json());
app.use("/posts", postsRouter);

app.listen(port, () => {
  console.log(`Connessione attiva sulla porta: ${port}`);
});
