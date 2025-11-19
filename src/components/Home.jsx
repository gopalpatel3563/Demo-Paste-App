//paste app
import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from "react-redux";
import { addToPastes, updateToPastes } from '../redux/pasteSlice';

const Home = () => { 
    const [title, setTitle]= useState("");
    const [value, setValue]= useState("");
    const [searchParams, setSearchParams]= useSearchParams();
    const pasteId=searchParams.get("pasteId");
    const dispatch = useDispatch();
    const allPastes = useSelector((state) => 
    state.paste.pastes);

    useEffect(() =>{
      console.log("inside use effect");
      if(pasteId){
        const paste =allPastes.find((p) =>p._id === pasteId);
        console.log("page Found");
        setTitle(paste.title);
        setValue(paste.content); 
      }
        
     }, [pasteId])


    function createPaste(){
     const paste={
      title:title,
      content:value,
      _id:pasteId || 
      Date.now().toString(36),
       createdAt:new Date().toISOString(),
     }
     
     if(pasteId){
      //update
      dispatch(updateToPastes(paste));
     }
     else{
     //create
     dispatch(addToPastes(paste));
     }
     //after craation and  updation
     setTitle('');
     setValue('');
     setSearchParams({});

    }
  return (
   <div>
     <div className='flex flex-row gap-7 place-content-between '> 
      <input 
      className='p-1 rounded-2xl mt-2
      w-[66%] pl-4 bg-black text-white placeholder:text-white'
      type='text'
      placeholder='enter title here'
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      />
      <button
      className='p-2 rounded-2xl mt-2 pl-2 bg-black text-white' 
      onClick={createPaste}
      >
        {pasteId ? "update My Paste" : "Create My paste" }
      </button>
    </div>
    <div className='mt-8'>
      <textarea
       className='rounded-2xl mt-4, min-w-[500px] p-4 bg-black text-white placeholder:text-white'
        value={value}
        placeholder='enter comtent here'
        onChange={(e) =>setValue(e.target.value)}
        rows={20}
       
      />
    </div>
   </div>
  );
};

export default Home
