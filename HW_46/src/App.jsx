import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import {
  AppBar,
  Button,
  Container,
  IconButton,
  Input,
  InputAdornment,
  List,
  ListItem,
  ListItemText,
  Paper,
  Toolbar,
  Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

const loadTodos = () => {
  const data = localStorage.getItem("todos");
  return data ? JSON.parse(data) : [];
};

function App() {
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState(loadTodos);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleSubmitForm = (event) => {
    event.preventDefault();

    if (!title.trim()) return;

    const todo = {
      id: Math.random(),
      title: title,
      completed: false,
    };

    setTodos((prevTodos) => [...prevTodos, todo]);
    setTitle("");
  };

  const handleTodoNameChange = (event) => {
    setTitle(event.target.value);
  };

  const handleDeleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  return (
    <Box sx={{ minHeight: "100vh" }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Todo App
          </Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth="sm" sx={{ py: 4 }}>
        <Paper
          elevation={3}
          component="form"
          sx={{ p: 2 }}
          onSubmit={handleSubmitForm}
        >
          <Input
            fullWidth
            placeholder="Enter todo name"
            value={title}
            onChange={handleTodoNameChange}
            endAdornment={
              <InputAdornment position="end">
                <Button variant="contained" type="submit">
                  Add todo
                </Button>
              </InputAdornment>
            }
          />
        </Paper>

        {todos.length > 0 && (
          <Paper elevation={3} sx={{ mt: 2 }}>
            <List>
              {todos.map((todo) => (
                <ListItem
                  key={todo.id}
                  secondaryAction={
                    <IconButton
                      edge="end"
                      aria-label="delete"
                      onClick={() => handleDeleteTodo(todo.id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  }
                >
                  <ListItemText primary={todo.title} />
                </ListItem>
              ))}
            </List>
          </Paper>
        )}
      </Container>
    </Box>
  );
}

export default App;
