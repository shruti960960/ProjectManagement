import { useState } from "react";

export default function NewTask({add}){
    const [enteredInput, setEnteredInput] = useState('');
    function handleChange(event){
        setEnteredInput(event.target.value)
    }

    function handleClick(){
        if(enteredInput.trim() === '')
        {
            return
        }
         add(enteredInput)
        setEnteredInput('')
       
    }

    return(
        <div className="flex items-center gap-4">
            <input value={enteredInput} onChange={handleChange} type="text" className="w-64 px-2 py-2 rounded-sm bg-stone-200"/>
            <button className="text-stone-700 hover:text-slate-900" onClick={handleClick}>Add Task</button>
        </div>
    )
}