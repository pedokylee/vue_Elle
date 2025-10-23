<template>
  <div class="container py-4">
    <nav class="navbar navbar-expand-lg navbar-light bg-primary rounded mb-4">
      <div class="container-fluid">
        <a class="navbar-brand fw-bold text-light" href="#">Enrollment App</a>
        <ul class="navbar-nav">
          <li class="nav-item"><router-link class="nav-link text-light" to="/">Home</router-link></li>
          <li class="nav-item"><router-link class="nav-link text-light" to="/enroll">Enroll</router-link></li>
          <li class="nav-item"><router-link class="nav-link text-light" to="/about">About</router-link></li>
        </ul>
      </div>
    </nav>

    <router-view />
  </div>
</template>
