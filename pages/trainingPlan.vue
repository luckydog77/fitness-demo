<template>
    <!-- 训练计划 -->
    <div class="bgColor" style="position: relative;">
        <div class="bigTitle">{{ id }}</div>
        <div class="b_body">
            <van-row>
                <van-col span="10">
                    <div class="selectBox">
                        <div class="sb_hd">
                            <span>能力基线</span>
                            <span>训练目标</span>
                            <span>强度选择</span>
                        </div>
                        <van-picker title="标题" :columns="columns" :columns-placeholder="['请选择', '请选择', '请选择']" />
                    </div>
                </van-col>
                <van-col span="14">
                    <div class="form">
                        <div class="row">
                            <span>
                                <input class="slide-up" id="peizhong" type="text" placeholder="公斤" /><label
                                    for="peizhong">配重</label>
                            </span>
                            <span>
                                <input class="slide-up" id="zushu" type="text" placeholder="组" /><label
                                    for="zushu">组数</label>
                            </span>
                            <span>
                                <input class="slide-up" id="meizu" type="text" placeholder="次" /><label
                                    for="meizu">每组</label>
                            </span>
                            <span>
                                <input class="slide-up" id="zujianxiuxi" type="text" placeholder="秒" /><label
                                    for="zujianxiuxi">组间休息</label>
                            </span>
                            <span>
                                <input class="slide-up" id="xinlvmubiao" type="text" placeholder="次" /><label
                                    for="xinlvmubiao">心率目标</label>
                            </span>
                            <span>
                                <input class="slide-up" id="xiaohaomubiao" type="text" placeholder="千卡" /><label
                                    for="xiaohaomubiao">消耗目标</label>
                            </span>
                        </div>
                    </div>
                </van-col>
            </van-row>
        </div>
        <div class="bottomBtn">
            <!-- <button class="custom-btn themeBtn">开始训练</button> -->
            <a @click="goUrl('/training', { id: id })">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                开始训练
            </a>
        </div>
    </div>
</template>

<script>
    export default {
        data() {
            return {
                id: "",
                columns: [
                    // 第一列
                    {
                        values: ['50', '55', '60', '65', '70'],
                        defaultIndex: 2,
                    },
                    // 第二列
                    {
                        values: ['最大力量', '肌肉力量', '力量耐力'],
                        defaultIndex: 1,
                    },
                    // 第三列
                    {
                        values: ['低', '中', '高'],
                        defaultIndex: 1,
                    },
                ],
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
            this.$store.commit("headTitle", "训练计划");
            this.id = this.$route.query.id;
        }
    };
</script>
<style lang="scss">
    .selectBox {
        .sb_hd {
            display: flex;
            justify-content: space-around;
            color: #fff;
            line-height: 60px;
            background: #4992ff; // rgba(114, 226, 253, 1);
            background: #8543ff;
            background: #11a8ab;

            span {
                flex: 1;
                text-align: center;
                font-weight: bold;
                // border-right: 1px solid #eee;
                position: relative;

                &::after {
                    content: "";
                    position: absolute;
                    height: 100%;
                    background-color: rgba(255, 255, 255, 0.3);
                    width: 1px;
                    right: 0;
                }

                &:last-child::after {
                    display: none;
                }
            }
        }

        .van-picker {
            background: radial-gradient(circle at 50% 60%, rgba(149, 176, 249, 1), rgba(149, 176, 249, 0) 50%), radial-gradient(circle at 10% 10%, rgba(114, 226, 253, 1), rgba(114, 226, 253, 0) 50%), radial-gradient(circle at 90% 10%, rgba(184, 150, 255, 1), rgba(184, 150, 255, 0) 50%), radial-gradient(circle at 90% 90%, rgba(86, 207, 210, 1), rgba(86, 207, 210, 0) 50%), radial-gradient(circle at 10% 90%, rgba(168, 112, 253, 1), rgba(168, 112, 253, 0) 50%);
        }

        .van-picker-column {
            border-right: 1px solid #eee;
        }

        .van-picker-column__item {
            color: #fff !important;
        }

        .van-picker__mask {
            background-image: linear-gradient(180deg, rgba(26, 35, 50, 0.9), rgba(0, 0, 0, 0.4)), linear-gradient(0deg, rgba(26, 35, 50, 0.9), rgba(0, 0, 0, 0.4));
        }
    }
</style>
<style lang="scss" scoped>
    .bigTitle {
        text-align: center;
        font-size: 1.6em;
        color: #fff;
        height: 20%;
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .b_body {
        margin: 0 30px;
        background: #262d3a;
        border-radius: 25px;
        padding: 20px;
        position: relative;
        &:before {
                pointer-events: none;
                position: absolute;
                z-index: 1;
                content: "";
                bottom: 100%;
                left: 5%;
                height: 10px;
                width: 90%;
                // opacity: 0;
                background: radial-gradient(ellipse at center, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0) 80%);
                transition-duration: 0.3s;
                transition-property: transform opacity;
            }
        &::after {
                pointer-events: none;
                position: absolute;
                z-index: 1;
                content: "";
                top: 100%;
                left: 5%;
                height: 10px;
                width: 90%;
                // opacity: 0;
                background: radial-gradient(ellipse at center, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0) 80%);
                transition-duration: 0.3s;
                transition-property: transform opacity;
            }
    }

    .bottomBtn {
        position: absolute;
        bottom: 66px;
        left: 0;
        right: 0;
        text-align: center;

        a {
            position: relative;
            display: inline-block;
            padding: 15px 50px;
            color: #03e9f4;
            font-size: 20px;
            text-decoration: none;
            text-transform: uppercase;
            overflow: hidden;
            transition: .5s;
            // margin-top: 40px;
            letter-spacing: 4px;
            box-shadow: 0px 5px 20px 3px rgba(3, 255, 174, 0.1);
            border: 1px solid rgba(17, 168, 171, 0.5);

            



            &:active {
                scale: .9;
            }

            &:hover {
                background: #11a8ab;
                color: #fff;
                // border-radius: 5px;
            }

            span {
                position: absolute;
                display: block;

                &:nth-child(1) {
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 2px;
                    background: linear-gradient(90deg, transparent, #03e9f4);
                    animation: btn-anim1 1s linear infinite;
                }

                &:nth-child(2) {
                    top: -100%;
                    right: 0;
                    width: 2px;
                    height: 100%;
                    background: linear-gradient(180deg, transparent, #03e9f4);
                    animation: btn-anim2 1s linear infinite;
                    animation-delay: .25s
                }

                &:nth-child(3) {
                    bottom: 0;
                    right: -100%;
                    width: 100%;
                    height: 2px;
                    background: linear-gradient(270deg, transparent, #03e9f4);
                    animation: btn-anim3 1s linear infinite;
                    animation-delay: .5s
                }

                &:nth-child(4) {
                    bottom: -100%;
                    left: 0;
                    width: 2px;
                    height: 100%;
                    background: linear-gradient(360deg, transparent, #03e9f4);
                    animation: btn-anim4 1s linear infinite;
                    animation-delay: .75s
                }
            }
        }
    }

    @keyframes btn-anim1 {
        0% {
            left: -100%;
        }

        50%,
        100% {
            left: 100%;
        }
    }

    @keyframes btn-anim2 {
        0% {
            top: -100%;
        }

        50%,
        100% {
            top: 100%;
        }
    }

    @keyframes btn-anim3 {
        0% {
            right: -100%;
        }

        50%,
        100% {
            right: 100%;
        }
    }

    @keyframes btn-anim4 {
        0% {
            bottom: -100%;
        }

        50%,
        100% {
            bottom: 100%;
        }
    }

    .custom-btn {
        width: 180px;
        height: 50px;
        color: #fff;
        text-shadow: 0 0 9px black;
        border-radius: 100em;
        margin: 20px;
        padding: 10px 25px;
        font-weight: 500;
        background: transparent;
        cursor: pointer;
        transition: all 0.3s ease;
        position: relative;
        z-index: 1;
        display: inline-block;
        box-shadow: inset 2px 2px 2px 0px rgba(255, 255, 255, .5),
            7px 7px 20px 0px rgba(0, 0, 0, .1),
            4px 4px 5px 0px rgba(0, 0, 0, .1);
        outline: none;
    }

    .themeBtn {
        background: #b621fe;
        border: none;
        transition: all 0.3s ease;
        overflow: hidden;

        &::after {
            position: absolute;
            content: " ";
            z-index: -1;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: #1fd1f9;
            background-image: linear-gradient(315deg, #1fd1f9 0%, #b621fe 74%);
            transition: all 0.3s ease;
        }

    }

    button:active {
        scale: .975;
    }


    /**new */
    .form {
        position: relative;
        overflow: hidden;
    }

    @mixin epic-sides() {
        position: relative;
        z-index: 1;

        &:before {
            position: absolute;
            content: "";
            display: block;
            top: 0;
            left: -5000px;
            height: 100%;
            width: 15000px;
            z-index: -1;
            @content;
        }
    }

    .row {
        max-width: 100%;
        margin: 0 auto;
        padding: 30px 30px;

        @include epic-sides() {
            background: inherit;
        }

        text-align: center;

        &:first-child {
            padding: 10px 30px;
        }



        span {
            position: relative;
            display: inline-block;
            margin: 30px 10px;
        }
    }

    .basic-slide {
        display: inline-block;
        width: 215px;
        padding: 10px 0 10px 15px;
        font-family: "Open Sans", sans;
        font-weight: 400;
        color: #377D6A;
        background: #efefef;
        border: 0;
        border-radius: 3px;
        outline: 0;
        text-indent: 100px; // Arbitrary.
        transition: all .3s ease-in-out;

        &::-webkit-input-placeholder {
            color: #efefef;
            text-indent: 0;
            font-weight: 300;
        }

        +label {
            display: inline-block;
            position: absolute;
            top: 0;
            left: 0;
            height: 100%;
            padding: 10px 15px;
            min-width: 94px;
            text-shadow: 0 1px 0 rgba(19, 74, 70, .4);
            background: #7AB893;
            color: #fff;
            transition: all .3s ease-in-out;
            border-top-left-radius: 3px;
            border-bottom-left-radius: 3px;
        }
    }

    .basic-slide:focus,
    .basic-slide:active {
        color: #377D6A;
        text-indent: 0;
        background: #fff;
        border-top-left-radius: 0;
        border-bottom-left-radius: 0;

        &::-webkit-input-placeholder {
            color: #aaa;
        }

        +label {
            transform: translateX(-100%);
        }
    }

    .slide-up {
        display: inline-block;
        width: 215px;
        padding: 10px 0 10px 15px;
        font-family: "Open Sans", sans;
        font-weight: 400;
        background: #efefef;
        border: 0;
        border-radius: 3px;
        outline: 0;
        text-indent: 100px; // Arbitrary.
        transition: all .3s ease-in-out;

        &::-webkit-input-placeholder {
            color: #efefef;
            text-indent: 0;
            font-weight: 300;
        }

        +label {
            display: inline-block;
            position: absolute;
            transform: translateX(0);
            top: 0;
            left: 0;
            padding: 10px 15px;
            min-width: 94px;
            text-shadow: 0 1px 0 rgba(19, 74, 70, .4);
            color: #fff;
            transition: all .3s ease-in-out;
            border-top-left-radius: 3px;
            border-bottom-left-radius: 3px;
            overflow: hidden;

            &:before,
            &:after {
                content: "";
                position: absolute;
                right: 0;
                left: 0;
                z-index: -1;
                transition: all .3s ease-in-out;
            }

            &:before {
                // Skinny bit here
                top: 6px;
                left: 5px;
                right: 5px;
                bottom: 6px;
                background: #7AB893; // change this to #134A46
                background: #11a8ab;
            }

            &:after {
                top: 0;
                bottom: 0;
                background: #7AB893;
                background: #11a8ab;
            }
        }
    }


    .slide-up:focus,
    .slide-up:active {
        color: #5800e8;
        text-indent: 0;
        background: #fff;

        &::-webkit-input-placeholder {
            color: #aaa;
        }

        +label {
            transform: translateY(-100%);

            &:before {
                border-radius: 5px;
            }

            &:after {
                transform: translateY(100%);
            }
        }
    }
</style>