<template>
  <div class="flex-col-stretch gap-16px overflow-hidden lt-sm:overflow-auto">
    <n-card :title="$t('routes.echarts.tree')" :bordered="false" class="h-full">
      <div ref="chartRef" class="h-full min-h-400px" />
    </n-card>
  </div>
</template>

<script lang="ts" setup>
import { useEcharts } from '@/hooks'

type TreeNode = {
  name: string
  value?: number
  children?: TreeNode[]
}

// 构造一棵三层组织结构树
const buildTree = (): TreeNode => ({
  name: '总公司',
  children: ['研发中心', '市场中心', '运营中心'].map((center, index) => ({
    name: center,
    children: [`${center}-一组`, `${center}-二组`, `${center}-三组`].map((group, groupIndex) => ({
      name: group,
      value: (index + 1) * 10 + groupIndex + 1
    }))
  }))
})

const { domRef: chartRef } = useEcharts(
  () => ({
    tooltip: {
      trigger: 'item',
      formatter: '{b}'
    },
    series: [
      {
        type: 'tree',
        data: [buildTree()],
        top: '8%',
        left: '12%',
        bottom: '8%',
        right: '22%',
        symbolSize: 9,
        orient: 'LR',
        label: {
          position: 'left',
          verticalAlign: 'middle',
          align: 'right',
          fontSize: 12
        },
        leaves: {
          label: {
            position: 'right',
            verticalAlign: 'middle',
            align: 'left'
          }
        },
        emphasis: {
          focus: 'descendant'
        },
        expandAndCollapse: true,
        initialTreeDepth: 3,
        animationDuration: 550,
        animationDurationUpdate: 750
      }
    ]
  }),
  { onRender() {} }
)
</script>
