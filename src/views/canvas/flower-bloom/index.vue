<template>
  <div ref="boxRef" class="h-full">
    <canvas ref="canvasRef" />
  </div>
</template>

<script lang="ts" setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

// 一朵花：沿方向移动并逐渐收缩半径，形成绽放效果
class Flower {
  x = 0
  y = 0
  angle = 0
  dAngle: number
  radius: number
  color: string
  stop = false

  constructor() {
    const dAngle = Math.random()
    this.dAngle = Math.random() > 0.5 ? dAngle : -dAngle
    this.radius = Math.random() * 20 + 5
    this.color = `hsl(${Math.floor(Math.random() * 360)}, 70%, 60%)`
  }

  reset(x: number, y: number, angle: number) {
    this.x = x
    this.y = y
    this.angle = angle
  }

  draw(ctx: CanvasRenderingContext2D) {
    if (this.stop) return

    this.x += Math.cos(this.angle) * this.radius
    this.y += Math.sin(this.angle) * this.radius

    ctx.beginPath()
    ctx.fillStyle = this.color
    ctx.arc(this.x, this.y, this.radius * 0.5, 0, 2 * Math.PI)
    ctx.fill()

    this.angle += this.dAngle
    this.radius -= 0.4
    if (this.radius <= 0) {
      this.stop = true
    }
  }
}

const boxRef = ref<HTMLDivElement>()
const canvasRef = ref<HTMLCanvasElement>()

let ctx: CanvasRenderingContext2D | null = null
let frameId = 0
let layout = 0
let canvasWidth = 0
let canvasHeight = 0
let lastX = 0
let lastY = 0
const flowers: Flower[] = []

const resize = () => {
  if (!boxRef.value || !canvasRef.value) return

  canvasWidth = boxRef.value.offsetWidth
  canvasHeight = boxRef.value.offsetHeight
  canvasRef.value.width = canvasWidth
  canvasRef.value.height = canvasHeight

  ctx = canvasRef.value.getContext('2d') as CanvasRenderingContext2D
  if (ctx) {
    ctx.fillStyle = 'rgba(8, 8, 8, 0.05)'
    ctx.fillRect(0, 0, canvasWidth, canvasHeight)
  }
}

const play = () => {
  if (ctx) {
    for (let i = 0; i < flowers.length; i++) {
      flowers[i].draw(ctx)
    }
  }
  frameId = window.requestAnimationFrame(play)
}

const handleMouseMove = (event: MouseEvent) => {
  if (!canvasRef.value || !ctx) return

  const { top, left } = canvasRef.value.getBoundingClientRect()
  const x = event.clientX - left
  const y = event.clientY - top

  const flower = new Flower()
  const angle = Math.atan2(y - lastY, x - lastX)
  flower.reset(x, y, angle)
  flowers.push(flower)
  if (flowers.length > 200) {
    flowers.shift()
  }

  lastX = x
  lastY = y
  layout += 1

  if (layout % 3 === 0) {
    ctx.fillStyle = 'rgba(8, 8, 8, 0.05)'
    ctx.fillRect(0, 0, canvasWidth, canvasHeight)
  }
}

onMounted(() => {
  if (!boxRef.value || !canvasRef.value) return

  boxRef.value.style.background = '#0b0b0b'
  resize()
  canvasRef.value.addEventListener('mousemove', handleMouseMove)
  play()
  window.addEventListener('resize', resize)
})

onBeforeUnmount(() => {
  frameId && cancelAnimationFrame(frameId)
  window.removeEventListener('resize', resize)
  canvasRef.value?.removeEventListener('mousemove', handleMouseMove)
})
</script>
