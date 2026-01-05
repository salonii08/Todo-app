import TodoItem from "./todoitem";

type Todo = {
    id: number
    title: string
    completed: boolean
    dueDate :string
}

type Props = {
    todos : Todo[]
    toggleTodo: (id: number) => void
    deleteTodo: (id: number) => void
}
 export default function TodoList({todos, toggleTodo, deleteTodo}: Props) {
 return(
    <ul className="space-y-2 mt-4">
    
    {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />

        
    ))}
    
    </ul>
 )
 }