import env from "dotenv";
import app from "./app.js";
import connectDB from "./db/index.js";
env.config({
  path: "./.env",
});

const port = process.env.port || 3000;

connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`app listening on port http://localhost:${port}`);
    });
  })
  .catch(() => {
    console.error("mongDB connction error", error);
    process.exit(1);
  });
