const express = require("express");
const app = express()

app.get("/", (req, res) => {
    res.json({
        status: "ok",
        host: process.env.HOSTNAME,
        timesStamp: new Date().toISOString()
    });

});

app.listen(3000, () => console.log("API rodando ma porta 3000"))


//
