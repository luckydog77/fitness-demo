<template>
  <div class="bgColor uCenter">
    <!-- <div class="uCenter_hdbg">
      <div class="photo">
        <van-image round fit="cover" width="70" height="70" src="/images/userPhoto.jpg" />
      </div>
      <div class="name">{{name}}</div>
    </div> -->
    <!-- 菜单列表 -->
    <van-cell-group>
      <van-cell title="帮助与反馈" is-link />
      <van-cell title="版本更新" value="当前1.0版，已最新" />
      <van-cell title="退出登录" is-link @click="show=true" />
    </van-cell-group>
    <!--/菜单列表 -->
    <van-action-sheet v-model="show" :actions="actions" :round="false" cancel-text="取消" description="确定要退出登录吗？"
      @select="handleLogout" />
  </div>
</template>

<script>
  export default {
    data() {
      return {
        name: '',
        show: false,
        actions: [{
          name: "确定"
        }]
      };
    },
    mounted() {},
    created() {
      this.name = sessionStorage.getItem("sxyq_name");
      this.$store.commit("headTitle", "个人中心");
      this.$store.commit("tabbarActive", 1);
    },
    methods: {
      handleLogout(action, index) {
        let self = this;
        self.show = false;
        self.$axios.post("/service/logout").then(res => {
          if (res.data.status !== "success") return self.$notify(res.data.res);
          sessionStorage.removeItem("sxyq_name");
          self.$router.replace("/login");
        });
      }
    }
  };
</script>
<style lang="scss" scoped>
  .uCenter {
    &_hdbg {
      height: 200px;
      background: url(/images/uCenterBg.png) no-repeat center;
      //   background: #2196f3;
      background-size: cover;
      z-index: 1;
      position: relative;

      &::before {
        content: "";
        display: block;
        position: absolute;
        z-index: -1;
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
        background: #1989fa;
        // background: -moz-linear-gradient(top, #2196f3 0%, #a0ebff 100%);
        // background: -webkit-linear-gradient(top, #2196f3 0%, #a0ebff 100%);
        // background: linear-gradient(to bottom, #2196f3 0%, #a0ebff 100%);
        opacity: 0.8;
      }
    }

    .photo {
      width: 100px;
      text-align: center;
      margin: 0px auto;
      padding-top: 40px;
    }

    .name {
      text-align: center;
      color: #fff;
      margin-top: 15px;
      font-size: 14px;
      text-shadow: 1px 1px 3px #000;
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

    .van-cell__left-icon {
      color: #2196f3;
    }
  }
</style>