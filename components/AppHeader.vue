<script setup lang="ts">
import { ref } from 'vue'
const open = ref(false)
const close = () => { open.value = false }
</script>
<template>
  <header class="site-header">
    <NuxtLink to="/" class="brand-lockup" @click="close"><span class="brand-symbol">S<span>.</span></span><span class="brand-copy">SRINAGAARJUN R<small>SOFTWARE ENGINEER · UI/UX</small></span></NuxtLink>
    <div class="header-status"><i></i> AVAILABLE FOR SELECT OPPORTUNITIES</div>
    <button class="menu-trigger" :aria-expanded="open" aria-label="Toggle navigation" @click="open = !open"><span></span><span></span></button>
    <nav class="main-nav" :class="{ 'is-open': open }">
      <NuxtLink to="/#work" @click="close">Work <sup>01</sup></NuxtLink>
      <NuxtLink to="/#capabilities" @click="close">Capabilities <sup>02</sup></NuxtLink>
      <NuxtLink to="/about" @click="close">About <sup>03</sup></NuxtLink>
      <NuxtLink to="/#contact" class="nav-cta" @click="close">Let’s talk <span>↗</span></NuxtLink>
    </nav>
  </header>
</template>
