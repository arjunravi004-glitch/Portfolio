<script setup lang="ts">
import { projects } from '~/data/projects'
const filters = ['All','Enterprise','Mobile','Web']
const active = ref('All')
const visible = computed(() => projects.filter(p => active.value === 'All' || p.category === active.value))
</script>
<template>
  <main id="top" class="subpage-main">
    <section class="subpage-hero"><div class="section-index mono">SELECTED WORK / 2024—2026</div><h1>Work that<br>makes things<br><em>make sense.</em></h1><div class="subpage-intro"><p>A selection of product, enterprise and web experiences. Each project starts with understanding the problem, then making the experience clearer for the people who use it.</p><span class="mono">10 PROJECTS · 03 DISCIPLINES</span></div></section>
    <section class="section-pad"><div class="filter-bar"><button v-for="f in filters" :key="f" :class="{active:active===f}" @click="active=f">{{f}}</button></div><div class="project-grid projects-all" data-stagger><NuxtLink v-for="(p,i) in visible" :key="p.slug" :to="`/work/${p.slug}`" class="project-card" data-stagger-item><div class="project-visual" :style="{'--project-accent':p.accent}"><div class="visual-chrome"><span>{{p.company.toUpperCase()}} / {{p.category.toUpperCase()}}</span><span>{{String(i+1).padStart(2,'0')}} — {{String(visible.length).padStart(2,'0')}}</span></div><img v-if="p.image" :src="p.image" :alt="p.title" loading="lazy"><div v-else class="abstract-project"><div class="abstract-window"><div class="abstract-sidebar"><i></i><i></i><i></i></div><div class="abstract-content"><span></span><span></span><span></span><span></span></div></div></div><span class="visual-index">{{String(i+1).padStart(2,'0')}}</span><span class="visual-open">↗</span></div><div class="project-meta"><div><small>{{p.category.toUpperCase()}} · {{p.company.toUpperCase()}} · {{p.year}}</small><h3>{{p.title}}</h3><p>{{p.summary}}</p></div><span class="project-arrow">↗</span></div></NuxtLink></div></section>
    <AppFooter />
  </main>
</template>
