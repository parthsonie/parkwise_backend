const db = require("../Routes/lib/db")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")
const { SECRET } = require("../Constants/utils")

const salt = bcrypt.genSaltSync(10)


const Register = (req, res) => {
    const { first_name, email, password } = req.body || {}
    console.log(req.body , "<==== Register request body")

    if (!first_name || !email || !password) {
        return res.status(400).json({
            message: "Enter all the fields"
        })
    }

    const fetch = "SELECT * FROM users WHERE email = ?"
    const insert = "INSERT INTO users (first_name, email, password) VALUES (?, ?, ?)"

    db.query(fetch, [email], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: err.message || err.code || "Database error"
            })
        }

        if (result.length > 0) {
            return res.status(409).json({
                message: "User is already registered"
            })
        }
        const hashedPassword = bcrypt.hashSync(password, salt)
        console.log(hashedPassword , "<==== hased password")
        db.query(insert, [first_name, email, hashedPassword], (err, result) => {
            if (err) {
                return res.status(500).json({
                    message: err.message || err.code || "Database error"
                })
            }

            return res.status(201).json({
                message: "User registered successfully",
                userID: result.insertId
            })
        })
    })
}

const Login = (req, res) => {
    const { email, password } = req.body || {}

    if (!email || !password) {
        return res.status(400).json({
            message: "Enter all the fields"
        })
    }

    const fetch = "SELECT id, first_name, email , password FROM users WHERE email = ?"

    db.query(fetch, [email], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: err.message || err.code || "Database error"
            })
        }
        console.log(result)
        if (result.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password"
            })
        }

        if (!bcrypt.compareSync(password, result[0].password)) {
            return res.status(401).json({
                message: "Invalid email or password"
            })
        }

        const token = jwt.sign({ id: result[0].id, email: result[0].email }, SECRET, { expiresIn: "1h" })
        const { password: _, ...user } = result[0]
        console.log(user , "<==== user successfully logged in")
        return res.status(200).json({
            message: "User logged in successfully",
            token,
            user
        })
    })
}

module.exports = { Register, Login }