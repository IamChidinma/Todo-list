import styled from "styled-components";

export const DeletedTodoStyle = styled.div`
  width: 100%;
  min-height: 100vh;
  background: var(--main_bg, #fafafa);
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 40px 0;

  .container {
    width: 90%;
    max-width: 700px;
    background: var(--main_white, #fff);
    border-radius: 12px;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.08);
    padding: 25px;
  }

  .header {
    text-align: center;
    font-size: 1.8rem;
    color: var(--primary_color_100, #333);
    margin-bottom: 25px;
  }

  .empty-message {
    text-align: center;
    font-size: 1rem;
    color: #777;
    margin-top: 40px;
  }

  .todo-list {
    display: flex;
    flex-direction: column;
    gap: 15px;
  }

  .todo-item {
    background: #fff;
    border: 1px solid #eee;
    border-radius: 10px;
    padding: 15px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    transition: all 0.3s ease;

    &:hover {
      transform: scale(1.01);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    }
  }

  .todo-text {
    font-size: 1rem;
    color: #444;
    margin: 0;
    flex: 1;
  }

  .button-wrapper {
    display: flex;
    gap: 10px;
  }

  .delete-btn {
    background: #e74c3c;
    color: #fff;
    border: none;
    outline: none;
    padding: 8px 14px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 0.9rem;
    font-weight: 600;
    transition: all 0.3s ease;

    &:hover {
      background: #c0392b;
    }
  }
`;
