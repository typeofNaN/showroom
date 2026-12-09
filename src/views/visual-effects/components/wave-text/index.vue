<template>
  <div class="container-box">
    <h2 class="first-text">RIVER</h2>
    <h2 class="last-text">RIVER</h2>
  </div>
</template>

<script lang="ts" setup></script>

<style lang="scss" scoped>
.container-box {
  --uno: flex-center w-full h-full;
  position: relative;
  overflow: hidden;

  @mixin text {
    position: absolute;
    top: 50%;
    left: 50%;
    font-size: 120px;
    font-weight: 600;
    letter-spacing: 4px;
    white-space: nowrap;
    transform: translate(-50%, -50%);
  }

  .first-text {
    @include text;
    color: transparent;
    -webkit-text-stroke: 1px #03a9f4;
  }

  .last-text {
    @include text;
    color: #03a9f4;
    animation: wave 3s ease-in-out infinite;
  }

  @keyframes wave {
    0%,
    100% {
      clip-path: polygon(
        0% 47%,
        10% 48%,
        28% 54%,
        54% 50%,
        50% 61%,
        84% 59%,
        100% 52%,
        100% 100%,
        0% 100%
      );
    }

    50% {
      clip-path: polygon(
        0% 60%,
        16% 65%,
        34% 66%,
        51% 62%,
        67% 50%,
        84% 45%,
        100% 46%,
        100% 100%,
        0% 100%
      );
    }
  }
}
</style>
