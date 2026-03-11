
import React, { useState } from 'react'

function EditStudent({student, updateStudent}) {

    const [name, setName] = useState(student.name);
    const [email, setEmail] = useState(student.email);

    const handleSubmit =(e) =>{
        e.preventDefault();

        updateStudent({
            id:student.id,
            name,
            email
        })
    }
  return (
    <form className='form' onSubmit={handleSubmit}>
        <h2>Edit Student</h2>
        <input type='text' value={name} onChange={(e)=> setName(e.target.value)} />
        <input type='email' value={email} onChange={(e)=> setEmail(e.target.value)} />
        <button>Update Student</button>

        
    </form>
  )
}

export default EditStudent