import NewTask from "./NewTask";

export default function Tasks({tasks,onAdd,onDelete}){
    return (
        <section>
            <h2 className="text-2xl font-bold mb-4 text-stone-800">Tasks</h2>
            
            {tasks.length === 0 && (<p className="text-stone-800 mb-4">There is no tasks in this project.</p>)}
            {tasks.length > 0 &&  
            (<ul className="p-4 mt-8 rounded-md bg-stone-100">
                {tasks.map((task)=>(
                    <li key={task.id} className="flex justify-between my-4">
                      <span> {task.text}</span>
                      <button className="text-stone-700 hover:text-red-500"
                      onClick={() => onDelete(task.id)}>Clear</button>
                    </li>
                ))}
            </ul>)}
           
            <NewTask add={onAdd} delete={onDelete}/>
        </section>
    )
}