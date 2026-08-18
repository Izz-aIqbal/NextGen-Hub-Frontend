import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { neuronNodes, neuronEdges } from '../lib/data'

// The "Thinking Neuron" — the platform's own signature metaphor (PRD 5.1 / 6.3)
// rendered as an interactive 3D glowing node graph. Nodes pulse by mastery %,
// the whole graph drifts slowly, and it responds to pointer position for a
// subtle parallax tilt. This is the one place the design spends its motion
// budget — everything else in the UI stays calm.
export default function NeuronCanvas({ interactive = true, className = '' }) {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const width = mount.clientWidth
    const height = mount.clientHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100)
    camera.position.set(0, 0, 13)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mount.appendChild(renderer.domElement)

    // ---- Layout nodes on a rough sphere so it reads as a "neural" volume ----
    const group = new THREE.Group()
    scene.add(group)

    const nodeMeshes = []
    const palette = [0xd1bcff, 0xcebdff, 0x7f56d9, 0xfaf2ff]

    const golden = Math.PI * (3 - Math.sqrt(5))
    neuronNodes.forEach((n, i) => {
      const t = i / neuronNodes.length
      const y = 1 - t * 2
      const radiusAtY = Math.sqrt(1 - y * y)
      const theta = golden * i
      const x = Math.cos(theta) * radiusAtY
      const z = Math.sin(theta) * radiusAtY
      const R = 5.4

      const size = 0.12 + n.mastery * 0.22
      const geo = new THREE.SphereGeometry(size, 20, 20)
      const color = palette[i % palette.length]
      const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9 })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(x * R, y * R, z * R)
      mesh.userData = { base: mesh.position.clone(), phase: Math.random() * Math.PI * 2, mastery: n.mastery }
      group.add(mesh)
      nodeMeshes.push(mesh)

      // soft glow halo
      const glowGeo = new THREE.SphereGeometry(size * 2.6, 16, 16)
      const glowMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.08 })
      const glow = new THREE.Mesh(glowGeo, glowMat)
      mesh.add(glow)
    })

    const nodeById = Object.fromEntries(neuronNodes.map((n, i) => [n.id, nodeMeshes[i]]))

    // ---- Edges as thin glowing lines ----
    const lineMat = new THREE.LineBasicMaterial({ color: 0x7f56d9, transparent: true, opacity: 0.35 })
    neuronEdges.forEach(([a, b]) => {
      const ma = nodeById[a]
      const mb = nodeById[b]
      if (!ma || !mb) return
      const geo = new THREE.BufferGeometry().setFromPoints([ma.position, mb.position])
      const line = new THREE.Line(geo, lineMat)
      line.userData = { a: ma, b: mb }
      group.add(line)
    })

    // ---- Ambient particle dust for depth ----
    const dustCount = 180
    const dustGeo = new THREE.BufferGeometry()
    const dustPos = new Float32Array(dustCount * 3)
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 22
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 22
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 22
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3))
    const dustMat = new THREE.PointsMaterial({ color: 0xcbc3d5, size: 0.035, transparent: true, opacity: 0.35 })
    const dust = new THREE.Points(dustGeo, dustMat)
    scene.add(dust)

    let pointerX = 0
    let pointerY = 0
    const onPointerMove = (e) => {
      const rect = mount.getBoundingClientRect()
      pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1
      pointerY = ((e.clientY - rect.top) / rect.height) * 2 - 1
    }
    if (interactive) mount.addEventListener('pointermove', onPointerMove)

    let raf
    const clock = new THREE.Clock()

    const renderStatic = () => {
      renderer.render(scene, camera)
    }

    const animate = () => {
      const t = clock.getElapsedTime()
      group.rotation.y = t * 0.06 + pointerX * 0.3
      group.rotation.x = pointerY * 0.15
      dust.rotation.y = t * 0.015

      nodeMeshes.forEach((m) => {
        const pulse = 1 + Math.sin(t * 1.4 + m.userData.phase) * 0.06 * (0.4 + m.userData.mastery)
        m.scale.setScalar(pulse)
      })

      // keep edge endpoints in sync with rotated node group (positions are
      // already local to group, so lines rotate for free — nothing to update)

      renderer.render(scene, camera)
      raf = requestAnimationFrame(animate)
    }

    if (prefersReduced) {
      renderStatic()
    } else {
      animate()
    }

    const onResize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      if (interactive) mount.removeEventListener('pointermove', onPointerMove)
      renderer.dispose()
      nodeMeshes.forEach((m) => {
        m.geometry.dispose()
        m.material.dispose()
      })
      mount.removeChild(renderer.domElement)
    }
  }, [interactive])

  return <div ref={mountRef} className={className} aria-hidden="true" />
}
