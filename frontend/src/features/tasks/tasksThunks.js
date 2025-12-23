import { createAsyncThunk } from '@reduxjs/toolkit'
import * as api from './taskApi'

export const fetchTasks = createAsyncThunk(
  'tasks/fetch',
  api.fetchTasksAPI
)

export const createTask = createAsyncThunk(
  'tasks/create',
  api.createTaskAPI
)

export const updateTask = createAsyncThunk(
  'tasks/update',
  ({ id, updates }) => api.updateTaskAPI(id, updates)
)

export const deleteTask = createAsyncThunk(
  'tasks/delete',
  api.deleteTaskAPI
)
