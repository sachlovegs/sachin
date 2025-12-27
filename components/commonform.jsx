import React from "react";

const Commonfrom =({Arr})=>{
    
    return<>
    c
    {Arr.map( (e)=>{
        return <>
        <div>
            <label htmlFor="">{e}</label>
            <input type="text" />
        </div>
        </>
    })}
    </>
}

export default Commonfrom;