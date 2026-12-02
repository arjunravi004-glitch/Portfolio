<script setup lang="ts">
import * as THREE from 'three'
import { onMounted, onBeforeUnmount } from 'vue'

let renderer: THREE.WebGLRenderer | undefined
let frame = 0
let resize: (() => void) | undefined
let scrollHandler: (() => void) | undefined
let pointerHandler: ((event: PointerEvent) => void) | undefined
let scene: THREE.Scene | undefined
let camera: THREE.PerspectiveCamera | undefined
let sculpture: THREE.Group | undefined
let rings: THREE.Mesh[] = []
let particles: THREE.Points | undefined
let targetX = 0, targetY = 0, pointerX = 0, pointerY = 0, scrollProgress = 0

onMounted(() => {
  const host = document.querySelector<HTMLElement>('#webgl-world')
  if (!host || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  try {
    scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x09090d, 0.028)
    camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.1, 100)
    camera.position.set(0, 0, 10)
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.65))
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.08
    host.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0xaaa4c8, 1.15))
    const key = new THREE.PointLight(0xd8c9ff, 110, 35); key.position.set(4, 4, 5); scene.add(key)
    const rim = new THREE.PointLight(0xc6ff70, 75, 32); rim.position.set(-5, -2, 2); scene.add(rim)
    const back = new THREE.PointLight(0x7561c6, 130, 40); back.position.set(0, 5, -8); scene.add(back)

    sculpture = new THREE.Group(); sculpture.position.set(2.65, .05, -1.1); scene.add(sculpture)
    const knotGeo = new THREE.TorusKnotGeometry(1.18, .34, 260, 36, 2, 5)
    const knotMat = new THREE.MeshPhysicalMaterial({ color: 0xb9a3f5, metalness: .56, roughness: .19, clearcoat: 1, clearcoatRoughness: .12, iridescence: .8, iridescenceIOR: 1.5, iridescenceThicknessRange: [100, 650], transparent: true, opacity: .94 })
    const knot = new THREE.Mesh(knotGeo, knotMat); knot.rotation.set(.35, -.42, .18); sculpture.add(knot)
    const innerGeo = new THREE.IcosahedronGeometry(.48, 5)
    const innerMat = new THREE.MeshPhysicalMaterial({ color: 0xe5dfff, metalness: .25, roughness: .12, transmission: .28, thickness: 1.2, clearcoat: 1 })
    const inner = new THREE.Mesh(innerGeo, innerMat); sculpture.add(inner)
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xc5ff72, transparent: true, opacity: .58 })
    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(2.0 + i * .28, .008 + i * .001, 8, 220), ringMat.clone())
      ring.rotation.set(.7 + i * .62, .25 + i * .9, .35 + i * .5)
      sculpture.add(ring); rings.push(ring)
    }

    const count = 1500, positions = new Float32Array(count * 3), sizes = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - .5) * 35
      positions[i * 3 + 1] = (Math.random() - .5) * 22
      positions[i * 3 + 2] = -Math.random() * 35
      sizes[i] = .4 + Math.random() * 1.2
    }
    const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3)); dustGeo.setAttribute('size', new THREE.BufferAttribute(sizes, 1))
    particles = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xd8d1f4, size: .025, transparent: true, opacity: .7, sizeAttenuation: true })); scene.add(particles)

    const clock = new THREE.Clock()
    const animate = () => {
      frame = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()
      pointerX += (targetX - pointerX) * .045; pointerY += (targetY - pointerY) * .045
      if (sculpture && camera) {
        const p = scrollProgress
        sculpture.rotation.x = .25 + pointerY * .24 + p * Math.PI * 1.05
        sculpture.rotation.y = -.42 + pointerX * .35 + p * Math.PI * 1.8
        sculpture.rotation.z = .18 + Math.sin(t * .18) * .12 + p * .45
        sculpture.position.x = 2.65 - p * 5.2 + pointerX * .38
        sculpture.position.y = .05 + Math.sin(t * .45) * .14 + pointerY * .28 + Math.sin(p * Math.PI * 2) * .35
        sculpture.scale.setScalar(1 + Math.sin(p * Math.PI) * .18 + Math.sin(t * .55) * .025)
        camera.position.x += (pointerX * .45 - camera.position.x) * .025
        camera.position.y += (-pointerY * .32 - p * .28 - camera.position.y) * .025
        camera.position.z += (10 - p * 1.8 - camera.position.z) * .025
        camera.lookAt(pointerX * .12, -p * .1, -1.4)
        rings.forEach((ring, i) => { ring.rotation.x += .0015 * (i + 1); ring.rotation.y -= .0011 * (i + 1) })
      }
      if (particles) { particles.rotation.y = t * .008 + scrollProgress * .2; particles.rotation.x = pointerY * .02 }
      renderer?.render(scene!, camera!)
    }
    animate()

    resize = () => { if (!camera || !renderer) return; camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.65)) }
    scrollHandler = () => { const max = document.documentElement.scrollHeight - window.innerHeight; scrollProgress = max > 0 ? window.scrollY / max : 0 }
    pointerHandler = (e) => { targetX = (e.clientX / window.innerWidth - .5) * 2; targetY = (e.clientY / window.innerHeight - .5) * 2 }
    window.addEventListener('resize', resize); window.addEventListener('scroll', scrollHandler, { passive: true }); window.addEventListener('pointermove', pointerHandler, { passive: true }); scrollHandler()
    document.addEventListener('visibilitychange', () => { if (document.hidden) cancelAnimationFrame(frame) })
  } catch (error) { console.warn('WebGL scene could not initialise. CSS fallback remains active.', error) }
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  if (resize) window.removeEventListener('resize', resize)
  if (scrollHandler) window.removeEventListener('scroll', scrollHandler)
  if (pointerHandler) window.removeEventListener('pointermove', pointerHandler)
  renderer?.dispose()
  renderer?.domElement.remove()
  scene?.traverse((object) => { if (object instanceof THREE.Mesh || object instanceof THREE.Points) { object.geometry.dispose(); const materials = Array.isArray(object.material) ? object.material : [object.material]; materials.forEach((m) => m.dispose()) } })
})
</script>

<template><div id="webgl-world" class="webgl-world" aria-hidden="true"><div class="webgl-fallback"></div></div></template>
