import React, { useState } from 'react';
import axios from 'axios';

function ResumeUploader() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const handleUpload = async () => {
    if (!file) return alert('Please select a file first');
    const formData = new FormData();
    formData.append('resume', file);

    try {
      const res = await axios.post('http://localhost:5000/api/resumes/upload', formData);
      setResult(res.data);
    } catch (err) {
      console.error(err);
      alert('Error uploading file');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Upload Your Resume</h2>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload} style={{ marginLeft: '10px' }}>
        Upload & Analyze
      </button>

      {result && (
        <div style={{ marginTop: '20px' }}>
          <h3>Analysis Result:</h3>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default ResumeUploader;
