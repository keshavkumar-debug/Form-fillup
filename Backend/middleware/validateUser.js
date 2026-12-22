import { body, validationResult } from "express-validator";

export const registerValidation = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Name is required")
        .isLength({ max: 50 })
        .withMessage("Name cannot exceed 50 characters"),

    body("email")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Enter a valid email")
        .normalizeEmail({ gmail_remove_dots: false, gmail_remove_subaddress: false }),

    body("phone")
        .trim()
        .notEmpty()
        .withMessage("Phone number is required")
        .matches(/^[0-9]{10}$/)
        .withMessage("Phone number must contain 10 digits"),

    body("password")
        .notEmpty()
        .withMessage("Password is required")
        .isString()
        .withMessage("Password must be a string")
        .isLength({ min: 8 })
        .withMessage("Password must contain at least 8 characters"),

    body("age")
        .notEmpty()
        .withMessage("Age is required")
        .isInt({ min: 1, max: 120 })
        .withMessage("Age must be between 1 and 120")
        .toInt()
];

export const updateValidation = [
    body("name")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Name cannot be empty")
        .isLength({ max: 50 })
        .withMessage("Name cannot exceed 50 characters"),

    body("email")
        .optional()
        .trim()
        .isEmail()
        .withMessage("Enter a valid email")
        .normalizeEmail({ gmail_remove_dots: false, gmail_remove_subaddress: false }),

    body("phone")
        .optional()
        .trim()
        .matches(/^[0-9]{10}$/)
        .withMessage("Phone number must contain 10 digits"),

    body("age")
        .optional()
        .isInt({ min: 1, max: 120 })
        .withMessage("Age must be between 1 and 120")
        .toInt()
];

export const validateRequest = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            errors: errors.array().map(error => ({
                field: error.path,
                message: error.msg
            }))
        });
    }

    next();
};

// export default {
//     registerValidation,
//     updateValidation,
//     validateRequest
// }