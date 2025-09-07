import React, { useState } from 'react';
import ResumeUploader from './ResumeUploader';
import PastResumesTable from './PastResumesTable';
import ResumeDetails from './ResumeDetails';

function App() {
    const [analysis, setAnalysis] = useState(null);
    const [selectedResumeId, setSelectedResumeId] = useState(null);

    return (
        <div>
            <h1>Resume Analyzer</h1>

            <h2>Upload New Resume</h2>
            <ResumeUploader onUploadSuccess={setAnalysis} />
            {analysis && <pre>{JSON.stringify(analysis, null, 2)}</pre>}

            <h2>Past Resumes</h2>
            <PastResumesTable onSelectResume={setSelectedResumeId} />

            {selectedResumeId && (
                <ResumeDetails resumeId={selectedResumeId} onClose={() => setSelectedResumeId(null)} />
            )}
        </div>
    );
}

export default App;
