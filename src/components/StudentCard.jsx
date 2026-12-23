function StudentCard({ student }) {
  const initials = student.name
    .split(" ")
    .map((word) => word[0])
    .join("");
  return (
    <article className="student-card">
      <div className="card-top">
        <div className="student-avatar">
          {initials}
        </div>
        <span className="student-id">
          {student.id}
        </span>
      </div>
      <div className="student-info">
        <h3>{student.name}</h3>
        <p className="student-email">
          {student.email}
        </p>
      </div>
      <div className="card-divider"></div>
      <div className="student-course">
        <span className="course-label">
          SPECIALIZATION
        </span>
        <span className="course-badge">
          {student.course}
        </span>
      </div>
    </article>
  );
}
export default StudentCard;