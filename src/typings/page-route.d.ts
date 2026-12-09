declare namespace PageRoute {
  /**
   * the root route key
   * @translate 根路由
   */
  type RootRouteKey = 'root'

  /**
   * the not found route, which catch the invalid route path
   * @translate 未找到路由(捕获无效路径的路由)
   */
  type NotFoundRouteKey = 'not-found'

  /**
   * the route key
   * @translate 页面路由
   */
  type RouteKey =
    | '403'
    | '404'
    | '500'
    | 'constant-page'
    | 'login'
    | 'not-found'
    | 'ai'
    | 'ai_facial-recognition'
    | 'ai_hand-landmarks'
    | 'ai_image-classification'
    | 'ai_text-recognition'
    | 'canvas'
    | 'canvas_code-rain'
    | 'canvas_count-down'
    | 'canvas_draw-official-seal'
    | 'canvas_draw-tree'
    | 'canvas_dynamic-clock'
    | 'canvas_flower-bloom'
    | 'canvas_gobang'
    | 'canvas_particles-bg'
    | 'canvas_scratch-card'
    | 'canvas_searchlight'
    | 'canvas_water-ripple'
    | 'dashboard'
    | 'echarts'
    | 'echarts_bar'
    | 'echarts_line'
    | 'echarts_pie'
    | 'echarts_tree'
    | 'github'
    | 'github_code-analysis'
    | 'github_emojis'
    | 'plugin'
    | 'plugin_pinyin'
    | 'plugin_ppt'
    | 'plugin_typewriter'
    | 'threejs'
    | 'threejs_particle-earth'
    | 'threejs_rubiks-cube'
    | 'threejs_wave-grid'
    | 'visual-effects'

  /**
   * last degree route key, which has the page file
   * @translate 最后一级路由(该级路有对应的页面文件)
   */
  type LastDegreeRouteKey = Extract<
    RouteKey,
    | '403'
    | '404'
    | '500'
    | 'constant-page'
    | 'login'
    | 'not-found'
    | 'ai_facial-recognition'
    | 'ai_hand-landmarks'
    | 'ai_image-classification'
    | 'ai_text-recognition'
    | 'canvas_code-rain'
    | 'canvas_count-down'
    | 'canvas_draw-official-seal'
    | 'canvas_draw-tree'
    | 'canvas_dynamic-clock'
    | 'canvas_flower-bloom'
    | 'canvas_gobang'
    | 'canvas_particles-bg'
    | 'canvas_scratch-card'
    | 'canvas_searchlight'
    | 'canvas_water-ripple'
    | 'dashboard'
    | 'echarts_bar'
    | 'echarts_line'
    | 'echarts_pie'
    | 'echarts_tree'
    | 'github_code-analysis'
    | 'github_emojis'
    | 'plugin_pinyin'
    | 'plugin_ppt'
    | 'plugin_typewriter'
    | 'threejs_particle-earth'
    | 'threejs_rubiks-cube'
    | 'threejs_wave-grid'
    | 'visual-effects'
  >
}
