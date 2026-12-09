<template>
  <div class="container-box">
    <div class="btn-grid">
      <div v-for="item in buttons" :key="item.className" class="btn-item">
        <button class="dynamic-btn" :class="item.className">{{ item.label }}</button>
        <span class="btn-name">{{ item.name }}</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
type BtnItem = {
  label: string
  name: string
  className: string
}

const buttons: BtnItem[] = [
  { label: 'NEON', name: '霓虹发光', className: 'btn-neon' },
  { label: 'BORDER', name: '流光描边', className: 'btn-border' },
  { label: 'GRADIENT', name: '渐变圆角', className: 'btn-gradient' },
  { label: 'SKEW 3D', name: '立体倾斜', className: 'btn-skew' },
  { label: 'SHINE', name: '流光扫过', className: 'btn-shine' },
  { label: 'RIPPLE', name: '涟漪扩散', className: 'btn-ripple' }
]
</script>

<style lang="scss" scoped>
.container-box {
  --uno: flex-center w-full h-full;
  background-color: #10131c;

  .btn-grid {
    display: grid;
    grid-template-columns: repeat(2, 160px);
    gap: 34px 28px;
  }

  .btn-item {
    --uno: flex-center flex-col;
  }

  .dynamic-btn {
    --color: #4cc9f0;
    position: relative;
    width: 160px;
    height: 50px;
    border: 0;
    outline: none;
    background-color: transparent;
    color: var(--color);
    font-size: 16px;
    font-weight: 600;
    letter-spacing: 2px;
    cursor: pointer;
    transition: all 0.35s ease;
  }

  .btn-name {
    --uno: text-12px mt-14px;
    color: #7a8296;
    letter-spacing: 1px;
  }

  /* 霓虹发光 */
  .btn-neon {
    border: 1px solid var(--color);
    background-color: transparent;

    &:hover {
      border-color: transparent;
      background-color: var(--color);
      color: #fff;
      box-shadow: 0 0 18px 3px var(--color), 0 0 46px 10px var(--color);
    }
  }

  /* 流光描边 */
  .btn-border {
    border: 2px solid transparent;

    &::before,
    &::after {
      box-sizing: border-box;
      position: absolute;
      content: '';
      width: 0;
      height: 0;
      border: 2px solid transparent;
    }

    &::before {
      top: 0;
      left: 0;
    }

    &::after {
      right: 0;
      bottom: 0;
    }

    &:hover::before {
      width: 100%;
      height: 100%;
      border-top-color: var(--color);
      border-right-color: var(--color);
      transition:
        width 0.12s ease-out,
        height 0.12s ease-out 0.12s;
    }

    &:hover::after {
      width: 100%;
      height: 100%;
      border-bottom-color: var(--color);
      border-left-color: var(--color);
      transition:
        border-color 0s ease-out 0.24s,
        width 0.12s ease-out 0.24s,
        height 0.12s ease-out 0.36s;
    }
  }

  /* 渐变圆角 */
  .btn-gradient {
    --color: #a855f7;
    border-radius: 6px;
    background-color: #a855f7;
    color: #fff;

    &:hover {
      border-top-left-radius: 28px;
      border-bottom-right-radius: 28px;
      box-shadow: 0 8px 24px rgba(168, 85, 247, 0.5);
    }
  }

  /* 立体倾斜 */
  .btn-skew {
    --color: #23a2fd;
    background-color: #23a2fd;
    color: #fff;

    &::before {
      content: '';
      position: absolute;
      top: 5px;
      left: -8px;
      width: 8px;
      height: 100%;
      background-color: rgba(35, 162, 253, 0.45);
      transform: skewY(-45deg);
    }

    &::after {
      content: '';
      position: absolute;
      bottom: -8px;
      left: -4px;
      width: 100%;
      height: 8px;
      background-color: rgba(35, 162, 253, 0.45);
      transform: skewX(-45deg);
    }

    &:hover {
      transform: translate(6px, -6px);
      box-shadow: -14px 14px 20px rgba(35, 162, 253, 0.4);
    }
  }

  /* 流光扫过 */
  .btn-shine {
    --color: #f59e0b;
    overflow: hidden;
    border: 1px solid rgba(245, 158, 11, 0.6);
    background-color: rgba(245, 158, 11, 0.08);

    &::after {
      content: '';
      position: absolute;
      top: -50%;
      left: -80%;
      width: 40%;
      height: 200%;
      background: linear-gradient(
        to right,
        transparent,
        rgba(255, 255, 255, 0.55),
        transparent
      );
      transform: skewX(-25deg);
    }

    &:hover::after {
      animation: shine 0.9s ease-in-out;
    }

    &:hover {
      box-shadow: 0 0 20px rgba(245, 158, 11, 0.35);
    }
  }

  /* 涟漪扩散 */
  .btn-ripple {
    --color: #22c55e;
    overflow: hidden;
    border: 1px solid rgba(34, 197, 94, 0.7);

    &::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      width: 0;
      height: 0;
      border-radius: 50%;
      background-color: rgba(34, 197, 94, 0.35);
      transform: translate(-50%, -50%);
      transition:
        width 0.5s ease,
        height 0.5s ease;
    }

    &:hover::before {
      width: 220px;
      height: 220px;
    }

    &:hover {
      color: #fff;
      box-shadow: 0 0 18px rgba(34, 197, 94, 0.4);
    }
  }

  @keyframes shine {
    from {
      left: -80%;
    }

    to {
      left: 140%;
    }
  }
}
</style>
