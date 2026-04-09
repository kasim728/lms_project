export const stats = [
  {
    label: "Total Courses",
    value: "24",
    valueColor: "var(--accent)",
    change: "↑ 4 this month",
    changeType: "up",
    icon: "📚",
    variant: "s-blue",
  },
  {
    label: "Enrolled Learners",
    value: "1,284",
    valueColor: "var(--green)",
    change: "↑ 12% growth",
    changeType: "up",
    icon: "👥",
    variant: "s-green",
  },
  {
    label: "Completions",
    value: "847",
    valueColor: "var(--amber)",
    change: "66% completion rate",
    changeType: "up",
    icon: "✅",
    variant: "s-amber",
  },
  {
    label: "Avg Quiz Score",
    value: "78%",
    valueColor: "var(--accent2)",
    change: "↑ 3 pts vs last month",
    changeType: "up",
    icon: "📊",
    variant: "s-purple",
  },
];

export const courses = [
  {
    title: "AI Fundamentals",
    icon: "🤖",
    version: "SCORM 2004",
    learners: 42,
    duration: "3h 20m",
    category: "Technology",
    progress: 72,
    thumb: "c-thumb-1",
    status: "Published",
    statusClass: "badge-green",
    progressColor: "var(--accent)",
  },
  {
    title: "Python for Data Science",
    icon: "🐍",
    version: "SCORM 1.2",
    learners: 86,
    duration: "5h 15m",
    category: "Technology",
    progress: 55,
    thumb: "c-thumb-2",
    status: "Published",
    statusClass: "badge-green",
    progressColor: "var(--accent)",
  },
  {
    title: "Cloud Architecture",
    icon: "☁️",
    version: "SCORM 2004",
    learners: 28,
    duration: "4h 00m",
    category: "Technology",
    progress: 89,
    thumb: "c-thumb-3",
    status: "Published",
    statusClass: "badge-green",
    progressColor: "var(--green)",
  },
];

export const activities = [
  {
    dot: "var(--green)",
    text: "Priya Singh completed AI Fundamentals — Score: 92%",
    strong: "Priya Singh",
    time: "2 minutes ago",
  },
  {
    dot: "var(--accent)",
    text: "Admin uploaded new course: Cloud Architecture v2",
    strong: "Admin",
    time: "18 minutes ago",
  },
  {
    dot: "var(--amber)",
    text: "Rahul Mehta resumed Python for Data Science (45%)",
    strong: "Rahul Mehta",
    time: "1 hour ago",
  },
  {
    dot: "var(--accent2)",
    text: "12 new learners enrolled this week",
    strong: "12 new learners",
    time: "Today, 9:00 AM",
  },
];

export const leaderboard = [
  { rank: 1, rankClass: "gold", initials: "PS", bg: "linear-gradient(135deg,#F4A340,#EF4444)", name: "Priya Singh", points: "2,840 pts" },
  { rank: 2, rankClass: "silver", initials: "RM", bg: "linear-gradient(135deg,var(--accent),var(--accent2))", name: "Rahul Mehta", points: "2,415 pts" },
  { rank: 3, rankClass: "bronze", initials: "AK", bg: "linear-gradient(135deg,var(--green),var(--teal))", name: "Anita Kumar", points: "2,190 pts" },
  { rank: 4, rankClass: "", initials: "DV", bg: "var(--bg4)", name: "Dev Varma", points: "1,980 pts" },
];

export const navItems = [
  { section: "Main", items: [
    { key: "dashboard", label: "Dashboard" },
    { key: "catalog", label: "Course Catalog", badge: "12" },
    { key: "my-courses", label: "My Learning" },
    { key: "player", label: "SCORM Player" },
  ]},
  { section: "Admin", adminOnly: true, items: [
    { key: "upload", label: "Upload Course" },
    { key: "users", label: "Users" },
    { key: "reports", label: "Reports" },
  ]},
  { section: "Settings", items: [
    { key: "settings", label: "Settings" },
  ]},
];