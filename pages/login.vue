<template>
  <div class="login">
    <div class="login_logo">
      <!-- <img src="images/logo.png" alt="logo"> -->
      <span class="txt">运动健身系统</span>
    </div>
    <div class="login_box">
      <van-form @submit="onSubmit" class="login_form">
        <!-- <div class="hd">登录</div> -->
        <div class="errorInfo">
          {{info}}
        </div>
        <div class="bd ">
          <van-field icon-prefix="iconfont" left-icon="user" v-model="formLogin.userName" name="userName" label=""
            placeholder="请输入用户名" />
          <van-field icon-prefix="iconfont" left-icon="pwd" v-model="formLogin.passWord" type="password" name="passWord"
            label="" placeholder="请输入密码" />
          <van-field name="checkbox" label="" class="noBg">
            <template #input>
              <van-checkbox v-model="checkbox" shape="square">记住账号密码</van-checkbox>
            </template>
          </van-field>
        </div>
        <div class="ft" style="margin-top: 0px;">
          <van-button color="#2c81ff" round block native-type="submit" class="themeBtn">登 录</van-button>
        </div>
      </van-form>
    </div>
    <div class="copyright">
      Copyright &copy;运动健身系统
    </div>
  </div>
</template>

<script>
  export default {
    layout: 'login',
    data() {
      return {
        formLogin: {
          userName: "", //
          passWord: "", //
        },
        checkbox: true,
        info: "",
        hasCook: false
      };
    },
    created() {},
    mounted() {
      var self = this;
      this.formLogin.userName = this.getCookie("userName");
      this.formLogin.passWord = this.getCookie("passWord");
      self.hasCook = false;
      // if (this.formLogin.userName && this.formLogin.passWord) {
      //   self.hasCook = true
      //   self.$toast.loading({
      //     message: '自动登录中...',
      //     forbidClick: true,
      //     duration: 1000 * 2
      //   });
      //   setTimeout(function () {
      //     self.onSubmit()
      //   }, 1000 * 2)
      // }
    },
    methods: {
      onSubmit() {
        let self = this;
        self.info = ""; //清空上次提示信息
        if (self.formLogin.userName === "") {
          self.info = "请输入账号！";
        } else if (self.formLogin.passWord === "") {
          self.info = "请输入密码！";
        } else if (self.formLogin.userName !== "" && self.formLogin.passWord !== "") {
          const param = {
            userName: self.formLogin.userName,
            passWord: self.formLogin.passWord
          };
          self.$axios.post("/service/login", param).then(res => {
            if (res.data.status !== "success") {
              self.info = res.data.res
              self.formLogin.passWord = ""
              self.hasCook = false
              return false
            };
            if (self.checkbox) {
              //先设他7天的cookie
              self.addCookie("userName", self.formLogin.userName, 168);
              self.addCookie("passWord", self.formLogin.passWord, 168);
            } else {
              //清除cookie
            }
            sessionStorage.setItem("name", res.data.name);
            sessionStorage.setItem("userName", self.formLogin.userName);
            sessionStorage.setItem("uid", res.data.suid);
            self.$router.replace("/");
          });
        }
      },
      goUrl(url) {
        this.$router.push(url);
      },
      //写Cookie
      addCookie(objName, objValue, objHours) {
        var str = objName + "=" + escape(objValue); //编码
        if (objHours > 0) { //为0时不设定过期时间，浏览器关闭时cookie自动消失
          var date = new Date();
          var ms = objHours * 3600 * 1000;
          date.setTime(date.getTime() + ms);
          str += "; expires=" + date.toGMTString();
        }
        document.cookie = str;
      }, //读Cookie
      getCookie(objName) { //获取指定名称的cookie的值
        var arrStr = document.cookie.split("; ");
        for (var i = 0; i < arrStr.length; i++) {
          var temp = arrStr[i].split("=");
          if (temp[0] == objName) return unescape(temp[1]); //解码
        }
        return "";
      },
      delCookie(name) {
        document.cookie = name + "=" + "" + ";expires=" + "-1";
      }
    }
  }
</script>

<style lang="scss">
  .login {
    // height: 100vh;
    top: 0;
    bottom: 0;
    width: 100%;
    overflow: hidden;
    background: #fff url("/images/bg2.jpg") no-repeat center;
    background-size: cover;
    z-index: 1;
    position: absolute;

    &_logo {
      color: #fff;
      font-weight: 600;
      font-size: 28px;
      text-align: center;
      position: absolute;
      top: 15%;
      width: 100%;
      text-align: center;
      padding: 10px 10px;
      text-shadow: 0px 3px 8px #6d6d6d;
      letter-spacing: 1px;

      img {
        vertical-align: bottom;
        height: 100px;
      }

      .txt {
        display: block;
        margin-top: 20px;
      }

    }

    &_box {
      position: absolute;
      top: 36%;
      width: 100%;
      margin-left: 0%;
    }

    &_form {
      background: rgba($color: #fff, $alpha: 0.5);
      width: 80%;
      margin: 0px auto;
      padding: 20px;
      border-radius: 5px;
      box-shadow: 0 0 10px #a0a0a0;

      .errorInfo {
        font-size: 14px;
        color: #ee0a24;
        margin-bottom: 20px;
        text-align: center;
      }

      .bd {
        .van-cell {
          margin-bottom: 20px;
          border-radius: 2px;
        }

        .noBg {
          background: transparent;
          padding: 0;
          font-size: 13px;

          .van-checkbox__label {
            color: #666;
          }
        }
      }

      .van-cell {
        color: #666;
      }

      .van-field__left-icon {
        margin-right: 10px;
      }

      .van-field__control {
        color: #666 !important;
      }
    }

    .copyright {
      color: rgba($color: #ffffff, $alpha: 0.5);
      text-align: center;
      font-size: 12px;
      position: absolute;
      bottom: 40px;
      width: 100%;
      text-shadow: 0 0 5px rgba($color: #000000, $alpha: 0.2);
      visibility: hidden;
    }
  }
</style>