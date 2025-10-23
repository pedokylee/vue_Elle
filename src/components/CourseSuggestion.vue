<template>
  <div class="card mt-4">
    <div class="card-body">
      <h5>Random Course Suggestion</h5>
      <p v-if="loading">Loading...</p>
      <div v-else>
        <strong>{{ suggestion.title }}</strong>
        <p>{{ suggestion.body }}</p>
        <button class="btn btn-sm btn-outline-primary" @click="fetchSuggestion">New Suggestion</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CourseSuggestion',
  data() {
    return { suggestion: {}, loading: false }
  },
  created() { this.fetchSuggestion() },
  methods: {
    async fetchSuggestion() {
      this.loading = true
      const res = await fetch('https://jsonplaceholder.typicode.com/posts/' + Math.floor(Math.random() * 10 + 1))
      this.suggestion = await res.json()
      this.loading = false
    }
  }
}
</script>
