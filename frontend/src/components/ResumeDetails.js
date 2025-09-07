import React, { useEffect, useState } from 'react';
import axios from 'axios';

function ResumeDetails({ resumeId, onClose }) {
    const [resume, setResume] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:5000/api/resumes/${resumeId}`)
            .then(res => setResume(res.data));
    }, [resumeId]);

    if (!resume) return <div>Loading...</div>;

    return (
        <div className="modal">
            <button onClick={onClose}>Close</button>
            <pre>{JSON.stringify(resume, null, 2)}</pre>
        </div>
    );
}

export default ResumeDetails;
