import { useEffect, useState, useTransition } from "react"

const bigList = Array.from({length:10000},(_,i)=> `item ${i+1}`)

function ExpensiveList({items}:{items:string[]}){
    return (
        <ul>
            {
                items.map((item)=> <p>{item}</p>

                )
            }
        </ul>
    )
}

export default function Transition() {
    const [list,setList] = useState(bigList);
    const [query,setQuery] = useState("");
    
    const [isPending,startTransition] = useTransition();

    const handleChange = (e)=>{
        const value = e.target.value;
        setQuery(value);
        startTransition(
            ()=>{
                setList(bigList.filter((item)=> item.includes(value)))
            }
        );
    }


    

  return (
    <div>
        <h2>Search</h2>
        <input type="text" value={query} onChange={handleChange}  />
        {isPending? 
            <p>Loading Filtered List ...</p> :
            <ExpensiveList items={list}/>
        }
    </div>
  )
}
