import Card from "../components/ui/Card";
import StatCard from "../components/ui/StatCard";
import CourseCard from "../components/ui/CourseCard";
import { stats, courses, activities, leaderboard } from "../data/mockData";

export default function Dashboard({ onLaunchCourse }) {
  return (
    <div className="page">
      <div className="stats-grid">
        {stats.map((item) => (
          <StatCard key={item.label} {...item} />
        ))}
      </div>

      <div className="section-hdr">
        <div className="section-hdr-title">Active Courses</div>
        <span className="link-text">View all →</span>
      </div>

      <div className="courses-grid">
        {courses.map((course) => (
          <CourseCard key={course.title} course={course} onLaunch={onLaunchCourse} />
        ))}
      </div>

      <div className="two-col">
        <Card>
          <div className="section-hdr">
            <div className="section-hdr-title">Recent Activity</div>
          </div>

          <div className="activity-feed">
            {activities.map((item, index) => (
              <div key={index} className="act-item">
                <div className="act-dot" style={{ background: item.dot }} />
                <div>
                  <div className="act-text">
                    <strong>{item.strong}</strong>
                    {item.text.replace(item.strong, "")}
                  </div>
                  <div className="act-time">{item.time}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="section-hdr">
            <div className="section-hdr-title">Top Learners</div>
          </div>

          <div className="lb-list">
            {leaderboard.map((item) => (
              <div key={item.rank} className="lb-item">
                <div className={`lb-rank ${item.rankClass}`}>{item.rank}</div>
                <div className="lb-av" style={{ background: item.bg }}>
                  {item.initials}
                </div>
                <div className="lb-name">{item.name}</div>
                <div className="lb-pts">{item.points}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}