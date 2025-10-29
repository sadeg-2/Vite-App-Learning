
function BigList({list}:{list:string[]}) {
    console.log("Render it")
  return (
    <>
        <div>BigList</div>
        <ul>
            {list.map((item,i) => <li key={i+""}>{item}</li>)}
        </ul>    
    </>
  )
}

export default (BigList)