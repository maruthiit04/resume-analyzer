import React, { useEffect, useState } from 'react';
import axios from 'axios';

function PastResumesTable({ onSelectResume }) {
    const [resumes, setResumes] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:5000/api/resumes')
            .then(res => setResumes(res.data));
    }, []);

    return (
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>File Name</th>
                    <th>Details</th>
                </tr>
            </thead>
            <tbody>
                {resumes.map(r => (
                    <tr key={r.id}>
                        <td>{r.name}</td>
                        <td>{r.email}</td>
                        <td>{r.file_name}</td>
                        <td><button onClick={() => onSelectResume(r.id)}>View</button></td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default PastResumesTable;
