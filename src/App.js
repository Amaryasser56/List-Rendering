
import logo from './logo.svg';
import './App.css';
import Header from "./Header";
import Post from "./Post";
import SideMenu from './SideMenu';

function App() {
  const posts = [
    {
      id:1,
      postName:"Hello",
      postBody:"this is the first body"
    },
      {
      id:2,
      postName:"Hello",
      postBody:"this is the second body"
    },
      {
      id:3,
      postName:"Hello",
      postBody:"this is the third body"
    },
      {
      id:4,
      postName:"Hello",
      postBody:"this is the fourth body"
    },
  ];
  const postsLists = posts.map((post)=>{
    return <Post key={post.id} postName={post.postName} />
  })
  return (
    <div className="App">
      <Header />
      <div style={{display: "flex", justifyContent:"center"}}>
      <div style={{display:"flex" , width:"60%"}}>
      <div style={{width:"70%"}}>
      
      {postsLists}
      </div>
      <div style={{width: "30%"}}>
        <SideMenu />
      </div>
      </div>
      </div>
    </div>
  );
}

export default App;
