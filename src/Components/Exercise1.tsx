import React, { useState, type ChangeEvent } from 'react'

export default function Exercise1() {
    let [text , setText] = useState('')
    let handleChange = (e:ChangeEvent<HTMLInputElement>) =>{
        setText(e.target.value)
    }
  return (
    <div>
        <h2>Bai 1</h2>
        <input type="text"  onChange={handleChange}/>
        <p>{text.length >5 ? 'Chuoi lon hon 5 ki tu' :'chuoi it hon 5 ki tu'}</p>
    </div>
  )
}
