import './App.css'

interface Link {
    title:string,
    id:number,
    href:string
}

function Navbar({links}:{links:Link[]}) {

  return (
    <h1>  
      Test
      {links.map((items)=>{
        return <nav>{items.title}</nav>
      })}
    </h1>
  )
}

export default Navbar