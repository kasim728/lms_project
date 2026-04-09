function Upload({ user, onToast }) {
  const handleUpload = () => {
    onToast?.("SCORM upload started successfully", "📦");
  };

  return (
    <div className="page">
      <div className="card">
        <div className="section-hdr">
          <div className="section-hdr-title">Upload SCORM Course</div>
        </div>

        <div style={{ marginBottom: 16, color: "var(--text2)" }}>
          Logged in as <strong>{user?.name}</strong> ({user?.role})
        </div>

        <div className="upload-zone">
          <div className="uz-icon">📦</div>
          <div className="uz-title">Drop your SCORM package here</div>
          <div className="uz-sub">
            Upload a SCORM 1.2 / 2004 ZIP package for hosting, tracking, and reporting.
          </div>
          <div className="uz-note">Supported format: .zip</div>
        </div>

        <button className="btn btn-primary" onClick={handleUpload}>
          Upload Package
        </button>
      </div>
    </div>
  );
}

export default Upload;