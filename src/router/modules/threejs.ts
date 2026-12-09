const threejs: AuthRoute.Route = {
  name: 'threejs',
  path: '/threejs',
  component: 'basic',
  meta: {
    title: 'Three.js',
    i18nTitle: 'routes.threejs._value',
    keepAlive: false,
    icon: 'carbon:cube',
    order: 7
  },
  children: [
    {
      name: 'threejs_rubiks-cube',
      path: '/threejs/rubiks-cube',
      component: 'self',
      meta: {
        title: '3D魔方',
        i18nTitle: 'routes.threejs.rubiksCube',
        keepAlive: false,
        icon: 'mdi:cube-outline'
      }
    },
    {
      name: 'threejs_particle-earth',
      path: '/threejs/particle-earth',
      component: 'self',
      meta: {
        title: '粒子星球',
        i18nTitle: 'routes.threejs.particleEarth',
        keepAlive: false,
        icon: 'mdi:earth'
      }
    },
    {
      name: 'threejs_wave-grid',
      path: '/threejs/wave-grid',
      component: 'self',
      meta: {
        title: '3D波浪网格',
        i18nTitle: 'routes.threejs.waveGrid',
        keepAlive: false,
        icon: 'mdi:chart-areaspline'
      }
    }
  ]
}

export default threejs
