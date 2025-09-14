const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { ROOT_PATH } = require('../config/env');
const { listFiles, downloadFile, uploadFile, deleteFile } = require('../controllers/fileController');

const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, ROOT_PATH);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

router.get('/files', listFiles);
router.get('/download', downloadFile);
router.post('/upload', upload.single('file'), uploadFile);
router.delete('/delete', deleteFile);

module.exports = router;
