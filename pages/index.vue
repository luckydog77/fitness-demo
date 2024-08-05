<template>
    <div class="bgColor index_wrap">
        <div class="align_c title_a">— 运动健身系统 —</div>
        <div class="menu_wrap">
            <van-swipe :loop="false" :width="300" class="swipe_wrap align_c" @change="onChange">
                <van-swipe-item @click="goUrl('/record')">
                    <div class="icon_wrap icon1">
                        <van-icon class="icon_font" class-prefix="iconfont" name="jilu" />
                    </div>
                    <div class="swipe_text">记录</div>
                </van-swipe-item>
                <van-swipe-item @click="goUrl('/trainingProgram')">
                    <div class="icon_wrap icon2">
                        <van-icon class="icon_font" class-prefix="iconfont" name="AIjianshen" />
                    </div>
                    <div class="swipe_text">训练</div>
                </van-swipe-item>
                <van-swipe-item @click="goUrl('/setUp')">
                    <div class="icon_wrap icon3">
                        <van-icon class="icon_font" class-prefix="iconfont" name="shezhi" />
                    </div>
                    <div class="swipe_text">设置</div>
                </van-swipe-item>
                <van-swipe-item @click="goUrl('/my')">
                    <div class="icon_wrap icon1">
                        <van-icon class="icon_font" class-prefix="iconfont" name="wode" />
                    </div>
                    <div class="swipe_text">我的</div>
                </van-swipe-item>
                <template #indicator>
                    <div class="custom-indicator">
                        <div class="indicator_thumb"></div>
                    </div>
                </template>
            </van-swipe>
        </div>
    </div>
</template>

<script>
    export default {
        layout: "login",
        data() {
            return {};
        },
        mounted() {

        },
        methods: {
            onChange(index) {
                $(".indicator_thumb").css("left", index / 4 * 50 + "px")
            },
            goUrl(url) {
                this.$router.push(url);
            },
        },
        created() {}
    };
</script>
<style lang="scss" scoped>
    .index_wrap {
        padding: 80px 50px;

        .title_a {
            color: #fff;
            font-size: 48px;
            font-weight: 600;
            padding: 30px 0;
        }

        .menu_wrap {
            display: flex;
            align-items: center;
            /* 垂直居中 */
            justify-content: center;
            /* 水平居中，如需要的话 */
            height: calc(100vh - 284px);
        }

        .swipe_wrap {
            margin: 0 auto;
            padding-bottom: 20px;
            width: 900px;
            color: #fff;

            .icon_font {
                font-size: 100px;
                line-height: 200px;
            }

            .icon_wrap {
                width: 200px;
                height: 200px;
                border-radius: 70px;
                display: inline-block;
            }

            .icon1 {
                background: -webkit-linear-gradient(#8543ff, #5800e8);
                // -webkit-background-clip: text;
                // -webkit-text-fill-color: transparent;
                // display: inline-block;
            }

            .icon2 {
                background: -webkit-linear-gradient(#9309da, #7903cc);
            }

            .icon3 {
                background: -webkit-linear-gradient(#ec9138, #ba38c5);
            }

            .swipe_text {
                font-size: 36px;
                line-height: 80px;
            }

            .custom-indicator {
                color: #fff;
                position: absolute;
                left: 425px;
                bottom: 0px;
                width: 50px;
                padding: 4px 5px;
                border-radius: 5px;
                background: #394253;
            }

            .indicator_thumb {
                position: absolute;
                width: 3/4*50px;
                height: 100%;
                top: 0;
                left: 0;
                border-radius: 5px;
                background: #fff;
            }
        }
    }
</style>