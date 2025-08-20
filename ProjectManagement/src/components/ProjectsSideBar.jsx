import Button from "./Button"

export default function ProjectsSideBar({onStartAddProject,projects,selectProject,selectProjectId}){
    return(
        <aside className="w-1/3 px-8  py-16 bg-stone-900 text-stone-50 md:w-72 rounded-r-xl">
            <h1 className="mb-8 font-bold uppercase text-stone-200 md:xl">Your Projects</h1>
            <div>
            <Button onClick={onStartAddProject}>+ Add Project</Button>
            </div>
            <ul className="mt-8">
            {projects.map((project)=>{
                let cssClasses = "w-full text-left rounded-sm px-2 py-1  hover:text-slate-200 hover:bg-stone-800 my-1"
                
                if(project.id === selectProjectId){
                    cssClasses += " text-stone-200 bg-stone-800"
                }
                else{
                    cssClasses += ' text-stone-400'
                }
                return(
                <li key={project.id}>
                <button onClick={()=>selectProject(project.id)} className={cssClasses}>{project.title}</button>
                </li>
                )
})}
            </ul>
        </aside>
    )
   
}