
import StudentCard from "./StudentCard";

function StudentList({ students, onViewDetails }) {
  return (
    <div className="student-list">
      {students.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  );
}

export default StudentList;
