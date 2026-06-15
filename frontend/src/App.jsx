import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [file, setFile] = useState(null);
  const [resumeText, setResumeText] = useState("");
  const [skills, setSkills] = useState([]);
  const [missingSkills, setMissingSkills] = useState([]);
  const [score, setScore] = useState(0);

  const uploadResume = async () => {
    if (!file) {
      alert("Please select a resume first");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post(
        "http://localhost:8000/upload",
        formData
      );

      setResumeText(response.data.resume_text);
      setSkills(response.data.skills);
      setMissingSkills(response.data.missing_skills);
      setScore(response.data.ats_score);
    } catch (error) {
      console.error(error);
      alert("Upload failed");
    }
  };
  {resumeText && (
  <div className="card">
    <h3>📄 Resume Preview</h3>

    <pre className="resume-text">
      {resumeText}
    </pre>
  </div>
)}

  return (
    
    <div className="app">

      <div className="hero">
        <h1>🚀 AI Resume Analyzer</h1>
        <p>
          Upload your resume and improve your ATS score
        </p>
      </div>

      <div className="upload-card">
        <input
          type="file"
          accept=".pdf"
          onChange={(e) =>
            setFile(e.target.files[0])
          }
        />

        <br /><br />

        <button
          className="upload-btn"
          onClick={uploadResume}
        >
          Analyze Resume
        </button>
      </div>

      <div className="dashboard">

        {score > 0 && (
          <div className="card score">
            <h3>ATS Score</h3>
           <div className="score-circle">
  {score}%
</div>
          </div>
        )}

        {skills.length > 0 && (
          <div className="card">
            <h3>Detected Skills</h3>

            {skills.map((skill, index) => (
              <span
                key={index}
                className="skill"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        {missingSkills.length > 0 && (
          <div className="card">
            <h3>Missing Skills</h3>

            {missingSkills.map((skill, index) => (
              <span
                key={index}
                className="skill missing"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        {resumeText && (
          <div className="card">
            <h3>Extracted Resume Text</h3>

            <pre
              style={{
                whiteSpace: "pre-wrap",
                fontFamily: "inherit"
              }}
            >
              {resumeText}
            </pre>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;