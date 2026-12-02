import { onMounted, onBeforeUnmount } from 'vue'
export function useMagnetic(selector = '[data-magnetic]') {
  let cleanups: Array<() => void> = []
  onMounted(() => {
    if (!window.matchMedia('(pointer:fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
      const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); const x = e.clientX - r.left - r.width / 2; const y = e.clientY - r.top - r.height / 2; el.style.transform = `translate3d(${x * .13}px,${y * .16}px,0)` }
      const leave = () => { el.style.transform = '' }
      el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave)
      cleanups.push(() => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) })
    })
  })
  onBeforeUnmount(() => cleanups.forEach((fn) => fn()))
}
