import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from 'axios'
import { type Student } from "../slices/studentSlice";

export const fetchData = createAsyncThunk('student/fetch', async() => {
    const response = await axios.get<Student[]>(`http://localhost:8080/students`)
    return response.data
})

export const addStudent = createAsyncThunk('student/add', async(newStudent: Student) => {
    const response = await axios.post<Student>(`http://localhost:8080/students`, newStudent)
    return response.data
})

export const deleteStudent = createAsyncThunk('student/delete', async(id: number) => {
    await axios.delete<Student>(`http://localhost:8080/students/${id}`)
    return id
})

export const editStudent = createAsyncThunk('student/edit', async(student: Student) => {
    const response = await axios.put<Student>(`http://localhost:8080/students/${student.id}`, student)
    return response.data
})