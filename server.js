import app from "./app.js";
import { dbConnection } from "./config/database.js";
import dotenv from "dotenv";

dotenv.config({ path: "./config/config.env" });

dbConnection();

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
