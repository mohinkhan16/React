import React, { useState } from 'react'

const Auth = () => {
    const [auth, SetAuth] = useState({
        Email: "",
        Password: ""
    })

    const [user, SetUser] = useState("")

    const handleChange = (field, e) => {
        SetAuth((prev) => {
            return {
                ...prev,
                [field]: e.target.value
            }
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        SetUser(auth);

        console.log("Inputs", auth);

    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <label htmlFor="Email">
                    <input type="text" placeholder='Enter your email'
                        onChange={(e) => handleChange("Email", e)}
                        value={auth.Email} />
                </label>
                <br />
                <br />
                <label htmlFor="Password">
                    <input
                        type="password"
                        placeholder='Enter your password'
                        onChange={(e) => handleChange("Password", e)}
                        value={auth.Password}
                    />
                </label>

                <br />
                <br />
                <button type='submit'>Continue with google</button>
            </form>   

            {user && (
                <div>
                    <h2>Login Details</h2>

                    <h3>Email:-</h3>
                    <p>{user.Email}</p>

                    <h3>Password:-</h3>
                    {/* <p>{"*".repeat(user.Password.length)}</p> */}
                    <p>{user.Password}</p>
                </div>
            )}  
        </>
    )
}

export default Auth
