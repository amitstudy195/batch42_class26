//All my HTTP API calls will be present

//api base URL
const API_URL = "https://jsonplaceholder.typicode.com/users";

//get method to fetch all the student
export const getStudents = async() => {
    //send the get request to API
    const response = await fetch (API_URL)
    //convert the response to json
    const data = await response.json();

    // return student data
    return data 
}

//post method
//function to create the new student
export const createStudent = async (student) => {
    //send the POST request
    const response = await fetch(API_URL, {
        //http method
        method:"POST",
        //request heeaders
        headers:{
            "Content-Type":"application/json"
        },
        //convert the js object to json string
        body:JSON.stringify(student)
    })

    //convert the response to json
    const data = await response.json();

    //return student data 
    return data 
}

//put method

export const updateStudent = async (id, student) => {
    //send the POST request
    const response = await fetch(`${API_URL}/${id}`, {
        //http method
        method:"PUT",
        //request heeaders
        headers:{
            "Content-Type":"application/json"
        },
        //convert the js object to json string
        body:JSON.stringify(student)
    })

    //convert the response to json
    const data = await response.json();

    //return student data 
    return data 
}

//patch method(partial update)
export const patchStudent = async (id, student) => {
    //send the POST request
    const response = await fetch(`${API_URL}/${id}`, {
        //http method
        method:"PATCH",
        //request heeaders
        headers:{
            "Content-Type":"application/json"
        },
        //convert the js object to json string
        body:JSON.stringify(student)
    })

    //convert the response to json
    const data = await response.json();

    //return student data 
    return data 
}

// delete method 
export const deleteStudent = async (id) => {
    //send the POST request
    await fetch(`${API_URL}/${id}`, {
        //http method
        method:"DELETE",
        //request heeaders
       
    })


}

//get: to get all the student data
//post: to