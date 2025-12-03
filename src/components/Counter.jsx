import { Button } from '@mui/material'
import React,{useState} from 'react'

const Counter = () => {
    var [no, setNo] = useState(0)
    const Add = () => {
        no = no + 1
        setNo(no)
    }
    const Minus = () => {
        no = no - 1
        setNo(no)
    }
  return (
      <div>
          <h2>Count:{no}</h2>
          <Button variant='contained' onClick={Add}>+</Button>
          <Button variant='contained' onClick={Minus}>-</Button>
    </div>
  )
}

export default Counter