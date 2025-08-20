export default function Button({children,...props}){
    return(
    <div>
        <button {...props} className="px-4 py-2 md:text-base text-xs bg-stone-700 text-stone-400 rounded hover:bg-stone-600 hover:text-stone-100">{children}</button>
    </div>
    )
}