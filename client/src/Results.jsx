import { useEffect, useState } from "react";

import {
  getStudents,
  getResults,
  addResult,
  updateResult,
  deleteResult
} from "./services/api";

import "./Modules.css";

function Results() {
  const emptyForm = {
    student: "",
    examName: "",
    subject: "",
    marksObtained: "",
    totalMarks: "100",
    examDate: new Date().toISOString().slice(0, 10),
    remarks: ""
  };

  const [students, setStudents] = useState([]);
  const [results, setResults] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");

  const loadData = async () => {
    try {
      const [studentData, resultData] = await Promise.all([
        getStudents(),
        getResults()
      ]);

      setStudents(studentData.data || []);
      setResults(resultData.data || []);
      setError("");
    } catch (err) {
      setError("Unable to load results.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const resetForm = () => {
    setFormData({ ...emptyForm });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const obtained = Number(formData.marksObtained);
    const total = Number(formData.totalMarks);

    if (obtained < 0 || total <= 0 || obtained > total) {
      setError("Please enter valid marks. Obtained marks cannot exceed total marks.");
      return;
    }

    try {
      const data = {
        ...formData,
        marksObtained: obtained,
        totalMarks: total
      };

      if (editingId) {
        await updateResult(editingId, data);
        setSuccess("Result updated successfully!");
      } else {
        await addResult(data);
        setSuccess("Result added successfully!");
      }

      setError("");
      resetForm();
      await loadData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save result."
      );
    }
  };

  const handleEdit = (result) => {
    setEditingId(result._id);

    setFormData({
      student: result.student?._id || "",
      examName: result.examName,
      subject: result.subject,
      marksObtained: String(result.marksObtained),
      totalMarks: String(result.totalMarks),
      examDate: result.examDate.slice(0, 10),
      remarks: result.remarks || ""
    });

    setError("");
    setSuccess("");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this result?")) {
      return;
    }

    try {
      await deleteResult(id);
      setSuccess("Result deleted successfully!");
      setError("");
      await loadData();
    } catch (err) {
      setError("Unable to delete result.");
    }
  };

  const filteredResults = results.filter((result) => {
    const searchText = search.toLowerCase();

    return (
      (result.student?.name || "").toLowerCase().includes(searchText) ||
      (result.student?.studentId || "").toLowerCase().includes(searchText) ||
      result.subject.toLowerCase().includes(searchText) ||
      result.examName.toLowerCase().includes(searchText)
    );
  });

  const averagePercentage = results.length
    ? (
        results.reduce(
          (sum, result) => sum + result.percentage,
          0
        ) / results.length
      ).toFixed(2)
    : "0.00";

  const passedResults = results.filter(
    (result) => result.percentage >= 40
  ).length;

  return (
    <div className="module-page">
      <div className="module-heading">
        <div>
          <h1>Results Management</h1>
          <p>Add, update and manage examination results.</p>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="module-stats">
        <div className="module-stat">
          <span>Total Results</span>
          <h2>{results.length}</h2>
        </div>

        <div className="module-stat">
          <span>Passed</span>
          <h2>{passedResults}</h2>
        </div>

        <div className="module-stat">
          <span>Failed</span>
          <h2>{results.length - passedResults}</h2>
        </div>

        <div className="module-stat">
          <span>Average Percentage</span>
          <h2>{averagePercentage}%</h2>
        </div>
      </div>

      <div className="content-card module-card">
        <h2>{editingId ? "Edit Result" : "Add Examination Result"}</h2>

        <form className="module-form" onSubmit={handleSubmit}>
          <div>
            <label>Student</label>
            <select
              name="student"
              value={formData.student}
              onChange={handleChange}
              required
            >
              <option value="">Select Student</option>

              {students.map((student) => (
                <option key={student._id} value={student._id}>
                  {student.name} ({student.studentId})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>Exam Name</label>
            <input
              name="examName"
              value={formData.examName}
              onChange={handleChange}
              placeholder="e.g. Mid Semester"
              required
            />
          </div>

          <div>
            <label>Subject</label>
            <input
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="e.g. Data Structures"
              required
            />
          </div>

          <div>
            <label>Exam Date</label>
            <input
              type="date"
              name="examDate"
              value={formData.examDate}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Marks Obtained</label>
            <input
              type="number"
              name="marksObtained"
              value={formData.marksObtained}
              onChange={handleChange}
              min="0"
              step="0.01"
              required
            />
          </div>

          <div>
            <label>Total Marks</label>
            <input
              type="number"
              name="totalMarks"
              value={formData.totalMarks}
              onChange={handleChange}
              min="1"
              step="0.01"
              required
            />
          </div>

          <div className="module-full-width">
            <label>Remarks</label>
            <input
              name="remarks"
              value={formData.remarks}
              onChange={handleChange}
              placeholder="Optional remarks"
            />
          </div>

          <div className="module-form-actions">
            <button type="submit" className="primary-btn">
              {editingId ? "Update Result" : "Save Result"}
            </button>

            {editingId && (
              <button
                type="button"
                className="cancel-btn"
                onClick={resetForm}
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="content-card module-card">
        <div className="module-toolbar">
          <h2>Examination Records</h2>

          <input
            type="text"
            placeholder="Search student, subject or exam..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <p className="empty-message">Loading results...</p>
        ) : filteredResults.length === 0 ? (
          <p className="empty-message">No examination results found.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Exam</th>
                  <th>Subject</th>
                  <th>Marks</th>
                  <th>Percentage</th>
                  <th>Grade</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredResults.map((result) => (
                  <tr key={result._id}>
                    <td>
                      {result.student?.name || "Unknown"}
                      <br />
                      <small>
                        {result.student?.studentId || ""}
                      </small>
                    </td>

                    <td>{result.examName}</td>
                    <td>{result.subject}</td>

                    <td>
                      {result.marksObtained} / {result.totalMarks}
                    </td>

                    <td>{result.percentage}%</td>
                    <td>
                      <span className={`status ${
                        result.percentage >= 40
                          ? "active-status"
                          : "inactive-status"
                      }`}>
                        {result.grade}
                      </span>
                    </td>

                    <td>
                      <div className="action-buttons">
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(result)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(result._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Results;