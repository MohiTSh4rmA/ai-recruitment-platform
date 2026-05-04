"use client";

import { useState } from "react";
import styles from "./page.module.css";
import { UploadCloud, CheckCircle2, Zap, BrainCircuit, Target, Briefcase } from "lucide-react";

export default function ShortlistingPage() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "uploading" | "parsing" | "success">("idle");
  const [results, setResults] = useState<any>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setStatus("uploading");
    await new Promise((res) => setTimeout(res, 1000));
    setStatus("parsing");

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      setResults(data);
      setStatus("success");
    } catch (error) {
      console.error(error);
      setStatus("idle");
      alert("Something went wrong.");
    }
  };

  return (
    <div className={`container ${styles.pageContainer}`}>
      <div className={styles.header}>
        <h1>Deep AI <span className="text-gradient">Resume Parsing</span></h1>
        <p>Upload your resume to activate our proprietary neural engine. Extract hidden insights and maximize your hiring potential.</p>
      </div>

      <div className={`glass-panel ${styles.uploadCard}`}>
        {status === "idle" && (
          <div className={styles.uploadZone}>
            <UploadCloud size={64} color="var(--primary)" className={styles.glowIcon} />
            <h3>Initiate Upload Sequence</h3>
            <p>PDF, DOCX, or TXT up to 5MB</p>
            <input type="file" accept=".pdf,.docx,.txt" onChange={handleFileChange} className={styles.fileInput} id="resume-upload" />
            <label htmlFor="resume-upload" className={`btn btn-secondary ${styles.uploadLabel}`}>
              {file ? file.name : "Browse Secure Files"}
            </label>
            {file && (
              <button onClick={handleUpload} className={`btn btn-primary ${styles.submitBtn}`}>
                <Zap size={18} className="mr-2" /> Ignite AI Engine
              </button>
            )}
          </div>
        )}

        {status === "uploading" && (
          <div className={styles.statusZone}>
            <div className={styles.spinner}></div>
            <h3>Uploading Document...</h3>
            <p>Establishing secure connection.</p>
          </div>
        )}

        {status === "parsing" && (
          <div className={styles.statusZone}>
            <div className={styles.brainWrapper}>
              <BrainCircuit size={80} color="var(--accent)" className={styles.brainIcon} />
              <div className={styles.scanLine}></div>
            </div>
            <h3 className="text-gradient">Neural Engine Active...</h3>
            <p>Deconstructing career metrics, analyzing semantic skills, and predicting cultural fit.</p>
          </div>
        )}

        {status === "success" && results && (
          <div className={styles.resultsZone}>
            <div className={styles.successHeader}>
              <CheckCircle2 size={48} color="var(--success)" className={styles.successIcon} />
              <h3>Analysis Complete!</h3>
            </div>
            
            <div className={styles.topMetrics}>
              <div className={styles.metricCard}>
                <h4>Overall Match Score</h4>
                <div className={styles.scoreCircle}>{results.score}%</div>
              </div>
              <div className={styles.metricCard}>
                <h4>Cultural Fit</h4>
                <div className={styles.scoreCircle} style={{borderColor: 'var(--accent)', color: 'var(--accent)'}}>{results.culturalFit}%</div>
              </div>
              <div className={styles.metricCard}>
                <h4>Suggested Role</h4>
                <div className={styles.metricValue}>{results.suggestedRole}</div>
                <div className={styles.metricSub}>{results.estimatedSalary}</div>
              </div>
            </div>

            <div className={styles.dataGrid}>
              <div className={styles.dataCol}>
                <h4 className="flex items-center gap-2"><Target size={18} color="var(--primary)"/> Extracted Superpowers</h4>
                <div className={styles.tags}>
                  {results.skills.map((skill: string) => (
                    <span key={skill} className={styles.tag}>{skill}</span>
                  ))}
                </div>
                
                <h4 className="mt-6 text-success">Core Strengths</h4>
                <ul>
                  {results.strengths.map((str: string, idx: number) => <li key={idx}>{str}</li>)}
                </ul>

                <h4 className="mt-6 text-danger">Areas for Growth</h4>
                <ul className={styles.dangerList}>
                  {results.weaknesses.map((weak: string, idx: number) => <li key={idx}>{weak}</li>)}
                </ul>
              </div>
              
              <div className={styles.dataCol}>
                <h4 className="flex items-center gap-2"><Briefcase size={18} color="var(--accent)"/> Experience Highlights</h4>
                <ul className={styles.highlightList}>
                  {results.experience.map((exp: string, idx: number) => (
                    <li key={idx} className={styles.expCard}>{exp}</li>
                  ))}
                </ul>
              </div>
            </div>

            <button onClick={() => { setStatus("idle"); setFile(null); }} className="btn btn-secondary mt-8">
              Analyze Another Resume
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
