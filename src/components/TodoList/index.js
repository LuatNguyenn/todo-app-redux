import { Col, Row, Input, Button, Select, Tag } from "antd";
import Todo from "../Todo";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, priorityFilterChange } from "../redux/actions";
import { v4 as uuidv4 } from "uuid";
import { useState } from "react";
import { todoRemainingSelector } from "../redux/selector";
import TodoSlice from "../Todo/todoSlice";
export default function TodoList() {
  const [todoName, setTodoName] = useState("");
  const [todoPriority, setTodoPriority] = useState("Medium");

  const dispatch = useDispatch();
  const todoList = useSelector(todoRemainingSelector); //get todoList from redux store
  // const searchText = useSelector(searchTextSelector); //get search text from redux store
  console.table(
    todoList.map((todo) => ({
      name: todo.name,
      completed: todo.completed,
      priority: todo.priority,
    })),
  );
  const handleAddButtonClick = () => {
    //dispatch action to add todo
    dispatch(
      TodoSlice.actions.addTodo({
        id: uuidv4(),
        name: todoName,
        priority: todoPriority,
        completed: false,
      }),
    );
    setTodoName("");
    setTodoPriority("Medium");
  };
  const handleInputChange = (e) => {
    setTodoName(e.target.value);
  };
  const handlePriorityChange = (value) => {
    setTodoPriority(value);
  };

  return (
    <Row style={{ height: "calc(100% - 40px)" }}>
      <Col span={24} style={{ height: "calc(100% - 40px)", overflowY: "auto" }}>
        {todoList.map((todo) => {
          return (
            <Todo
              key={todo.id}
              name={todo.name}
              priority={todo.priority}
              completed={todo.completed}
              id={todo.id}
            />
          );
        })}
      </Col>

      <Col span={24}>
        <Input.Group style={{ display: "flex" }} compact>
          <Input
            placeholder="Enter todo..."
            onChange={(e) => handleInputChange(e)}
            value={todoName}
          />
          <Select
            onChange={(value) => handlePriorityChange(value)}
            value={todoPriority}
          >
            <Select.Option value="High" label="High">
              <Tag color="red">High</Tag>
            </Select.Option>
            <Select.Option value="Medium" label="Medium">
              <Tag color="blue">Medium</Tag>
            </Select.Option>
            <Select.Option value="Low" label="Low">
              <Tag color="gray">Low</Tag>
            </Select.Option>
          </Select>
          <Button type="primary" onClick={handleAddButtonClick}>
            Add
          </Button>
        </Input.Group>
      </Col>
    </Row>
  );
}
