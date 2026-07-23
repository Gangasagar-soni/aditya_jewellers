import multer from 'multer';
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 6 * 1024 * 1024, files: 4 }, fileFilter: (req, file, callback) => { if (!file.mimetype.startsWith('image/')) return callback(new Error('Only image uploads are accepted')); callback(null, true); } });
export default upload;
