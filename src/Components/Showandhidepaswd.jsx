import React from "react"
import { useState } from "react"

function PaswdHide(){
    const [show, setShow]=React.useState(false)

    function fn(){
        setShow(!show)

    }
    
    return(
        <div>
            <h1>Show and Hide Paswd</h1>
            <p><b>Paswd:</b><input type={show?"text":'password'} placeholder="Enter Paswd" /></p>
            <button onClick={fn}>{show?'hide':'show'}</button>
        </div>
    )
}

export default PaswdHide