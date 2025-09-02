import React, { useState, type ChangeEvent } from 'react'

export default function Exercise2() {
    let [user,setUser] = useState({name:"",email:""});
    let [isvalid,setIsvalid] = useState(false)
    let handleChange = (e:ChangeEvent<HTMLInputElement>) =>{
        let {name,value} = e.target
        setUser( { ...user, [name]:value})
    }
    let handleSubmit = (e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault()
        setIsvalid(true)
    }
  return (
    <div>
      
      <h2>Bai 2</h2>
      <form action="" onSubmit={handleSubmit}>
        <input type="text" placeholder='enter name' value={user.name} name='name' onChange={handleChange}/>
        <input type="text" placeholder='enter email' name='email' value={user.email} onChange={handleChange} />
        <button type='submit'>Submit</button>
      </form>
      <div style={ {display: isvalid ?"block":"none"}}>
       {isvalid?<div>
        <p>name : {user.name}</p> 
        <p>email :{user.email}</p>
        </div>:""}
      </div>
    </div>
  )
}
