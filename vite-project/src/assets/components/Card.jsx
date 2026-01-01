import React from "react";
const Card = (props) => {
    return (
        <div>
            
                <h1> Hello from card child component</h1>
                <h1>{props.name}</h1>
                {/*<h1>{props.address}</h1>
                <h1>{props.age}</h1>
                <h1>{props.mobile}</h1> */}
                <button onClick={props.onClick}>Click Me</button>
            
        </div>
    );
}

export default Card