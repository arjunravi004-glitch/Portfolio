<script setup lang="ts">
import { projects } from '~/data/projects'
const route = useRoute()
const project = computed(() => projects.find(p => p.slug === route.params.slug))
if (!project.value) throw createError({ statusCode: 404, statusMessage: 'Project not found' })
useHead(() => ({ title: `${project.value?.title || 'Project'} — Srinagaarjun R` }))
const index = computed(() => projects.findIndex(p => p.slug === route.params.slug))
const next = computed(() => projects[(index.value + 1) % projects.length])
</script>
<template>
  <main id="top" class="subpage-main case-page" v-if="project">
    <section class="subpage-hero case-intro"><div class="section-index mono">CASE STUDY / {{String(index+1).padStart(2,'0')}} — {{String(projects.length).padStart(2,'0')}}</div><h1>{{project.title.split(' — ')[0]}}<br><em>{{project.title.split(' — ')[1] || 'Experience design.'}}</em></h1><div class="subpage-intro"><p>{{project.summary}}</p><div class="case-meta-grid"><div><small>COMPANY</small><b>{{project.company}}</b></div><div><small>YEAR</small><b>{{project.year}}</b></div><div><small>ROLE</small><b>{{project.role}}</b></div></div></div></section>
    <section class="case-visual section-pad"><div class="case-image" :style="{'--project-accent':project.accent}"><img v-if="project.image" :src="project.image" :alt="project.title"/><div v-else class="abstract-project"><div class="abstract-window"><div class="abstract-sidebar"><i></i><i></i><i></i></div><div class="abstract-content"><span></span><span></span><span></span><span></span></div></div></div><span class="mono">{{project.category.toUpperCase()}} / {{project.year}}</span></div></section>
    <section class="case-content section-pad"><div class="case-summary"><div class="section-index mono">01 / OVERVIEW</div><h2>Designing for <em>clarity.</em></h2><p>{{project.summary}}</p></div><div class="case-details"><article><span class="mono">02 / THE CHALLENGE</span><h3>The problem to solve.</h3><p>{{project.challenge}}</p></article><article><span class="mono">03 / THE APPROACH</span><h3>A considered direction.</h3><p>{{project.approach}}</p></article><article><span class="mono">04 / CONTRIBUTION</span><h3>My role in the work.</h3><ul><li v-for="item in project.contribution" :key="item">{{item}}</li></ul></article><div class="case-tags"><span v-for="tag in project.tags" :key="tag">{{tag}}</span></div></div></section>
    <section class="next-project"><span class="mono">NEXT PROJECT / {{String((index+1)%projects.length+1).padStart(2,'0')}}</span><NuxtLink :to="`/work/${next.slug}`"><span>{{next.title}}</span><b>↗</b></NuxtLink></section>
    <AppFooter />
  </main>
</template>
