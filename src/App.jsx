import { useRef, useEffect, useState } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { MdKeyboardArrowDown,MdKeyboardArrowUp } from "react-icons/md";
import { IoIosAddCircle } from "react-icons/io";
import "./App.css";
import Note from "./components/Note";
import ModelAddItem from "./components/ModelAddItem";

const arrayNotes = [
    { id: 1, note: "i will wake up", didIt:false ,isDeleted: false },
    { id: 2, note: "good", didIt:false,isDeleted: false },
    { id: 3, note: "sleep every day", didIt:false,isDeleted: false },
  ];

function App() {
  
  

  const [showModal,setShowModal] = useState(false);
  const [notes, setNotes] = useState(()=>{
    const storedNotes = JSON.parse(localStorage.getItem("notes"))
    if (storedNotes) {return storedNotes}else{return arrayNotes}   
  });
  const [searchTerm,setSearchTerm] = useState('')
  const [isOpen,setIsOpen] = useState(false)
  const [selectedValue,setSelectedValue] = useState("ALL")
  const dropRef = useRef(null)

  const filtredArray = !searchTerm && (selectedValue === "ALL") ? notes.filter(note => !note.isDeleted) : (selectedValue === "DELETED") ? notes.filter(note => note.isDeleted) : (selectedValue === "COMPLETED") ? notes.filter(note => note.didIt) : notes.filter(note => note.note.toLowerCase().includes(searchTerm.toLowerCase()))


  useEffect(()=>{
    localStorage.setItem('notes',JSON.stringify(notes))
  },[notes])

  useEffect(()=>{
   function handleClickOutSideDrop(e){
        if(dropRef && !dropRef.current.contains(e.target)){
          setIsOpen(false)
        }
       
   }
    document.addEventListener('mousedown',handleClickOutSideDrop)
     return () => document.removeEventListener('mousedown',handleClickOutSideDrop)

  },[isOpen])
  
  

  function handleAddItem(note){
    setNotes(prevNotes => [...prevNotes,{id:Date.now(),note:note,didIt:false,isDeleted:false}])
    handleModal()
  }
  function handleModal(){
    setShowModal(prev => !prev)
  }
  function handleDeleteClick (id){
       setNotes(prevNotes => prevNotes.map(note => note.id === id ? {...note,isDeleted:true} : note))
  }
  function handleEditClick (id,value){
       setNotes(prevNotes => prevNotes.map(note => note.id === id ? {...note,note:value} : note))
       
  }
  function handleFinished (id,isFinished){
      setNotes(prevNotes => prevNotes.map(note => note.id ===  id ? {...note,didIt:isFinished} : note ))
  }
  function handleSearch(value){

    setSearchTerm(value)  

  }
  function toggleSelecteList(){
    setIsOpen(prev => !prev)
  }
  function handleSelect(e){
    setSelectedValue(e.currentTarget.value);
    setIsOpen(false)
  }

  

  const NotesElements =  filtredArray.map((note, index) => {
    return (
      <Note
        key={note.id}
        id={note.id}
        note={note.note}
        isFinished={note.didIt}
        number={index + 1}
        handleEdit={handleEditClick}
        handleDelete={()=>handleDeleteClick(note.id)}
        handleFinished={handleFinished}
      />
    );
  });

  return (
    <>
    {showModal && <ModelAddItem handleCancel={handleModal} handleApply={handleAddItem} />}
    <main className="main">
      
      <div className="container">
        <h1 className="header">Todo List</h1>

        <section className="search-section">
          <div className="search-div">
            <input
              className="search"
              type="text"
              name="search"
              id="search"
              placeholder="search"
              value={searchTerm}
              onChange={ e => handleSearch(e.currentTarget.value)}
            />
            <IoSearchOutline className="search-icon" />

          </div>
          <div className="filter-div">
            <button onClick={toggleSelecteList} className="filter-btn" name="filter" id="filter">
              {selectedValue}{isOpen ? <MdKeyboardArrowUp className="filter-icon" /> : <MdKeyboardArrowDown className="filter-icon" />}
              
              
            </button>
          {isOpen && <div className="options" ref={dropRef}>
            <button onClick={handleSelect} className="option" value="ALL">All</button>
            <button onClick={handleSelect} className="option" value="DELETED">Deleted</button>
            <button onClick={handleSelect} className="option" value="COMPLETED">Completed</button> 
          </div>}
            

          </div>
          <IoIosAddCircle onClick={handleModal} className="add-icon" />
        </section>
        <h1 className="header">Notes</h1>
        <section>{NotesElements}</section>
      </div>
    </main>
    </>
  );
}

export default App;
