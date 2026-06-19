import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [salary, setSalary] = useState("");
  const [jobs, setJobs] = useState([]);

  const API = "https://job-portal-backend-lnoy.onrender.com";

  const addJob = async () => {
    await axios.post(`${API}/jobs`, {
      title,
      company,
      salary
    });

    loadJobs();
  };

  const loadJobs = async () => {
    const res = await axios.get(`${API}/jobs`);
    setJobs(res.data);
  };

  useEffect(() => {
    loadJobs();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Job Portal 🚀</h1>

      <input placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
      <input placeholder="Company" onChange={(e) => setCompany(e.target.value)} />
      <input placeholder="Salary" onChange={(e) => setSalary(e.target.value)} />

      <button onClick={addJob}>Add Job</button>

      <h2>Jobs List</h2>

      {jobs.map((job, i) => (
        <div key={i} style={{ border: "1px solid black", margin: 5, padding: 10 }}>
          <h3>{job.title}</h3>
          <p>{job.company}</p>
          <p>{job.salary}</p>
        </div>
      ))}
    </div>
  );
}

export default App;