import React from "react";
import sampleImage from "../Sample.webp";

const ImageBox = () => {
    return (
        <div style={{ display: "flex", gap: "20px"}}>
            <img src={sampleImage} alt="Image 1" width="150" height="200" />
            <img src={sampleImage} alt="Image 2" width="150"/>
            <img src={sampleImage} alt="Image 3" width="150"/>
        </div>
    )
}
export default ImageBox;