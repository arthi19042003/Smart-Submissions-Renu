import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ResumeUpload.css';

const ResumeUpload = () => {
  const [resumes, setResumes] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const response = await axios.get('/api/resume');
      setResumes(response.data);
    } catch (error) {
      console.error('Error fetching resumes:', error);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];

    if (!allowedTypes.includes(file.type)) {
      setMessage({ type: 'error', text: 'Only PDF, DOC & DOCX allowed' });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage({ type: 'error', text: 'File must be under 5MB' });
      return;
    }

    setSelectedFile(file);
    setMessage({ type: '', text: '' });
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      setMessage({ type: 'error', text: 'Select a file first' });
      return;
    }

    const formData = new FormData();
    formData.append('resume', selectedFile);
    formData.append('title', title || 'My Resume');

    setLoading(true);

    try {
      await axios.post('/api/resume/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setMessage({ type: 'success', text: 'Resume uploaded successfully ✅' });
      setSelectedFile(null);
      setTitle('');
      fetchResumes();
      document.getElementById('resume-file').value = "";
    } catch (error) {
      setMessage({ type: 'error', text: 'Upload failed!' });
    } finally {
      setLoading(false);
    }
  };

  const handleSetActive = async (id) => {
    try {
      await axios.put(`/api/resume/active/${id}`);
      setMessage({ type: 'success', text: 'Set as active ✅' });
      fetchResumes();
    } catch {
      setMessage({ type: 'error', text: 'Failed to set active' });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this resume?")) return;

    try {
      await axios.delete(`/api/resume/${id}`);
      setMessage({ type: 'success', text: 'Deleted ✅' });
      fetchResumes();
    } catch {
      setMessage({ type: 'error', text: 'Delete failed' });
    }
  };

  const formatSize = (b) => (b / 1024 / 1024).toFixed(2) + " MB";

  return (
    <div className="resume-page-bg">
      <div className="resume-container">

        {/* ✅ Page Title matches Profile Page */}
        <h1>Resume Management</h1>

        {/* Upload Section */}
        <div className="card">
          <h2>Upload Resume</h2>

          <form onSubmit={handleUpload}>
            <input
              type="text"
              placeholder="Resume Title (Optional)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <input
              id="resume-file"
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
            />

            {message.text && (
              <p className={message.type === 'success' ? "success" : "error"}>
                {message.text}
              </p>
            )}

            <button className="btn-primary" disabled={loading}>
              {loading ? "Uploading..." : "Upload Resume"}
            </button>
          </form>
        </div>

        {/* Resume List */}
        <div className="card">
          <h2>Your Resumes</h2>

          {resumes.length === 0 ? (
            <p>No resumes uploaded</p>
          ) : (
            resumes.map(res => (
              <div key={res._id} className={`resume-item ${res.isActive ? "active" : ""}`}>
                <div>
                  <strong>{res.title}</strong>
                  <p>{res.fileName} • {formatSize(res.fileSize)}</p>
                </div>

                <div className="actions">
                  {!res.isActive && (
                    <button onClick={() => handleSetActive(res._id)} className="btn-secondary">
                      Set Active
                    </button>
                  )}
                  <button onClick={() => handleDelete(res._id)} className="btn-danger">
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};

export default ResumeUpload;
