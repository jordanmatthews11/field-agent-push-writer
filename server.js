import express from "express";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

// Static file server only — all notification generation happens in the browser,
// so there's no backend API and no API key required.
app.use(express.static(join(__dirname, "public")));

app.listen(PORT, () => {
  console.log(`\n✅ Field Agent Push Writer running at http://localhost:${PORT}\n`);
});
