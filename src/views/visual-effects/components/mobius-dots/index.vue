<template>
  <div class="container-box">
    <div class="content">
      <div v-for="circle in 2" :key="circle" class="circle" :class="`circle-${circle}`">
        <span v-for="index in dotCount" :key="index" :style="{ '--i': index - 1 }" />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
const dotCount = 20
</script>

<style lang="scss" scoped>
.container-box {
  --uno: flex-center w-full h-full;
  background: #000;
  border-radius: 8px;
  overflow: hidden;
  animation: change-color 8s linear infinite;
}

.content {
  display: flex;
  justify-content: center;
  align-items: center;

  $circle-width: 154px;
  $dot-width: 16px;

  .circle {
    position: relative;
    width: $circle-width;
    height: $circle-width;
    margin: 0 calc($dot-width / -2);

    span {
      position: absolute;
      inset: 0;
      transform: rotate(calc(360deg / 20 * var(--i)));

      &::after {
        content: "";
        position: absolute;
        top: calc(50% - $dot-width / 2);
        right: 0;
        width: $dot-width;
        height: $dot-width;
        background: #00ff0a;
        border-radius: 50%;
        box-shadow: 0 0 10px #00ff0a, 0 0 20px #00ff0a, 0 0 40px #00ff0a;
        transform: scale(0.1);
        animation: dot 4s linear infinite;
        animation-delay: calc(0.1s * var(--i));
      }
    }

    &.circle-2 {
      transform: rotate(calc(180deg + 360deg / 20));

      span::after {
        animation-delay: calc(-0.1s * var(--i));
      }
    }
  }
}

@keyframes dot {
  0% {
    transform: scale(1);
  }

  50%,
  100% {
    transform: scale(0.1);
  }
}

@keyframes change-color {
  to {
    filter: hue-rotate(360deg);
  }
}
</style>
