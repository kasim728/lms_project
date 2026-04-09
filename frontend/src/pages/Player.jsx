import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { updateProgress } from "../api/progress";
const scormCalls = [
  ['LMSSetValue', '"cmi.core.lesson_location"', '"module_3"'],
  ['LMSCommit', '""', 'true'],
  ['LMSGetValue', '"cmi.core.score.raw"', '70'],
  ['LMSSetValue', '"cmi.suspend_data"', '"eyJwYWdlIjo0fQ=="'],
  ['LMSSetValue', '"cmi.core.session_time"', '"0000:01:23"'],
  ['LMSGetValue', '"cmi.core.lesson_status"', '"incomplete"'],
  ['LMSSetValue', '"cmi.core.lesson_status"', '"incomplete"'],
  ['LMSSetValue', '"cmi.interactions.0.result"', '"correct"'],
  ['API_1484_11.SetValue', '"cmi.score.scaled"', '"0.78"'],
  ['API_1484_11.Commit', '""', 'true'],
];

function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const secs = (totalSeconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}

function ProgressRing({ progress }) {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progress / 100) * circumference;

  return (
    <div className="ring-wrap">
      <svg width="70" height="70">
        <defs>
          <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--accent)" />
            <stop offset="100%" stopColor="var(--accent2)" />
          </linearGradient>
        </defs>

        <circle
          cx="35"
          cy="35"
          r={radius}
          stroke="var(--bg4)"
          strokeWidth="6"
          fill="transparent"
        />

        <circle
          cx="35"
          cy="35"
          r={radius}
          stroke="url(#ringGradient)"
          strokeWidth="6"
          fill="transparent"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
        />
      </svg>

      <div className="ring-text">{progress}%</div>
    </div>
  );
}

function Player() {
  const location = useLocation();
  const navigate = useNavigate();
  const logRef = useRef(null);

  const course = location.state?.course;
  const savedUser = JSON.parse(localStorage.getItem("user") || "{}");
  const userKey = savedUser?.email || "guest";

  const courseData = course || {
    title: "No Course Selected",
    progress: 0,
    meta: "Launch a course from Dashboard or Courses page",
    version: "SCORM",
  };

  const savedProgress = Number(
    localStorage.getItem(`progress_${userKey}_${courseData.title}`) ??
      courseData.progress ??
      0
  );

  const [completion, setCompletion] = useState(savedProgress);
  const [score, setScore] = useState(78);
  const [status, setStatus] = useState(savedProgress >= 100 ? "completed" : "incomplete");
  const [seconds, setSeconds] = useState(0);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    const logInterval = setInterval(() => {
      const randomCall =
        scormCalls[Math.floor(Math.random() * scormCalls.length)];

      setLogs((prev) => {
        const updated = [
          ...prev,
          {
            id: Date.now() + Math.random(),
            fn: randomCall[0],
            arg1: randomCall[1],
            arg2: randomCall[2],
          },
        ];
        return updated.slice(-14);
      });
    }, 2500);

    return () => {
      clearInterval(timer);
      clearInterval(logInterval);
    };
  }, []);

  useEffect(() => {
    if (courseData?.title) {
      localStorage.setItem(
        `progress_${userKey}_${courseData.title}`,
        String(completion)
      );
    }
  }, [completion, courseData.title, userKey]);

  useEffect(() => {
    if (completion >= 100) {
      setStatus("completed");
    } else if (completion > 0) {
      setStatus("incomplete");
    }
  }, [completion]);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [logs]);

  useEffect(() => {
  const saveProgress = async () => {
    try {
      if (!course?.id && !course?._id) return;

      await updateProgress({
        courseId: course._id || course.id,
        progress: completion,
        score,
        timeSpent: seconds,
      });
    } catch (error) {
      console.error("Failed to save progress:", error);
    }
  };

  saveProgress();
}, [completion, score, seconds, course]);

  const simulateSession = () => {
    if (!course) return;

    const interval = setInterval(async() => {
      setCompletion((prev) => {
        const next = Math.min(100, prev + Math.floor(Math.random() * 4 + 1));

        if (next >= 100) {
          clearInterval(interval);
        }

        return next;
      });

      setScore((prev) => Math.min(100, prev + 1));
    }, 700);
  };

  const statusBadgeClass =
    status === "completed" ? "badge badge-green" : "badge badge-amber";

  if (!course) {
    return (
      <div className="page">
        <div className="card empty-state">
          <div className="e-icon">🎓</div>
          <p>No course selected.</p>
          <div style={{ marginTop: "18px" }}>
            <button className="btn btn-primary" onClick={() => navigate("/home")}>
              Go to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="player-shell">
        <div className="player-header">
          <div>
            <div className="player-header-title">{courseData.title}</div>
            <div style={{ fontSize: "12px", color: "var(--text3)", marginTop: "3px" }}>
              {courseData.meta || `Resume from ${completion}% progress`}
            </div>
          </div>

          <div className="player-header-right">
            <div className="api-live">
              <span className="api-dot"></span>
              SCORM API Live
            </div>
          </div>
        </div>

        <div className="player-body">
          <div className="iframe-zone">
            <div className="iframe-placeholder">
              <div className="big-icon">📘</div>
              <h3>SCORM Player Container</h3>
              <p>
                Your packaged lesson will render here inside an <code>iframe</code>{" "}
                with runtime tracking.
              </p>
            </div>
          </div>

          <div className="player-panel">
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <ProgressRing progress={completion} />
              <div className="metric-block">
                <div className="m-label">Completion</div>
                <div className="m-val c-blue">{completion}%</div>
              </div>
            </div>

            <div className="metric-block">
              <div className="m-label">Score</div>
              <div className="m-val c-green">{score}%</div>
            </div>

            <div className="metric-block">
              <div className="m-label">Session Time</div>
              <div className="m-val c-amber">{formatTime(seconds)}</div>
            </div>

            <div className="metric-block">
              <div className="m-label">Status</div>
              <span className={statusBadgeClass}>{status}</span>
            </div>

            <div>
              <div className="scorm-log-title">SCORM API Calls</div>
              <div className="scorm-log" ref={logRef}>
                {logs.map((log) => (
                  <div key={log.id} className="log-entry">
                    <span className="lk">{log.fn}</span>(
                    <span className="lv">{log.arg1}</span>,{" "}
                    <span className="lr">{log.arg2}</span>)
                  </div>
                ))}
              </div>
            </div>

            <div className="scorm-data-block">
              <div>
                <span className="scorm-key">cmi.core.lesson_location</span>
                <span className="scorm-val">module_3</span>
              </div>
              <div>
                <span className="scorm-key">cmi.core.lesson_status</span>
                <span className="scorm-val">{status}</span>
              </div>
              <div>
                <span className="scorm-key">cmi.core.score.raw</span>
                <span className="scorm-val">{score}</span>
              </div>
              <div>
                <span className="scorm-key">cmi.suspend_data</span>
                <span className="scorm-val">eyJwYWdlIjo0fQ==</span>
              </div>
            </div>
          </div>
        </div>

        <div className="player-controls">
          <button className="btn btn-primary btn-sm" onClick={simulateSession}>
            ▶ Simulate Session
          </button>
          <button className="btn btn-ghost btn-sm">⏸ Pause</button>
          <button className="btn btn-success btn-sm">💾 Commit</button>
          <span className="resume-pill">↺ Resume Available</span>
        </div>
      </div>
    </div>
  );
}

export default Player;