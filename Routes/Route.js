const express = require("express")
const Router = express.Router();
const {Register , Login} = require("../Controllers/Authentication")
const {addlot , getlots , updatelot ,deletelot} = require("../Controllers/Operations")
const {get_all_slots , get_slot_by_id , add_slot} = require("../Controllers/Slotoperations")
const {Register: RegisterValidation} = require("../validations/authSchema")
const {verifyToken} = require("../Middleware/auth")

Router.post("/Register", RegisterValidation , Register)
Router.post("/Login" , Login)

Router.post("/add-lot", addlot)
Router.get("/get-lots", getlots)
Router.put("/update-lot/:id", updatelot)
Router.delete("/delete-lot/:id", deletelot)

Router.get("/get-slots", get_all_slots)
Router.get("/get-slot/:id", get_slot_by_id)
Router.post("/add-slot", add_slot)
module.exports = Router;
