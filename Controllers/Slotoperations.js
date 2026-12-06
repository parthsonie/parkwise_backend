const db = require("../Routes/lib/db")

const get_all_slots = (req, res) => {
    const fetch = "SELECT * FROM slots"

    db.query(fetch, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: err.message || err.code || "Database error"
            })
        }
        else if (result.length === 0) {
            return res.status(404).json({
                message: "No slots found"
            })
        }
        else {
            return res.status(200).json({
                message: "Slots retrieved successfully",
                slots: result
            })
        }
    })
}

const get_slot_by_id = (req, res) => {
    const { id } = req.params || {}
    if (!id) {
        return res.status(400).json({
            message: "Slot ID is required"
        })
    }
    const fetch = "SELECT * FROM slots WHERE id = ?"

    db.query(fetch, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: err.message || err.code || "Database error"
            })
        }
        else if (result.length === 0) {
            return res.status(404).json({
                message: "Slot not found"
            })
        }
        else {
            return res.status(200).json({
                message: "Slot retrieved successfully",
                slot: result[0]
            })
        }
    })
}

const add_slot = (req, res) => {
    const { lot_id, slot_name, status } = req.body || {}
    if (!lot_id || !slot_name || !status) {
        return res.status(400).json({
            message: "lot_id, slot_name, and status are required"
        })
    }
    const insert = "INSERT INTO slots (lot_id, slot_name, status) VALUES ( ?, ?, ?)"
    db.query(insert, [lot_id, slot_name, status], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: err.message || err.code || "Database error"
            })
        }
        else {
            return res.status(201).json({
                message: "Slot added successfully",
                slot: result
            })
        }
    })
}

module.exports = { get_all_slots, get_slot_by_id, add_slot }