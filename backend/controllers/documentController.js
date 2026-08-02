import { DB } from '../models/db.js';

export const getDocuments = async (req, res) => {
  try {
    const documents = await DB.getDocuments();
    res.json({ success: true, count: documents.length, data: documents });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching documents' });
  }
};

export const uploadDocument = async (req, res) => {
  try {
    const { title, projectId, fileType, summary } = req.body;
    let fileUrl = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80';
    let fileSize = '2.1 MB';

    if (req.file) {
      const hostUrl = `${req.protocol}://${req.get('host')}`;
      fileUrl = `${hostUrl}/uploads/${req.file.filename}`;
      fileSize = (req.file.size / (1024 * 1024)).toFixed(2) + ' MB';
    }

    const newDoc = await DB.addDocument({
      title: title || (req.file ? req.file.originalname : 'Uploaded Document'),
      projectId,
      fileUrl,
      fileType: fileType || (req.file ? req.file.originalname.split('.').pop() : 'pdf'),
      fileSize,
      summary: summary || 'Research manuscript uploaded for analysis.'
    });

    res.status(201).json({ success: true, message: 'Document uploaded successfully!', data: newDoc });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error uploading document' });
  }
};
