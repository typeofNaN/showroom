<template>
  <div class="flex-col-stretch gap-16px overflow-hidden lt-sm:overflow-auto">
    <n-card :bordered="false" size="small">
      <n-space align="center" :size="24">
        <div class="flex items-center gap-8px text-13px">
          <span>实时刷新</span>
          <n-switch v-model:value="playing" size="small" />
        </div>
        <div class="flex items-center gap-8px text-13px">
          <span>刷新间隔</span>
          <n-slider v-model:value="interval" class="w-100px" :min="500" :max="3000" :step="250" />
          <span class="text-gray-5">{{ interval }}ms</span>
        </div>
        <div class="flex items-center gap-8px text-13px">
          <span>平滑曲线</span>
          <n-switch v-model:value="smooth" size="small" />
        </div>
        <div class="flex items-center gap-8px text-13px">
          <span>面积填充</span>
          <n-switch v-model:value="area" size="small" />
        </div>
      </n-space>
    </n-card>

    <n-card :title="$t('routes.echarts.line')" :bordered="false" class="flex-1">
      <div ref="chartRef" class="h-full min-h-360px" />
    </n-card>
  </div>
</template>

<script lang="ts" setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

import { useEcharts, type ECOption } from '@/hooks'

const POINT_COUNT = 24

const playing = ref(true)
const interval = ref(1000)
const smooth = ref(true)
const area = ref(true)

const labels: string[] = []
const visits: number[] = []
const orders: number[] = []
let tick = 0
let lastVisit = 420
let lastOrder = 180
let timer = 0

const pushPoint = () => {
  tick += 1
  const now = new Date()
  labels.push(`${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}:${String(tick).padStart(2, '0')}`)
  lastVisit = Math.max(120, Math.min(900, lastVisit + (Math.random() - 0.48) * 120))
  lastOrder = Math.max(40, Math.min(500, lastOrder + (Math.random() - 0.48) * 70))
  visits.push(Math.round(lastVisit))
  orders.push(Math.round(lastOrder))
  if (labels.length > POINT_COUNT) {
    labels.shift()
    visits.shift()
    orders.shift()
  }
}

for (let i = 0; i < POINT_COUNT; i++) {
  pushPoint()
}

const createOptions = (): ECOption => ({
  tooltip: {
    trigger: 'axis'
  },
  legend: {
    data: ['访问量', '订单量']
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: [...labels]
  },
  yAxis: {
    type: 'value'
  },
  series: [
    {
      name: '访问量',
      type: 'line',
      smooth: smooth.value,
      showSymbol: false,
      data: [...visits],
      lineStyle: { width: 2, color: '#36cfc9' },
      itemStyle: { color: '#36cfc9' },
      ...(area.value
        ? {
            areaStyle: {
              color: {
                type: 'linear',
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [
                  { offset: 0, color: 'rgba(54, 207, 201, 0.45)' },
                  { offset: 1, color: 'rgba(54, 207, 201, 0.02)' }
                ]
              }
            }
          }
        : {})
    },
    {
      name: '订单量',
      type: 'line',
      smooth: smooth.value,
      showSymbol: false,
      data: [...orders],
      lineStyle: { width: 2, color: '#ff9f43' },
      itemStyle: { color: '#ff9f43' },
      ...(area.value
        ? {
            areaStyle: {
              color: {
                type: 'linear',
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [
                  { offset: 0, color: 'rgba(255, 159, 67, 0.35)' },
                  { offset: 1, color: 'rgba(255, 159, 67, 0.02)' }
                ]
              }
            }
          }
        : {})
    }
  ]
})

const { domRef: chartRef, updateOptions } = useEcharts(createOptions)

const refresh = () => {
  pushPoint()
  updateOptions(() => createOptions())
}

const startTimer = () => {
  timer && clearInterval(timer)
  if (!playing.value) return
  timer = window.setInterval(refresh, interval.value)
}

watch([playing, interval], startTimer)
watch([smooth, area], () => updateOptions(() => createOptions()))

onMounted(startTimer)

onBeforeUnmount(() => {
  timer && clearInterval(timer)
})
</script>
