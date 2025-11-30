// middleware/uploadMiddleware.js
const multer = require('multer');
const streamifier = require('streamifier'); // to upload buffer to cloudinary
const cloudinary = require('../utils/cloudinary');

// set storage to memory to get buffer
const storage = multer.memoryStorage();
const upload = multer({ storage });

// middleware to handle single file and upload to cloudinary
const uploadToCloudinary = (fieldName = 'image') => [
  upload.single(fieldName),
  async (req, res, next) => {
    try {
      if (!req.file) return next(); // no file uploaded, continue

      // convert buffer to a stream and upload
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'recipes' }, // optional folder
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });

      // attach secure_url to request body so controllers can save it
      req.body.image = result.secure_url;
      next();
    } catch (err) {
      next(err);
    }
  },
];

module.exports = { uploadToCloudinary };
