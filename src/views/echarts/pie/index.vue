<template>
  <div class="flex-col-stretch gap-16px overflow-hidden lt-sm:overflow-auto">
    <n-card :title="$t('routes.echarts.pie')" :bordered="false" class="h-full">
      <div ref="chartRef" class="h-full min-h-400px" />

    </n-card>
  </div>
</template>

<script lang="ts" setup>
import { useEcharts } from '@/hooks'

// 南丁格尔玫瑰图：各扇形圆心角相同，通过半径展现数据差异
const pieData = [
  { value: 1048, name: '搜索引擎' },
  { value: 735, name: '直接访问' },
  { value: 580, name: '邮件营销' },
  { value: 484, name: '联盟广告' },
  { value: 300, name: '视频广告' }
].sort((a, b) => a.value - b.value)

const { domRef: chartRef } = useEcharts(
  () => ({
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} ({d}%)'
    },
    legend: {
      left: 'left',
      orient: 'vertical'
    },
    series: [
      {
        name: '访问来源',
        type: 'pie',
        radius: [30, 140],
        center: ['55%', '50%'],
        roseType: 'area',
        itemStyle: {
          borderRadius: 6
        },
        label: {
          formatter: '{b}\n{d}%'
        },
        data: pieData
      }
    ]
  }),
  { onRender() {} }
)
</script>
