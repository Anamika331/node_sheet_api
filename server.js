const express = require("express");

const app = express();
const PORT = 3000;

// accept everything (json, text, etc.)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post("/api/send", (req, res) => {
    console.log("\n===== NEW REQUEST =====");

    // log raw body
    console.log("BODY:", req.body);

    // log query if any
    console.log("QUERY:", req.query);

    // log headers
    console.log("HEADERS:", req.headers);

    console.log("=======================\n");

    // no structure, just ok
    res.send("ok");
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Running on port ${PORT}`);
});