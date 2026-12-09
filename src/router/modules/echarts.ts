const echarts: AuthRoute.Route = {
  name: 'echarts',
  path: '/echarts',
  component: 'basic',
  meta: { title: 'ECharts', i18nTitle: 'routes.echarts._value', keepAlive: false, icon: 'carbon:chart-line', order: 6 },
  children: [
    {
      name: 'echarts_bar',
      path: '/echarts/bar',
      component: 'self',
      meta: { title: '柱状图', i18nTitle: 'routes.echarts.bar', keepAlive: false, icon: 'carbon:chart-bar' }
    },
    {
      name: 'echarts_pie',
      path: '/echarts/pie',
      component: 'self',
      meta: { title: '饼图', i18nTitle: 'routes.echarts.pie', keepAlive: false, icon: 'carbon:chart-pie' }
    },
    {
      name: 'echarts_tree',
      path: '/echarts/tree',
      component: 'self',
      meta: { title: '关系树图', i18nTitle: 'routes.echarts.tree', keepAlive: false, icon: 'carbon:chart-relationship' }
    },
    {
      name: 'echarts_line',
      path: '/echarts/line',
      component: 'self',
      meta: {
        title: '动态折线图',
        i18nTitle: 'routes.echarts.line',
        keepAlive: false,
        icon: 'carbon:chart-multitype'
      }
    }
  ]
}

export default echarts
