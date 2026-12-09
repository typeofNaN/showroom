<template>
  <div ref="containerRef" class="h-full" />
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

import { useThree } from '@/composables'

const containerRef = ref<HTMLDivElement>()

const CUBE_SIZE = 1
const GAP = 0.08
// 六个面的颜色
const FACE_COLORS = [0xef4444, 0xf97316, 0xfacc15, 0x22c55e, 0x3b82f6, 0xffffff]

useThree(
  containerRef,
  ({ scene, camera, renderer }) => {
    camera.position.set(4, 4, 6)
    camera.lookAt(0, 0, 0)

    const group = new THREE.Group()

    // 构造 3x3x3 的 27 个小方块
    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          const geometry = new THREE.BoxGeometry(CUBE_SIZE, CUBE_SIZE, CUBE_SIZE)
          // 每个面使用不同材质，形成彩色魔方
          const materials = FACE_COLORS.map(
            color =>
              new THREE.MeshStandardMaterial({
                color,
                roughness: 0.35,
                metalness: 0.1
              })
          )
          const cube = new THREE.Mesh(geometry, materials)
          cube.position.set(x * (CUBE_SIZE + GAP), y * (CUBE_SIZE + GAP), z * (CUBE_SIZE + GAP))
          group.add(cube)
        }
      }
    }
    scene.add(group)

    // 灯光
    scene.add(new THREE.AmbientLight(0xffffff, 1.2))
    const dirLight = new THREE.DirectionalLight(0xffffff, 2)
    dirLight.position.set(5, 8, 10)
    scene.add(dirLight)

    // 鼠标拖拽控制
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.autoRotate = true
    controls.autoRotateSpeed = 2

    // 将 controls 挂到 scene，供动画循环更新
    scene.userData.controls = controls
    scene.userData.cubeGroup = group
  },
  ({ scene }) => {
    const controls = scene.userData.controls as OrbitControls | undefined
    const group = scene.userData.cubeGroup as THREE.Group | undefined
    controls?.update()
    if (group) {
      group.rotation.x += 0.002
      group.rotation.y += 0.003
    }
  }
)
</script>
