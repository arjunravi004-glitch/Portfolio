<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue'
let cursor: HTMLDivElement | undefined
let raf = 0, x = 0, y = 0, tx = 0, ty = 0
const fine = () => window.matchMedia('(pointer:fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
let move: ((e: PointerEvent) => void) | undefined
let over: ((e: Event) => void) | undefined
let out: ((e: Event) => void) | undefined
onMounted(() => {
  if (!fine()) return
  cursor = document.createElement('div'); cursor.className = 'cursor-system'; cursor.innerHTML = '<span class="cursor-core"></span><span class="cursor-label"></span>'; document.body.appendChild(cursor)
  x = tx = window.innerWidth / 2; y = ty = window.innerHeight / 2
  move = (e) => { tx = e.clientX; ty = e.clientY; cursor?.classList.add('is-visible') }
  over = (e) => { const target = e.target as HTMLElement; if (target.closest('a,button,[role="button"],.magnetic')) { cursor?.classList.add('is-hover'); const label = target.closest('[data-cursor-label]')?.getAttribute('data-cursor-label') || ''; cursor?.querySelector('.cursor-label')?.replaceChildren(document.createTextNode(label)) } }
  out = (e) => { const target = e.target as HTMLElement; if (target.closest('a,button,[role="button"],.magnetic')) cursor?.classList.remove('is-hover') }
  window.addEventListener('pointermove', move, { passive: true }); document.addEventListener('pointerover', over); document.addEventListener('pointerout', out)
  const tick = () => { x += (tx - x) * .19; y += (ty - y) * .19; if (cursor) cursor.style.transform = `translate3d(${x}px,${y}px,0)`; raf = requestAnimationFrame(tick) }; tick()
})
onBeforeUnmount(() => { cancelAnimationFrame(raf); if (move) window.removeEventListener('pointermove', move); if (over) document.removeEventListener('pointerover', over); if (out) document.removeEventListener('pointerout', out); cursor?.remove() })
</script>
<template><span class="cursor-accessibility" aria-hidden="true"></span></template>
