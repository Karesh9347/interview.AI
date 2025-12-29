import React, { useState, useEffect } from "react";
import { Modal } from "react-bootstrap";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import dummyDrives from "../assets/drives";
import "../styles/theme.css";

// Register chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const Placements = () => {
  const [drives, setDrives] = useState([]);
  const [selectedDrive, setSelectedDrive] = useState(null);
  const [createPopupShow, setCreatePopupShow] = useState(false);
  const [hoveredDriveId, setHoveredDriveId] = useState(null);

  // Interview rounds modal state kept as before (not shown here) — unchanged
  const [roundsShow, setRoundsShow] = useState(false);
  const [roundStep, setRoundStep] = useState(1);
  const [roundsConfig, setRoundsConfig] = useState({
    round1: { link: "", role: "", requirements: "", jobDescription: "", experience: "", skills: "", anyOther: "", required: true },
    round2: { numProgramming: 1, selectedLanguages: ["Java"], numSQL: 0, programmingQuestions: [""], sqlQuestions: [], required: true },
    round3: { durationMinutes: 30, panelists: "", passScore: 70, required: false, generateFromResume: false, generateForCodingInterview: false, generatedResumeQuestions: [], numGeneratedCoding: 0, generatedCodingQuestions: [] },
  });

  const updateRound = (round, changes) => setRoundsConfig((r) => ({ ...r, [round]: { ...r[round], ...changes } }));

  useEffect(() => setDrives(dummyDrives || []), []);

  useEffect(() => {
    const n = roundsConfig.round2.numProgramming;
    setRoundsConfig((r) => ({ ...r, round2: { ...r.round2, programmingQuestions: Array.from({ length: n }, (_, i) => r.round2.programmingQuestions[i] || "") } }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roundsConfig.round2.numProgramming]);

  useEffect(() => {
    const n = roundsConfig.round2.numSQL;
    setRoundsConfig((r) => ({ ...r, round2: { ...r.round2, sqlQuestions: Array.from({ length: n }, (_, i) => r.round2.sqlQuestions[i] || "") } }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roundsConfig.round2.numSQL]);

  // keep generated coding questions in sync with requested number in round3
  useEffect(() => {
    const n = roundsConfig.round3.numGeneratedCoding || 0;
    setRoundsConfig((r) => ({ ...r, round3: { ...r.round3, generatedCodingQuestions: Array.from({ length: n }, (_, i) => r.round3.generatedCodingQuestions[i] || "") } }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roundsConfig.round3.numGeneratedCoding]);

  // Generate simple screening questions from resume/role/skills
  const generateResumeQuestions = () => {
    const skills = (roundsConfig.round1.skills || "").split(",").map(s => s.trim()).filter(Boolean);
    const questions = [];
    if (skills.length) {
      skills.slice(0, 6).forEach((skill) => {
        questions.push(`Describe your experience with ${skill}. Give an example project where you used ${skill} and the result.`);
      });
    }
    questions.push("Walk me through your most significant project listed on your resume and your contributions.");
    questions.push("What challenges did you face in your previous projects and how did you overcome them?");
    questions.push("Why are you interested in this role and how does your background match the requirements?");

    setRoundsConfig(r => ({ ...r, round3: { ...r.round3, generatedResumeQuestions: questions } }));
  };

  // Generate coding interview questions (simple templates) using preferred languages
  const generateCodingQuestions = (count = 3) => {
    const langs = roundsConfig.round2.selectedLanguages && roundsConfig.round2.selectedLanguages.length ? roundsConfig.round2.selectedLanguages : ['preferred language'];
    const templates = [
      'Implement a function to reverse a linked list. Optimize for O(n) time and O(1) space.',
      'Given an array of integers, return indices of two numbers that add up to a given target.',
      'Find the longest substring without repeating characters in a string.',
      'Merge overlapping intervals from a list of intervals.',
      'Design and implement an LRU cache with get and put operations.',
      'Given a binary tree, return its level order traversal (breadth-first).',
      'Compute the nth Fibonacci number efficiently (avoid naive recursion).',
      'Given a directed graph, detect if there is a cycle.',
      'Find the kth largest element in an unsorted array.',
      'Given a grid with obstacles, find the shortest path from start to end (BFS).'
    ];

    const questions = Array.from({ length: count }, (_, i) => {
      const template = templates[i % templates.length];
      const lang = langs[i % langs.length];
      return `${template} (Preferred language: ${lang})`;
    });

    setRoundsConfig(r => ({ ...r, round3: { ...r.round3, generatedCodingQuestions: questions, numGeneratedCoding: count } }));
  };

  const handleSelectDrive = (drive) => setSelectedDrive(drive);
  const handleBack = () => setSelectedDrive(null);

  const chartData = selectedDrive
    ? {
        labels: selectedDrive.topScores.map((_, idx) => `#${idx + 1}`),
        datasets: [
          { label: "Top Resume Scores", data: selectedDrive.topScores, fill: false, backgroundColor: "rgba(79,70,229,0.7)", borderColor: "rgba(79,70,229,1)", tension: 0.3 },
        ],
      }
    : null;

  const chartOptions = {
    responsive: true,
    plugins: { legend: { position: "top" }, title: { display: true, text: "Top Resume Scores" } },
    scales: { y: { min: 0, max: 100 } },
  };

  return (
    <div className="placements-root">
      <div className="placements-container">
        <div className="header-row">
          <div>
            <h4 style={{ margin: 0 }}>Placements Dashboard</h4>
            <div className="text-muted" style={{ fontSize: 12 }}>Manage placement drives, view participants and selected candidates.</div>
          </div>

          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <button className="action-btn" onClick={() => setCreatePopupShow(true)}>Create Placement Drive</button>
            <button className="action-btn action-outline" onClick={() => setRoundsShow(true)}>Configure Interview Rounds</button>
          </div>
        </div>

        {/* Selected drive modal (details) */}
        {selectedDrive ? (
          <Modal show={true} onHide={handleBack} dialogClassName="modal-90w" centered>
            <div style={{ display: "flex", flexDirection: "column", height: "90vh" }}>
              <div className="modal-header-custom">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <h5 style={{ margin: 0, fontWeight: 700 }}>{selectedDrive.name}</h5>
                    <div style={{ fontSize: 13 }}>{selectedDrive.openings} openings • Min score: {selectedDrive.minScore}</div>
                  </div>
                  <div>
                    <button className="action-btn action-outline" onClick={handleBack}>Close</button>
                  </div>
                </div>
              </div>

              <div style={{ padding: 16, overflowY: "auto", flex: 1 }}>
                <section style={{ marginBottom: 16 }}>
                  <div style={{ marginBottom: 8 }}><strong>Required Qualities:</strong> {selectedDrive.requiredQualities}</div>
                  <div style={{ marginBottom: 8 }}><strong>Qualifications:</strong> {selectedDrive.qualifications}</div>
                  <div style={{ marginBottom: 8 }}><strong>Participants:</strong> {selectedDrive.participants.length}</div>
                  <div style={{ marginBottom: 8 }}><strong>Selected Candidates:</strong> {selectedDrive.selected.length}</div>
                  {selectedDrive.link && <div style={{ marginBottom: 8 }}><strong>Link:</strong> <a href={selectedDrive.link} target="_blank" rel="noreferrer">{selectedDrive.link}</a></div>}
                </section>

                <section style={{ marginBottom: 16 }}>
                  {chartData && <div style={{ height: 220 }}><Line data={chartData} options={chartOptions} /></div>}
                </section>

                <section>
                  <h6 style={{ marginBottom: 8 }}>Participant List</h6>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {selectedDrive.participants.map((p) => (
                      <li key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 6px", borderBottom: "1px solid #f0f0f0" }}>
                        <div>
                          <div style={{ fontWeight: 600 }}>{p.name}</div>
                          <div style={{ color: "#6c757d", fontSize: 12 }}>Resume score: {p.score}</div>
                        </div>
                        <div style={{ fontWeight: 600 }}>{p.score}</div>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <div className="modal-footer-custom">
                <div>
                  <button className="action-btn action-outline" onClick={handleBack}>Back</button>
                </div>
              </div>
            </div>
          </Modal>
        ) : (
          <>

            <div className="panel">
              <ul className="drive-list">
                {drives.map((d) => (
                  <li key={d.id} className="drive-item" onClick={() => handleSelectDrive(d)}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: '100%' }}>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 15 }}>{d.name} <span className="badge-pill">{d.openings} Openings</span></div>
                        <div style={{ color: "var(--muted)", fontSize: 13, marginTop: 4 }}>Min Score: {d.minScore} • Participants: {d.participants.length}</div>
                      </div>
                      <div style={{ color: "var(--muted)", fontSize: 13 }}>{new Date(d.createdAt).toLocaleDateString()}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}

        {/* Interview rounds configuration modal (3 steps) */}
        <Modal show={roundsShow} onHide={() => setRoundsShow(false)} size="lg" centered>
          <div style={{ display: "flex", flexDirection: "column", height: "80vh" }}>
            <div className="modal-header-custom">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ color: '#fff' }}>
                  <strong>Configure Interview Rounds</strong>
                  <div style={{ fontSize: 12}}>Step {roundStep} of 3</div>
                </div>
                <div>
                  <button className="action-btn action-outline" onClick={() => setRoundsShow(false)}>Close</button>
                </div>
              </div>
            </div>

            <div style={{ padding: 16, overflowY: "auto", flex: 1 }}>
              {roundStep === 1 && (
                <div>
                  <h6>Round 1 — Resume Filter</h6>
                  <div style={{ marginBottom: 8 }}>
                    <label className="form-label">Application Link</label>
                    <input className="form-control" value={roundsConfig.round1.link} onChange={(e) => updateRound('round1', { link: e.target.value })} />
                  </div>
                  <div style={{ marginBottom: 8 }}>
                    <label className="form-label">Role</label>
                    <input className="form-control" value={roundsConfig.round1.role} onChange={(e) => updateRound('round1', { role: e.target.value })} />
                  </div>
                  <div style={{ marginBottom: 8 }}>
                    <label className="form-label">Requirements</label>
                    <textarea className="form-control" rows={3} value={roundsConfig.round1.requirements} onChange={(e) => updateRound('round1', { requirements: e.target.value })} />
                  </div>
                  <div style={{ marginBottom: 8 }}>
                    <label className="form-label">Job Description</label>
                    <textarea className="form-control" rows={3} value={roundsConfig.round1.jobDescription} onChange={(e) => updateRound('round1', { jobDescription: e.target.value })} />
                  </div>
                  <div style={{ marginBottom: 8 }}>
                    <label className="form-label">Experience (years)</label>
                    <input className="form-control" value={roundsConfig.round1.experience} onChange={(e) => updateRound('round1', { experience: e.target.value })} />
                  </div>
                  <div style={{ marginBottom: 8 }}>
                    <label className="form-label">Skills (comma separated)</label>
                    <input className="form-control" value={roundsConfig.round1.skills} onChange={(e) => updateRound('round1', { skills: e.target.value })} />
                  </div>
                  <div style={{ marginBottom: 8 }}>
                    <label className="form-label">Any other notes</label>
                    <textarea className="form-control" rows={2} value={roundsConfig.round1.anyOther} onChange={(e) => updateRound('round1', { anyOther: e.target.value })} />
                  </div>
                  <div style={{ marginTop: 6 }}>
                    <label className="inline-flex">
                      <input type="checkbox" checked={!!roundsConfig.round1.required} onChange={(e) => updateRound('round1', { required: e.target.checked })} />
                      <span style={{ fontSize: 13 }}> Required</span>
                    </label>
                  </div>
                </div>
              )}

              {roundStep === 2 && (
                <div>
                  <h6>Round 2 — Programming</h6>
                  <div style={{ marginBottom: 8 }}>
                    <label className="form-label">Number of programming questions</label>
                    <input type="number" min={0} className="form-control" value={roundsConfig.round2.numProgramming} onChange={(e) => updateRound('round2', { numProgramming: Number(e.target.value) })} />
                  </div>

                  <div style={{ marginBottom: 8 }}>
                    <label className="form-label">Languages</label>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {["Java", "Python", "C++", "JavaScript"].map((lang) => (
                        <label key={lang} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                          <input type="checkbox" checked={roundsConfig.round2.selectedLanguages.includes(lang)} onChange={(e) => {
                            const checked = e.target.checked;
                            updateRound('round2', { selectedLanguages: checked ? [...roundsConfig.round2.selectedLanguages, lang] : roundsConfig.round2.selectedLanguages.filter(l => l !== lang) });
                          }} />
                          <span style={{ fontSize: 13 }}>{lang}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div style={{ marginBottom: 8 }}>
                    <label className="form-label">Number of SQL questions</label>
                    <input type="number" min={0} className="form-control" value={roundsConfig.round2.numSQL} onChange={(e) => updateRound('round2', { numSQL: Number(e.target.value) })} />
                  </div>

                  <div style={{ marginTop: 12 }}>
                    <h6>Programming Questions</h6>
                    {roundsConfig.round2.programmingQuestions.map((q, idx) => (
                      <div key={idx} style={{ marginBottom: 8 }}>
                        <label style={{ fontSize: 13 }}>Question {idx + 1}</label>
                        <input className="form-control" value={q} onChange={(e) => {
                          const updated = [...roundsConfig.round2.programmingQuestions];
                          updated[idx] = e.target.value;
                          updateRound('round2', { programmingQuestions: updated });
                        }} />
                      </div>
                    ))}
                  </div>

                  <div style={{ marginTop: 12 }}>
                    <h6>SQL Questions</h6>
                    {roundsConfig.round2.sqlQuestions.map((q, idx) => (
                      <div key={idx} style={{ marginBottom: 8 }}>
                        <label style={{ fontSize: 13 }}>SQL Question {idx + 1}</label>
                        <input className="form-control" value={q} onChange={(e) => {
                          const updated = [...roundsConfig.round2.sqlQuestions];
                          updated[idx] = e.target.value;
                          updateRound('round2', { sqlQuestions: updated });
                        }} />
                      </div>
                    ))}
                  </div>

                </div>
              )}

              {roundStep === 3 && (
                <div>
                  <h6>Round 3 — HR Interview</h6>
                  <div style={{ marginBottom: 8 }}>
                    <label className="form-label">Duration (minutes)</label>
                    <input type="number" min={5} className="form-control" value={roundsConfig.round3.durationMinutes} onChange={(e) => updateRound('round3', { durationMinutes: Number(e.target.value) })} />
                  </div>
                  <div style={{ marginBottom: 8 }}>
                    <label className="form-label">Panelists (comma separated)</label>
                    <input className="form-control" value={roundsConfig.round3.panelists} onChange={(e) => updateRound('round3', { panelists: e.target.value })} />
                  </div>
                  <div style={{ marginBottom: 8 }}>
                    <label className="form-label">Pass score (%)</label>
                    <input type="number" min={0} max={100} className="form-control" value={roundsConfig.round3.passScore} onChange={(e) => updateRound('round3', { passScore: Number(e.target.value) })} />
                  </div>
                  <div style={{ marginTop: 6 }}>
                    <label className="inline-flex">
                      <input type="checkbox" checked={!!roundsConfig.round3.required} onChange={(e) => updateRound('round3', { required: e.target.checked })} />
                      <span style={{ fontSize: 13 }}> Required</span>
                    </label>
                  </div>

                  <div style={{ marginTop: 12 }}>
                    <label className="inline-flex">
                      <input type="checkbox" checked={!!roundsConfig.round3.generateFromResume} onChange={(e) => updateRound('round3', { generateFromResume: e.target.checked })} />
                      <span style={{ fontSize: 13 }}> Generate questions from resume</span>
                    </label>
                    {roundsConfig.round3.generateFromResume && (
                      <button className="action-btn small" style={{ marginLeft: 12 }} onClick={() => generateResumeQuestions()}>Generate</button>
                    )}
                  </div>

                  {roundsConfig.round3.generateFromResume && (
                    <div style={{ marginTop: 8 }}>
                      <label className="form-label">Generated questions (from resume)</label>
                      <textarea className="form-control" rows={4} value={roundsConfig.round3.generatedResumeQuestions.join('\n')} onChange={(e) => updateRound('round3', { generatedResumeQuestions: e.target.value.split('\n') })} />
                    </div>
                  )}

                  <div style={{ marginTop: 12 }}>
                    <label className="inline-flex">
                      <input type="checkbox" checked={!!roundsConfig.round3.generateForCodingInterview} onChange={(e) => updateRound('round3', { generateForCodingInterview: e.target.checked })} />
                      <span style={{ fontSize: 13 }}> Generate questions for coding interview</span>
                    </label>
                    {roundsConfig.round3.generateForCodingInterview && (
                      <button className="action-btn small" style={{ marginLeft: 12 }} onClick={() => generateCodingQuestions(roundsConfig.round3.numGeneratedCoding || 3)}>Generate</button>
                    )}
                  </div>

                  {roundsConfig.round3.generateForCodingInterview && (
                    <div style={{ marginTop: 8 }}>
                      <label className="form-label">Number of coding questions to generate</label>
                      <input type="number" min={0} className="form-control" value={roundsConfig.round3.numGeneratedCoding || 0} onChange={(e) => updateRound('round3', { numGeneratedCoding: Number(e.target.value) })} />

                      <div style={{ marginTop: 8 }}>
                        {roundsConfig.round3.generatedCodingQuestions.map((q, idx) => (
                          <div key={idx} style={{ marginBottom: 8 }}>
                            <label style={{ fontSize: 13 }}>Generated Coding Question {idx + 1}</label>
                            <input className="form-control" value={q} onChange={(e) => {
                              const updated = [...roundsConfig.round3.generatedCodingQuestions];
                              updated[idx] = e.target.value;
                              updateRound('round3', { generatedCodingQuestions: updated });
                            }} />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>
              )}
            </div>

            <div className="modal-footer-custom">
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div>{roundStep > 1 && <button className="action-btn action-outline" onClick={() => setRoundStep(roundStep - 1)}>Back</button>}</div>
                <div>
                  {roundStep < 3 && <button className="action-btn" onClick={() => setRoundStep(roundStep + 1)}>Next</button>}
                  {roundStep === 3 && <button className="action-btn save-btn" onClick={() => { console.log('Saved rounds config', roundsConfig); setRoundsShow(false); setRoundStep(1); }}>Save</button>}
                </div>
              </div>
            </div>
          </div>
        </Modal>

        {/* Create placement drive popup (simplified) */}
        <Modal show={createPopupShow} onHide={() => setCreatePopupShow(false)} size="lg" centered>
          <div className="modal-header-custom">
            <h5 style={{ margin: 0 }}>Create Placement Drive</h5>
            <button className="action-btn action-outline" onClick={() => setCreatePopupShow(false)}>Close</button>
          </div>

          <div style={{ padding: 16 }}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 13 }}>Drive Name</label>
              <input className="form-control" value={""} onChange={() => {}} />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 13 }}>Open Positions</label>
              <input type="number" min={1} className="form-control" value={1} onChange={() => {}} />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 13 }}>Minimum Score</label>
              <input type="number" min={0} max={100} className="form-control" value={50} onChange={() => {}} />
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
              <button className="action-btn action-outline" onClick={() => setCreatePopupShow(false)}>Cancel</button>
              <button className="action-btn" onClick={() => { console.log('Drive created'); setCreatePopupShow(false); }}>Create Drive</button>
            </div>
          </div>
        </Modal>

      </div>
    </div>
  );

}

export default Placements;
