import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { DeletedTodoStyle } from "./DeleteStyle";
const DeletedTodo = () => {
  const [deleteTodo, setDeleteTodo] = useState([]);
  const BaseUrl = import.meta.env.VITE_BaseUrl;
  const userId = JSON.parse(localStorage.getItem(import.meta.env.VITE_USERID));
  const token = JSON.parse(
    localStorage.getItem(import.meta.env.VITE_USERTOKEN)
  );
  const GetDeleted = async () => {
    try {
      const res = await axios.get(`${BaseUrl}/all-trash-content`, {
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
      });
      setDeleteTodo(res?.data?.data || []);
    } catch (error) {
      console.log("error", error);
      toast.error("not found");
    }
  };
  useEffect(() => {
    GetDeleted();
  }, []);
  const PermanentDelete = async (todoId) => {
    try {
      const res = await axios.delete(`${BaseUrl}/delete-content/${todoId}`, {
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
      });
      toast.success(res?.data?.message);
      setDeleteTodo((prev) => prev.filter((t) => t._id !== todoId));
    } catch (error) {
      console.log("error", error);
      toast.error("failed");
    }
  };
  return (
    <DeletedTodoStyle>
      <div className="container">
        <h2 className="header"> Deleted Todos</h2>

        {deleteTodo.length === 0 ? (
          <p className="empty-message">No deleted todos found</p>
        ) : (
          <div className="todo-list">
            {deleteTodo.map((todo) => (
              <div className="todo-item" key={todo._id}>
                <p className="todo-text">{todo.title || "Untitled Task"}</p>
                <div className="button-wrapper">
                  <button
                    className="delete-btn"
                    onClick={() => PermanentDelete(todo._id)}
                  >
                    Delete Permanently
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DeletedTodoStyle>
  );
};

export default DeletedTodo;
