import { useState } from "react";

function EventHandling ()
{
    const[text, setText] = useState("");
    return (
        <div>
            <button onClick={() => alert("Button is clicked!!")}>Click Me</button>
            <br /><br />
            <input onChange={(e) => setText(e.target.value)} />
            <p>The typed text is: {text}</p>
        </div>
    );
};

export default EventHandling;