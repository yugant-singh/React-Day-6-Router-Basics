import React from 'react'
import { useParams } from 'react-router-dom'

const AllCources = () => {

  const params =   useParams()
  console.log(params);
  
  return (
   <h2> Sheriyans {params.id} Page</h2>
  )
}

export default AllCources