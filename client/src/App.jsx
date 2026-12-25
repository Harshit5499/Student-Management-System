import Attendance from "./Attendance";
import Results from "./Results";
import Courses from "./Courses";
import Settings from "./Settings";
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink
} from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  ClipboardCheck,
  GraduationCap,
  BookOpen,
  Search,
  Bell,
  Plus,
  ArrowUpRight,
  Menu,
  X,
  Settings as SettingsIcon
} from "lucide-react"; 

import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent
} from "./services/api";

import "./App.css";

function Sidebar({ closeSidebar }) {
  const links = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Students", path: "/students", icon: Users },
    { name: "Attendance", path: "/attendance", icon: ClipboardCheck },
    { name: "Results", path: "/results", icon: GraduationCap },
    { name: "Courses", path: "/courses", icon: BookOpen },
    { name: "Settings", path: "/settings", icon: SettingsIcon }
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <GraduationCap size={25} />
        </div>
        <div>
          <h2>EduManage</h2>
          <span>STUDENT PORTAL</span>
        </div>
        <button className="mobile-close" onClick={closeSidebar}>
          <X size={20} />
        </button>
      </div>

      <p className="menu-label">MAIN MENU</p>

      <nav>
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={closeSidebar}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{link.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="admin-profile">
          <div className="avatar">A</div>
          <div>
            <strong>Administrator</strong>
            <span>Admin Account</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

function Header({ onMenuClick }) {
  return (
    <header className="topbar">
      <div className="header-left">
        <button className="mobile-menu" onClick={onMenuClick}>
          <Menu size={22} />
        </button>
        <div>
          <p className="breadcrumb">Pages / Dashboard</p>
          <h2>Dashboard Overview</h2>
        </div>
      </div>

      <div className="header-actions">
        <div className="search-box">
          <Search size={17} />
          <input placeholder="Search anything..." />
        </div>

        <button className="notification-btn" aria-label="Notifications">
          <Bell size={19} />
          <span></span>
        </button>
      </div>
    </header>
  );
}

function Dashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const result = await getStudents();
        setStudents(result.data || []);
      } catch (err) {
        setError("Unable to load student records. Check your backend.");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const activeStudents = students.filter(
    (student) => student.status === "Active"
  ).length;

  const stats = [
    {
      title: "Total Students",
      value: students.length,
      icon: Users,
      color: "blue",
      change: "Registered students"
    },
    {
      title: "Active Students",
      value: activeStudents,
      icon: GraduationCap,
      color: "green",
      change: "Currently active"
    },
    {
      title: "Inactive Students",
      value: students.length - activeStudents,
      icon: ClipboardCheck,
      color: "orange",
      change: "Inactive records"
    },
    {
      title: "Departments",
      value: new Set(students.map((s) => s.department)).size,
      icon: BookOpen,
      color: "purple",
      change: "Unique departments"
    }
  ];

  return (
    <>
      <div className="welcome-section">
        <div>
          <h1>Welcome back, Admin! 👋</h1>
          <p>Here's what's happening in your institution today.</p>
        </div>

        <NavLink to="/students" className="primary-btn">
          <Plus size={18} />
          Manage Students
        </NavLink>
      </div>

      {error && <div className="error-message">{error}</div>}

      <section className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>
              <div className="stat-top">
                <div className={`stat-icon ${stat.color}`}>
                  <Icon size={22} />
                </div>
                <ArrowUpRight size={19} className="stat-arrow" />
              </div>

              <p>{stat.title}</p>
              <h2>{loading ? "..." : stat.value}</h2>
              <span>{stat.change}</span>
            </div>
          );
        })}
      </section>

      <section className="content-card">
        <div className="section-heading">
          <div>
            <h2>Recent Students</h2>
            <p>Recently registered students in your institution.</p>
          </div>

          <NavLink to="/students" className="view-all">
            View All <ArrowUpRight size={16} />
          </NavLink>
        </div>

        {loading ? (
          <p className="empty-message">Loading student records...</p>
        ) : students.length === 0 ? (
          <p className="empty-message">
            No students found. Add your first student to get started.
          </p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Student ID</th>
                  <th>Department</th>
                  <th>Course</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {students.slice(0, 5).map((student) => (
                  <tr key={student._id}>
                    <td>
                      <div className="student-cell">
                        <div className="student-avatar">
                          {student.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <strong>{student.name}</strong>
                          <span>{student.email}</span>
                        </div>
                      </div>
                    </td>
                    <td>{student.studentId}</td>
                    <td>{student.department}</td>
                    <td>{student.course}</td>
                    <td>
                      <span
                        className={`status ${
                          student.status === "Active" ? "active-status" : "inactive-status"
                        }`}
                      >
                        {student.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}


function Students() {
  const emptyForm = {
    studentId: "",
    name: "",
    email: "",
    phone: "",
    gender: "Male",
    dateOfBirth: "",
    department: "",
    course: "",
    year: 1,
    address: "",
    status: "Active"
  };

  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchStudents = async () => {
    try {
      const result = await getStudents();
      setStudents(result.data || []);
      setError("");
    } catch (err) {
      setError("Unable to load students. Check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: name === "year" ? Number(value) : value
    }));
  };

  const openAddForm = () => {
    setEditingId(null);
    setFormData({ ...emptyForm });
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const openEditForm = (student) => {
    setEditingId(student._id);

    setFormData({
      studentId: student.studentId,
      name: student.name,
      email: student.email,
      phone: student.phone,
      gender: student.gender,
      dateOfBirth: student.dateOfBirth?.substring(0, 10) || "",
      department: student.department,
      course: student.course,
      year: student.year,
      address: student.address,
      status: student.status
    });

    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      if (editingId) {
        await updateStudent(editingId, formData);
        setSuccess("Student updated successfully!");
      } else {
        await addStudent(formData);
        setSuccess("Student added successfully!");
      }

      setShowForm(false);
      setFormData({ ...emptyForm });
      setEditingId(null);

      await fetchStudents();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    try {
      await deleteStudent(id);
      setSuccess("Student deleted successfully!");
      setError("");
      await fetchStudents();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete student."
      );
    }
  };

  const filteredStudents = students.filter((student) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      student.name.toLowerCase().includes(searchText) ||
      student.studentId.toLowerCase().includes(searchText) ||
      student.email.toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "All" ||
      student.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="students-page">

      <div className="students-heading">
        <div>
          <h1>Student Management</h1>
          <p>Add, view, update and manage student records.</p>
        </div>

        <button className="primary-btn" onClick={openAddForm}>
          <Plus size={18} />
          Add Student
        </button>
      </div>

      {success && (
        <div className="success-message">{success}</div>
      )}

      {error && (
        <div className="error-message">{error}</div>
      )}

      <div className="content-card">

        <div className="student-toolbar">

          <div className="student-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search by name, ID or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Students</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <span className="count-label">
            {filteredStudents.length} Students
          </span>

        </div>

        {loading ? (
          <p className="empty-message">Loading students...</p>
        ) : filteredStudents.length === 0 ? (
          <p className="empty-message">
            No matching students found. Add a student to get started.
          </p>
        ) : (

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Student ID</th>
                  <th>Department</th>
                  <th>Course</th>
                  <th>Year</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student._id}>

                    <td>
                      <div className="student-cell">
                        <div className="student-avatar">
                          {student.name.charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <strong>{student.name}</strong>
                          <span>{student.email}</span>
                        </div>
                      </div>
                    </td>

                    <td>{student.studentId}</td>
                    <td>{student.department}</td>
                    <td>{student.course}</td>
                    <td>{student.year}</td>

                    <td>
                      <span className={`status ${
                        student.status === "Active"
                          ? "active-status"
                          : "inactive-status"
                      }`}>
                        {student.status}
                      </span>
                    </td>

                    <td>
                      <div className="action-buttons">

                        <button
                          className="edit-btn"
                          title="Edit student"
                          onClick={() => openEditForm(student)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          title="Delete student"
                          onClick={() => handleDelete(student._id)}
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

      {showForm && (
        <div className="modal-overlay">

          <div className="student-modal">

            <div className="modal-heading">
              <div>
                <h2>
                  {editingId ? "Edit Student" : "Add New Student"}
                </h2>
                <p>Enter the student's information below.</p>
              </div>

              <button
                className="modal-close"
                onClick={() => setShowForm(false)}
                type="button"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="form-grid">

                <div className="form-group">
                  <label>Student ID *</label>
                  <input
                    name="studentId"
                    value={formData.studentId}
                    onChange={handleChange}
                    placeholder="e.g. STU001"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="student@example.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Gender *</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    required
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Date of Birth *</label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Department *</label>
                  <input
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    placeholder="e.g. Computer Science"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Course *</label>
                  <input
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    placeholder="e.g. B.Tech"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Academic Year *</label>
                  <select
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                  >
                    {[1, 2, 3, 4, 5, 6].map((year) => (
                      <option key={year} value={year}>
                        Year {year}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                <div className="form-group full-width">
                  <label>Address *</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter residential address"
                    required
                    rows="3"
                  />
                </div>

              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update Student"
                      : "Save Student"}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}


function Placeholder({ title }) {
  return (
    <section className="content-card placeholder">
      <h2>{title}</h2>
      <p>This module will be implemented in our next development steps.</p>
    </section>
  );
}

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="app-layout">
        {sidebarOpen && (
          <div
            className="sidebar-overlay"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <div className={sidebarOpen ? "sidebar-container open" : "sidebar-container"}>
          <Sidebar closeSidebar={() => setSidebarOpen(false)} />
        </div>

        <main className="main-content">
          <Header onMenuClick={() => setSidebarOpen(true)} />

          <div className="page-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/students" element={<Students />} />
              <Route path="/attendance" element={<Attendance />} />
              <Route path="/results" element={<Results />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
