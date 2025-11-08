import type {FilterValues, Todolist} from '../app/App.tsx'
import {createAction, createReducer, nanoid} from "@reduxjs/toolkit";

const initialState: Todolist[] = []

export const deleteTodolistAC = createAction<{id:string}>('todolists/deleteTodolist');

export const createTodolistAC = createAction('todolist/createTodolist', (title:string) => {
  return {payload: { title, id: nanoid() }}
});

export const changeTodolistTitleAC = createAction<{title:string, id:string}>('todolist/changeTodolistTitle');

export const changeTodolistFilterAC = createAction<{id: string, filter: FilterValues}>('todolist/changeTodolistFilter');




export const todolistsReducer = createReducer(initialState, (builder) => {
  builder
      .addCase(deleteTodolistAC, (state, action) => {
    const index = state.findIndex(todo => todo.id === action.payload.id)
    if (index !== -1) state.splice(index, 1)
      })
      .addCase(createTodolistAC, (state, action) => {
        const newTodolist: Todolist = {id: action.payload.id, title: action.payload.title, filter: 'all'}
        state.push(newTodolist)
      })
      .addCase(changeTodolistFilterAC, (state, action) => {
        const index = state.findIndex(todo => todo.id === action.payload.id)
        if (index !== -1) state[index].filter = action.payload.filter
      })
      .addCase(changeTodolistTitleAC, (state, action) => {
        const todolist = state.find(todo => todo.id === action.payload.id)
        if (todolist) todolist.title = action.payload.title
      })
})






// export const deleteTodolistAC = (id: string) => {
//   return {type: 'delete_todolist', payload: { id }} as const
// }

// export const createTodolistAC = (title: string) => {
//   return {type: 'create_todolist', payload: { title, id: v1() }} as const
// }  Проблема в id: v1() , поэтому пишем по-другому, называется подготовительный колл-бэк

// export const changeTodolistTitleAC = (payload: {id: string, title: string}) => {
//   return {type: 'change_todolist_title', payload} as const
// }
// export const changeTodolistFilterAC = (payload: {id: string, filter: FilterValues}) => {
//   return {type: 'change_todolist_filter', payload} as const
// }

// export const todolistsReducer = (state: Todolist[] = initialState, action: Actions): Todolist[] => {
//   switch (action.type) {
//     case 'delete_todolist': {
//       return state.filter(todolist => todolist.id !== action.payload.id)
//     }
//     case 'create_todolist': {
//       const newTodolist: Todolist = {id: action.payload.id, title: action.payload.title, filter: 'all'}
//       return [...state, newTodolist]
//     }
//     case 'change_todolist_title': {
//       return state.map(todolist => todolist.id === action.payload.id ? {...todolist, title: action.payload.title} : todolist)
//     }
//     case 'change_todolist_filter': {
//       return state.map(todolist => todolist.id === action.payload.id ? {...todolist, filter: action.payload.filter} : todolist)
//     }
//     default:
//       return state
//   }
// }

// export type DeleteTodolistAction = ReturnType<typeof deleteTodolistAC>
// export type CreateTodolistAction = ReturnType<typeof createTodolistAC>
// export type ChangeTodolistTitleAction = ReturnType<typeof changeTodolistTitleAC>
// export type ChangeTodolistFilterAction = ReturnType<typeof changeTodolistFilterAC>
//
// type Actions =
//     | DeleteTodolistAction
//     | CreateTodolistAction
//     | ChangeTodolistTitleAction
//     | ChangeTodolistFilterAction
