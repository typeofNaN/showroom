<template>
  <div class="container-box">
    <div class="content">
      <template v-for="index in 6" :key="index">
        <div v-if="index === 3 || index === 5" class="dot">:</div>
        <div class="flip down" :class="{ go: flipping[index - 1] }">
          <div class="digital front" :data-num="digits[index - 1]" />
          <div class="digital back" :data-num="nextDigits[index - 1]" />
        </div>
      </template>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

// 将时间格式化为 6 位数字，如 20:30:10 -> [2, 0, 3, 0, 1, 0]
const formatTime = (date: Date): number[] => {
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`
    .split('')
    .map(Number)
}

const digits = ref<number[]>(formatTime(new Date()))
const nextDigits = ref<number[]>(formatTime(new Date()))
const flipping = ref<boolean[]>(new Array(6).fill(false))

const timeouts: number[] = []
let timer = 0

const flip = (index: number, next: number) => {
  nextDigits.value[index] = next
  flipping.value[index] = false

  requestAnimationFrame(() => {
    flipping.value[index] = true
  })

  const timeout = window.setTimeout(() => {
    digits.value[index] = next
    flipping.value[index] = false
  }, 600)
  timeouts.push(timeout)
}

onMounted(() => {
  timer = window.setInterval(() => {
    const now = new Date()
    const current = formatTime(now)
    const next = formatTime(new Date(now.getTime() + 1000))

    current.forEach((value, index) => {
      if (value !== digits.value[index]) {
        flip(index, next[index])
      }
    })
  }, 1000)
})

onBeforeUnmount(() => {
  timer && clearInterval(timer)
  timeouts.forEach(timeout => clearTimeout(timeout))
})
</script>

<style lang="scss" scoped>
.container-box {
  --uno: flex-center w-full h-full;
}

.content {
  display: flex;
  justify-content: center;
  align-items: center;

  .flip {
    position: relative;
    width: 60px;
    height: 100px;
    margin: 0 4px;
    border-radius: 10px;
    background: #000;
    font-size: 66px;
    line-height: 100px;
    color: #fff;
    text-align: center;
    box-shadow: 0 0 6px rgba(0, 0, 0, 0.5);

    .digital {
      &::before,
      &::after {
        content: attr(data-num);
        position: absolute;
        left: 0;
        right: 0;
        background-color: #000;
        color: #fff;
        box-sizing: border-box;
        overflow: hidden;
      }

      &::before {
        top: 0;
        bottom: 50%;
        border-radius: 10px 10px 0 0;
        border-bottom: solid 1px #333;
      }

      &::after {
        top: 50%;
        bottom: 0;
        border-radius: 0 0 10px 10px;
        line-height: 0;
      }
    }

    .front {
      &::before {
        z-index: 3;
      }

      &::after {
        z-index: 1;
      }
    }

    .back {
      &::before {
        z-index: 1;
      }

      &::after {
        z-index: 2;
        transform-origin: 50% 0;
        transform: perspective(160px) rotateX(180deg);
      }
    }
  }

  .dot {
    height: 100px;
    margin: 0 10px;
    font-size: 24px;
    line-height: 100px;
  }

  .down.go {
    .front::before {
      transform-origin: 50% 100%;
      animation: front-flip-down 0.6s ease-in-out both;
      box-shadow: 0 -2px 6px rgba(255, 255, 255, 0.3);
      backface-visibility: hidden;
    }

    .back::after {
      animation: back-flip-down 0.6s ease-in-out both;
    }
  }

  @keyframes front-flip-down {
    from {
      transform: perspective(160px) rotateX(0deg);
    }

    to {
      transform: perspective(160px) rotateX(-180deg);
    }
  }

  @keyframes back-flip-down {
    from {
      transform: perspective(160px) rotateX(180deg);
    }

    to {
      transform: perspective(160px) rotateX(0deg);
    }
  }
}
</style>
