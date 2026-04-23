import React from "react";
import Section1 from "./components/section1/Section1";
import Section2 from "./components/section2/section2";

const App =() =>{
  const users = [
    {
      img:'https://images.unsplash.com/photo-1765648684613-b77086065bc1?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'',
      tag:'Satisfied'
    },
    {
      img:'https://images.unsplash.com/photo-1653565685092-a109a59bbcd2?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'',
      tag:'Underserved'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1661592908061-93c25cf248ae?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDV8fHxlbnwwfHx8fHw%3D',
      intro:'',
      tag:'Underbanked'
    }
  ]



  return (
    <div>
      <Section1 users={users}/>
      <Section2/>
    
    </div>
  )
}
export default App
