import React from 'react'
import {TextField,Button} from '@mui/material'
const Signup = () => {
  return (
      <div>
          <h3>SignUp</h3>
          <TextField label="Name" variant='outlined' /><br /><br />
          <TextField label="E-mail" variant='outlined' /><br /><br />
          <TextField label="Phone No" variant='outlined' /><br /><br />
          <Button variant="contained">Submit</Button>

    </div>
  )
}

export default Signup