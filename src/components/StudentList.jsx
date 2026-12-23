import StudentCard from "./StudentCard";
function StudentList({ students }) {
  return (
    <section className="student-list">
      {students.length > 0 ? (
        students.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
          />
        ))
      ) : (
        <div className="no-results">
          <div className="no-results-icon">⌕</div>
          <h3>No Students Found</h3>
          <p>Try searching with a different name or course.</p>
        </div>
      )}
    </section>
  );
}
export default StudentList;
