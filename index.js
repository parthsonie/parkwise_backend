const express = require("express");
const Routes = require("./Routes/Route")
const app = express();

app.use(express.json({ type: ['application/json', 'text/plain'] }));
app.use(express.urlencoded({ extended: true }));

app.use("/" , Routes)

app.listen(3000,()=>{
    console.log("server Started")
})