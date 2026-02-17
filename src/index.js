const express = require("express");

let app = express();

// straing surver
app.get('/', (req, res) => {
    res.write("hello, owrld")
})
app.listen(3000, () => {
    console.log("We are live at http://localhost:3000")
})