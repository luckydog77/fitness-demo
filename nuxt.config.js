export default {
    mode: 'spa',
    head: {
        title: '运动健身系统',
        meta: [
            { charset: 'utf-8' },
            { name: 'viewport', content: 'width=device-width,initial-scale=1.0,minimum-scale=1.0, maximum-scale=1.0, user-scalable=no' },
            { name: 'format-detection', content: 'telephone=no' },
            { name: 'format-detection', content: 'email=no' },
            { name: 'format-detection', content: 'adress=no' },
            { name: 'full-screen', content: 'true' },
            { name: 'x5-fullscreen', content: 'true' },
            { name: '360-fullscreen', content: 'true' },
            { hid: 'description', name: 'description', content: process.env.npm_package_description || '' }
        ],
        link: [
            { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
        ],
        script: [
            { src: 'https://ssl.captcha.qq.com/TCaptcha.js' },
            { src: '/js/jquery.min.js' },
            { src: '/js/md5.js' },
            { src: '/js/time.js' }
        ]
    },
    loading: false,
    css: [
        '~/assets/style/common.css',
        '~/assets/style/style.scss',
        '~/static/iconfont/iconfont.css'
    ],
    plugins: [
        '@/plugins/vant',
        '@/plugins/axios',
        '@/plugins/banreclick',
        '@/plugins/echarts',
    ],
    modules: [
        '@nuxtjs/axios'
    ],
    axios: {
        proxy: true,
        prefix: '/',
        credentials: true
    },
    proxy: {
        '/service': {
            target: 'http://43.140.215.232:30001', // 代理地址 
            pathRewrite: {'^/service': ''}
        }
    },
    build: {
        extend(config, ctx) {},
        transpile: ['resize-detector']
    },
    server: {
        port: 80,
        host: '0.0.0.0'
    }
}