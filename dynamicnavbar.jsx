import React, { useState } from 'react'

const dynamicnavbar = () => {
    const [userType, setuserType]= useState('guest');
    const navArr=[
        {label: 'Explore', type: 'guest'},
        {label: 'Ex', type: 'guest'},
        {label: 'Become a seller', type: 'guest'},
        {label: 'Sign In', type: 'guest'},

        {label:"join", type:'guest', cs: "border font-bold px-4 py-4 rounded", handleclick: ()=>{
            setuserType ('user')
        }}
    ]
  return (

  )
}

export default dynamicnavbar