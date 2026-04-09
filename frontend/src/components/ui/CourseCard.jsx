import Button from "./Button";
import Badge from "./Badge";

export default function CourseCard({ course, onLaunch }) {
  return (
    <div className="course-card page" onClick={() => onLaunch(course)}>
      <div className={`course-thumb ${course.thumb}`}>
        {course.icon}
        <div className="course-ver-badge">{course.version}</div>
      </div>

      <div className="course-body">
        <div className="course-title">{course.title}</div>
        <div className="course-meta">
          {course.learners} learners · {course.duration} · {course.category}
        </div>

        <div className="prog-bar">
          <div className="prog-fill" style={{ width: `${course.progress}%` }} />
        </div>

        <div className="prog-labels">
          <span>Avg Progress</span>
          <span
            style={{
              color: course.progressColor,
              fontFamily: "var(--display)",
              fontWeight: 700,
            }}
          >
            {course.progress}%
          </span>
        </div>
      </div>

      <div className="course-actions">
        <Button
          variant="ghost"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            onLaunch(course);
          }}
        >
          ▶ Continue
        </Button>
        <Badge color={course.statusClass.replace("badge-", "")}>
          {course.status}
        </Badge>
      </div>
    </div>
  );
}