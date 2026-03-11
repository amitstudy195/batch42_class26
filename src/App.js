
import { useEffect, useState } from "react"
import StudentForm from "./component/StudentForm"
import StudentList from "./component/StudentList"
import EditStudent from "./component/EditStudent"
import './App.css'
//import api service function

import {
  getStudents,
  createStudent,
  updateStudent,
  patchStudent,
  deleteStudent
} from "./services/studentService"

function App(){
  //state to store student list
  const [students, setStudents] = useState([])

  const [editingStudent, setEditingStudent] = useState(null)

  ///get the data when the page loads
  useEffect(()=>{
    //function to load the students
    const loadStudents = async()=>{
      //call the api service
      const data= await getStudents()

      ///store the data in the state
      setStudents(data)
    }
    //call the function
    loadStudents()
  },[])

  //create the student 
  const handleAddStudent = async (student) => {
    //call the post API
    const newStudent = await createStudent(student);

    //update the ui
    setStudents([
      ...students, //previous student
      newStudent //add the new student
    ])
  }

//select the student for edit

const handleEditClick = (student) => {
  setEditingStudent(student)
}

//update the student with dynamic data
const handleUpdateStudent = async (updatedStudent) => {
  await updateStudent(updatedStudent.id, updatedStudent)

  setStudents((prev)=>
  prev.map((student)=>
  student.id===updatedStudent.id ? updatedStudent : student
  ))
  setEditingStudent(null)
}

  //patch the student
  // const handlePatch = async (id) => {
  //   const patchedStudent = await patchStudent(id, {
  //     name:"Patch the student name",

  //   })

  //   //update the ui state
  //   const updatedList = students.map((student)=> student.id === id ? patchedStudent : student)
  //   setStudents(updatedList)
  // }

  //delete student
  const handleDelete = async (id) => {
    //call the delete api
    await deleteStudent(id);


  //remove data from the ui
  const filtered = students.filter(
    (student)=>student.id !== id

  )
  setStudents(filtered)
  }
  return(
    <div className="container">
      <StudentForm addStudent={handleAddStudent} />
    {editingStudent && (
      <EditStudent 
      student={editingStudent}
      updateStudent={handleUpdateStudent}
      />
    )}
      <StudentList 
      students={students}
      onEdit={handleEditClick}
     
      onDelete={handleDelete}
      />
    </div>
  )
}

 export default App