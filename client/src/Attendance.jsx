import { useEffect, useState } from "react";
import {
  getStudents,
  getAttendance,
  addAttendance,
  updateAttendance,
  deleteAttendance
} from "./services/api";

import "./Modules.css";

function Attendance() {
  const [students, setStudents] = useState([]);
  const [records, setRecords] = useState([]);
  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10)
  );

  const [filterStatus, setFilterStatus] = useState("All");
  const [student, setStudent] = useState("");
  const [status, setStatus] = useState("Present");
  const [remarks, setRemarks] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadData = async () => {
    try {
      const [studentData, attendanceData] = await Promise.all([
        getStudents(),
        getAttendance()
      ]);

      setStudents(studentData.data || []);
      setRecords(attendanceData.data || []);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load attendance records."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const resetForm = () => {
    setStudent("");
    setStatus("Present");
    setRemarks("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = {
        student,
        date,
        status,
        remarks
      };

      if (editingId) {
        await updateAttendance(editingId, data);
        setSuccess("Attendance updated successfully!");
      } else {
        await addAttendance(data);
        setSuccess("Attendance marked successfully!");
      }

      setError("");
      resetForm();
      await loadData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save attendance."
      );
    }
  };

  const handleEdit = (record) => {
    setEditingId(record._id);
    setStudent(record.student?._id || "");
    setDate(record.date.slice(0, 10));
    setStatus(record.status);
    setRemarks(record.remarks || "");
    setSuccess("");
    setError("");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this attendance record?")) return;

    try {
      await deleteAttendance(id);
      setSuccess("Attendance deleted successfully!");
      setError("");
      await loadData();
    } catch (err) {
      setError("Unable to delete attendance.");
    }
  };

  const filteredRecords = records.filter((record) => {
    const matchesStatus =
      filterStatus === "All" || record.status === filterStatus;

    const matchesDate =
      record.date.slice(0, 10) === date;

    return matchesStatus && matchesDate;
  });

  const presentCount = filteredRecords.filter(
    (r) => r.status === "Present"
  ).length;

  const absentCount = filteredRecords.filter(
    (r) => r.status === "Absent"
  ).length;

  const lateCount = filteredRecords.filter(
    (r) => r.status === "Late"
  ).length;

  return (
    <div className="module-page">
      <div className="module-heading">
        <div>
          <h1>Attendance Management</h1>
          <p>Record and manage student attendance.</p>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="module-stats">
        <div className="module-stat">
          <span>Present</span>
          <h2>{presentCount}</h2>
        </div>

        <div className="module-stat">
          <span>Absent</span>
          <h2>{absentCount}</h2>
        </div>

        <div className="module-stat">
          <span>Late</span>
          <h2>{lateCount}</h2>
        </div>

        <div className="module-stat">
          <span>Total Records</span>
          <h2>{filteredRecords.length}</h2>
        </div>
      </div>

      <div className="content-card module-card">
        <h2>{editingId ? "Edit Attendance" : "Mark Attendance"}</h2>

        <form className="module-form" onSubmit={handleSubmit}>
          <div>
            <label>Student</label>
            <select
              value={student}
              onChange={(e) => setStudent(e.target.value)}
              required
            >
              <option value="">Select Student</option>

              {students.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name} ({s.studentId})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
              <option value="Late">Late</option>
            </select>
          </div>

          <div>
            <label>Remarks</label>
            <input
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="Optional remarks"
            />
          </div>

          <div className="module-form-actions">
            <button type="submit" className="primary-btn">
              {editingId ? "Update Attendance" : "Save Attendance"}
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
          <h2>Attendance Records</h2>

          <div className="module-filters">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
              <option value="Late">Late</option>
            </select>
          </div>
        </div>

        {loading ? (
          <p className="empty-message">Loading attendance...</p>
        ) : filteredRecords.length === 0 ? (
          <p className="empty-message">No attendance records found.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Student ID</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Remarks</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredRecords.map((record) => (
                  <tr key={record._id}>
                    <td>{record.student?.name || "Unknown"}</td>
                    <td>{record.student?.studentId || "-"}</td>
                    <td>{record.date.slice(0, 10)}</td>
                    <td>
                      <span className={`status ${
                        record.status === "Present"
                          ? "active-status"
                          : "inactive-status"
                      }`}>
                        {record.status}
                      </span>
                    </td>
                    <td>{record.remarks || "-"}</td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(record)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(record._id)}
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

export default Attendance;