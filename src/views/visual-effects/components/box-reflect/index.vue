<template>
  <div class="container-box">
    <div class="content">
      <div class="btn btn-1">START</div>
      <div class="btn btn-2">PAUSE</div>
    </div>
  </div>
</template>

<script lang="ts" setup></script>

<style lang="scss" scoped>
.container-box {
  --uno: flex-center w-full h-full;
  background: #000;
  border-radius: 8px;
}

.content {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 40px;

  $color: #0ebeff;

  .btn {
    position: relative;
    z-index: 0;
    width: 160px;
    height: 80px;
    line-height: 80px;
    color: $color;
    font-size: 24px;
    text-align: center;
    border-radius: 10px;
    transform: translateY(-40px);
    cursor: pointer;
    transition: 0.3s;
    -webkit-box-reflect: below 10px linear-gradient(transparent, rgba(0, 0, 0, 0.4));

    &::before {
      content: "";
      position: absolute;
      z-index: -2;
      top: 50%;
      left: 50%;
      width: 150%;
      height: 300%;
      background-image: conic-gradient($color, $color);
      background-repeat: no-repeat;
      transform: translate(-50%, -50%);
      animation: rotate 2s linear infinite;
    }

    &.btn-1 {
      &::after {
        content: "";
        position: absolute;
        z-index: -1;
        top: 2px;
        left: 2px;
        width: calc(100% - 4px);
        height: calc(100% - 4px);
        background: #000;
        border-radius: 10px;
      }
    }

    &.btn-2 {
      filter: hue-rotate(90deg);
    }

    &:hover {
      color: #fff;
      box-shadow: 0 0 5px $color, 0 0 25px $color;
    }
  }

  @keyframes rotate {
    to {
      transform: translate(-50%, -50%) rotate(1turn);
    }
  }
}
</style>
