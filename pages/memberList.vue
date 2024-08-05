<template>
    <!-- 会员列表 -->
    <div class="bgColor list_wrap">
        <!-- <van-field v-model="userNum" center clearable label="用户编号" label-align="center" type="number"
            placeholder="请输入用户编号">
            <template #button>
                <van-button size="small" type="info" @click="inquireData">查 询</van-button>
            </template>
        </van-field>
        <van-field label="水表表井" label-align="center" v-model="sbNum" @blur="sbNumEnter" /> -->
        <div class="hasInfo">
            <div class="sanfan_table">
                <table class="table2" ref="mytab">
                    <tr>
                        <th>用户编号</th>
                        <th>用户姓名</th>
                        <th>训练排名</th>
                        <th>训练时长</th>
                    </tr>
                    <tr v-for="(item,index) in tableData" :key="index">
                        <td>{{item.code}}
                        </td>
                        <td>{{item.name}}</td>
                        <td>
                            {{item.num}}
                        </td>
                        <td>
                            {{item.time}}
                        </td>
                    </tr>
                </table>
            </div>
            <div class="van-list__finished-text">没有更多了</div>
        </div>
        <!-- <div class="noInfo" v-else></div> -->
    </div>
</template>

<script>
    export default {
        data() {
            return {
                userNum: '',
                sbNum: '',
                tableData: [{
                    code: '1',
                    name: '2',
                    num: '3',
                    time: '4'
                }, {
                    code: '1',
                    name: '2',
                    num: '3',
                    time: '4'
                }, {
                    code: '1',
                    name: '2',
                    num: '3',
                    time: '4'
                }, {
                    code: '1',
                    name: '2',
                    num: '3',
                    time: '4'
                }, {
                    code: '1',
                    name: '2',
                    num: '3',
                    time: '4'
                }],
            };
        },
        mounted() {
            const self = this;
        },
        methods: {},
        created() {
            this.$store.commit("headTitle", "会员列表");
        }
    };
</script>
<style lang="scss">
    .list_wrap {
        padding: 30px 50px;
    }
</style>