import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'
import * as THREE from 'three'

type SetupHandler = (context: {
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  renderer: THREE.WebGLRenderer
}) => void

type RenderHandler = (context: {
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  renderer: THREE.WebGLRenderer
  elapsed: number
}) => void

/**
 * Three.js 场景初始化
 * - 封装场景、相机、渲染器、自适应与动画循环
 */
export function useThree(containerRef: Ref<HTMLDivElement | undefined>, setup: SetupHandler, onRender?: RenderHandler) {
  let scene: THREE.Scene
  let camera: THREE.PerspectiveCamera
  let renderer: THREE.WebGLRenderer
  let frameId = 0
  let startTime = 0

  const isReady = ref(false)

  const resize = () => {
    if (!containerRef.value || !renderer || !camera) return

    const { clientWidth, clientHeight } = containerRef.value
    camera.aspect = clientWidth / clientHeight
    camera.updateProjectionMatrix()
    renderer.setSize(clientWidth, clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  }

  const render = () => {
    frameId = window.requestAnimationFrame(render)
    const elapsed = (performance.now() - startTime) / 1000
    onRender?.({ scene, camera, renderer, elapsed })
    renderer.render(scene, camera)
  }

  onMounted(() => {
    if (!containerRef.value) return

    const { clientWidth, clientHeight } = containerRef.value

    scene = new THREE.Scene()
    camera = new THREE.PerspectiveCamera(60, clientWidth / clientHeight, 0.1, 1000)
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(clientWidth, clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    containerRef.value.appendChild(renderer.domElement)

    setup({ scene, camera, renderer })

    startTime = performance.now()
    isReady.value = true
    window.addEventListener('resize', resize)
    render()
  })

  onBeforeUnmount(() => {
    frameId && cancelAnimationFrame(frameId)
    window.removeEventListener('resize', resize)

    if (renderer) {
      renderer.dispose()
      renderer.domElement.remove()
    }
    scene?.traverse(object => {
      const mesh = object as THREE.Mesh
      mesh.geometry?.dispose?.()
      const material = mesh.material as THREE.Material | THREE.Material[]
      if (Array.isArray(material)) {
        material.forEach(item => item.dispose())
      } else {
        material?.dispose?.()
      }
    })
  })

  return { isReady, resize }
}
