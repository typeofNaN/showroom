<template>
  <div ref="boxRef" class="h-full overflow-hidden bg-#111">
    <canvas ref="canvasRef" />
  </div>
</template>

<script lang="ts" setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

import digit from './digit'

type Ball = {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  color: string
  alpha: number
}

const COLORS = [
  '#33B5E5',
  '#0099CC',
  '#AA66CC',
  '#9933CC',
  '#99CC00',
  '#669900',
  '#FFBB33',
  '#FF8800',
  '#FF4444',
  '#CC0000'
]
// 8 位字符(时分秒 + 2 个冒号)相对起始位置的横向偏移
const OFFSETS = [0, 15, 30, 39, 54, 69, 78, 93]
const isColon = (index: number) => index === 2 || index === 5

const boxRef = ref<HTMLDivElement>()
const canvasRef = ref<HTMLCanvasElement>()

let ctx: CanvasRenderingContext2D | null = null
let frameId = 0
let canvasWidth = 0
let canvasHeight = 0
let radius = 8
let marginTop = 60
let marginLeft = 30

const endTime = Date.now() + 3600 * 1000
let currentSeconds = 0
let currentUnits: number[] = []
let unitStarts: number[] = [] // 每一位字符在 digitBalls 中的起始下标
const digitBalls: Ball[] = [] // 组成数字/冒号的固定小球
const colorBalls: Ball[] = [] // 下落彩球

// 距结束的秒数
const remainingSeconds = () => Math.max(0, Math.round((endTime - Date.now()) / 1000))

// 将秒数拆成 8 位字符，10 代表冒号
const getUnits = (seconds: number): number[] => {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds - hours * 3600) / 60)
  const secs = seconds % 60
  return [
    Math.floor(hours / 10),
    hours % 10,
    10,
    Math.floor(minutes / 10),
    minutes % 10,
    10,
    Math.floor(secs / 10),
    secs % 10
  ]
}

// 生成某个字符对应的固定小球
const createDigitBalls = (x: number, y: number, num: number): Ball[] => {
  const balls: Ball[] = []
  const matrix = digit[num]
  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[row].length; col++) {
      balls.push({
        x: x + col * 2 * (radius + 1) + (radius + 1),
        y: y + row * 2 * (radius + 1) + (radius + 1),
        vx: 0,
        vy: 0,
        radius,
        color: 'rgb(0,102,153)',
        alpha: matrix[row][col]
      })
    }
  }
  return balls
}

// 重建整块点阵数字
const buildTimeBalls = () => {
  digitBalls.length = 0
  unitStarts = []
  currentUnits = getUnits(remainingSeconds())

  currentUnits.forEach((num, index) => {
    unitStarts.push(digitBalls.length)
    digitBalls.push(
      ...createDigitBalls(marginLeft + OFFSETS[index] * (radius + 1), marginTop, num)
    )
  })
}

// 更新某一位字符的点阵显示
const updateDigitUnit = (unitIndex: number, num: number) => {
  const matrix = digit[num]
  let index = unitStarts[unitIndex]
  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[row].length; col++) {
      digitBalls[index].alpha = matrix[row][col]
      index++
    }
  }
}

// 数字变化时，从变化的点位喷出彩球
const addColorBalls = (unitIndex: number, num: number) => {
  const matrix = digit[num]
  const baseX = digitBalls[unitStarts[unitIndex]].x - (radius + 1)
  const baseY = digitBalls[unitStarts[unitIndex]].y - (radius + 1)

  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[row].length; col++) {
      if (matrix[row][col] === 1) {
        colorBalls.push({
          x: baseX + col * 2 * (radius + 1) + (radius + 1),
          y: baseY + row * 2 * (radius + 1) + (radius + 1),
          vx: (Math.random() - 0.5) * 1.5,
          vy: -2,
          radius,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          alpha: 1
        })
      }
    }
  }
}

// 每秒逐位比较，更新变化的数字
const update = () => {
  const next = remainingSeconds()
  if (next === currentSeconds) return
  currentSeconds = next

  const nextUnits = getUnits(next)
  nextUnits.forEach((num, index) => {
    if (num !== currentUnits[index]) {
      updateDigitUnit(index, num)
      if (!isColon(index)) {
        addColorBalls(index, num)
      }
      currentUnits[index] = num
    }
  })
}

const render = () => {
  if (!ctx) return

  ctx.clearRect(0, 0, canvasWidth, canvasHeight)
  ctx.fillStyle = '#111'
  ctx.fillRect(0, 0, canvasWidth, canvasHeight)

  update()

  // 绘制固定点阵数字
  digitBalls.forEach(ball => {
    if (!ball.alpha) return
    ctx!.beginPath()
    ctx!.fillStyle = ball.color
    ctx!.arc(ball.x, ball.y, ball.radius, 0, 2 * Math.PI)
    ctx!.fill()
  })

  // 更新并绘制下落彩球
  for (let i = colorBalls.length - 1; i >= 0; i--) {
    const ball = colorBalls[i]
    ball.vy += 0.3 + Math.random() * 0.02
    ball.x += ball.vx
    ball.y += ball.vy

    if (ball.y + ball.radius >= canvasHeight) {
      ball.y = canvasHeight - ball.radius
      ball.vy *= -0.4
      ball.vx = (Math.random() - 0.5) * 3
    }

    if (ball.x < -ball.radius || ball.x > canvasWidth + ball.radius) {
      colorBalls.splice(i, 1)
      continue
    }

    ctx.beginPath()
    ctx.fillStyle = ball.color
    ctx.arc(ball.x, ball.y, ball.radius, 0, 2 * Math.PI)
    ctx.fill()
  }

  frameId = window.requestAnimationFrame(render)
}

const resize = () => {
  if (!boxRef.value || !canvasRef.value) return

  canvasWidth = boxRef.value.offsetWidth
  canvasHeight = boxRef.value.offsetHeight
  canvasRef.value.width = canvasWidth
  canvasRef.value.height = canvasHeight

  ctx = canvasRef.value.getContext('2d') as CanvasRenderingContext2D
  marginLeft = Math.round(canvasWidth / 5)
  radius = Math.max(3, Math.round((canvasWidth * 3) / 5 / 108) - 1)
  marginTop = Math.round(canvasHeight / 8)

  currentSeconds = remainingSeconds()
  colorBalls.length = 0
  buildTimeBalls()
}

onMounted(() => {
  resize()
  render()
  window.addEventListener('resize', resize)
})

onBeforeUnmount(() => {
  frameId && cancelAnimationFrame(frameId)
  window.removeEventListener('resize', resize)
})
</script>
