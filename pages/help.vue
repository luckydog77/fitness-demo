<template>
  <div class="help">
    <div class="rowTitle">页面说明</div>
    <van-collapse v-model="activeNames" accordion>
      <van-collapse-item title="工单列表页面功能" name="1">
        工单列表页面用于显示员工名下工单，按工单状态分为全部、进行中、已完成，点击结单跳转页面进行结单操作；下拉可刷新数据。
      </van-collapse-item>
      <van-collapse-item title="任务结单页面功能" name="2">
        任务结单页面用于显示工单详情，并上传维修耗材及维修前后照片进行结单操作。
      </van-collapse-item>
    </van-collapse>
    <div class="rowTitle">常见问题</div>
    <van-collapse v-model="activeNames" accordion>
      <van-collapse-item title="如何修改密码？" name="3">为了您的账号安全，暂不支持自主修改密码功能。如有需要，请联系管理员操作。</van-collapse-item>
      <van-collapse-item title="有问题如何快速联系客服？" name="4">
        <p>山西三凡信息工程有限公司</p>
        <p>电话：0351-7136665 18635590568</p>
        <p>传真：0351-7136665</p>
      </van-collapse-item>
    </van-collapse>
    <div class="rowTitle">调查评价</div>
    <van-cell title="满意度">
      <template slot="default">
        <van-rate v-model="value" @change="onChange" color="#ffd21e" class="xing" />
      </template>
    </van-cell>
  </div>
</template>

<script>
  export default {
    data() {
      return {
        activeNames: "",
        value: 0
      };
    },
    mounted() {},
    methods: {
      onChange(value) {
        this.$toast("感谢您的评价！");
      }
    },
    created() {
      this.$store.commit("headTitle", "帮助与反馈");
    }
  };
</script>
<style scoped>

</style>