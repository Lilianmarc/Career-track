
import './App.css';
import { useEffect, useState } from 'react';

import {
  FaThLarge,
  FaBriefcase,
  FaCalendarAlt,
  FaCog,
  FaUserCircle,
  FaSignOutAlt,
  FaPlus,
  FaSearch,
  FaBell,
  FaArrowRight,
  FaTrash,
} from 'react-icons/fa';

const applications = [
  {
    company: 'Tech Solutions',
    role: 'Frontend Developer',
    date: 'Nov 15, 2026',
    status: 'Interview',
  },
  {
    company: 'Digital Agency',
    role: 'React Developer',
    date: 'Nov 12, 2026',
    status: 'Applied',
  },
  {
    company: 'Creative Labs',
    role: 'Web Developer',
    date: 'Nov 10, 2026',
    status: 'Rejected',
  },
];

function App() {
  const [showForm, setShowForm] = useState(false);
 const [currentPage, setCurrentPage] = useState(
  window.location.hash.replace('#', '') || 'dashboard'
);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileName, setProfileName] = useState(
  () => localStorage.getItem('profileName') || 'Marc Lilian'
);
const [profileEmail, setProfileEmail] = useState(
  () => localStorage.getItem('profileEmail') || 'workwithme@gmail.com'
);
const [profileRole, setProfileRole] = useState(
  () => localStorage.getItem('profileRole') || 'Web Developer | React & Node.js'
);
const [profileAbout, setProfileAbout] = useState(
  () => localStorage.getItem('profileAbout') ||
  'I am a web developer passionate about building functional, responsive and user-friendly web applications.'
);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [defaultStatus, setDefaultStatus] = useState(
  () => localStorage.getItem('defaultStatus') || 'Applied'
);

const [remindersEnabled, setRemindersEnabled] = useState(
  () => localStorage.getItem('remindersEnabled') === 'true'
);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [applicationList, setApplicationList] = useState(() => {
  try {
    const saved = localStorage.getItem('careerTrackApplications');
    return saved ? JSON.parse(saved) : applications;
  } catch {
    return applications;
  }
  });
  useEffect(() => {
  localStorage.setItem(
    'careerTrackApplications',
    JSON.stringify(applicationList)
   );
   }, [applicationList]);
   useEffect(() => {
  localStorage.setItem('profileName', profileName);
  localStorage.setItem('profileEmail', profileEmail);
  localStorage.setItem('profileRole', profileRole);
  localStorage.setItem('profileAbout', profileAbout);
   }, [profileName, profileEmail, profileRole, profileAbout]);
   useEffect(() => {
  localStorage.setItem('defaultStatus', defaultStatus);
  localStorage.setItem('remindersEnabled', remindersEnabled);
   }, [defaultStatus, remindersEnabled]);
   
  const [searchTerm, setSearchTerm] = useState('');
  const filteredApplications = applicationList.filter((application) => {
  return (
    application.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    application.role.toLowerCase().includes(searchTerm.toLowerCase())
  );
});
  const totalApplications = applicationList.length;

const totalInterviews = applicationList.filter(
  (app) => app.status === 'Interview'
).length;

const totalOffers = applicationList.filter(
  (app) => app.status === 'Offer'
).length;

const totalRejected = applicationList.filter(
  (app) => app.status === 'Rejected'
).length;
  const [company, setCompany] = useState('');
const [role, setRole] = useState('');
const [date, setDate] = useState('');
const [status, setStatus] = useState(defaultStatus);

function handleDeleteApplication(applicationToDelete) {
  const confirmDelete = window.confirm(
    'Delete this application?'
  );

  if (!confirmDelete) {
    return;
  }

  setApplicationList(
    applicationList.filter(
      (application) => application !== applicationToDelete
    )
  );
}
 
function handleAddApplication() {
  if (
    !company.trim() ||
    !role.trim() ||
    !date ||
    !status
  ) {
    alert('Please fill in all application details.');
    return;
  }

  const newApplication = {
    company: company.trim(),
    role: role.trim(),
    date,
    status,
  };

  setApplicationList([...applicationList, newApplication]);

  setCompany('');
  setRole('');
  setDate('');
  setStatus('defaulfStatus');
  setShowForm(false);
}

  return (
       
    <div className="dashboard">

      {/* SIDEBAR */}
       <button
       className={`mobile-menu-btn ${mobileMenuOpen ? 'menu-hidden' : ''}`}
       onClick={() => setMobileMenuOpen(true)}
       aria-label="Open navigation menu"
       >
       ☰
       </button>
      <aside className={`sidebar ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <button
        className="mobile-close-btn"
        onClick={() => setMobileMenuOpen(false)}
        aria-label="Close navigation menu"
         >
       ×
       </button>

        <h2 className="logo">
          CareerTrack<span>.</span>
        </h2>

        <p className="menu-label">WORKSPACE</p>

       <nav className="sidebar-nav">
          <a
            href="#dashboard"
           className={currentPage === 'dashboard' ? 'active' : ''}
            onClick={() => {
            setCurrentPage('dashboard');
            setMobileMenuOpen(false);
             }}           >
          <FaThLarge />
         <span>Dashboard</span>
          </a>

          <a
          href="#applications"
         className={currentPage === 'applications' ? 'active' : ''}
         onClick={() => {
         setCurrentPage('applications');
         setMobileMenuOpen(false);
         }}
          >
          <FaBriefcase />
         <span>Applications</span>
         </a>

         <a
         href="#interviews"
         className={currentPage === 'interviews' ? 'active' : ''}
          onClick={() => {
          setCurrentPage('interviews');
          setMobileMenuOpen(false);
         }}
        >
         <FaCalendarAlt />
         <span>Interviews</span>
        </a>
        <a
        href="#profile"
          className={currentPage === 'profile' ? 'active' : ''}
            onClick={() => {
           setCurrentPage('profile');
          setMobileMenuOpen(false);
         }}
          >
          <FaUserCircle />
          <span>Profile</span>
        </a>
         <a
         href="#settings"
         className={currentPage === 'settings' ? 'active' : ''}
          onClick={() => {
          setCurrentPage('settings');
          setMobileMenuOpen(false);
         }}
         >
         <FaCog />
          <span>Settings</span>
         </a>
         </nav>
         <div className="sidebar-bottom">
          <div className="profile">
            <FaUserCircle className="profile-icon" />

            <div className="profile-info">
              <strong>Marc Lilian</strong>
              <span>Job Seeker</span>
            </div>
          </div>

          <button
           className="logout-button"
            onClick={() => {
           setMobileMenuOpen(false);
           setShowLogoutConfirm(true);
           }}
           >
           <FaSignOutAlt />
           <span>Log out</span>
           </button>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      {currentPage === 'dashboard' && (
       <main className="main-content" id="dashboard">
        {showForm && (
       <div className="form-overlay">
         <div className="application-form">
        <h2>Add New Application</h2>
        <p>Enter the details of the job you applied for.</p>
        <div className="form-fields">
        <label>Company Name</label>
       <input
         type="text"
         placeholder="Enter company name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
         />

       <label>Job Position</label>
       <input
         type="text"
         placeholder="Enter job position"
         value={role}
         onChange={(e) => setRole(e.target.value)}
        />

       <label>Date Applied</label>
        <input
         type="date"
         value={date}
         onChange={(e) => setDate(e.target.value)}
         />

       <label>Application Status</label>
         <select
         value={status}
         onChange={(e) => setStatus(e.target.value)}
         >
       <option>Applied</option>
       <option>Interview</option>
       <option>Offer</option>
       <option>Rejected</option>
       </select>
</div>

       <div className="form-buttons">
       <button
        type="button"
        onClick={() => setShowForm(false)}
       >
        Cancel
       </button>

       <button
        type="button"
        onClick={handleAddApplication}
       >
        Save Application
     </button>
    </div>
    </div>
  </div>
)}

        {/* TOP BAR */}
        <header className="topbar">

          <div className="welcome">
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your job search overview.</p>
          </div>

          <div className="topbar-actions">
            <button className="notification-button" aria-label="Notifications">
              <FaBell />
            </button>

          <button
            className="add-button"
              onClick={() => {
            setStatus(defaultStatus);
            setShowForm(true);
             }}
             >
           <FaPlus /> Add Application
           </button>
      
          </div>

        </header>

        {/* STATISTICS */}
        <section className="stats-grid">

          <div className="stat-card">
            <p>Total Applications</p>
            <h2>{totalApplications}</h2>
            <span>Applications submitted</span>
          </div>

          <div className="stat-card">
            <p>Interviews</p>
            <h2>{totalInterviews}</h2>
            <span>Interview opportunities</span>
          </div>

          <div className="stat-card">
            <p>Offers</p>
            <h2>{totalOffers}</h2>
            <span>Offers received</span>
          </div>

          <div className="stat-card">
            <p>Rejected</p>
            <h2>{totalRejected}</h2>
            <span>Rejected applications</span>
          </div>

        </section>

        {/* APPLICATIONS */}
        <section className="applications-section" id="applications">

          <div className="section-title">

            <div>
              <h2>Recent Applications</h2>
              <p>Keep track of your latest job opportunities.</p>
            </div>

            <a href="#applications" className="view-all">
              View all <FaArrowRight />
            </a>

          </div>
           <div className="search-box">
            <FaSearch />
           <input
             type="text"
             placeholder="Search company or job position..."
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
             />
            </div>
          <div className="table-wrapper">
            <table className="applications-table">

              <thead>
                <tr>
                 <th>Company</th>
                 <th>Job Position</th>
                 <th>Date Applied</th>
                 <th>Status</th>
                 <th>Actions</th>
                 </tr>
              </thead>

              <tbody>
                {filteredApplications.length > 0 ? (
                  filteredApplications.map((application) => (
                   <tr key={application.company + application.role}>
                    <td>{application.company}</td>
                    <td>{application.role}</td>
                    <td>{application.date}</td>
                    <td>
                    <span className={`status-badge ${application.status.toLowerCase()}`}>
                     {application.status}
                    </span>
                  </td>
                   <td className="actions-cell">
                   <button
                  className="delete-button"
                  onClick={() => handleDeleteApplication(application)}
                  title="Delete application"
                  aria-label="Delete application"
                 >
                  <FaTrash />
                 </button>
                  </td>
               </tr>
              ))
            ) : (
             <tr>
             <td colSpan="5" className="no-results">
             No applications found.
            </td>
           </tr>
           )}
           </tbody>
            </table>
          </div>

          <p className="demo-note">
            These are example entries. We'll connect your own applications next.
          </p>
           {applicationList.length === 0 && (
           <div className="empty-state">
            <div className="empty-icon">
           <FaBriefcase />
           </div>

          <h3>No applications yet</h3>

          <p>
          Start organising your job search by adding your first application.
         </p>

          <button
          className="first-application-button"
         onClick={() => setShowForm(true)}
          >
           <FaPlus /> Add Your First Application
       </button>
   </div>
)}

          
        </section>
       
      </main>
      )}
      {currentPage === 'applications' && (
  <main className="main-content">
    <div className="topbar">
      <h1>My Applications</h1>
    </div>

    <p>Track and manage all your job applications.</p>

    <div className="search-box">
      <FaSearch />
      <input
        type="text"
        placeholder="Search applications..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>

       <div className="applications-section">
        <div className="table-wrapper">
        <table className="applications-table">
        <thead>
          <tr>
            <th>Company</th>
            <th>Job Position</th>
            <th>Date Applied</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {filteredApplications.length > 0 ? (
            filteredApplications.map((application) => (
              <tr key={application.company + application.role}>
                <td>{application.company}</td>
                <td>{application.role}</td>
                <td>{application.date}</td>
                <td>{application.status}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="no-results">
                No applications found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
      </div>
    </div>
  </main>
)}
{currentPage === 'interviews' && (
  <main className="main-content">
    <div className="topbar">
      <h1>Upcoming Interviews</h1>
    </div>

    <p>Keep track of your job interviews and their dates.</p>

    <div className="applications-section">
      <div className="table-wrapper">
       <table className="applications-table">
        <thead>
          <tr>
            <th>Company</th>
            <th>Job Position</th>
            <th>Date Applied</th>
          </tr>
        </thead>

        <tbody>
          {applicationList.filter(
            (application) => application.status === 'Interview'
          ).length > 0 ? (
            applicationList
              .filter((application) => application.status === 'Interview')
              .map((application) => (
                <tr key={application.company + application.role}>
                  <td>{application.company}</td>
                  <td>{application.role}</td>
                  <td>{application.date}</td>
                </tr>
              ))
          ) : (
            <tr>
              <td colSpan="3" className="no-results">
                No interviews scheduled yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
      </div>
    </div>
  </main>
)}
 
{currentPage === 'profile' && (
  <main className="main-content profile-page">
    <div className="topbar">
      <h1>My Profile</h1>
    </div>

    <section className="profile-header">
      <div className="profile-avatar">ML</div>

      <div className="profile-heading">
        <h2>{profileName}</h2>
        <p>{profileRole}</p>
      </div>

      <button
        className="edit-profile-btn"
        onClick={() => setIsEditingProfile(!isEditingProfile)}
      >
        {isEditingProfile ? 'Save Changes' : 'Edit Profile'}
      </button>
    </section>

    <section className="profile-card">
      <h3>Professional Information</h3>

      <div className="profile-info-row">
        <span>Professional Role</span>
        {isEditingProfile ? (
          <input
            value={profileRole}
            onChange={(e) => setProfileRole(e.target.value)}
          />
        ) : (
          <strong>{profileRole}</strong>
        )}
      </div>

      <div className="profile-info-row">
        <span>Full Name</span>
        {isEditingProfile ? (
          <input
            value={profileName}
            onChange={(e) => setProfileName(e.target.value)}
          />
        ) : (
          <strong>{profileName}</strong>
        )}
      </div>

      <div className="profile-info-row">
        <span>Email Address</span>
        {isEditingProfile ? (
          <input
            type="email"
            value={profileEmail}
            onChange={(e) => setProfileEmail(e.target.value)}
          />
        ) : (
          <strong>{profileEmail}</strong>
        )}
      </div>

      <div className="profile-info-row">
        <span>Account Type</span>
        <strong>Job Seeker</strong>
      </div>
    </section>

    <section className="profile-card">
      <h3>About Me</h3>

      {isEditingProfile ? (
        <textarea
          value={profileAbout}
          onChange={(e) => setProfileAbout(e.target.value)}
          rows="4"
        />
      ) : (
        <p className="profile-about">{profileAbout}</p>
      )}
    </section>

    <section className="profile-card">
      <h3>Technical Skills</h3>

      <div className="skills-list">
        <span>HTML</span>
        <span>CSS</span>
        <span>JavaScript</span>
        <span>React</span>
        <span>Node.js</span>
      </div>
    </section>
  </main>
)}
      

      {currentPage === 'settings' && (
      <div className="settings-page">
      <h1>Settings</h1>
<p>Manage your account and dashboard preferences.</p>

<div className="settings-section">
  <h3>Account Information</h3>
  <p>Manage your personal details.</p>
  <div className="settings-item">
  <span>Profile Name</span>
  <strong>{profileName}</strong>
</div>
<div className="settings-item">
  <span>Email Address</span>
  <strong>{profileEmail}</strong>
</div>
</div>

<div className="settings-section">
  <h3>Application Preferences</h3>
  <p>Customize how you track job applications.</p>
  <div className="settings-item">
  <span>Default Application Status</span>
  <select
  value={defaultStatus}
  onChange={(e) => setDefaultStatus(e.target.value)}
>
  <option value="Applied">Applied</option>
  <option value="Interview">Interview</option>
  <option value="Rejected">Rejected</option>
  <option value="Offer">Offer</option>
</select>
</div>
</div>

<div className="settings-section">
  <h3>Notifications</h3>
  <p>Stay informed about your job search activities.</p>
  <div className="settings-item">
  <span>Application Reminders</span>
  <label className="toggle-switch">
   <input
    type="checkbox"
    checked={remindersEnabled}
    onChange={(e) => setRemindersEnabled(e.target.checked)}
   />
   <span className="toggle-slider"></span>
   </label>
</div>
</div>

<div className="settings-section">
  <h3>Data Management</h3>
  <p>Your job application records are currently managed in this browser session.</p>

  <button
    className="clear-data-btn"
    onClick={() => setShowClearConfirm(true)}
  >
    Clear All Applications
  </button>
</div>

<button onClick={() => {
  window.location.hash = 'dashboard';
  setCurrentPage('dashboard');
}}>
  Back to Dashboard
</button>
</div>
   
)}
  {showLogoutConfirm && (
  <div className="logout-overlay">
    <div className="logout-modal">
      <h2>Log Out?</h2>
      <p>Are you sure you want to log out?</p>

      <div className="logout-actions">
        <button
          className="cancel-logout"
          onClick={() => setShowLogoutConfirm(false)}
        >
          Cancel
        </button>

        <button
          className="confirm-logout"
          onClick={() => {
            setShowLogoutConfirm(false);
            alert('Authentication is not connected yet.');
          }}
        >
          Log Out
        </button>
      </div>
    </div>
  </div>
)}
{showClearConfirm && (
  <div className="logout-overlay">
    <div className="logout-modal">
      <h2>Clear All Applications?</h2>
      <p>Are you sure you want to delete all your job application records? This action cannot be undone.</p>

      <div className="logout-actions">
        <button
          className="cancel-logout"
          onClick={() => setShowClearConfirm(false)}
        >
          Cancel
        </button>

        <button
          className="confirm-logout"
          onClick={() => {
            setApplicationList([]);
            setShowClearConfirm(false);
          }}
        >
          Clear All
        </button>
      </div>
    </div>
  </div>
)}
    </div>
  );
}

export default App;
