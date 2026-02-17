const express = require("express");

let app = express();

// straing surver
app.get('/', (req, res) => {
    res.json({
        "msg": "my first api",
        "data": "hello, world"
    })
})
app.listen(3000, () => {
    console.log("We are live at http://localhost:3000")
})