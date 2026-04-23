import React from 'react'
import Card from './components/Card'

const App =() => {
  return (

    <div className='parent'>
      <Card user='ayush' age ={18} img='https://images.unsplash.com/photo-1775563623211-4ecef6718f1f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' />
      <Card user='suvani' age={21} img='https://images.unsplash.com/photo-1774804819042-3e688108c50f?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
    </div>
  )
}
export default App               