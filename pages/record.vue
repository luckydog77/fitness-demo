<template>
    <!-- 记录 -->
    <div class="bgColor record_wrap" style="position: relative;">
        <div class="box_num">
            <div class="box_half">
                <span class="num_num">260分钟</span><br>
                <span class="num_title">今日训练时长</span></div>
            <div class="box_half">
                <span class="num_num">10</span><br>
                <span class="num_title">排名</span></div>
            <div class="clear"></div>
        </div>
        <div class="box_wrap">
            <chart class="box_chart" :options="option1" ref="ChartRef1" :autoresize="true"></chart>
        </div>
        <div class="box_wrap">
            <chart class="box_chart1" :options="option3" ref="ChartRef3" :autoresize="true"></chart>
            <chart class="box_chart1 fr" :options="option4" ref="ChartRef4" :autoresize="true"></chart>
        </div>
        <div class="box_wrap">
            <chart class="box_chart1" :options="option5" ref="ChartRef5" :autoresize="true"></chart>
            <div class="box_info">
                腹部能力值：85<br>
                胸部能力值：76<br>
                背部能力值：70<br>
                肩部能力值：90<br>
                臀腿部能力值：78<br>
            </div>
        </div>
        <div class="box_wrap">
            <div class="box_num">
                <div class="box_half">
                    <span class="num_num">1248分钟</span><br>
                    <span class="num_title">本周训练时长</span></div>
                <div class="box_half">
                    <span class="num_num">28天</span><br>
                    <span class="num_title">累计训练天数</span></div>
                <div class="clear"></div>
            </div>
            <chart class="box_chart" :options="option2" ref="ChartRef2" :autoresize="true"></chart>
        </div>
    </div>
</template>

<script>
    export default {
        data() {
            return {
                option1: {},
                option2: {},
                option3: {},
                option4: {},
                option5: {},
            };
        },
        mounted() {
            const self = this;
            self.option1 = {
                color: ["#8543ff", "#5800e8", "#9309da", "#7903cc"],
                title: {
                    text: '今日训练时长分布',
                    textStyle: {
                        color: "#fff",
                        fontSize: 24
                    },
                    left: 10,
                    top: 5,
                },
                tooltip: {
                    trigger: "axis",
                    axisPointer: {
                        type: "shadow",
                        shadowStyle: {
                            color: 'rgba(150,150,150,0.15)'
                        }
                    }
                },
                grid: {
                    left: 20,
                    right: 20,
                    top: 80,
                    bottom: 20,
                    containLabel: true
                },
                xAxis: {
                    type: "category",
                    data: ["8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20"],
                    axisLine: {
                        lineStyle: {
                            color: "#ccc"
                        }
                    },
                    axisLabel: {
                        interval: 0,
                        textStyle: {
                            fontFamily: "Microsoft YaHei"
                        }
                    }
                },
                yAxis: [{
                    type: "value",
                    name: "时长/min",
                    axisLine: {
                        show: false,
                        lineStyle: {
                            color: "#ccc"
                        }
                    },
                    splitLine: {
                        show: true,
                        lineStyle: {
                            color: "rgba(255,255,255,0.3)"
                        }
                    }
                }],
                series: [{
                    name: "训练时长",
                    type: "bar",
                    barWidth: "15%",
                    itemStyle: {
                        normal: {
                            color: this.$echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                                    offset: 0,
                                    color: "#8543ff"
                                },
                                {
                                    offset: 1,
                                    color: "#5800e8"
                                }
                            ]),
                            barBorderRadius: 11
                        }
                    },
                    data: [20, 50, 36, 24, 0, 0, 18, 10, 37, 0, 0, 40, 25]
                }]
            }
            self.option2 = {
                color: ["#8543ff", "#5800e8", "#9309da", "#7903cc"],
                title: {
                    text: '训练时长趋势',
                    textStyle: {
                        color: "#fff",
                        fontSize: 24
                    },
                    left: 10,
                    top: 25,
                },
                tooltip: {
                    trigger: "axis",
                    axisPointer: {
                        type: "none"
                    }
                },
                grid: {
                    left: 20,
                    right: 20,
                    top: 100,
                    bottom: 20,
                    containLabel: true
                },
                xAxis: {
                    type: 'category',
                    data: ['5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18'],
                    axisLine: {
                        lineStyle: {
                            color: "#ccc"
                        }
                    },
                    axisLabel: {
                        interval: 0,
                        textStyle: {
                            fontFamily: "Microsoft YaHei"
                        }
                    }
                },
                yAxis: {
                    type: 'value',
                    name: "时长/min",
                    axisLine: {
                        show: false,
                        lineStyle: {
                            color: "#ccc"
                        }
                    },
                    splitLine: {
                        show: true,
                        lineStyle: {
                            color: "rgba(255,255,255,0.3)"
                        }
                    }
                },
                series: [{
                    data: [260, 320, 190, 244, 0, 50, 172, 213, 310, 30, 172, 0, 213, 310],
                    type: 'line',
                    smooth: true
                }]
            }
            self.option3 = {
                color: ["#4992ff", "#8543ff", "#8a03e4", "#ba38c5", "#ec9138", "#ff5722"],
                tooltip: {
                    trigger: 'item'
                },
                title: {
                    text: '训练分析',
                    textStyle: {
                        color: "#fff",
                        fontSize: 24
                    },
                    left: 10,
                    top: 5,
                },
                legend: {
                    top: 70,
                    left: 35,
                    orient: 'vertical',
                    textStyle: {
                        color: "#c0c4cc",
                        fontSize: 16
                    }
                },
                series: [{
                    name: '训练时长',
                    type: 'pie',
                    radius: ['40%', '65%'],
                    center: ['60%', '60%'],
                    avoidLabelOverlap: false,
                    label: {
                        show: false,
                        position: 'center'
                    },
                    emphasis: {
                        label: {
                            show: true,
                            fontSize: 32,
                            fontWeight: 'bold'
                        }
                    },
                    labelLine: {
                        show: false
                    },
                    data: [{
                            value: 104,
                            name: '腹部训练'
                        },
                        {
                            value: 35,
                            name: '胸部训练'
                        },
                        {
                            value: 50,
                            name: '背部训练'
                        },
                        {
                            value: 41,
                            name: '肩部训练'
                        },
                        {
                            value: 30,
                            name: '臀腿部训练'
                        }
                    ]
                }]
            }
            self.option4 = {
                color: ["#4992ff", "#7cffb2", "#fddd60", "#ff6e76", "#58d9f9", "#05c091", "#ff8a45", "#8d48e3"],
                tooltip: {
                    trigger: 'item'
                },
                title: {
                    text: '腹部训练',
                    textStyle: {
                        color: "#fff",
                        fontSize: 24
                    },
                    left: 10,
                    top: 5,
                },
                legend: {
                    bottom: 0,
                    textStyle: {
                        color: "#c0c4cc",
                        fontSize: 16
                    }
                },
                series: [{
                    name: '训练时长',
                    type: 'pie',
                    radius: ['10%', '65%'],
                    center: ['50%', '50%'],
                    roseType: 'area',
                    itemStyle: {
                        borderRadius: 8
                    },
                    label: {
                        fontSize: 16
                    },
                    data: [{
                            value: 25,
                            name: '卷腹'
                        },
                        {
                            value: 20,
                            name: '反向卷腹'
                        },
                        {
                            value: 18,
                            name: '仰卧起坐'
                        },
                        {
                            value: 15,
                            name: '侧卧卷腹'
                        },
                        {
                            value: 12,
                            name: '坐姿屈膝收腹'
                        },
                        {
                            value: 9,
                            name: '绳索卷腹'
                        },
                        {
                            value: 5,
                            name: '悬挂屈膝抬腿'
                        }
                    ]
                }]
            }
            self.option5 = {
                color: ['#FFE434', '#56A3F1', '#67F9D8', '#FF917C'],
                title: {
                    text: '运动能力',
                    textStyle: {
                        color: "#fff",
                        fontSize: 24
                    },
                    left: 10,
                    top: 5,
                },
                radar: [{
                    indicator: [{
                            text: '腹部训练',
                            max: 100
                        },
                        {
                            text: '胸部训练',
                            max: 100
                        },
                        {
                            text: '背部训练',
                            max: 100
                        },
                        {
                            text: '肩部训练',
                            max: 100
                        },
                        {
                            text: '臀腿部训练',
                            max: 100
                        }
                    ],
                    center: ['50%', '55%'],
                    radius: 150,
                    name: {
                        fontSize: 18
                    }
                }],
                series: [{
                    type: 'radar',
                    data: [{
                        value: [85, 76, 70, 90, 78],
                        name: '能力值',
                        label: {
                            show: true,
                            fontSize: 18,
                            color: "#e0e0e0",
                            formatter: function (params) {
                                return params.value;
                            }
                        },
                        areaStyle: {
                            color: this.$echarts.graphic.RadialGradient(0.1, 0.6, 1, [{
                                    color: 'rgba(255, 145, 124, 1)',
                                    offset: 0
                                },
                                {
                                    color: 'rgba(255, 145, 124, 0.9)',
                                    offset: 1
                                }
                            ])
                        }
                    }]
                }]
            }
        },
        methods: {},
        created() {
            this.$store.commit("headTitle", "训练记录");
        }
    };
</script>
<style lang="scss">
    .record_wrap {
        padding: 50px;

        .box_wrap {
            background: #262d3a;
            border-radius: 25px;
            margin: 20px 0;
            padding: 30px;
            color: #fff;
        }

        .box_chart {
            width: 100%;
        }

        .box_chart1 {
            width: 50%;
            display: inline-block;
        }

        .box_info {
            padding: 80px 50px;
            line-height: 48px;
            width: 50%;
            display: inline-block;
            float: right;
            font-size: 24px;
        }

        .box_num {
            padding: 30px;
            border: #999 1px solid;
            border-radius: 15px;

            .box_half {
                width: 50%;
                float: left;
                text-align: center;

                &:first-child {
                    border-right: #999 1px solid;
                }

                .num_num {
                    color: #fff;
                    font-size: 24px;
                    line-height: 48px;
                }

                .num_title {
                    color: #9e9e9e;
                    font-size: 18px;
                }
            }
        }
    }
</style>