const fs = require('fs');
const path = require('path');
const { ROOT_PATH } = require('../config/env');

const listFiles = (req, res) => {
  fs.readdir(ROOT_PATH, (err, files) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ files });
  });
};

const downloadFile = (req, res) => {
  const fileName = req.query.name;
  const filePath = path.join(ROOT_PATH, fileName);
  if (!fs.existsSync(filePath)) return res.status(404).send('File not found');
  res.download(filePath);
};

const uploadFile = (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    res.json({
      message: 'File uploaded successfully',
      filename: req.file.filename,
      path: `/uploads/${req.file.filename}`
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'File upload failed' });
  }
};

const deleteFile = (req, res) => {
  const fileName = req.body.name;
  const filePath = path.join(ROOT_PATH, fileName);
  fs.unlink(filePath, err => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
};

module.exports = { listFiles, downloadFile, uploadFile, deleteFile };
