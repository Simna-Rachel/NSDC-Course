import React from "react";
function LoginStatus()
{
    const LoggedIn = false;
    return (
         <h2>
            {LoggedIn ? "Welcome User" :"Please Login"}
         </h2>
    );
}

export default LoginStatus