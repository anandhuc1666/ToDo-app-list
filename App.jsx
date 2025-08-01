import { useState } from 'react'
// import './but(1).png'
import { PlusCircleIcon, X } from 'lucide-react'


function App() {
  const [todos, setTodos] = useState([])
  const [todo, setTodo] = useState('')
 const deleteTodo = (id) => {
    setTodos(todos.filter(item => item.id !== id))
  }

  return (
    <div className='bg-green-200 w-full h-dvh justify-center flex-row box-border align-middle pt-15 '>
      <h1 className='text-center text-[#fff] text-3xl font-bold'> ToDo</h1>
      <div className=' rounded-xl justify-center bg-green-400 w-xl h-25 justify-self-center m-5'>
        <div className='flex-col'>
          <input className='h-18 w-120 m-3 ml-6 rounded-3xl text-center bg-green-50' value={todo} onChange={(e) => setTodo(e.target.value)} type="text" placeholder='Enter your todo list item' />
          <button onClick={() => setTodos([...todos,{ text: todo, id: Date.now() }],setTodo(''))}><PlusCircleIcon /></button>
        </div>
        {
           todos.map((item) => (
          <div key={item.id} className='flex justify-between bg-white mt-4 rounded-xl py-3 px-5 text-[#009717] text-xl'>
            <p>{item.text}</p>
            <button onClick={() => deleteTodo(item.id)}>
              <X className='text-black' />
            </button>
          </div>
        ))
        }
      </div>
    </div>
  )

}

export default App
