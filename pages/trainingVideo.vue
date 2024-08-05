<template>
    <!-- 开始训练 -->
    <div class="trainingVideo" style="position: relative;">
        <div id="wrapper">
            <div id="wrapper-cnt">
                <!-- <div class="video"></div> -->
                <ul id="message">
                    <p class="message-t">
                        <a href="https://developer.horizon.ai/" target="__blank">TogetheROS 首页链接</a>
                    </p>
                    <li id="message-t">智能信息展示</li>
                    <li>
                        <input class="message-show" type="checkbox" name="item" dataType="boxes" checked="true">
                        <label>检测框（人体框，人头框，人脸框，车、非机动车检测框，停车位，其他检测框（宠物、椅子等））</label>
                    </li>
                    <li>
                        <input class="message-show" type="checkbox" name="item" dataType="handBox" checked="true">
                        <label>人手（检测框）</label>
                    </li>
                    <li>
                        <input class="message-show" type="checkbox" name="item" dataType="handMarks" checked="true">
                        <label>人手（手势骨骼）</label>
                    </li>
                    <li>
                        <input class="message-show" type="checkbox" name="item" dataType="body" checked="true">
                        <label>人体（人体骨骼）</label>
                    </li>
                    <li>
                        <input class="message-show" type="checkbox" name="item" dataType="face" checked="true">
                        <label>人脸（人脸关键点，人脸姿态）</label>
                    </li>
                    <li>
                        <input class="message-show" type="checkbox" name="item" dataType="attributes" checked="true">
                        <label>分类信息（年龄性别、口罩眼镜等）</label>
                    </li>
                    <li>
                        <input class="message-show" type="checkbox" name="item" dataType="corner" checked="true">
                        <label>角点</label>
                    </li>
                    <li>
                        <input class="message-show" type="checkbox" name="item" dataType="floatMatrixs">
                        <label>全图分割</label>
                    </li>
                    <li>
                        <input class="message-show" type="checkbox" name="item" dataType="floatMatrixsMatting">
                        <label>抠图分割</label>
                    </li>
                    <li>
                        <input class="message-show" type="checkbox" name="item" dataType="floatMatrixsMask">
                        <label>人体分割</label>
                    </li>
                    <li>
                        <input class="message-show" type="checkbox" name="item" dataType="performance" checked="true">
                        <label>性能数据</label>
                    </li>
                    <li>
                        <input class="message-show" type="checkbox" name="item" dataType="scoreShow">
                        <label>模型置信度</label>
                    </li>
                    <li>
                        <input class="message-show" type="checkbox" name="item" dataType="trackId" checked="true">
                        <label>TrackId</label>
                    </li>
                    <li>
                        <input class="message-show" type="checkbox" name="item" dataType="depth" disabled='true'>
                        <label>深度</label>
                    </li>
                </ul>
                <div class="message-change message-h">
                    <img src="../assets/images/menu.png" alt="">
                </div>
                <div class="message-change message-v">
                    <img src="../assets/images/close.png" alt="">
                </div>
            </div>
            <div id="performance">
                <ul id="performance-message">
                </ul>
            </div>
        </div>
    </div>
</template>

<script>
    export default {
        head() {
            return {
                script: [{
                        src: '/js/utils/protobuf.js'
                    },
                    {
                        src: '/js/utils/config.js'
                    },
                    {
                        src: '/js/utils/helper.js'
                    },
                    {
                        src: '/js/utils/h-canvas.js'
                    },
                    {
                        src: '/js/utils/threejs/three.min.js'
                    },
                    {
                        src: '/js/utils/threejs/inflate.min.js'
                    },
                    {
                        src: '/js/utils/threejs/FBXLoader.js'
                    },
                    {
                        src: '/js/utils/reconnecting-websocket.js'
                    },
                    {
                        src: '/js/utils/render.js'
                    },
                    {
                        src: '/js/utils/test.js'
                    }
                ]
            }
        },
        data() {
            return {
                id: "",
            };
        },
        beforeDestroy() {},
        created() {
            this.id = this.$route.query.id;
            this.$store.commit("headTitle", "训练");
        },
        mounted() {
            const self = this;
        },
        methods: {}
    };
</script>
<style lang="scss" scoped>
    .trainingVideo {
        height: 100%;
        overflow: hidden;
    }
</style>
<style lang="scss">
    #wrapper {
        position: relative;
        display: flex;
        flex-direction: column;
        width: 100%;
        height: 100%;
        background: #ccc;
    }

    #performance {
        position: relative;
        display: block;
        background: #3d3950;
        color: #fff;
        font-size: 12px;
        /*box-shadow: 0 0 5px 0 rgba(0, 0, 0, .25);*/
    }

    #performance #performance-message {
        display: block;
        overflow: hidden;
    }

    #performance #performance-message li {
        /*  width: 30%;*/
        display: inline-block;
        height: 30px;
        line-height: 15px;
        text-align: center;
    }

    #performance #performance-message li:nth-of-type(5),
    #performance #performance-message li:nth-of-type(6),
    #performance #performance-message li:nth-of-type(7),
    #performance #performance-message li:nth-of-type(8) {
        height: 20px;
        line-height: 10px;
    }

    .message-change {
        position: absolute;
        top: 15px;
        right: 10px;
        /* transform: translateY(-50%); */
        cursor: pointer;
        z-index: 9;
    }

    .message-change img {
        display: block;
        height: 30px;
    }

    .message-h {
        display: block;
    }

    .message-v {
        display: none;
        /* right: 360px; */
    }

    #message {
        position: absolute;
        z-index: 5;
        right: 0;
        top: 0;
        display: none;
        width: 350px;
        height: 100%;
        padding: 20px;
        background: #eee;
    }

    #message-t {
        font-size: 18px;
        font-weight: 500;
    }

    #message li {
        margin-top: 20px;
    }

    #message li label {
        font-size: 16px;
    }

    input[type='checkbox'] {
        width: 25px;
        height: 22px;
        margin-right: 10px;
        -webkit-appearance: none;
        background: #fff url('../assets/images/noselect.png');
        background-size: 25px 22px;
        vertical-align: middle;
        cursor: pointer;
    }

    input[disabled='true'] {
        background: #fff url('../assets/images/disabled.png');
        background-size: 25px 22px;
        cursor: no-drop;
    }

    input[type='checkbox']:checked {
        background: #fff url('../assets/images/checked.png');
        /* */
        background-size: 25px 22px;
    }

    #wrapper-cnt {
        position: relative;
        flex: 1;
        background: #3d3950;
        display: flex;
        flex-wrap: wrap;
        align-items: flex-start;
    }

    .video {
        position: relative;
        box-sizing: border-box;
    }

    .two {
        border-right: 3px solid #8e8ba3;
    }

    .four,
    .six,
    .eight {
        border-right: 3px solid #8e8ba3;
        border-bottom: 3px solid #8e8ba3;
    }

    .two#video-wrap-8082,
    .four#video-wrap-8082,
    .four#video-wrap-8086,
    .six#video-wrap-8084,
    .six#video-wrap-8090,
    .eight#video-wrap-8084,
    .eight#video-wrap-8090,
    .eight#video-wrap-8096 {
        border-right: none;
    }

    .four#video-wrap-8084,
    .four#video-wrap-8086,
    .six#video-wrap-8086,
    .six#video-wrap-8088,
    .six#video-wrap-8090,
    .eight#video-wrap-8092,
    .eight#video-wrap-8094,
    .eight#video-wrap-8096 {
        border-bottom: none;
    }

    .video .cont {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        height: 100%;
    }

    .video .cont .cam {
        position: relative;
        overflow: hidden;
    }

    .cam .logo1 {
        position: absolute;
        width: 100%;
        z-index: 3;
    }

    .cam .logo2 {
        position: absolute;
        bottom: 0;
        left: 50%;
        width: 20%;
        transform: translateX(-50%);
        z-index: 3;
    }

    .cam .layer,
    .cam .canvas {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        /* overflow: hidden; */
    }

    .cam #video-1 {
        width: 100%;
    }

    .cam .info-panel-1 {
        z-index: 2;
    }

    .cam .info-panel-2 {
        z-index: 3;
    }

    .alert {
        position: absolute;
        top: 0;
        z-index: 1;
        padding: 10px 30px;
        background: #fff;
        color: #333;
        box-shadow: 0px 0px 10px 0px #444;
        border-radius: 5px;
        text-align: center;
        transform: translateY(-100%);
        box-sizing: border-box;
        /* opacity: 0;
  animation: 5s alert-show; */
    }

    .alert img {
        margin-right: 10px;
    }

    .alert p.img {
        display: flex;
        justify-content: center;
        align-items: start;
        margin-bottom: 10px;
    }

    .attribute-panel {
        position: absolute;
        top: 0;
        z-index: 1;
        padding: 0 12px;
        /* width: 120px; */
        font-size: 14px;
        line-height: 36px;
        color: white;
        box-sizing: border-box;
    }

    .large {
        padding: 0 15px;
        /* width: 140px; */
        font-size: 20px;
        line-height: 48px;
    }

    .small {
        /* width: 90px; */
        height: 40px;
        line-height: 40px;
    }

    .attribute-panel ol {
        padding: 0 10px;
        background: rgba(29, 35, 58, 0.6);
    }

    .attribute-panel ol li {
        white-space: nowrap;
        text-align: center;
        border-bottom: 1px solid rgba(0, 208, 187, 0.4);
    }

    .attribute-panel ol li:nth-last-of-type(1) {
        border-bottom: 0;
    }

    .attribute-panel ol li span.gesture {
        font-size: 40px;
    }

    /* h1 {
  position: absolute;
  top: 0;
  left: 0;
} */
</style>