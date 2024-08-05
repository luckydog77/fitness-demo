<template>
    <!-- 开始训练 -->
    <div class="bgColor" style="position: relative;">
        <div class="gradient">

        </div>
        <div class="bigTitle">{{ id }}</div>
        <div class="b_body">
            <div class="b_item videoDiv">
                <!-- /video/template.mp4 -->
                <!-- https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.webm -->
                <span style="position: absolute;top: 8%;">动作示范</span>
                <video src="/video/56.mp4" style="width: 100%;" autoplay muted loop>
                    <p>
                        你的播放器不支持 HTML5 视频。
                    </p>
                </video>
            </div>
            <div class="b_item trainDiv" style="width: 15%;flex: auto;padding: 0 15px;">
                <div class="gradient-border" id="box">
                    <div class="ocrloader">
                        <em></em>
                        <div>
                            <trainingVideo></trainingVideo>
                            <!-- <img :src="imgSrc" alt="" srcset="" style="height: 100%;object-fit: cover;"> -->
                        </div>
                        <span></span>
                    </div>
                    <span
                        style="z-index: 9;text-shadow: 0 5px 10px #000;color: #f00;background:rgba(0,0,0,0.7);">请将身体置于框线范围内</span>
                </div>
            </div>
            <div class="b_item infoDiv">
                <div>
                    <p></p>
                    <p>第 <span>1 / 6</span> 组，</p>
                    <p>第 <span>1 / 10</span> 个，</p>
                    <p>已消耗 <span>200</span> 卡路里</p>
                    <button class="custom-btn themeBtn" style="margin-top: 30px;"
                        @click="showResult=true;result=!result">结束训练</button>
                </div>
            </div>
        </div>
        <van-popup v-model="showResult" :style="{ width:'50%' }">
            <div class="resultDiv">
                <div v-if="result" class="infoDiv" style="line-height: 40px;">
                    <h2 class="align_c" style="margin-bottom: 10px;">本次运动结果</h2>
                    <p>合格动作 <span>60</span> 个</p>
                    <p>不合格动作 <span class="fc-red">5</span> 个</p>
                    <p>得分 <span>95</span> ，消耗 <span>600</span> 卡路里</p>
                    <p>真厉害！<br>您当前运动项目完成次数击败了<span>900</span>人<br>单项目排名第 <span>1</span> 位！<br>~请继续保持别被超过唷~</p>
                    <button class="custom-btn themeBtn" style="margin-top: 30px;" @click="goUrl('/')">返回主页</button>
                </div>
                <div v-else class="infoDiv align_c">
                    <h2 class="align_c" style="margin-bottom: 20px;">本次运动结果</h2>
                    <p class="fc-red f20">您没有合格的动作，本次成绩将不被记录。</p>
                    <button class="custom-btn themeBtn" style="margin-top: 30px;" @click="goUrl('/')">返回主页</button>
                </div>


            </div>
        </van-popup>
    </div>
</template>

<script>
    import trainingVideo from "./trainingVideo.vue";
    export default {
        head() {
            return {
                title: "训练"
            }
        },
        components: {
            trainingVideo
        },
        data() {
            return {
                id: "",
                showResult: false,
                result: false,
                imgSrc: "",
                wsUrl: "ws://192.168.10.17:12000/ws",
                websocket: null,
            };
        },
        beforeDestroy() {
            if (this.websocket != null) {
                this.websocket.close();
            }
        },
        mounted() {
            const self = this;
            // self.websocketInit();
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
            websocketInit() {
                //初始化weosocket
                this.websocket = new WebSocket(this.wsUrl);
                this.websocket.onopen = this.websocketOnOpen;
                this.websocket.onerror = this.websocketOnError;
                this.websocket.onmessage = this.websocketOnMessage;
                this.websocket.onclose = this.websocketClose;
            },
            websocketOnOpen() { //开启连接
                console.log("connection open");
                var self = this;
                // self.websocketSend(self.key);
            },
            websocketOnError(e) { //错误
                console.log("connection Error");
            },
            websocketOnMessage(e) { //数据接收
                // let eData = e.data.replace(NaN, '"NaN"')
                // sessionStorage.setItem("wsData", eData)
                this.imgSrc = this.blobToBase64(e.data)
            },
            websocketSend(params) { //数据发送
                this.websocket.send(params);
            },
            websocketClose() { //关闭
                console.log("connection closed");
            },
            //Blob转为图片
            blobToBase64(blob) {
                const url = URL.createObjectURL(blob);
                return url;
            },
        },
        created() {
            this.id = this.$route.query.id;
            this.$store.commit("headTitle", "训练");
        }
    };
</script>
<style lang="scss" scoped>
    .bgColor {}

    .gradient {
        position: absolute;
        width: 500px;
        height: 500px;
        filter: blur(50px);
        background-image: linear-gradient(#4ddc9e, #5b37eb, #f1307e);
        animation: rotate 10s cubic-bezier(0.8, 0.2, 0.2, 0.8) alternate infinite;
        border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
        left: 50%;
        top: 50%;
        margin-top: -250px;
        margin-left: -250px;
        opacity: .5;
    }

    .bigTitle {
        text-align: center;
        font-size: 1.6em;
        color: #fff;
        height: 15%;
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .b_body {
        margin: 0 30px;
        height: 80%;
        display: flex;
        position: relative;
        z-index: 0;
    }

    .b_item {
        flex: 1;
        padding: 5px;
        height: 100%;
        color: #fff;
        display: flex;
        justify-content: center;
        align-items: center;
    }

    #box {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 90%;
        color: white;
        font-size: 1.8rem;

    }

    .gradient-border {
        --borderWidth: 3px;
        background: #0a223a;
        position: relative;
        border-radius: var(--borderWidth);

        &::after {
            content: '';
            position: absolute;
            top: calc(-1 * var(--borderWidth));
            left: calc(-1 * var(--borderWidth));
            height: calc(100% + var(--borderWidth) * 2);
            width: calc(100% + var(--borderWidth) * 2);
            background: linear-gradient(60deg, #f79533, #f37055, #ef4e7b, #a166ab, #5073b8, #1098ad, #07b39b, #6fba82);
            border-radius: calc(2 * var(--borderWidth));
            z-index: -1;
            animation: animatedgradient 3s ease alternate infinite;
            background-size: 300% 300%;
        }
    }

    .videoDiv {
        text-shadow: 0 5px 5px #000;
    }

    .infoDiv {
        font-size: 16px;
        letter-spacing: 2px;

        p {
            line-height: 30px;
            color: #ccc;

            span {
                font-size: 20px;
                color: #89ff00;
            }
        }
    }

    .themeBtn {
        font-weight: 500;
        font-size: 20px;
        letter-spacing: 2px;
        width: 180px;
        height: 50px;
        color: #fff;
        background: #b621fe;
        border: none;
        transition: all 0.3s ease;
        overflow: hidden;
        position: relative;
        z-index: 1;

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



    @keyframes animatedgradient {
        0% {
            background-position: 0% 50%;
        }

        50% {
            background-position: 100% 50%;
        }

        100% {
            background-position: 0% 50%;
        }
    }

    /**扫描动画 */
    .ocrloader {
        width: 90%;
        height: 90%;
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        backface-visibility: hidden;

        span {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: 3px;
            background-color: rgba(45, 183, 183, 0.54);
            z-index: 1;
            transform: translateY(158vh);
            animation: move 4s cubic-bezier(0.15, 0.44, 0.76, 0.64);
            animation-iteration-count: infinite;
        }

        >div {
            z-index: -1;
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            width: 100%;
            height: 100%;
            backface-visibility: hidden;
            background: url(../static/images/people.png) no-repeat center;
            background-size: contain;
        }



        &:before,
        &:after,
        em:after,
        em:before {
            border-color: #ccc;
            content: "";
            position: absolute;
            width: 19px;
            height: 16px;
            border-style: solid;
            border-width: 0px;
        }

        &:before {
            left: 0;
            top: 0;
            border-left-width: 1px;
            border-top-width: 1px;
        }

        &:after {
            right: 0;
            top: 0;
            border-right-width: 1px;
            border-top-width: 1px;
        }

        em:before {
            left: 0;
            bottom: 0;
            border-left-width: 1px;
            border-bottom-width: 1px;
        }

        em:after {
            right: 0;
            bottom: 0;
            border-right-width: 1px;
            border-bottom-width: 1px;
        }
    }

    @keyframes move {

        0%,
        100% {
            transform: translateY(58vh);
        }

        50% {
            transform: translateY(0%);
        }
    }

    .resultDiv {
        background: #0b1423;
        color: #fff;
        display: flex;
        height: 100%;
        padding: 30px 6%;
        justify-content: center;
        align-content: center;
        align-items: center;
        border: 1px solid #009688;
    }

    /** */
    @keyframes rotate {
        0% {
            transform: rotate(0deg);
        }

        100% {
            transform: rotate(360deg);
        }
    }
</style>