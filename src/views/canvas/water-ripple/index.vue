<template>
  <div ref="boxRef" class="h-full">
    <canvas ref="canvasRef" />
  </div>
</template>

<script lang="ts" setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const boxRef = ref<HTMLDivElement>()
const canvasRef = ref<HTMLCanvasElement>()

let canvas: HTMLCanvasElement
let ctx: CanvasRenderingContext2D
let frameId = 0
let timer = 0
let width = 0
let height = 0

// 水波振幅缓存
const MAX_AMPLITUDE = 1024
const AMPLITUDE = 512
const RIPPLE_RADIUS = 3
let buffer1: number[][] = []
let buffer2: number[][] = []
let sourceData: ImageData | null = null
let outputData: ImageData | null = null
let lastTime = 0

// 程序化生成一张渐变背景作为水面
const createBackground = (): ImageData => {
  const offscreen = document.createElement('canvas')
  offscreen.width = width
  offscreen.height = height
  const bg = offscreen.getContext('2d') as CanvasRenderingContext2D

  const gradient = bg.createLinearGradient(0, 0, width, height)
  gradient.addColorStop(0, '#0a3d62')
  gradient.addColorStop(0.5, '#1e6b8a')
  gradient.addColorStop(1, '#0a3d62')
  bg.fillStyle = gradient
  bg.fillRect(0, 0, width, height)

  // 叠加彩色光斑，让水波更明显
  const colors = ['#f5f3ff', '#7dd3fc', '#fde68a', '#a7f3d0']
  for (let i = 0; i < 12; i++) {
    const x = Math.random() * width
    const y = Math.random() * height
    const r = 40 + Math.random() * 80
    const halo = bg.createRadialGradient(x, y, 0, x, y, r)
    halo.addColorStop(0, colors[i % colors.length])
    halo.addColorStop(1, 'transparent')
    bg.fillStyle = halo
    bg.fillRect(x - r, y - r, r * 2, r * 2)
  }

  return bg.getImageData(0, 0, width, height)
}

const setupBuffers = () => {
  // 先将背景绘制到画布，outputData 以背景像素初始化，避免无涟漪区域透明
  sourceData = createBackground()
  ctx.putImageData(sourceData, 0, 0)
  outputData = ctx.getImageData(0, 0, width, height)
  buffer1 = Array.from({ length: width }, () => new Array<number>(height).fill(0))
  buffer2 = Array.from({ length: width }, () => new Array<number>(height).fill(0))
}

// 模拟水波传播
const render = () => {
  if (!sourceData || !outputData) return

  const halfW = width >> 1
  const halfH = height >> 1
  const pixels = outputData.data

  for (let i = 0; i < pixels.length; i += 4) {
    const x = (i >> 2) % width
    const y = ((i >> 2) - x) / width
    const left = Math.max(x - 1, 0)
    const right = Math.min(x + 1, width - 1)
    const top = Math.min(y + 1, height - 1)
    const bottom = Math.max(y - 1, 0)

    let next = buffer1[x][top] + buffer1[x][bottom] + buffer1[right][y] + buffer1[left][y]
    next >>= 1
    next -= buffer2[x][y]
    next -= next >> 5
    buffer2[x][y] = next

    const ratio = (MAX_AMPLITUDE - next) / MAX_AMPLITUDE

    if (next !== 0) {
      let offsetX = (((x - halfW) * ratio) << 0) + halfW
      let offsetY = (((y - halfH) * ratio) << 0) + halfH
      offsetX = Math.min(Math.max(offsetX, 0), width - 1)
      offsetY = Math.min(Math.max(offsetY, 0), height - 1)

      const sourceIndex = (offsetY * width + offsetX) << 2
      pixels[i] = sourceData.data[sourceIndex]
      pixels[i + 1] = sourceData.data[sourceIndex + 1]
      pixels[i + 2] = sourceData.data[sourceIndex + 2]
      pixels[i + 3] = 255
    }
  }

  ctx.putImageData(outputData, 0, 0)

  // 交换缓存
  const temp = buffer2
  buffer2 = buffer1
  buffer1 = temp
}

const animate = (timestamp: number) => {
  // 控制约 30fps，避免逐像素计算占用过高
  if (timestamp - lastTime > 32) {
    render()
    lastTime = timestamp
  }
  frameId = window.requestAnimationFrame(animate)
}

// 在指定位置激起涟漪
const ripple = (x: number, y: number) => {
  const left = Math.max(x - RIPPLE_RADIUS, 0)
  const right = Math.min(x + RIPPLE_RADIUS, width - 1)
  const top = Math.max(y - RIPPLE_RADIUS, 0)
  const bottom = Math.min(y + RIPPLE_RADIUS, height - 1)

  for (let i = left; i < right; i++) {
    for (let j = top; j < bottom; j++) {
      buffer1[i][j] = AMPLITUDE
    }
  }
}

const handleMouseMove = (event: MouseEvent) => {
  const { top, left } = canvas.getBoundingClientRect()
  ripple(Math.floor(event.clientX - left), Math.floor(event.clientY - top))
}

const resize = () => {
  if (!boxRef.value || !canvasRef.value) return

  width = boxRef.value.offsetWidth
  height = boxRef.value.offsetHeight
  canvasRef.value.width = width
  canvasRef.value.height = height
  setupBuffers()
}

onMounted(() => {
  if (!canvasRef.value) return

  canvas = canvasRef.value
  ctx = canvas.getContext('2d', { willReadFrequently: true }) as CanvasRenderingContext2D
  resize()

  canvas.addEventListener('mousemove', handleMouseMove)
  animate(0)

  // 定时随机激起涟漪
  timer = window.setInterval(() => {
    ripple(Math.floor(Math.random() * width), Math.floor(Math.random() * height))
  }, 1200)
  window.addEventListener('resize', resize)
})

onBeforeUnmount(() => {
  frameId && cancelAnimationFrame(frameId)
  timer && clearInterval(timer)
  window.removeEventListener('resize', resize)
  canvas?.removeEventListener('mousemove', handleMouseMove)
})
</script>
