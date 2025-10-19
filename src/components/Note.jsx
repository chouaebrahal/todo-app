import {useState} from "react";
import { MdOutlineEdit,MdOutlineDeleteSweep } from "react-icons/md";
import { FaCircleCheck } from "react-icons/fa6";

const Note = ({note,number,isFinished,handleEdit,handleDelete,handleFinished,id}) => {
  
  const [showField,setShowField] = useState(false)
  const [inputValue,setInputValue] = useState(note)

  
 
  function submitEdit (value){
      setShowField(prev => !prev)
      handleEdit(id,value)
  }
  
      
  return (
    <div className="note">
      <input
        className="selected"
        type="checkbox"
        name="selected"
        id="selected"
        checked={isFinished}
        onChange={e=> {
         
          handleFinished(id,e.currentTarget.checked)
          
        }}
      

      />

      {showField ? <p className="text edit-field"> <input className="search" type="text" value={inputValue} onChange={e => setInputValue(e.currentTarget.value)} /> <FaCircleCheck onClick={() => submitEdit(inputValue)} className="check-icon" /> </p>
      :<p className={`text ${isFinished && "finished"}`}>
        {note} <span className="number">{number}</span>
      </p>}

      <MdOutlineEdit onClick={()=>setShowField(prev=> !prev)} className="icons" />
      <MdOutlineDeleteSweep onClick={handleDelete} className="icons" />
    </div>
  );
};

export default Note;
