import morgan from "morgan";
import fs, { access } from "fs";
import path from "path";

const __dirname = import.meta.dirname;

const logDir = path.join(__dirname, "..", "logs");

if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}

const accessLogStream = fs.createWriteStream(path.join(logDir, "access.log"), {
  flags: "a",
});

const logger =
  process.env.NODE_ENV === "production"
    ? morgan("combined", { stream: accessLogStream })
    : morgan("dev");

export default logger;
