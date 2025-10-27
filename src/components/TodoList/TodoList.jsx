import { useSelector } from 'react-redux'
import { TodoItem } from '../TodoItem/TodoItem'

export const TodoList = () => {
  const todos = useSelector((state) => state.todos)

  if (todos.length <= 0) {
    return (
      <h1>
        No any todos (( <br /> you can add a new task :)
      </h1>
    )
  }

  return (
    <div>
      <h1>Todo List</h1>

      <ul>
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo}></TodoItem>
        ))}
      </ul>
    </div>
  )
}
