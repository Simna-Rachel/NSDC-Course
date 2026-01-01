import React from "react";

function FruitList()
{
    const items = ['Apple','Mango','Orange'];
    return (
        <ul>
            {items.map((item, index) => (
                <li key={index}>{item}</li>
            ))}
        </ul>
    )
}

// A key is a unique identifier that helps React identify Each Item
export default FruitList