const Note = require("../models/Note");
const { generateAIContent } = require("../services/aiService");


// Create Note
const createNote = async (req, res) => {


    try {

        const {
            title,
            content
        } = req.body;

        const imageUrl = req.file ? req.file.path : "";

        const aiResult = await generateAIContent(content);

        const note = await Note.create({
            title,
            content,
            summary: aiResult.summary,
            tags: aiResult.tags,
            imageUrl,
            userId: req.user.id
        });

        res.status(201).json({
            message: "Note created successfully",
            note
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// Get All Notes
const getNotes = async (req, res) => {

    try {

        const notes = await Note.find({
            userId: req.user.id
        });

        res.status(200).json(notes);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// Get Single Note
const getNoteById = async (req, res) => {

    try {

        const note = await Note.findOne({
            _id: req.params.id,
            userId: req.user.id
        });

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json(note);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// Update Note
const updateNote = async (req, res) => {

    try {

        const {
            title,
            content
        } = req.body;

        const imageUrl = req.file ? req.file.path : undefined;

        const aiResult = await generateAIContent(content);

        const updateData = {
            title,
            content,
            summary: aiResult.summary,
            tags: aiResult.tags
        };

        if (imageUrl) {
            updateData.imageUrl = imageUrl;
        }

        const note = await Note.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.user.id
            },
            updateData,
            {
                new: true
            }
        );

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({
            message: "Note updated successfully",
            note
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// Delete Note
const deleteNote = async (req, res) => {

    try {

        const note = await Note.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.id
        });

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({
            message: "Note deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


module.exports = {
    createNote,
    getNotes,
    getNoteById,
    updateNote,
    deleteNote
};