

import React from 'react'

function StudentList({students,onEdit, onDelete}) {
  return (
    <div className='student-list'>
        {/* loop through the students */}
        {students.map((student)=>(
            <div key={student.id} className='card'>
                <h3>{student.name}</h3>
                <p>{student.email}</p>

                <button onClick={() => onEdit(student)} className='update'>Edit</button>
                
                <button onClick={() => onDelete(student.id)} className='delete'> Delete</button>
            </div>
        ))}
    </div>
  )
}

export default StudentList