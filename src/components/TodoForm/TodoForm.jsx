import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../../redux/todosSlice'

export const TodoForm = () => {
  const [text, setText] = useState('')
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (text.trim()) {
      dispatch(
        addTodo({
          id: Date.now(),
          text: text.trim(),
          completed: false,
        })
      )
      setText('')
    }
  }
  return (
    <form onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        type="text"
        required
        placeholder="введите текст задачи"
        maxLength={30}
        minLength={5}
      />
      <button type="submit">Add todo</button>
    </form>
  )
}
