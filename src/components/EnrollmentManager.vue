<template>
  <div class="row">
    <div class="col-md-6">
      <EnrollmentForm @add-student="addStudent" @update-student="updateStudent" :editData="editData" />
    </div>

    <div class="col-md-6">
      <h5>Student List</h5>
      <ul class="list-group">
        <li v-for="student in students" :key="student.id" class="list-group-item d-flex justify-content-between align-items-center">
          <div :class="[{ 'text-decoration-line-through': student.status === 'Inactive' }]">
            <strong>{{ student.name }}</strong> — {{ student.course }} ({{ student.year }})
          </div>
          <div>
            <button class="btn btn-sm btn-outline-success me-1" @click="toggleStatus(student)">{{ student.status }}</button>
            <button class="btn btn-sm btn-outline-primary me-1" @click="editStudent(student)">Edit</button>
            <button class="btn btn-sm btn-outline-danger" @click="deleteStudent(student.id)">Delete</button>
          </div>
        </li>
      </ul>
      <button class="btn btn-secondary btn-sm mt-2" @click="clearAll">Clear All</button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import EnrollmentForm from './EnrollmentForm.vue'

const STORAGE_KEY = 'vue3_enrollment_students'
const students = ref([])
const editData = ref(null)

onMounted(() => {
  const data = localStorage.getItem(STORAGE_KEY)
  students.value = data ? JSON.parse(data) : []
})

watch(students, (val) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
}, { deep: true })

function addStudent(student) {
  students.value.push({ ...student, id: Date.now(), status: 'Active' })
}

function updateStudent(updated) {
  const idx = students.value.findIndex(s => s.id === updated.id)
  if (idx !== -1) students.value[idx] = { ...updated }
  editData.value = null
}

function deleteStudent(id) {
  students.value = students.value.filter(s => s.id !== id)
}

function editStudent(student) {
  editData.value = { ...student }
}

function toggleStatus(student) {
  student.status = student.status === 'Active' ? 'Inactive' : 'Active'
}

function clearAll() {
  if (confirm('Are you sure you want to clear all records?')) students.value = []
}
</script>
