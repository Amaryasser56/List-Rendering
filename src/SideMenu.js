import TagButton from "./TagButton";


export default function SideMenu(){
    const categories = [
        {
            uniqueId: 1,
            title: "First Title",
            c: (
                <div>
                <span>🤔🤔🤔</span>
                </div>
            ),
        },
          {
            uniqueId: 1,
            title: "Second Title",
            c: (
                 <div>
                <img style={{width:"50px"}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuaCPHZvXA8tqyRHDSn5E1ZuxW-h5ocCJcMQ&s" />
            </div>
            ),
        },
          {
            uniqueId: 1,
            title: "Third Title",
            c: (
                <>
                <h1>Click Me</h1>
            <span>👍</span>
            </>
                
            ),
        },
          {
            uniqueId: 1,
            title: "First Title",
            
        },

    ];
    const categoriesLists = categories.map((cat)=>{
        return( <TagButton key={cat.uniqueId} title={cat.title} >
            {cat.c}
            </TagButton>
        );
    });

    
    return (
        <div style={{margin:"25px",border:"solid teal 5px"}}>
            {categoriesLists}
          {/* <TagButton title="First Title" > 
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
          <TagButton /> */}
        </div>
    )
}