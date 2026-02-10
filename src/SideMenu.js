import TagButton from "./TagButton";


export default function SideMenu(){
    return (
        <div style={{margin:"25px",border:"solid teal 5px"}}>
          <TagButton title="First Title" > 
            <div>
                <span>🤔🤔🤔</span>
            </div>
            </TagButton>

          <TagButton title="Second Title" > 
            <div>
                <img style={{width:"50px"}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuaCPHZvXA8tqyRHDSn5E1ZuxW-h5ocCJcMQ&s" />
            </div>
          </TagButton>
          <TagButton title="Third Title" > 
            <h1>Click Me</h1>
            <span>👍</span>
            </TagButton>
          <TagButton title="Fourth Title" /> 
          <TagButton /> 
          <TagButton /> 
          <TagButton /> 
          <TagButton />
          <TagButton />
          <TagButton />
          <TagButton />
          <TagButton />
          <TagButton />
        </div>
    )
}