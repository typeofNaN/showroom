<template>
  <div class="container-box">
    <p class="searchlight-text" data-text="SHOWROOM">SHOWROOM</p>
    <span class="tip">- 文字探照灯 -</span>
  </div>
</template>

<script lang="ts" setup></script>

<style lang="scss" scoped>
.container-box {
  --uno: flex-center flex-col w-full h-full;
  position: relative;
  overflow: hidden;
  background-color: #0b0d12;

  .searchlight-text {
    position: relative;
    margin: 0;
    font-size: 72px;
    font-weight: 700;
    letter-spacing: 6px;
    white-space: nowrap;
    color: #252a35;

    &::after {
      content: attr(data-text);
      position: absolute;
      top: 0;
      left: 0;
      background-image: linear-gradient(
        to right,
        #ec4899,
        #ef4444,
        #eab308,
        #22d3ee
      );
      background-clip: text;
      -webkit-background-clip: text;
      color: transparent;
      clip-path: ellipse(48px 48px at 0% 50%);
      animation: move 6s ease-in-out infinite;
    }
  }

  .tip {
    --uno: text-14px text-gray-5 mt-48px;
    letter-spacing: 2px;
  }

  @keyframes move {
    0% {
      clip-path: ellipse(48px 48px at 0% 50%);
    }

    50% {
      clip-path: ellipse(48px 48px at 100% 50%);
    }

    100% {
      clip-path: ellipse(48px 48px at 0% 50%);
    }
  }
}
</style>
