<template>
  <n-space vertical :size="16">
    <n-row :gutter="[16, 16]">
      <n-col v-for="(item, index) in list" :span="12" :key="index">
        <n-card class="b-rd-4px h-500px">
          <component :is="item.component" />
        </n-card>
      </n-col>
    </n-row>
  </n-space>
</template>

<script lang="ts" setup>
import Honeycomb from './components/honeycomb/index.vue'
import BgFusion from './components/bg-fusion/index.vue'
import MixBlendMode from './components/mix-blend-mode/index.vue'
import AudioLoading from './components/audio-loading/index.vue'
import ChargingAnimation from './components/charging-animation/index.vue'
import WaveText from './components/wave-text/index.vue'
import RadarScan from './components/radar-scan/index.vue'
import MobiusDots from './components/mobius-dots/index.vue'
import FlipClock from './components/flip-clock/index.vue'
import BoxReflect from './components/box-reflect/index.vue'
import TextSearchlight from './components/text-searchlight/index.vue'
import DynamicButtons from './components/dynamic-buttons/index.vue'

type ListType = {
  name: string
  component: any
}

const list: ListType[] = [
  {
    name: '',
    component: Honeycomb
  },
  {
    name: '',
    component: BgFusion
  },
  {
    name: '',
    component: MixBlendMode
  },
  {
    name: '',
    component: AudioLoading
  },
  {
    name: '',
    component: ChargingAnimation
  },
  {
    name: '波浪文字',
    component: WaveText
  },
  {
    name: '雷达扫描',
    component: RadarScan
  },
  {
    name: '莫比乌斯环',
    component: MobiusDots
  },
  {
    name: '翻牌时钟',
    component: FlipClock
  },
  {
    name: '盒面反射',
    component: BoxReflect
  },
  {
    name: '文字探照灯',
    component: TextSearchlight
  },
  {
    name: '动效按钮合集',
    component: DynamicButtons
  }
]
</script>
