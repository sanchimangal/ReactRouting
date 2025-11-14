import React from 'react'
import { useParams } from 'react-router-dom'


const ParameterComp = () => {

    const {id} = useParams();


  return (
    <div>
      Params: {id}
    </div>
  )
}

export default ParameterComp
 