
import { useEffect, useState } from "react";
import {
  getSettings,
  updateSettings
} from "./services/api";
import {
  User,
  Building2,
  GraduationCap,
  Bell,
  Save,
  RotateCcw
} from "lucide-react";
import "./Modules.css";

const INITIAL_SETTINGS = {
  adminName: "Admin",
  adminEmail: "",
  adminPhone: "",
  institutionName: "ABES Engineering College",
  institutionAddress: "",
  academicYear: "2026-2027",
  semester: "Odd",
  language: "English",
  emailNotifications: true,
  attendanceNotifications: true
};

function Settings() {
  const [settings, setSettings] = useState(INITIAL_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const loadSettings = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getSettings();

        if (response.data) {
          setSettings({
            ...INITIAL_SETTINGS,
            ...response.data
          });
        }
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load settings."
        );
      } finally {
        setLoading(false);
      }
    };

    loadSettings();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const response = await updateSettings(settings);

      if (response.data) {
        setSettings({
          ...INITIAL_SETTINGS,
          ...response.data
        });
      }

      setSuccess("Settings saved successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save settings."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    const confirmed = window.confirm(
      "Reset the form to default settings? Unsaved changes will be lost."
    );

    if (confirmed) {
      setSettings(INITIAL_SETTINGS);
      setError("");
      setSuccess("Form reset to default values. Save to apply them.");
    }
  };

  if (loading) {
    return (
      <div className="module-page">
        <p className="empty-message">Loading settings...</p>
      </div>
    );
  }

  return (
    <div className="module-page">
      <div className="module-header">
        <div>
          <h1>Application Settings</h1>
          <p>Manage your profile, institution and academic preferences.</p>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <form onSubmit={handleSave}>
        {/* Admin Profile */}
        <div className="content-card settings-card">
          <div className="settings-section-heading">
            <User size={22} />
            <div>
              <h2>Admin Profile</h2>
              <p>Update administrator contact information.</p>
            </div>
          </div>

          <div className="module-form">
            <div>
              <label>Admin Name</label>
              <input
                type="text"
                name="adminName"
                value={settings.adminName}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Email Address</label>
              <input
                type="email"
                name="adminEmail"
                value={settings.adminEmail}
                onChange={handleChange}
                placeholder="admin@example.com"
              />
            </div>

            <div>
              <label>Phone Number</label>
              <input
                type="tel"
                name="adminPhone"
                value={settings.adminPhone}
                onChange={handleChange}
                placeholder="Enter phone number"
              />
            </div>
          </div>
        </div>

        {/* Institution */}
        <div className="content-card settings-card">
          <div className="settings-section-heading">
            <Building2 size={22} />
            <div>
              <h2>Institution Details</h2>
              <p>Manage your college information.</p>
            </div>
          </div>

          <div className="module-form">
            <div>
              <label>Institution Name</label>
              <input
                type="text"
                name="institutionName"
                value={settings.institutionName}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Institution Address</label>
              <textarea
                name="institutionAddress"
                value={settings.institutionAddress}
                onChange={handleChange}
                rows="3"
                placeholder="Enter institution address"
              />
            </div>
          </div>
        </div>

        {/* Academic */}
        <div className="content-card settings-card">
          <div className="settings-section-heading">
            <GraduationCap size={22} />
            <div>
              <h2>Academic Settings</h2>
              <p>Configure the current academic session.</p>
            </div>
          </div>

          <div className="module-form">
            <div>
              <label>Academic Year</label>
              <input
                type="text"
                name="academicYear"
                value={settings.academicYear}
                onChange={handleChange}
                placeholder="2026-2027"
                required
              />
            </div>

            <div>
              <label>Current Semester</label>
              <select
                name="semester"
                value={settings.semester}
                onChange={handleChange}
              >
                <option value="Odd">Odd Semester</option>
                <option value="Even">Even Semester</option>
              </select>
            </div>

            <div>
              <label>Application Language</label>
              <select
                name="language"
                value={settings.language}
                onChange={handleChange}
              >
                <option value="English">English</option>
                <option value="Hindi">Hindi</option>
              </select>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="content-card settings-card">
          <div className="settings-section-heading">
            <Bell size={22} />
            <div>
              <h2>Notification Preferences</h2>
              <p>Choose which notifications you want enabled.</p>
            </div>
          </div>

          <div className="settings-toggle-list">
            <label className="settings-toggle">
              <div>
                <strong>Email Notifications</strong>
                <p>Enable email notification preferences.</p>
              </div>

              <input
                type="checkbox"
                name="emailNotifications"
                checked={settings.emailNotifications}
                onChange={handleChange}
              />
            </label>

            <label className="settings-toggle">
              <div>
                <strong>Attendance Notifications</strong>
                <p>Enable attendance notification preferences.</p>
              </div>

              <input
                type="checkbox"
                name="attendanceNotifications"
                checked={settings.attendanceNotifications}
                onChange={handleChange}
              />
            </label>
          </div>
        </div>

        {/* Actions */}
        <div className="settings-actions">
          <button
            type="submit"
            className="primary-btn"
            disabled={saving}
          >
            <Save size={18} />
            {saving ? "Saving..." : "Save Settings"}
          </button>

          <button
            type="button"
            className="cancel-btn"
            onClick={handleReset}
          >
            <RotateCcw size={18} />
            Reset Form
          </button>
        </div>
      </form>
    </div>
  );
}

export default Settings;
