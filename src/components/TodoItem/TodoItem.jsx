import React from 'react'
import { useDispatch } from 'react-redux'
import { deleteTodo, toggleTodo } from '../../redux/todosSlice'

export const TodoItem = ({ todo }) => {
  const dispatch = useDispatch()
  const handleCompleted = () => {
    dispatch(toggleTodo(todo.id))
  }
  const handleDeleteTodo = () => {
    dispatch(deleteTodo(todo.id))
  }

  console.log(todo.id)
  return (
    <li>
      <input
        onChange={handleCompleted}
        type="checkbox"
        checked={todo.completed}
      />
      <p>{todo.text}</p>
      <button onClick={handleDeleteTodo}>delete todo</button>
    </li>
  )
}

// id, text, completed
