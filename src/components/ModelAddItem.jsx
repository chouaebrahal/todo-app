import React, { useEffect, useRef, useState } from "react";


const ModelAddItem = ({handleCancel,handleApply}) => {
  const [noteValue,setNoteValue] = useState("");
  const ref = useRef(null)
  useEffect(()=>{
    function handleClickOutSide(e){
      if(ref.current && !ref.current.contains(e.target)){
        console.log("hello")
        handleCancel()
      }
    }
    document.addEventListener("mousedown",handleClickOutSide)
    return ()=> document.removeEventListener('mousedown',handleClickOutSide)
  },[handleCancel])
  
  return (
    <div className="model">
      <div className="model-container" ref={ref}>
        <div className="top">
          <h1 className="header">Todo List</h1>
          <input
            className="search"
            type="text"
            name="search"
            id="search"
            placeholder="search"
            value={noteValue}
            onChange={(e)=> setNoteValue(e.currentTarget.value)}
            
          />
        </div>

        <div className="buttons-container">
          <button onClick={handleCancel} className="cancel-btn">Cancel</button>
          <button onClick={()=>handleApply(noteValue)} className="apply-btn">Apply</button>
        </div>
      </div>
    </div>
  );
};

export default ModelAddItem;
