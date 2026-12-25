
import { useEffect, useMemo, useState } from "react";
import {
  getCourses,
  addCourse,
  updateCourse,
  deleteCourse,
  getStudents
} from "./services/api";
import {
  BookOpen,
  Plus,
  Search,
  Pencil,
  Trash2,
  Users,
  GraduationCap,
  X
} from "lucide-react";
import "./Modules.css";

const INITIAL_FORM = {
  courseCode: "",
  name: "",
  department: "",
  duration: 4,
  description: "",
  status: "Active"
};

function Courses() {
  const [courses, setCourses] = useState([]);
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(INITIAL_FORM);
  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const [courseResponse, studentResponse] = await Promise.all([
        getCourses(),
        getStudents()
      ]);

      setCourses(courseResponse.data || []);
      setStudents(studentResponse.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load courses. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const studentCounts = useMemo(() => {
    const counts = {};

    students.forEach((student) => {
      const courseName = student.course?.trim().toLowerCase();

      if (courseName) {
        counts[courseName] = (counts[courseName] || 0) + 1;
      }
    });

    return counts;
  }, [students]);

  const totalStudents = students.length;

  const activeCourses = courses.filter(
    (course) => course.status === "Active"
  ).length;

  const filteredCourses = courses.filter((course) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      course.name.toLowerCase().includes(searchText) ||
      course.courseCode.toLowerCase().includes(searchText) ||
      course.department.toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "All" || course.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: name === "duration" ? Number(value) : value
    }));
  };

  const openAddForm = () => {
    setForm(INITIAL_FORM);
    setEditingId(null);
    setShowForm(true);
    setError("");
    setSuccess("");
  };

  const handleEdit = (course) => {
    setForm({
      courseCode: course.courseCode,
      name: course.name,
      department: course.department,
      duration: course.duration,
      description: course.description || "",
      status: course.status
    });

    setEditingId(course._id);
    setShowForm(true);
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      if (editingId) {
        await updateCourse(editingId, form);
        setSuccess("Course updated successfully!");
      } else {
        await addCourse(form);
        setSuccess("Course added successfully!");
      }

      setShowForm(false);
      setForm(INITIAL_FORM);
      setEditingId(null);

      await loadData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save course. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await deleteCourse(id);

      setSuccess("Course deleted successfully!");
      await loadData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete course."
      );
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(INITIAL_FORM);
  };

  return (
    <div className="module-page">
      <div className="module-header">
        <div>
          <h1>Course Management</h1>
          <p>Manage academic courses and student enrollment.</p>
        </div>

        <button className="primary-btn" onClick={openAddForm}>
          <Plus size={18} />
          Add Course
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <div>
            <p>Total Courses</p>
            <h2>{courses.length}</h2>
          </div>
          <BookOpen size={28} />
        </div>

        <div className="stat-card">
          <div>
            <p>Active Courses</p>
            <h2>{activeCourses}</h2>
          </div>
          <GraduationCap size={28} />
        </div>

        <div className="stat-card">
          <div>
            <p>Total Students</p>
            <h2>{totalStudents}</h2>
          </div>
          <Users size={28} />
        </div>
      </div>

      {showForm && (
        <div className="content-card">
          <div className="module-header">
            <h2>{editingId ? "Edit Course" : "Add New Course"}</h2>

            <button
              type="button"
              className="cancel-btn"
              onClick={handleCancel}
              aria-label="Close form"
            >
              <X size={18} />
            </button>
          </div>

          <form className="module-form" onSubmit={handleSubmit}>
            <div>
              <label>Course Code *</label>
              <input
                type="text"
                name="courseCode"
                placeholder="Example: CSE101"
                value={form.courseCode}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Course Name *</label>
              <input
                type="text"
                name="name"
                placeholder="Example: Computer Science"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Department *</label>
              <input
                type="text"
                name="department"
                placeholder="Example: Computer Science"
                value={form.department}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Duration (Years) *</label>
              <input
                type="number"
                name="duration"
                min="1"
                max="10"
                value={form.duration}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div className="full-width">
              <label>Description</label>
              <textarea
                name="description"
                placeholder="Enter course description"
                value={form.description}
                onChange={handleChange}
                rows="3"
              />
            </div>

            <div className="module-form-actions">
              <button
                type="submit"
                className="primary-btn"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Course"
                    : "Save Course"}
              </button>

              <button
                type="button"
                className="cancel-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="content-card">
        <div className="module-toolbar">
          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search by course name, code or department..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        {loading ? (
          <p className="empty-message">Loading courses...</p>
        ) : filteredCourses.length === 0 ? (
          <p className="empty-message">No courses found.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Course Code</th>
                  <th>Course Name</th>
                  <th>Department</th>
                  <th>Duration</th>
                  <th>Students</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredCourses.map((course) => {
                  const count =
                    studentCounts[course.name.trim().toLowerCase()] || 0;

                  return (
                    <tr key={course._id}>
                      <td>{course.courseCode}</td>
                      <td>
                        <strong>{course.name}</strong>
                        {course.description && (
                          <small>{course.description}</small>
                        )}
                      </td>
                      <td>{course.department}</td>
                      <td>{course.duration} Years</td>
                      <td>{count}</td>
                      <td>
                        <span
                          className={`status ${
                            course.status === "Active"
                              ? "active-status"
                              : "inactive-status"
                          }`}
                        >
                          {course.status}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="edit-btn"
                            onClick={() => handleEdit(course)}
                            title="Edit course"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(course._id)}
                            title="Delete course"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Courses;
