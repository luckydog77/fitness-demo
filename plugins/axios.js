import Qs from 'qs';

export default function(app) {
    let axios = app.$axios;
    // 基本配置
    axios.defaults.timeout = 10000;
    axios.defaults.method = 'post';
    // axios.defaults.headers.post['Content-Type'] = 'application/x-www-form-urlencoded';
    axios.defaults.headers = { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        axios.defaults.transformRequest = [function(data) {
            data = Qs.stringify(data)
            return data
        }],

        // 请求回调
        axios.onRequest(config => {})

    // 返回回调
    axios.onResponse(res => {
        const data = res.data;
        switch (data.status) {
            case 'success':
                return res;
            case 'failed':
                if (data.res.indexOf("token") !== -1 || data.res.indexOf("重新登录") !== -1 || data.res.indexOf("无权限") !== -1) {
                    localStorage.clear();
                    // sessionStorage.clear();
                    sessionStorage.removeItem("sxyq_name");
                    app.redirect('/login');
                    return res;
                }
                return res;
            default:
                return res
        }
    })

    // 错误回调
    axios.onError(error => {
        console.log("错误回调axios.onError:", error)
    })
};