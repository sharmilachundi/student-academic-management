
function StudentCard({ student, onViewDetails }) {
  return (
    <div className="student-card">
      <h2>{student.name}</h2>

      <p>
        <strong>Register No:</strong> {student.registerNumber}
      </p>

      <p>
        <strong>Department:</strong> {student.department}
      </p>

      <p>
        <strong>CGPA:</strong> {student.cgpa}
      </p>

      <p>
        <strong>Status:</strong> {student.status}
      </p>

      <button onClick={() => onViewDetails(student)}>
        View Details
      </button>
    </div>
  );
}

export default StudentCard;
