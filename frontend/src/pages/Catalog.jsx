import { useMemo, useState } from "react";

const catalogCourses = [
  {
    title: "AI Fundamentals",
    icon: "🤖",
    version: "SCORM 2004",
    learners: 42,
    duration: "3h 20m",
    category: "Technology",
    progress: 72,
    thumbClass: "c-thumb-1",
    status: "Published",
    statusClass: "badge-green",
  },
  {
    title: "Python for Data Science",
    icon: "🐍",
    version: "SCORM 1.2",
    learners: 86,
    duration: "5h 15m",
    category: "Technology",
    progress: 55,
    thumbClass: "c-thumb-2",
    status: "Published",
    statusClass: "badge-green",
  },
  {
    title: "Cloud Architecture",
    icon: "☁️",
    version: "SCORM 2004",
    learners: 28,
    duration: "4h 00m",
    category: "Technology",
    progress: 89,
    thumbClass: "c-thumb-3",
    status: "Published",
    statusClass: "badge-green",
  },
  {
    title: "Product Design Systems",
    icon: "🎨",
    version: "SCORM 2004",
    learners: 34,
    duration: "2h 45m",
    category: "Design",
    progress: 18,
    thumbClass: "c-thumb-4",
    status: "Draft",
    statusClass: "badge-amber",
  },
  {
    title: "Cybersecurity Basics",
    icon: "🛡️",
    version: "SCORM 1.2",
    learners: 64,
    duration: "3h 05m",
    category: "Security",
    progress: 41,
    thumbClass: "c-thumb-5",
    status: "Published",
    statusClass: "badge-green",
  },
  {
    title: "Leadership Essentials",
    icon: "🚀",
    version: "SCORM 2004",
    learners: 19,
    duration: "1h 50m",
    category: "Business",
    progress: 9,
    thumbClass: "c-thumb-6",
    status: "Review",
    statusClass: "badge-purple",
  },
];

const tabs = ["All", "Technology", "Design", "Business", "Security"];

function Catalog({ onLaunchCourse, onToast }) {
  const [activeTab, setActiveTab] = useState("All");

  const filteredCourses = useMemo(() => {
    if (activeTab === "All") return catalogCourses;
    return catalogCourses.filter((course) => course.category === activeTab);
  }, [activeTab]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (onToast) {
      onToast(`Filtering by: ${tab}`, "🔍");
    }
  };

  return (
    <div className="page active">
      <div className="card">
        <div className="section-hdr">
          <div className="section-hdr-title">Explore Courses</div>
          <span className="link-text">Browse latest additions →</span>
        </div>

        <div className="tabs-bar">
          {tabs.map((tab) => (
            <div
              key={tab}
              className={`tab-item ${activeTab === tab ? "active" : ""}`}
              onClick={() => handleTabChange(tab)}
            >
              {tab}
            </div>
          ))}
        </div>

        {filteredCourses.length > 0 ? (
          <div className="courses-grid" style={{ marginBottom: 0 }}>
            {filteredCourses.map((course, index) => (
              <div key={index} className="course-card">
                <div className={`course-thumb ${course.thumbClass}`}>
                  <span>{course.icon}</span>
                  <div className="course-ver-badge">{course.version}</div>
                </div>

                <div className="course-body">
                  <div className="course-title">{course.title}</div>
                  <div className="course-meta">
                    {course.learners} learners · {course.duration} · {course.category}
                  </div>

                  <div className="prog-bar">
                    <div
                      className="prog-fill"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>

                  <div className="prog-labels">
                    <span>Avg Progress</span>
                    <span>{course.progress}%</span>
                  </div>
                </div>

                <div className="course-actions">
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => onLaunchCourse(course)}
                  >
                    Launch
                  </button>
                  <span className={`badge ${course.statusClass}`}>
                    {course.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="e-icon">📭</div>
            <p>No courses found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Catalog;