import React from 'react'
import { Spinner } from 'react-spinners-css'
import  './Loading.scss'


const Loading = () => {
  return (
    <div className="center">
         <Spinner color="#000" />
    </div>
  )
}

export default Loading;