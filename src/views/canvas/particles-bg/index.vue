<template>
  <div ref="boxRef" class="relative h-full w-full overflow-hidden">
    <canvas ref="canvasRef" class="absolute left-0 top-0 h-full w-full" />

    <div class="absolute left-16px top-16px text-13px text-gray-4 tracking-1px">
      移动鼠标与粒子互动
    </div>

    <n-card class="absolute right-16px top-16px w-252px" size="small" :bordered="false">
      <n-space vertical :size="10">
        <div class="flex items-center justify-between text-13px">
          <span>粒子数量</span>
          <n-slider v-model:value="particleCount" class="w-120px" :min="20" :max="160" :step="10" />
        </div>
        <div class="flex items-center justify-between text-13px">
          <span>连线距离</span>
          <n-slider v-model:value="linkDistance" class="w-120px" :min="60" :max="220" :step="10" />
        </div>
        <div class="flex items-center justify-between text-13px">
          <span>感应半径</span>
          <n-slider v-model:value="mouseRadius" class="w-120px" :min="60" :max="260" :step="10" />
        </div>
        <div class="flex items-center justify-between text-13px">
          <span>显示连线</span>
          <n-switch v-model:value="showLink" size="small" />
        </div>
        <div class="flex items-center justify-between text-13px">
          <span>暂停动画</span>
          <n-switch v-model:value="paused" size="small" />
        </div>
      </n-space>
    </n-card>
  </div>
</template>

<script lang="ts" setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
}

const boxRef = ref<HTMLDivElement>()
const canvasRef = ref<HTMLCanvasElement>()

const particleCount = ref(80)
const linkDistance = ref(120)
const mouseRadius = ref(140)
const showLink = ref(true)
const paused = ref(false)

let canvas: HTMLCanvasElement
let ctx: CanvasRenderingContext2D
let resizeObserver: ResizeObserver
let frameId = 0
let width = 0
let height = 0
let particles: Particle[] = []
let mouse: { x: number; y: number } | null = null

const createParticle = (): Particle => ({
  x: Math.random() * width,
  y: Math.random() * height,
  vx: (Math.random() - 0.5) * 0.8,
  vy: (Math.random() - 0.5) * 0.8,
  radius: 1 + Math.random() * 2
})

const resetParticles = () => {
  particles = Array.from({ length: particleCount.value }, createParticle)
}

const resize = () => {
  if (!boxRef.value || !canvas) return
  const rect = boxRef.value.getBoundingClientRect()
  width = Math.max(rect.width, 1)
  height = Math.max(rect.height, 1)
  const dpr = window.devicePixelRatio || 1
  canvas.width = width * dpr
  canvas.height = height * dpr
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  resetParticles()
}

const drawBackground = () => {
  const gradient = ctx.createLinearGradient(0, 0, width, height)
  gradient.addColorStop(0, '#0a1024')
  gradient.addColorStop(0.5, '#111a37')
  gradient.addColorStop(1, '#0a1024')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, width, height)
}

const draw = () => {
  drawBackground()

  if (!paused.value) {
    for (const p of particles) {
      p.x += p.vx
      p.y += p.vy
      if (p.x < 0 || p.x > width) p.vx *= -1
      if (p.y < 0 || p.y > height) p.vy *= -1
    }
  }

  if (showLink.value) {
    for (let i = 0; i < particles.length; i++) {
      const a = particles[i]
      for (let j = i + 1; j < particles.length; j++) {
        const b = particles[j]
        const dx = a.x - b.x
        const dy = a.y - b.y
        const dist = Math.hypot(dx, dy)
        if (dist < linkDistance.value) {
          ctx.strokeStyle = `rgba(125, 211, 252, ${0.35 * (1 - dist / linkDistance.value)})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }
    }
  }

  for (const p of particles) {
    let highlight = false
    if (mouse && Math.hypot(p.x - mouse.x, p.y - mouse.y) < mouseRadius.value) {
      highlight = true
      if (showLink.value) {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)'
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(p.x, p.y)
        ctx.lineTo(mouse.x, mouse.y)
        ctx.stroke()
      }
    }

    ctx.beginPath()
    ctx.arc(p.x, p.y, highlight ? p.radius + 1 : p.radius, 0, Math.PI * 2)
    ctx.fillStyle = highlight ? '#7dd3fc' : 'rgba(148, 187, 233, 0.85)'
    ctx.fill()
  }

  frameId = window.requestAnimationFrame(draw)
}

const onMouseMove = (e: MouseEvent) => {
  if (!boxRef.value) return
  const rect = boxRef.value.getBoundingClientRect()
  mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top }
}

const onMouseLeave = () => {
  mouse = null
}

watch(particleCount, resetParticles)

onMounted(() => {
  canvas = canvasRef.value as HTMLCanvasElement
  ctx = canvas.getContext('2d') as CanvasRenderingContext2D
  resize()
  resizeObserver = new ResizeObserver(resize)
  if (boxRef.value) {
    resizeObserver.observe(boxRef.value)
    boxRef.value.addEventListener('mousemove', onMouseMove)
    boxRef.value.addEventListener('mouseleave', onMouseLeave)
  }
  frameId = window.requestAnimationFrame(draw)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frameId)
  resizeObserver?.disconnect()
  if (boxRef.value) {
    boxRef.value.removeEventListener('mousemove', onMouseMove)
    boxRef.value.removeEventListener('mouseleave', onMouseLeave)
  }
})
</script>
