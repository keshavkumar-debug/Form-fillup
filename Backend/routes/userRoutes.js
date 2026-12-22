import express from "express";
import {
    registerUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
} from "../controllers/userController.js"
import {
    registerValidation,
    updateValidation,
    validateRequest
} from "../middleware/validateUser.js";

const router= express.Router();

router.post("/register",
    registerValidation,
    validateRequest,
    registerUser
);
router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.put("/:id",
    updateValidation,
    validateRequest,
    updateUser
);
router.delete("/:id", deleteUser);

/*
router.post("/register",(req,res)=>{
    res.status(200).json({
        success: true,
        message: "Register API working"
    });
});

router.get("/",(req,res)=>{
    res.status(200).json({
        success: true,
        message: "Get all users API working"
    });
});

router.get("/:id",(req,res)=>{
    res.status(200).json({
        success: true,
        message: "Get user by ID API working"
    });
});

router.put("/:id",(req,res)=>{
    res.status(200).json({
        success: true,
        message: "Update user API working"
    });
});

router.delete("/:id",(req,res)=>{
    res.status(200).json({
        success: true,
        message: "Delete user API working"
    });
});
*/

export default router;