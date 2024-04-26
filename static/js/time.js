// 时间格式化函数
Date.prototype.format = function (fmt) {
    var o = {
        "M+": this.getMonth() + 1, //月份
        "d+": this.getDate(), //日
        "h+": this.getHours(), //小时
        "m+": this.getMinutes(), //分
        "s+": this.getSeconds(), //秒
        "q+": Math.floor((this.getMonth() + 3) / 3), //季度
        "S": this.getMilliseconds() //毫秒
    };
    if (/(y+)/.test(fmt))
        fmt = fmt.replace(RegExp.$1, (this.getFullYear() + "").substr(4 - RegExp.$1.length));
    for (var k in o)
        if (new RegExp("(" + k + ")").test(fmt))
            fmt = fmt.replace(RegExp.$1, (RegExp.$1.length == 1) ? (o[k]) : (("00" + o[k]).substr(("" + o[k]).length)));
    return fmt;
};
Date.prototype.getNextDay = function (day) {
    day = new Date(day);
    day = +day + 1000 * 60 * 60 * 24;
    day = new Date(day);
    return day.format('yyyy-MM-dd');
};
Date.prototype.getYesterday = function (day) {
    day = new Date(day);
    day = +day - 1000 * 60 * 60 * 24;
    day = new Date(day);
    return day.format('yyyy-MM-dd');
};
Date.prototype.getNextMonth = function (day) {
    day = new Date(day);
    day = +day + 1000 * 60 * 60 * 24 * 30;
    day = new Date(day);
    return day;
};
Date.prototype.getLastSixMonth = function (day) {
    day = new Date(day);
    day = +day - 1000 * 60 * 60 * 24 * 30 * 6;
    day = new Date(day);
    return day;
};
Date.prototype.getLastMonth = function (day) {
    day = new Date(day);
    var date;
    if (day.getMonth() == 0) {
        date = (day.getFullYear() - 1) + "-" + 12
    } else if (day.getMonth() < 10) {
        date = day.getFullYear() + "-0" + day.getMonth()
    } else {
        date = day.getFullYear() + "-" + day.getMonth()
    }
    return date;
};
Date.prototype.getLastYear = function (day) {
    day = new Date(day);
    var date;
    date = (day.getFullYear() - 1) + "-" + day.format('MM-dd')
    return date;
};