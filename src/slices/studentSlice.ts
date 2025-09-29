import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import { addStudent, deleteStudent, editStudent, fetchData } from "../apis/student.api"

export interface Student {
    id: number
    name: string
    age: number
    grade: string
}

interface StudentState {
    list: Student[]
    loading: boolean
    search: string
    gradeSearch: string
    sort: 'A-Z' | 'Z-A' | 'ageUp' | 'ageDown'
}
const initialState: StudentState = {
    list: [],
    loading: false,
    search: '',
    gradeSearch: 'all',
    sort: 'A-Z'
}

const studentSlice = createSlice({
    name: 'student',
    initialState,
    reducers: {
        setSearch: (state, action: PayloadAction<string>) => {
            state.search = action.payload
        },
        setGradeFilter: (state, action: PayloadAction<string>) => {
            state.gradeSearch = action.payload
        },
        setSort: (state, action: PayloadAction<'A-Z' | 'Z-A' | 'ageUp' | 'ageDown'>) => {
            state.sort = action.payload
        }
    },
    extraReducers: builder => {
        builder
            .addCase(fetchData.pending, state => {
                state.loading = true
            })
            .addCase(fetchData.fulfilled, (state, action: PayloadAction<Student[]>) => {
                state.loading = false
                state.list = action.payload
            })
            .addCase(fetchData.rejected, state => {
                state.loading = false
            })

            .addCase(addStudent.fulfilled, (state, action: PayloadAction<Student>) => {
                state.list.push(action.payload)
            })
            .addCase(deleteStudent.fulfilled, (state, action: PayloadAction<number>) => {
                state.list = state.list.filter(student => student.id !== action.payload)
            })
            .addCase(editStudent.fulfilled, (state, action: PayloadAction<Student>) => {
                const index = state.list.findIndex(student => student.id === action.payload.id)
                if(index !== -1) state.list[index] = action.payload
            })
    }
})

export default studentSlice.reducer
export const {setSearch, setGradeFilter, setSort} = studentSlice.actions