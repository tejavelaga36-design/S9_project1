import React from 'react'

function Master() {
    return (
        <div>
            <table border="2">
                <h1>Registration Form</h1>
                
                    <label>ID no</label>
                    <input type="text" placeholder="Enter you ID number"></input>
                    <div><br></br>
                    <label>Password</label>
                    <input type="text" placeholder="Enter you password"></input></div>
                <div>
                <button>Submit</button></div>
            </table>
        </div>
    )
}

export default Master