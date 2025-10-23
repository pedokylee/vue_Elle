<template>
  <div class="card mb-3">
    <div class="card-body">
      <h5>{{ editDataLocal ? 'Edit Student' : 'Add Student' }}</h5>
      <form @submit.prevent="submitForm">
        <div class="mb-2">
          <label>Name</label>
          <input v-model="form.name" type="text" class="form-control" required>
        </div>
        <div class="mb-2">
          <label>Course</label>
          <input v-model="form.course" type="text" class="form-control" required>
        </div>
        <div class="mb-2">
          <label>Year</label>
          <select v-model="form.year" class="form-select">
            <option>1st Year</option>
            <option>2nd Year</option>
            <option>3rd Year</option>
            <option>4th Year</option>
          </select>
        </div>
        <button class="btn btn-primary" type="submit">{{ editDataLocal ? 'Update' : 'Enroll' }}</button>
        <button type="button" class="btn btn-secondary ms-2" @click="resetForm">Reset</button>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'EnrollmentForm',
  props: { editData: Object },
  data() {
    return { form: { name: '', course: '', year: '1st Year' }, editDataLocal: null }
  },
  watch: {
    editData: {
      immediate: true,
      handler(val) {
        if (val) {
          this.editDataLocal = val
          this.form = { name: val.name, course: val.course, year: val.year, id: val.id, status: val.status }
        } else this.resetForm()
      }
    }
  },
  methods: {
    submitForm() {
      if (this.editDataLocal) this.$emit('update-student', { ...this.form })
      else this.$emit('add-student', { ...this.form })
      this.resetForm()
    },
    resetForm() {
      this.form = { name: '', course: '', year: '1st Year' }
      this.editDataLocal = null
    }
  }
}
</script>
