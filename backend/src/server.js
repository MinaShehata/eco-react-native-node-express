import express, { json } from "express"
import path from "path"
import { ENV } from "./config/env.js";
import { connect } from "http2";
import { connectDB } from "./config/db.js";

const app = express()

const __dirname = path.resolve();

app.get("/api/health", (req, res) => {
    res.status(200).json({ message: "success" });
});
// make our app ready for production
if(ENV.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "../admin/dist")))
    app.get("/{*any}", (req, res) => {
        res.sendFile(path.join(__dirname, "../admin", "dist", "index.html"));
    });
}

app.listen(ENV.PORT, () => {
    console.log("server is up and running")
    connectDB();
})