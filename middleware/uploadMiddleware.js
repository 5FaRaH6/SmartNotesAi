const multer = require("multer");//ن ب م 
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");


const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: "SmartNotesAI",
        allowed_formats: [
            "jpg",
            "png",
            "jpeg"
        ]
    }
});


const upload = multer({
    storage
});


module.exports = upload;