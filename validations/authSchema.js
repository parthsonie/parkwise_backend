const joi = require('joi');

const PASSWORD_REGEX = new RegExp(
    "^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!.@#$%^&*])(?=.{6,})"
);


const validateRegister = (req, res, next) => {
    const Register = joi.object({
        first_name: joi.string().min(3).max(30).required(),
        email: joi.string().email({ tlds: { allow: false } }).required(),
        password: joi.string().pattern(PASSWORD_REGEX).trim(true).min(6).max(20).required().messages({
            "string.pattern.base": "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character.",
            "string.min": "Password must be at least 6 characters long.",
            "string.max": "Password must not exceed 20 characters."
        })
    });
    const options = {
        abortEarly: false, // To includes all errors
        allowUnknown: false, // ignore unkown props
        stripUnknown: false, // remove unknown props
    };

    const { error, value } = Register.validate(req.body, options);
    if (error) {
        const { details } = error;
        const errorMessages = details.map(detail => detail.message);
        return res.status(406).json({ errors: errorMessages });
    }
    else {
        req.body = value;
        console.log("Validation successful");
        next();
    }
}

module.exports = {
    Register: validateRegister
}