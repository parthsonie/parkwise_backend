const db = require("../Routes/lib/db")

const addlot = (req, res) => {
    const { name, address, city, total_slots, available_slots, hourly_rate, is_active } = req.body || {}
    console.log(req.body)

    if (!name || !address || !city || total_slots == null || available_slots == null || hourly_rate == null || is_active == null) {
        return res.status(400).json({
            message: "Enter all the fields"
        })
    }
    const insert = "INSERT INTO parking_lots (name, address, city, total_slots, available_slots, hourly_rate, is_active) VALUES (?, ?, ?, ?, ?, ?, ?)"

    db.query(insert, [name, address, city, total_slots, available_slots, hourly_rate, is_active], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: err.message || err.code || "Database error"
            })
        }

        return res.status(201).json({
            message: "Slot added successfully",
            slotID: result.insertId
        })
    })
}

const getlots = (req, res) => {
    const fetch = "SELECT * FROM parking_lots"

    db.query(fetch, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: err.message || err.code || "Database error"
            })
        }

        return res.status(200).json({
            message: "Slots retrieved successfully",
            slots: result
        })
    })
}

const updatelot = (req, res) => {
    const { id } = req.params || {}
    const { name, address, city, total_slots, available_slots, hourly_rate, is_active } = req.body || {}
    const fetch = "SELECT * FROM parking_lots WHERE id = ?"

    db.query(fetch, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: err.message || err.code || "Database error"
            })
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "Slot not found"
            })
        }

        const update = "UPDATE parking_lots SET name = ?, address = ?, city = ?, total_slots = ?, available_slots = ?, hourly_rate = ?, is_active = ? WHERE id = ?"

        db.query(update, [name, address, city, total_slots, available_slots, hourly_rate, is_active, id], (err, result) => {
            if (err) {
                return res.status(500).json({
                    message: err.message || err.code || "Database error"
                })
            }

            return res.status(200).json({
                message: "Slot updated successfully"
            })
        })
    })
}
const deletelot = (req, res) => {
    const { id } = req.params || {}
    const remove = "DELETE FROM parking_lots WHERE id = ?"
    const fetch = "SELECT * FROM parking_lots WHERE id = ?"

    db.query(fetch, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: err.message || err.code || "Database error"
            })
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "Slot not found"
            })
        }

        db.query(remove, [id], (err, result) => {
            if (err) {
                return res.status(500).json({
                    message: err.message || err.code || "Database error"
                })
            }

            return res.status(200).json({
                message: "Slot deleted successfully",
                result: result
            })
        })
    })
}

module.exports = { addlot, getlots, updatelot, deletelot }