import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  todolist: [
    { id: Math.random(), title: "todo item 1", description: "description todo item 1", isDone: false },
    { id: Math.random(), title: "todo item 2", description: "description todo item 2", isDone: false },
    { id: Math.random(), title: "todo item 3", description: "description todo item 3", isDone: true },
  ],
};

export const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTask: (state, action) => { state.todolist.push(action.payload); },
    removeTask: (state, action) => { state.todolist = state.todolist.filter(el => el.id !== action.payload.id); },
    doneTask: (state, action) => {
      const i = state.todolist.findIndex(el => el.id === action.payload.id);
      state.todolist[i] = { ...state.todolist[i], isDone: !state.todolist[i].isDone };
    },
    updateTask: (state, action) => {
      const i = state.todolist.findIndex(el => el.id === action.payload.id);
      state.todolist[i] = { ...state.todolist[i], ...action.payload.edited };
    },
  },
});

// Action creators
export const { addTask, removeTask, doneTask, updateTask } = todoSlice.actions;

// Export default reducer
export default todoSlice.reducer;
