import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

const store = () => new Vuex.Store({
    state: {
        headTitle: '运动健身系统',
        tabbarActive: 0,
        detailsInfo: '',
        taskDetailsInfo: ''
    },
    mutations: {
        headTitle(state, text) {
            state.headTitle = text
        },
        tabbarActive(state, text) {
            state.tabbarActive = text
        }
    }
})

export default store