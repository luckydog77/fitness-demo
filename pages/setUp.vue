<template>
    <!-- 设置 -->
    <div class="bgColor setUp_wrap" style="position: relative;">
        <van-tabs v-model="activeName" background="#1a2332" color="#8543ff" line-width="33%"
            title-active-color="#8543ff" title-inactive-color="#eeeeee">
            <van-tab title="设备" name="a">
                <van-cell-group inset>
                    <van-field v-model="value1" is-link input-align="right" label-width="7.2em" label="设备用途"
                        placeholder="设备用途" />
                    <van-field v-model="value2" is-link input-align="right" label-width="7.2em" label="设备类型"
                        placeholder="设备类型" @click="showPopup" />
                    <van-field v-model="value3" type="number" input-align="right" label-width="7.2em" label="场地编号"
                        placeholder="场地编号" />
                    <van-field v-model="value4" type="number" input-align="right" label-width="7.2em" label="设备编号"
                        placeholder="设备编号" />
                    <van-field v-model="value5" type="tel" input-align="right" label-width="7.2em" label="服务器地址"
                        placeholder="服务器地址" />
                    <van-field v-model="value6" type="tel" input-align="right" label-width="7.2em" label="pad地址"
                        placeholder="pad地址" />
                    <van-field name="slider" label-width="7.2em" label="灯光感应灵敏度">
                        <template #input>
                            <van-slider v-model="slider" bar-height="4px" active-color="#ffa000">
                                <template #button>
                                    <div class="custom-button">{{ slider }}</div>
                                </template>
                            </van-slider>
                        </template>
                    </van-field>
                </van-cell-group>
            </van-tab>
            <van-tab title="系统" name="b">
                <van-cell-group inset>
                    <van-cell title="会员列表" is-link to="/memberList" />
                    <van-cell title="员工列表" is-link />
                    <van-cell title="场馆列表" is-link />
                </van-cell-group>
            </van-tab>
            <van-tab title="项目" name="c">
                <van-collapse v-model="activeNames">
                    <van-collapse-item title="腹部" name="1">
                        <van-badge color="#1a2332">
                            <van-button plain type="info">卷腹</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" @click="del('卷腹')" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">反向卷腹</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" @click="del('反向卷腹')" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">仰卧起坐</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" @click="del('仰卧起坐')" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">侧卧卷腹</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" @click="del('侧卧卷腹')" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">坐姿屈膝收腹</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" @click="del('坐姿屈膝收腹')" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">绳索卷腹</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" @click="del('绳索卷腹')" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">悬挂屈膝抬腿</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" @click="del('悬挂屈膝抬腿')" />
                            </template>
                        </van-badge>
                        <!-- <van-button plain icon="plus" type="danger">新增</van-button> -->
                        <van-button color="#ffa000" plain icon="plus" type="info" @click="add('腹部')">新增</van-button>
                    </van-collapse-item>
                    <van-collapse-item title="胸部" name="2">
                        <van-badge color="#1a2332">
                            <van-button plain type="info">上斜哑铃卧推</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">平地哑铃卧推</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">窄距杠铃平地卧推</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">平地杠铃卧推</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">上斜哑铃飞鸟</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">平地哑铃飞鸟</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">绳索上提夹胸</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">器械夹胸</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">绳索下拉夹胸</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">双杠臂屈伸</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">仰卧杠铃上举</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">跪姿单臂绳索下拉</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-button color="#ffa000" plain icon="plus" type="info">新增</van-button>
                    </van-collapse-item>
                    <van-collapse-item title="背部" name="3">
                        <van-badge color="#1a2332">
                            <van-button plain type="info">反握高位下拉</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">宽距高位下拉</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">坐姿器械划船</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">俯身杠铃划船</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">直立绳索后拉</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">杠铃耸肩</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">山羊挺身</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-button color="#ffa000" plain icon="plus" type="info">新增</van-button>
                    </van-collapse-item>
                    <van-collapse-item title="肩部" name="4">
                        <van-badge color="#1a2332">
                            <van-button plain type="info">站姿绳索侧平举</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">俯身绳索飞鸟</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">俯身哑铃飞鸟</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">坐姿哑铃推举</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">站姿哑铃侧平举</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">杠铃提拉</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-button color="#ffa000" plain icon="plus" type="info">新增</van-button>
                    </van-collapse-item>
                    <van-collapse-item title="肱二头肌" name="5">
                        <van-badge color="#1a2332">
                            <van-button plain type="info">牧师椅杠铃弯举</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">坐姿哑铃弯举</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">站姿哑铃锤式变举</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">绳索弯举</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">反握弯举</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">集中式弯举</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">斜托弯举</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-button color="#ffa000" plain icon="plus" type="info">新增</van-button>
                    </van-collapse-item>
                    <van-collapse-item title="肱三头肌" name="6">
                        <van-badge color="#1a2332">
                            <van-button plain type="info">绳索下压</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">仰卧杠铃臂屈伸</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">俯身哑铃臂屈伸</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-button color="#ffa000" plain icon="plus" type="info">新增</van-button>
                    </van-collapse-item>
                    <van-collapse-item title="臀腿部" name="7">
                        <van-badge color="#1a2332">
                            <van-button plain type="info">杠铃深蹲</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">哈克深蹲</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">哑铃向前箭步蹲</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">仰卧腿举</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">坐姿双腿伸展</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">杠铃直腿硬拉</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">俯身腿弯举</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">卧姿提踵</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">坐姿负重提踵</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-badge color="#1a2332">
                            <van-button plain type="info">器械提踵</van-button>
                            <template #content>
                                <van-icon name="cross" class="badge-icon" />
                            </template>
                        </van-badge>
                        <van-button color="#ffa000" plain icon="plus" type="info">新增</van-button>
                    </van-collapse-item>
                </van-collapse>
            </van-tab>
        </van-tabs>
        <!-- <van-popup v-model="show" round position="bottom" :style="{ height: '30%' }">
            <van-cell v-for="item in 5" :key="item" :title="item" />
        </van-popup> -->
        <van-action-sheet v-model="show" :actions="actions" @select="onSelect" />
        <van-overlay :show="showAdd" @click="showAdd = false">
            <div class="wrapper" @click.stop>
                <van-form @submit="onSubmit" class="block">
                    <van-cell-group inset>
                        <van-field v-model="name" name="项目名" label="项目名：" placeholder="项目名" />
                        <!-- <van-field v-model="password" type="password" name="密码" label="密码" placeholder="密码"
                            :rules="[{ required: true, message: '请填写密码' }]" /> -->
                    </van-cell-group>
                    <div style="margin: 16px;">
                        <van-button round block type="info" native-type="submit" @click="showAdd = false">
                            确定
                        </van-button>
                    </div>
                </van-form>
            </div>
        </van-overlay>
    </div>
</template>

<script>
    export default {
        data() {
            return {
                activeName: 'a',
                show: false,
                value1: '',
                value2: '',
                value3: '',
                value4: '',
                value5: '',
                value6: '',
                switchChecked: false,
                stepper: 1,
                slider: 50,
                actions: [{
                    name: '自由训练'
                }, {
                    name: '模式训练'
                }, {
                    name: '综合训练'
                }, {
                    name: '功能训练'
                }],
                activeNames: ['1'],
                showAdd: false,
                name: ''
            };
        },
        mounted() {
            const self = this;
        },
        methods: {
            showPopup() {
                this.show = true;
            },
            onSelect(item) {
                // 默认情况下点击选项时不会自动收起
                // 可以通过 close-on-click-action 属性开启自动收起
                this.show = false;
                this.value2 = item.name;
            },
            add(name) {
                const self = this;
                self.showAdd = true;
                console.log(name)
                // self.$dialog.confirm({
                //         message: '弹窗内容',
                //     })
                //     .then(() => {
                //         // on confirm
                //     })
                //     .catch(() => {
                //         // on cancel
                //     });
            },
            del(name) {
                const self = this;
                console.log(name)
                self.$dialog.confirm({
                        message: '确定要删除' + name + '吗？',
                    })
                    .then(() => {
                        // on confirm
                    })
                    .catch(() => {
                        // on cancel
                    });
            }
        },
        created() {
            this.$store.commit("headTitle", "设置");
        }
    };
</script>
<style lang="scss">
    .setUp_wrap {
        padding: 50px;

        .van-tabs--line .van-tabs__wrap {
            height: 54px;
        }

        .van-tab {
            font-size: 18px;
        }

        .van-tab__pane {
            padding: 20px 0;
        }

        .van-cell-group {
            background-color: #262d3a;
        }

        .van-cell {
            background-color: #262d3a;
            color: #fff;
            font-size: 18px;
            line-height: 36px;
        }

        .van-hairline--top-bottom::after {
            border-width: 0;
        }

        .van-field__label,
        .van-field__control {
            color: #fff;
        }

        .van-cell__right-icon {
            line-height: 36px;
        }

        .van-field__control--custom {
            min-height: 36px;
        }

        .custom-button {
            width: 32px;
            color: #fff;
            font-size: 14px;
            line-height: 32px;
            text-align: center;
            background-color: #ffa000;
            border-radius: 100px;
        }

        .van-collapse-item__content {
            background-color: #1a2332;
        }

        .van-button--plain {
            background-color: transparent;
        }

        .van-badge {
            color: #1989fa;
            border: 1px solid #1989fa;
        }

        .van-badge__wrapper {
            margin: 10px 15px 10px 0;
        }

        .wrapper {
            display: flex;
            align-items: center;
            justify-content: center;
            height: 100%;
        }

        .block {
            width: 50%;
            // background: #1a2332;
            background: #fff;
            padding: 30px 20px 20px;
            border-radius: 8px;

            .van-cell-group,
            .van-cell {
                background-color: #fff;
                color: #323233;
            }

            .van-field__label,
            .van-field__control {
                color: #646566;
            }
        }
    }
</style>