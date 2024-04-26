<template>
  <div class="sanfan hasTopBar">
    <van-nav-bar fixed left-arrow @click-left="onClickLeft" :title="HeaderTitle" />
    <nuxt style="height: calc(100vh - 46px);overflow: auto;" />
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
    methods: {
      onClickLeft() {
        this.$router.go(-1);
      }
    }
  };
</script>