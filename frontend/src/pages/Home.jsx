import { useMemo } from "react";
import { useNavigate } from "react-router-dom";

function Home({ onLaunchCourse, user }) {
  const navigate = useNavigate();

  const userKey = user?.email || "guest";

  const baseCourses = [
    {
      title: "AI Fundamentals",
      meta: "42 learners · 3h 20m · Technology",
      progress: 72,
      thumbClass: "c-thumb-1",
      icon: "",
      version: "SCORM 2004",
    },
    {
      title: "Python for Data Science",
      meta: "86 learners · 5h 15m · Technology",
      progress: 55,
      thumbClass: "c-thumb-2",
      icon: "",
      version: "SCORM 1.2",
    },
    {
      title: "Cloud Architecture",
      meta: "28 learners · 4h 00m · Technology",
      progress: 89,
      thumbClass: "c-thumb-3",
      icon: "",
      version: "SCORM 2004",
    },
  ];

  const courses = useMemo(() => {
    return baseCourses.map((course) => {
      const savedProgress = localStorage.getItem(
        `progress_${userKey}_${course.title}`
      );

      return {
        ...course,
        progress: savedProgress ? Number(savedProgress) : course.progress,
      };
    });
  }, [userKey]);

  const studentCompletedCount = courses.filter((c) => c.progress >= 100).length;
  const studentInProgressCount = courses.filter(
    (c) => c.progress > 0 && c.progress < 100
  ).length;

  const studentAverageScore = 78;

  const adminStats = [
    {
      label: "Total Courses",
      value: "24",
      change: "↑ 4 this month",
      changeType: "up",
      icon: "📚",
      className: "s-blue",
    },
    {
      label: "Registered Students",
      value: "128",
      change: "↑ 12 new registrations",
      changeType: "up",
      icon: "👥",
      className: "s-green",
    },
    {
      label: "Completions",
      value: "57",
      change: "Across all learners",
      changeType: "neutral",
      icon: "✅",
      className: "s-amber",
    },
    {
      label: "Avg Quiz Score",
      value: "78%",
      change: "Across all students",
      changeType: "up",
      icon: "📊",
      className: "s-purple",
    },
  ];

  const studentStats = [
    {
      label: "Enrolled Courses",
      value: String(courses.length),
      change: "Available for you",
      changeType: "neutral",
      icon: "📚",
      className: "s-blue",
    },
    {
      label: "Completed",
      value: String(studentCompletedCount),
      change: "Courses finished by you",
      changeType: "up",
      icon: "✅",
      className: "s-green",
    },
    {
      label: "In Progress",
      value: String(studentInProgressCount),
      change: "Continue learning",
      changeType: "neutral",
      icon: "⏳",
      className: "s-amber",
    },
    {
      label: "Average Score",
      value: `${studentAverageScore}%`,
      change: "Your performance",
      changeType: "up",
      icon: "📊",
      className: "s-purple",
    },
  ];

  const activities = [
    {
      color: "var(--green)",
      text: (
        <>
          <strong>Priya Singh</strong> completed AI Fundamentals — Score: 92%
        </>
      ),
      time: "2 minutes ago",
    },
    {
      color: "var(--accent)",
      text: (
        <>
          <strong>Admin</strong> uploaded new course: Cloud Architecture v2
        </>
      ),
      time: "18 minutes ago",
    },
    {
      color: "var(--amber)",
      text: (
        <>
          <strong>Rahul Mehta</strong> resumed Python for Data Science (45%)
        </>
      ),
      time: "1 hour ago",
    },
    {
      color: "var(--accent2)",
      text: (
        <>
          <strong>12 new learners</strong> enrolled this week
        </>
      ),
      time: "Today, 9:00 AM",
    },
  ];

  const leaderboard = [
    {
      rank: 1,
      rankClass: "gold",
      initials: "PS",
      name: "Priya Singh",
      points: "2,840 pts",
      avatarBg: "linear-gradient(135deg, #F4A340, #EF4444)",
    },
    {
      rank: 2,
      rankClass: "silver",
      initials: "RM",
      name: "Rahul Mehta",
      points: "2,415 pts",
      avatarBg: "linear-gradient(135deg, var(--accent), var(--accent2))",
    },
    {
      rank: 3,
      rankClass: "bronze",
      initials: "AK",
      name: "Anita Kumar",
      points: "2,190 pts",
      avatarBg: "linear-gradient(135deg, var(--green), var(--teal))",
    },
    {
      rank: 4,
      rankClass: "",
      initials: "DV",
      name: "Dev Varma",
      points: "1,980 pts",
      avatarBg: "var(--bg4)",
    },
  ];

  const statsToShow = user?.role === "admin" ? adminStats : studentStats;

  return (
    <div className="page active">
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="section-hdr-title">
          Welcome back, {user?.name || "User"}
        </div>
        <div style={{ marginTop: 8, color: "var(--text2)" }}>
          {user?.role === "admin"
            ? "Upload SCORM packages, manage courses, and track student progress."
            : "Study your assigned courses and monitor only your own learning progress."}
        </div>
      </div>

      <div className="stats-grid">
        {statsToShow.map((stat, index) => (
          <div key={index} className={`stat-card ${stat.className}`}>
            <div className="stat-label">{stat.label}</div>
            <div className="stat-value">{stat.value}</div>
            <div className={`stat-change ${stat.changeType}`}>{stat.change}</div>
            <div className="stat-icon">{stat.icon}</div>
          </div>
        ))}
      </div>

      <div className="section-hdr">
        <div className="section-hdr-title">
          {user?.role === "admin" ? "Course Library" : "My Courses"}
        </div>
        <span className="link-text" onClick={() => navigate("/courses")}>
          View all →
        </span>
      </div>

      <div className="courses-grid">
        {courses.map((course, index) => (
          <div key={index} className="course-card">
            <div className={`course-thumb ${course.thumbClass}`}>
              <span>{course.icon}</span>
              <div className="course-ver-badge">{course.version}</div>
            </div>

            <div className="course-body">
              <div className="course-title">{course.title}</div>
              <div className="course-meta">{course.meta}</div>

              <div className="prog-bar">
                <div
                  className="prog-fill"
                  style={{ width: `${course.progress}%` }}
                />
              </div>

              <div className="prog-labels">
                <span>Progress</span>
                <span>{course.progress}%</span>
              </div>
            </div>

            <div className="course-actions">
              <button
                className="btn btn-primary btn-sm"
                onClick={() => onLaunchCourse(course)}
              >
                {user?.role === "admin" ? "Preview" : "Continue"}
              </button>

              <button
                className="btn btn-ghost btn-sm"
                onClick={() => navigate("/courses")}
              >
                Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {user?.role === "admin" ? (
        <div className="two-col">
          <div className="card">
            <div className="section-hdr">
              <div className="section-hdr-title">Recent Activity</div>
            </div>

            <div className="activity-feed">
              {activities.map((activity, index) => (
                <div key={index} className="act-item">
                  <div
                    className="act-dot"
                    style={{ background: activity.color }}
                  />
                  <div>
                    <div className="act-text">{activity.text}</div>
                    <div className="act-time">{activity.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="section-hdr">
              <div className="section-hdr-title">Top Learners</div>
            </div>

            <div className="lb-list">
              {leaderboard.map((item, index) => (
                <div key={index} className="lb-item">
                  <div className={`lb-rank ${item.rankClass}`}>{item.rank}</div>

                  <div
                    className="lb-av"
                    style={{
                      background: item.avatarBg,
                      color: "#fff",
                    }}
                  >
                    {item.initials}
                  </div>

                  <div className="lb-name">{item.name}</div>
                  <div className="lb-pts">{item.points}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="card">
          <div className="section-hdr">
            <div className="section-hdr-title">My Progress</div>
          </div>
          <div style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            You can only view your own progress here. Admin can monitor overall learner completion,
            but your dashboard is limited to your personal learning data.
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;