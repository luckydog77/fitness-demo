import Vue from 'vue'
import echarts from 'echarts';
import ECharts from 'vue-echarts'

Vue.component('chart', ECharts)
Vue.prototype.$echarts = echarts