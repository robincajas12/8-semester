import './App.css'
import { Route, Routes } from 'react-router'
import NavBar from './componets/NavBar'
import Home from './pages/Home'
import Posts from './pages/Posts'
import UniquePost from './pages/UniquePost'
import Todo from './pages/Todo'

function App() {
  return (
   <>
  <NavBar></NavBar>
   <Routes>
    <Route path='/' element={<Home></Home>}></Route>
    <Route path='/posts' element={<Posts></Posts>}></Route>
     <Route path='/posts/:id' element={<UniquePost></UniquePost>}></Route>
     <Route path='/todos' element={<Todo></Todo>}></Route>
   </Routes>
    </>
  )
}

export default App
