import { useState } from "react"; 
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
export default function App() {
  const [student, addStudent] = useState(0);

  return ( 
    <section className="flex flex-col justify-center items-center p-5 gap-3 m-50 border">
      <StudentForm />
      <StudentList title="Student My Student Dashboard" message="Welcome! Start managing your students."/>
      <div>
        <h1>{student}</h1>
        <button onClick={()=>addStudent(student+1)}>Add Student</button>
        <button onClick={()=>addStudent(0)}>Reset</button>
      </div>
    </section>
    
  )
}