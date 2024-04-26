<template>
  <div class="sanfan hasTopBar">
    <van-nav-bar fixed :title="HeaderTitle" />
    <nuxt style="height: calc(100vh - 96px);overflow: auto;" />
    <van-tabbar v-model="$store.state.tabbarActive">
      <van-tabbar-item icon="wap-home-o" to="/">主页</van-tabbar-item>
      <van-tabbar-item icon="user-circle-o" to="/my">个人中心</van-tabbar-item>
    </van-tabbar>
  </div>
</template>
<script>
export default {
  data() {
    return {};
  },
  computed: {
    HeaderTitle() {
      return this.$store.state.headTitle;
    }
  },
  mounted() {},
  created() {},
  methods: {}
};
</script>