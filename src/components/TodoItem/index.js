// Write your code here
import './index.css'

const TodoItem = ({todoDetails, onDelete}) => {
  const {id, title} = todoDetails

  return (
    <li className="todo-item">
      <p className="todo-title">{title}</p>
      <button className="delete-button" onClick={() => onDelete(id)}>
        Delete
      </button>
    </li>
  )
}

export default TodoItem
