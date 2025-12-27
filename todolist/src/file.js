import{createcontext,usecontext,useEffect,usestate}
const Todocontext=createcontext();
export const useTodo = () => usecontext(Todocontexted);
export const file = ({ children}) => {
const [todos, setTodos] = useState(() => {
    return JSON.parse(localStorage.getItem("tools")) || 

useEffect(() =