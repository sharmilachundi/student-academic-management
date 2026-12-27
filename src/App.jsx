
import { useState } from "react";

import Header from "./components/Header";
import StudentList from "./components/StudentList";
import Modal from "./components/Modal";
import StudentDetails from "./components/StudentDetails";

import { students } from "./data/students";

import "./App.css";

function App() {
  const [selectedStudent, setSelectedStudent] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleViewDetails(student) {
    setSelectedStudent(student);
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
    setSelectedStudent(null);
  }

  return (
    <div>
      <Header />

      <main className="container">
        <h2>Student Records</h2>

        <StudentList
          students={students}
          onViewDetails={handleViewDetails}
        />
      </main>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      >
        <StudentDetails student={selectedStudent} />
      </Modal>
    </div>
  );
}

export default App;
