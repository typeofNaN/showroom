<template>
  <div class="flex-col-stretch gap-16px overflow-hidden lt-sm:overflow-auto">
    <n-card :title="$t('routes.echarts.bar')" :bordered="false" class="h-full">
      <div ref="chartRef" class="h-full min-h-400px" />
    </n-card>
  </div>
</template>

<script lang="ts" setup>
import { onBeforeUnmount, onMounted } from 'vue'

import { useEcharts, type ECOption } from '@/hooks'

const CATEGORY_COUNT = 12
const categories = Array.from({ length: CATEGORY_COUNT }, (_, index) => `05/${index + 1}`)
const randomData = () => Array.from({ length: CATEGORY_COUNT }, () => Math.round(Math.random() * 200 + 20))

// 生成完整配置：updateOptions 会先 clear，每次都需传入完整 option
const createOptions = (): ECOption => ({
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'shadow' }
  },
  legend: {
    data: ['销量', '产量']
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    data: categories
  },
  yAxis: {
    type: 'value'
  },
  series: [
    {
      name: '销量',
      type: 'bar',
      data: randomData(),
      itemStyle: {
        borderRadius: [4, 4, 0, 0],
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: '#83bff6' },
            { offset: 1, color: '#188df0' }
          ]
        }
      }
    },
    {
      name: '产量',
      type: 'bar',
      data: randomData(),
      itemStyle: {
        borderRadius: [4, 4, 0, 0],
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: '#f6d183' },
            { offset: 1, color: '#f0a718' }
          ]
        }
      }
    }
  ]
})

const { domRef: chartRef, updateOptions } = useEcharts(createOptions, { onRender() {} })

let timer = 0

onMounted(() => {
  // 定时刷新数据，形成动态效果
  timer = window.setInterval(() => {
    updateOptions(() => createOptions())
  }, 2000)
})

onBeforeUnmount(() => {
  timer && clearInterval(timer)
})
</script>
