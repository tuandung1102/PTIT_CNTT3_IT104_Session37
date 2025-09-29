import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../stores'
import { deleteStudent, editStudent, fetchData } from '../apis/student.api'
import { Create, Delete } from '@mui/icons-material'
import { Modal } from 'antd'
import { TextField } from '@mui/material'

export default function StudentList() {
  const studentReducer = useSelector((state: RootState) => state.studentSlice)
  const dispatch = useDispatch<AppDispatch>()

  const [formModal, setFormModal] = React.useState<{id: number, name: string, age: number, grade: string}>({id: 0, name: '', age: 0, grade: ''})  
  const [error, setError] = React.useState<{name: string, age: string, grade: string}>({name: '', age: '', grade: ''})
  const [openModalEdit, setOpenModalEdit] = React.useState<boolean>(false)
  
  const validate = (): boolean => {
    if(!formModal.name.trim()) {
      setError({...error, name: "Tên sinh viên không được để trống"})
      return false
    }
    if(studentReducer.list.some(student => student.name.toLowerCase() === formModal.name.toLowerCase() && student.id !== formModal.id)){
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

  const filterStudent = studentReducer.list.filter(student => {
    const matchSearch = student.name.toLowerCase().includes(studentReducer.search.toLowerCase())
    const matchGrade = studentReducer.gradeSearch === 'all' || student.grade === studentReducer.gradeSearch
    return matchSearch && matchGrade
  }).sort((a, b) => {
    switch (studentReducer.sort) {
      case 'A-Z': return a.name.localeCompare(b.name)
      case 'Z-A': return b.name.localeCompare(a.name)
      case 'ageUp': return a.age - b.age
      case 'ageDown': return b.age - a.age
      default: return 0
    }
  })
  React.useEffect(() => {
    dispatch(fetchData())
  }, [dispatch])
  return (
    <div>
      <div className='grid grid-cols-2 gap-4'>
        {filterStudent.map(student => (
          <div key={student.id} className='bg-white rounded-md shadow-md p-4 flex items-center justify-between text-gray-600'>
            <div>
              <h2 className='text-black font-medium text-[20px]'>{student.name}</h2>
              <p className='text-sm'>Age: {student.age} | Grade: {student.grade}</p>
            </div>
            <div className='flex gap-3'>
              <button onClick={() => {
                if(confirm('Xác nhận xoá học sinh?')) dispatch(deleteStudent(student.id))
              }} className='cursor-pointer'><Delete/></button>
              <button onClick={() => {
                setFormModal(student)
                setOpenModalEdit(true)
              }} className='cursor-pointer'><Create/></button>
            </div>
          </div>
        ))}
      </div>
      <Modal onOk={() => {
        if(validate() && formModal.id !== null) {
          dispatch(editStudent(formModal))
          setOpenModalEdit(false)
          setError({name: '', age: '', grade: ''})
        }
      }} title='Edit Student' open={openModalEdit} onCancel={() => {
        setError({name: '', age: '', grade: ''})
        setOpenModalEdit(false)
      }} okText='Save'>
        <div className='flex flex-col gap-4'>
          <TextField value={formModal.name} onChange={event => setFormModal({...formModal, name: event.target.value})} label={`${error.name ? error.name : 'Name'}`} error={Boolean(error.name)} size='small' fullWidth/>
          <TextField value={formModal.age} onChange={event => setFormModal({...formModal, age: Number(event.target.value)})} label={`${error.age ? error.age : 'Age'}`} error={Boolean(error.age)} size='small' fullWidth/>
          <TextField value={formModal.grade} onChange={event => setFormModal({...formModal, grade: event.target.value})} label={`${error.grade ? error.grade : 'Grade'}`} error={Boolean(error.grade)} size='small' fullWidth/>
        </div>
      </Modal>
    </div>
  )
}