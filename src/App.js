
import logo from './logo.svg';
import './App.css';
import Header from "./Header";
import Post from "./Post";
import SideMenu from './SideMenu';

function App() {
  return (
    <div className="App">
      <Header />
      <div style={{display: "flex", justifyContent:"center"}}>
      <div style={{display:"flex" , width:"60%"}}>
      <div style={{width:"70%"}}>
      <Post postName="Hello" postBody="this is the first body" />
      <Post postName="Hello" postBody="this is the second body" />
      <Post postName="Hello" postBody="this is the third body" />
      <Post postName="Hello" postBody="this is the fourth body" />

      <Post/>
      <Post/>
      <Post/>
      <Post/>
      <Post/>
      <Post/>
      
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
