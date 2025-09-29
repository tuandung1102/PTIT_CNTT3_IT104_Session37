import {Button, FormControl, InputLabel, MenuItem, Select, TextField} from '@mui/material'
import { Modal } from 'antd'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { type AppDispatch, type RootState } from '../stores'
import { addStudent } from '../apis/student.api'
import { setGradeFilter, setSearch, setSort } from '../slices/studentSlice'

export default function Header() {
  const studentReducer = useSelector((state: RootState) => state.studentSlice)
  const dispatch = useDispatch<AppDispatch>()

  const [openModalAdd, setOpenModalAdd] = React.useState<boolean>(false)
  const [formModal, setFormModal] = React.useState<{name: string, age: number, grade: string}>({name: '', age: 0, grade: ''})
  const [error, setError] = React.useState<{name: string, age: string, grade: string}>({name: '', age: '', grade: ''})

  const grades = Array.from(new Set(studentReducer.list.map(student => student.grade)))
  const validate = (): boolean => {
    if(!formModal.name.trim()) {
      setError({...error, name: "Tên sinh viên không được để trống"})
      return false
    }
    if(studentReducer.list.some(student => student.name.toLowerCase() === formModal.name.toLowerCase())){
      setError({...error, name: "Tên sinh viên không được trùng"})
      return false
    }
    if(isNaN(formModal.age) || formModal.age <= 0){
      setError({...error, age: "Tuổi không hợp lệ"})
      return false
    }
    if(!formModal.grade.trim()) {
      setError({...error, grade: "Tên lớp học không được bỏ trống"})
      return false
    }
    return true
  }
  return (
    <div>
      <div className='flex flex-col gap-5'>
        <div >
          <h1 className='text-3xl font-medium mb-3'>🎓 Student Manager</h1>
          <Button onClick={() => setOpenModalAdd(true)} color='primary' variant='contained'>ADD STUDENT</Button>
        </div>
        <div className='flex gap-4 bg-white p-4 rounded-lg shadow-md'>
          <TextField value={studentReducer.search} onChange={event => dispatch(setSearch(event.target.value))} label='Tìm theo tên' name='search' size='small'/>
          <FormControl size='small' style={{width: '100px'}}>
              <InputLabel id='grade-search'>Grade</InputLabel>
              <Select value={studentReducer.gradeSearch} onChange={event => dispatch(setGradeFilter(event.target.value))} labelId='grade-search' id='grade-search' label='Grade'>
                  <MenuItem value='all'>Tất cả</MenuItem>
                  {grades.map(grade => (<MenuItem value={grade}>{grade}</MenuItem>))}
              </Select>
          </FormControl>
          <FormControl size='small' style={{width: '150px'}}>
              <InputLabel id='sort-age'>Grade</InputLabel>
              <Select value={studentReducer.sort} onChange={event => dispatch(setSort(event.target.value))} labelId='sort-age' id='sort-age' label='Sắp xếp'>
                  <MenuItem value='A-Z'>Name A → Z</MenuItem>
                  <MenuItem value='Z-A'>Name Z → A</MenuItem>
                  <MenuItem value='ageUp'>Age ↑</MenuItem>
                  <MenuItem value='ageDown'>Age ↓</MenuItem>
              </Select>
          </FormControl>
          <Button onClick={() => {
            dispatch(setSearch(''))
            dispatch(setSort('A-Z'))
            dispatch(setGradeFilter('all'))
          }} color='primary' variant='outlined'>CLEAR</Button>
        </div>
      </div>
      <Modal onOk={() => {
        if(validate()) {
          dispatch(addStudent({id: Date.now(), name: formModal.name.trim(), age: formModal.age, grade: formModal.grade}))
          setOpenModalAdd(false)
          setFormModal({name: '', age: 0, grade: ''})
          setError({name: '', age: '', grade: ''})
        }
      }} title='Add Student' open={openModalAdd} onCancel={() => {
        setError({name: '', age: '', grade: ''})
        setOpenModalAdd(false)
      }} okText='Add'>
        <div className='flex flex-col gap-4'>
          <TextField value={formModal.name} onChange={event => setFormModal({...formModal, name: event.target.value})} label={`${error.name ? error.name : 'Name'}`} error={Boolean(error.name)} size='small' fullWidth/>
          <TextField value={formModal.age} onChange={event => setFormModal({...formModal, age: Number(event.target.value)})} label={`${error.age ? error.age : 'Age'}`} error={Boolean(error.age)} size='small' fullWidth/>
          <TextField value={formModal.grade} onChange={event => setFormModal({...formModal, grade: event.target.value})} label={`${error.grade ? error.grade : 'Grade'}`} error={Boolean(error.grade)} size='small' fullWidth/>
        </div>
      </Modal>
    </div>
  )
}