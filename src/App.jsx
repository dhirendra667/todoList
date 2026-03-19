import { useReducer, useState } from 'react'

import TodoList from './components/TodoList/TodoList'
import './App.css'
import AddTodo from './components/AddTodo/AddTodo'
import TodoContext from './context/TodoContext.jsx';

function App() {
    const [list, setList] = useState([
        {id: 1, todoData: 'todo 1', finished: false},
        {id: 2, todoData: 'todo 2', finished: false},
    ]);
    // const [list, dispatch] = useReducer(todoReducer, []);

  return (
    <>
     <TodoContext.Provider value={{list, setList}}>
        <AddTodo updateList = {(todo) => setList([...list, {id: list.length + 1, todoData: todo, finished: false}])}/>
        <TodoList />
     </TodoContext.Provider>
    </>
  )
}

export default App
