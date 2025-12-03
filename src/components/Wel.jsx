import { Button } from '@mui/material'
import React,{useState} from 'react'
const Wel = () => {
  var [name, setName] = useState()
const Alter = () => {
  setName("Python")
}
const Change = () => {
  setName("Java")
}
const Move= () => {
  setName("React")
}
  return (
    <div>
      <h2>WELCOME {name}</h2>
    <Button variant='contained' color='primary' onClick={Alter}>Python</Button>
    <Button variant='contained' color='inherit' onClick={Change}>Java</Button>
      <Button variant='contained' color='secondary' onClick={Move}>React</Button>
    </div>
  )
}

export default Wel