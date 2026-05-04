import React, { useState } from 'react'

const FormHandling = () => {
    const[Name, setName] = useState("")
  return (
    <div>
        <input type='name' placeholder='Enter Name' onChange={(e)=>setName(e.target.value)}/>
        <h1>Hello {Name} </h1>
    </div>
  )
}

export default FormHandling