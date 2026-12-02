import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default defineNuxtPlugin((nuxtApp) => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) return
  const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: .92, touchMultiplier: 1.25, anchors: { offset: -90 } })
  lenis.on('scroll', ScrollTrigger.update)
  const ticker = (time: number) => lenis.raf(time * 1000)
  gsap.ticker.add(ticker)
  gsap.ticker.lagSmoothing(0)
  const reveal = () => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(el, { y: 58, autoAlpha: 0, filter: 'blur(9px)' }, {
          y: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 1.05, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true }
        })
      })
      gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((group) => {
        const children = group.querySelectorAll('[data-stagger-item]')
        gsap.fromTo(children, { y: 44, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: .12, duration: .85, ease: 'power3.out', scrollTrigger: { trigger: group, start: 'top 82%', once: true } })
      })
      gsap.utils.toArray<HTMLElement>('.hero-line').forEach((line, i) => gsap.fromTo(line, { yPercent: 115, rotate: 3 }, { yPercent: 0, rotate: 0, duration: 1.15, delay: .15 + i * .12, ease: 'power4.out' }))
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => gsap.to(el, { yPercent: Number(el.dataset.parallax || -12), ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 } }))
    })
    return ctx
  }
  let context = reveal()
  const remove = nuxtApp.hook('page:finish', () => {
    context?.revert(); context = reveal(); ScrollTrigger.refresh()
  })
  const cleanup = () => { context?.revert(); remove; gsap.ticker.remove(ticker); lenis.destroy(); ScrollTrigger.getAll().forEach((t) => t.kill()) }
  nuxtApp.hook('app:beforeUnmount', cleanup)
  return { provide: { lenis, gsap, scrollTrigger: ScrollTrigger } }
})
