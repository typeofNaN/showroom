<template>
  <div class="container-box">
    <div class="radar">
      <div class="radar-grid"></div>
      <div class="radar-scan"></div>
      <div class="radar-center"></div>
      <div v-for="(point, index) in points" :key="index" class="radar-point" :style="point" />
    </div>
  </div>
</template>

<script lang="ts" setup>
type PointStyle = {
  top: string
  left: string
  animationDelay: string
}

// 雷达上随机分布的信号点
const points: PointStyle[] = Array.from({ length: 6 }, (_, index) => {
  const angle = (Math.PI * 2 * index) / 6
  const distance = 40 + Math.random() * 70
  return {
    top: `${50 + Math.sin(angle) * distance}%`,
    left: `${50 + Math.cos(angle) * distance}%`,
    animationDelay: `${(index * 0.5).toFixed(1)}s`
  }
})
</script>

<style lang="scss" scoped>
.container-box {
  --uno: flex-center w-full h-full;
  background: #000;
  border-radius: 8px;
}

.radar {
  position: relative;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  overflow: hidden;

  .radar-grid {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: repeating-radial-gradient(
        transparent 0,
        transparent 28px,
        darkcyan 28px,
        darkcyan 30px
      ),
      linear-gradient(
        transparent 49.75%,
        darkcyan 49.75%,
        darkcyan 50.25%,
        transparent 50.25%
      ),
      linear-gradient(
        90deg,
        transparent 49.75%,
        darkcyan 49.75%,
        darkcyan 50.25%,
        transparent 50.25%
      ),
      #000;
  }

  .radar-scan {
    position: absolute;
    top: 0;
    right: 0;
    width: 50%;
    height: 50%;
    background: linear-gradient(45deg, rgba(0, 0, 0, 0) 46%, rgba(0, 255, 255, 1) 100%);
    border-radius: 100% 0 0 0;
    transform-origin: 100% 100%;
    animation: scanning 3s linear infinite;
  }

  .radar-center {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 6px;
    height: 6px;
    background: darkcyan;
    border-radius: 50%;
    transform: translate(-50%, -50%);
    box-shadow: 0 0 10px darkcyan;
  }

  .radar-point {
    position: absolute;
    width: 6px;
    height: 6px;
    background: #0f0;
    border-radius: 50%;
    box-shadow: 0 0 8px #0f0;
    opacity: 0;
    animation: blink 3s linear infinite;
  }

  @keyframes scanning {
    to {
      transform: rotate(360deg);
    }
  }

  @keyframes blink {
    0%,
    70%,
    100% {
      opacity: 0;
    }

    10%,
    20% {
      opacity: 1;
    }
  }
}
</style>
