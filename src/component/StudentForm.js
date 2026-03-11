
import React, { useState } from 'react'

function StudentForm({addStudent}) {

    //form state
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    //handle the form submission

    const handleSubmit = (e)=>{
        e.preventDefault();

        //create the student object
        const student = {
            name:name,
            email:email 
        }

        //call the parent function
        addStudent(student);

        //clear the form
        setName("");
        setEmail("")
    }
  return (
    <form onSubmit={handleSubmit} className='form'>
        <input
        type='text'
        placeholder='Enter the name'
        value={name}
        onChange={(e)=> setName(e.target.value)} 
        />
        <input
        type='email'
        placeholder='Enter the email'
        value={email}
        onChange={(e)=> setEmail(e.target.value)} 
        />

        {/* submit button */}
        <button>Add Student</button>

    </form>
  )
}

export default StudentForm