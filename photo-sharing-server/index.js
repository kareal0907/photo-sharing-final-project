const express = require("express");
const app = express();
const cors = require("cors");
const dbConnect = require("./db/dbConnect");
const UserRouter = require("./routes/UserRouter");
const PhotoRouter = require("./routes/PhotoRouter");
const session = require("express-session");
const LoginRouter = require("./routes/LoginRouter");
const CommentRouter = require("./routes/CommentRouter");
const path = require("path");

dbConnect();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());

app.use(
  session({
    secret: "photo-sharing-secret",
    resave: false,
    saveUninitialized: false,
  })
);

app.use("/user", UserRouter);
app.use("/photosOfUser", PhotoRouter);
app.use("/admin", LoginRouter);
app.use("/commentsOfPhoto", CommentRouter);
app.use("/photos", PhotoRouter);
app.use("/images", express.static(path.join(__dirname, "images")));


app.get("/", (request, response) => {
  response.send({ message: "Hello from photo-sharing app API!" });
});

app.listen(8081, () => {
  console.log("server listening on port 8081");
});
