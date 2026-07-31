const express = require("express");
const router = express.Router();

const {
    createNote,
    getNotes,
    getNoteById,
    updateNote,
    deleteNote
} = require("../controllers/noteController");

const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");


// Create Note + Upload Image
router.post(
    "/",
    authMiddleware,
    upload.single("image"),
    createNote
);

// Get All Notes
router.get(
    "/",
    authMiddleware,
    getNotes
);

// Get Single Note
router.get(
    "/:id",
    authMiddleware,
    getNoteById
);

// Update Note + Upload New Image
router.put(
    "/:id",
    authMiddleware,
    upload.single("image"),
    updateNote
);

// Delete Note
router.delete(
    "/:id",
    authMiddleware,
    deleteNote
);

module.exports = router;