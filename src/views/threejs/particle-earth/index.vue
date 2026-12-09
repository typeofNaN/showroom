<template>
  <div ref="containerRef" class="h-full" />
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

import { useThree } from '@/composables'

const containerRef = ref<HTMLDivElement>()

const PARTICLE_COUNT = 6000
const RADIUS = 2

useThree(
  containerRef,
  ({ scene, camera, renderer }) => {
    camera.position.set(0, 0, 6)

    // 球面均匀分布的粒子坐标
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    const colors = new Float32Array(PARTICLE_COUNT * 3)
    const color = new THREE.Color()

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // 使用球坐标，通过 acos 保证在球面上均匀分布
      const theta = Math.acos(1 - (2 * (i + 0.5)) / PARTICLE_COUNT)
      const phi = Math.PI * (1 + Math.sqrt(5)) * i // 黄金角
      const x = RADIUS * Math.sin(theta) * Math.cos(phi)
      const y = RADIUS * Math.cos(theta)
      const z = RADIUS * Math.sin(theta) * Math.sin(phi)

      positions[i * 3] = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z

      // 根据纬度渐变颜色
      color.setHSL(0.55 + (y / RADIUS) * 0.15, 0.8, 0.6)
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const material = new THREE.PointsMaterial({
      size: 0.025,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })

    const particles = new THREE.Points(geometry, material)
    scene.add(particles)

    // 内部的发光球体
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(RADIUS * 0.96, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0x061a2b })
    )
    scene.add(core)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.autoRotate = true
    controls.autoRotateSpeed = 1.5

    scene.userData.controls = controls
    scene.userData.particles = particles
  },
  ({ scene, elapsed }) => {
    const controls = scene.userData.controls as OrbitControls | undefined
    const particles = scene.userData.particles as THREE.Points | undefined
    controls?.update()
    if (particles) {
      particles.rotation.y = elapsed * 0.1
    }
  }
)
</script>
