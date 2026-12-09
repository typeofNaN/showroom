<template>
  <div ref="boxRef" class="relative h-full w-full overflow-hidden">
    <n-card class="absolute right-16px top-16px w-252px" size="small" :bordered="false">
      <n-space vertical :size="10">
        <div class="flex items-center justify-between text-13px">
          <span>波浪振幅</span>
          <n-slider v-model:value="amplitude" class="w-120px" :min="0.5" :max="6" :step="0.5" />
        </div>
        <div class="flex items-center justify-between text-13px">
          <span>波动速度</span>
          <n-slider v-model:value="speed" class="w-120px" :min="0.2" :max="3" :step="0.2" />
        </div>
        <div class="flex items-center justify-between text-13px">
          <span>线框模式</span>
          <n-switch v-model:value="wireframe" size="small" />
        </div>
        <div class="flex items-center justify-between text-13px">
          <span>自动旋转</span>
          <n-switch v-model:value="autoRotate" size="small" />
        </div>
      </n-space>
    </n-card>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import * as THREE from 'three'

import { useThree } from '@/composables'

const boxRef = ref<HTMLDivElement>()

const amplitude = ref(2.5)
const speed = ref(1.2)
const wireframe = ref(false)
const autoRotate = ref(true)

const SEG_X = 60
const SEG_Y = 40
const color = new THREE.Color()

let geometry: THREE.PlaneGeometry
let basePositions: Float32Array
let points: THREE.Points
let mesh: THREE.Mesh
let group: THREE.Group

useThree(
  boxRef,
  ({ scene, camera }) => {
    scene.background = new THREE.Color(0x070b18)
    camera.position.set(0, 20, 38)
    camera.lookAt(0, 0, 0)

    geometry = new THREE.PlaneGeometry(58, 38, SEG_X, SEG_Y)
    const count = geometry.attributes.position.count
    basePositions = new Float32Array(geometry.attributes.position.array as Float32Array)
    geometry.setAttribute(
      'color',
      new THREE.BufferAttribute(new Float32Array(count * 3), 3)
    )

    group = new THREE.Group()
    group.rotation.x = -Math.PI / 2
    scene.add(group)

    points = new THREE.Points(
      geometry,
      new THREE.PointsMaterial({
        size: 0.32,
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
        sizeAttenuation: true
      })
    )
    group.add(points)

    mesh = new THREE.Mesh(
      geometry,
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        wireframe: true,
        transparent: true,
        opacity: 0.35
      })
    )
    group.add(mesh)
  },
  ({ elapsed }) => {
    if (!geometry) return

    const position = geometry.attributes.position as THREE.BufferAttribute
    const colorAttr = geometry.attributes.color as THREE.BufferAttribute
    const amp = amplitude.value
    const t = elapsed * speed.value

    for (let i = 0; i < position.count; i++) {
      const x = basePositions[i * 3]
      const y = basePositions[i * 3 + 1]
      const wave =
        Math.sin(x * 0.32 + t * 1.6) * amp +
        Math.cos(y * 0.42 + t * 1.2) * amp * 0.7 +
        Math.sin((x + y) * 0.18 + t) * amp * 0.35

      position.setZ(i, wave)

      const ratio = Math.min(1, Math.max(0, (wave + amp * 2.2) / (amp * 4.4)))
      color.setHSL(0.62 - ratio * 0.28, 0.85, 0.42 + ratio * 0.28)
      colorAttr.setXYZ(i, color.r, color.g, color.b)
    }

    position.needsUpdate = true
    colorAttr.needsUpdate = true

    points.visible = !wireframe.value
    mesh.visible = wireframe.value

    if (autoRotate.value) {
      group.rotation.z = Math.sin(elapsed * 0.12) * 0.22
      group.rotation.y = Math.cos(elapsed * 0.09) * 0.12
    }
  }
)
</script>
