<template>
  <div ref="boxRef" class="relative h-full w-full overflow-hidden">
    <canvas ref="canvasRef" class="absolute left-0 top-0 h-full w-full" />

    <div class="absolute left-16px top-16px text-13px text-gray-4 tracking-1px">
      移动鼠标控制主光斑
    </div>

    <n-card class="absolute right-16px top-16px w-252px" size="small" :bordered="false">
      <n-space vertical :size="10">
        <div class="flex items-center justify-between text-13px">
          <span>光斑半径</span>
          <n-slider v-model:value="spotRadius" class="w-120px" :min="50" :max="200" :step="10" />
        </div>
        <div class="flex items-center justify-between text-13px">
          <span>鼠标跟随</span>
          <n-switch v-model:value="followMouse" size="small" />
        </div>
        <div class="flex items-center justify-between text-13px">
          <span>辅助光斑</span>
          <n-switch v-model:value="showExtraLights" size="small" />
        </div>
      </n-space>
    </n-card>
  </div>
</template>

<script lang="ts" setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const boxRef = ref<HTMLDivElement>()
const canvasRef = ref<HTMLCanvasElement>()

const spotRadius = ref(100)
const followMouse = ref(true)
const showExtraLights = ref(true)

let canvas: HTMLCanvasElement
let ctx: CanvasRenderingContext2D
let resizeObserver: ResizeObserver
let frameId = 0
let width = 0
let height = 0
let time = 0
let mouse: { x: number; y: number } | null = null

const TEXT = 'CANVAS'

const resize = () => {
  if (!boxRef.value || !canvas) return
  const rect = boxRef.value.getBoundingClientRect()
  width = Math.max(rect.width, 1)
  height = Math.max(rect.height, 1)
  const dpr = window.devicePixelRatio || 1
  canvas.width = width * dpr
  canvas.height = height * dpr
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
}

const drawText = (fill: string | CanvasGradient) => {
  const fontSize = Math.min(width / 6.5, 130)
  ctx.font = `bold ${fontSize}px Arial, sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = fill
  for (let i = 1; i <= 3; i++) {
    ctx.fillText(TEXT, width / 2, (height * i) / 4)
  }
}

const drawSpot = (x: number, y: number, radius: number) => {
  ctx.save()
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, Math.PI * 2)
  ctx.clip()

  const gradient = ctx.createLinearGradient(0, 0, width, height)
  gradient.addColorStop(0, '#38bdf8')
  gradient.addColorStop(0.35, '#a855f7')
  gradient.addColorStop(0.7, '#f472b6')
  gradient.addColorStop(1, '#fbbf24')
  drawText(gradient)
  ctx.restore()

  // 光斑边缘柔光
  const halo = ctx.createRadialGradient(x, y, radius * 0.55, x, y, radius)
  halo.addColorStop(0, 'rgba(255, 255, 255, 0)')
  halo.addColorStop(1, 'rgba(125, 211, 252, 0.18)')
  ctx.fillStyle = halo
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, Math.PI * 2)
  ctx.fill()
}

const draw = () => {
  ctx.fillStyle = '#05070d'
  ctx.fillRect(0, 0, width, height)

  // 未照亮时的暗色文字底
  drawText('#1a2233')

  time += 0.012
  const r = spotRadius.value

  if (followMouse.value && mouse) {
    drawSpot(mouse.x, mouse.y, r)
  } else {
    drawSpot(
      width / 2 + Math.sin(time) * width * 0.3,
      height / 2 + Math.cos(time * 0.8) * height * 0.28,
      r
    )
  }

  if (showExtraLights.value) {
    drawSpot(
      width / 2 + Math.sin(time * 1.3 + 2) * width * 0.34,
      height / 2 + Math.sin(time * 0.9 + 1) * height * 0.3,
      r * 0.65
    )
    drawSpot(
      width / 2 + Math.cos(time * 0.7 + 4) * width * 0.32,
      height / 2 + Math.cos(time * 1.1 + 3) * height * 0.3,
      r * 0.55
    )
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
