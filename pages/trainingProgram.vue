<template>
    <!-- 训练项目 -->
    <div class="bgColor" style="position: relative;">
        <h1 class="h1">选择训练项目</h1>
        <div class="menuListA">
            <div class="item" v-for="(item,index) in menuList"
                :style="{backgroundImage:'url(/images/menuList/'+index+'.jpg)'}" @click="showPop=true;cMenu=item">
                <p>{{ item.name }}</p>
            </div>
        </div>

        <!-- 弹出框 -->
        <van-popup v-model="showPop" position="bottom" :style="{ height: '100%' }" closeable>
            <div class="bgColor" style="height: 100%;">
                <h1 class="h1">训练部位 —— {{cMenu.name}}</h1>
                <div class="menuListB">
                    <div class="item" v-for="(item,index) in cMenu.childs"
                        @click="goUrl('/trainingPlan', { id: item.name })">
                        <p>{{ item.name }}</p>
                    </div>
                </div>
            </div>
        </van-popup>
        <!-- /弹出框 -->
    </div>
</template>

<script>

    export default {
        data() {
            return {
                showPop: false,
                cMenu: {},
                menuList: [{
                    name: "腹部",
                    childs: [{
                        name: "卷腹"
                    }, {
                        name: "反向卷腹"
                    }, {
                        name: "仰卧起坐"
                    }, {
                        name: "侧卧卷腹"
                    }, {
                        name: "坐姿屈膝收腹"
                    }, {
                        name: "绳索卷腹"
                    }, {
                        name: "悬挂屈膝抬腿"
                    }]
                }, {
                    name: "胸部",
                    childs: [{
                        name: "上斜哑铃卧推",
                    }, {
                        name: "平地哑铃卧推"
                    }, {
                        name: "窄距杠铃平地卧推"
                    }, {
                        name: "平地杠铃卧推"
                    }, {
                        name: "上斜哑铃飞鸟"
                    }, {
                        name: "平地哑铃飞鸟"
                    }, {
                        name: "绳索上提夹胸"
                    }, {
                        name: "器械夹胸"
                    }, {
                        name: "绳索下拉夹胸"
                    }, {
                        name: "双杠臂屈伸"
                    }, {
                        name: "仰卧杠铃上举"
                    }, {
                        name: "跪姿单臂绳索下拉"
                    }]
                }, {
                    name: "背部",
                    childs: [{
                            name: "反握高位下拉"
                        },
                        {
                            name: "宽距高位下拉"
                        },
                        {
                            name: "坐姿器械划船"
                        },
                        {
                            name: "俯身杠铃划船"
                        },
                        {
                            name: "直立绳索后拉"
                        },
                        {
                            name: "杠铃耸肩"
                        },
                        {
                            name: "山羊挺身"
                        },
                    ]
                }, {
                    name: "肩部",
                    childs: [{
                            name: "站姿绳索侧平举"
                        },
                        {
                            name: "俯身绳索飞鸟"
                        },
                        {
                            name: "俯身哑铃飞鸟"
                        },
                        {
                            name: "坐姿哑铃推举"
                        },
                        {
                            name: "站姿哑铃侧平举"
                        },
                        {
                            name: "杠铃提拉"
                        },
                    ]
                }, {
                    name: "肱二头肌",
                    childs: [{
                            name: "牧师椅杠铃弯举"
                        },
                        {
                            name: "坐姿哑铃弯举"
                        },
                        {
                            name: "站姿哑铃锤式变举"
                        },
                        {
                            name: "绳索弯举"
                        },
                        {
                            name: "反握弯举"
                        },
                        {
                            name: "集中式弯举"
                        },
                        {
                            name: "斜托弯举"
                        }
                    ]
                }, {
                    name: "肱三头肌",
                    childs: [{
                            name: "绳索下压"
                        },
                        {
                            name: "仰卧杠铃臂屈伸"
                        },
                        {
                            name: "俯身哑铃臂屈伸"
                        }

                    ]
                }, {
                    name: "臀腿部",
                    childs: [{
                            name: "杠铃深蹲"
                        },
                        {
                            name: "哈克深蹲"
                        },
                        {
                            name: "哑铃向前箭步蹲"
                        },
                        {
                            name: "仰卧腿举"
                        },
                        {
                            name: "坐姿双腿伸展"
                        },
                        {
                            name: "杠铃直腿硬拉"
                        },
                        {
                            name: "俯身腿弯举"
                        },
                        {
                            name: "卧姿提踵"
                        },
                        {
                            name: "坐姿负重提踵"
                        },
                        {
                            name: "器械提踵"
                        },
                    ]
                }]
            };
        },
        mounted() {
            const self = this;
        },
        methods: {
            goUrl(url, query) {
                if (query) {
                    this.$router.push({
                        path: url,
                        query: query
                    });
                } else {
                    this.$router.push(url);
                }
            },
        },
        created() {
            this.$store.commit("headTitle", "训练项目");
        }
    };
</script>
<style lang="scss" scoped>
    .h1 {
        text-align: center;
        color: #fff;
        height: 30%;
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .menuListA {
        height: 70%;
        display: flex;
        flex-wrap: wrap;
        align-content: flex-start;
        align-items: center;

        // justify-content: center;
        .item {
            position: relative;
            z-index: 0;
            display: flex;
            justify-content: center;
            align-items: center;
            background: url(/images/menuList/1.jpg) no-repeat center;
            background-size: cover;
            color: #fff;
            margin: 2% 0 2% 4%;
            width: 20%;
            height: 30%;
            text-align: center;
            font-size: 1.6em;
            letter-spacing: 6px;
            border-radius: 10px;
            box-shadow: 0px 5px 15px 3px #000;

            p {
                z-index: 1;
            }

            // &::before{
            //     content: "";
            //     position: absolute;
            //     height: 100%;
            //     width: 100%;
            //     background:  rgba(0, 0, 0, 0.7);
            //     border-radius: 10px;
            //     z-index: 0;
            // }
            &::after {
                content: "";
                position: absolute;
                height: 56px;
                width: 100%;
                background: rgba(0, 0, 0, 0.7);

            }
        }
    }

    .menuListB {
        height: 70%;
        padding: 0 0 50px 0;
        overflow-y: auto;
        display: flex;
        flex-wrap: wrap;
        align-content: flex-start;
        align-items: center;

        // justify-content: center;
        .item {
            position: relative;
            z-index: 0;
            display: flex;
            justify-content: center;
            align-items: center;
            background: #414141;
            color: #fff;
            margin: 2% 0 2% 4%;
            width: 20%;
            height: 20%;
            text-align: center;
            font-size: 1.2em;
            letter-spacing: 2px;
            border-radius: 10px;
            box-shadow: 0px 5px 15px 3px #000;


        }
    }
</style>