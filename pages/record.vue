<template>
    <!-- 记录 -->
    <div class="bgColor" style="position: relative;">

      <chart class="box_chart" :options="option" ref="realTimeChartRef1" :autoresize="true"></chart>
    </div>
</template>

<script>
    export default {
        data() {
            return {
                option: {}
            };
        },
        mounted() {
            const self = this;
        },
        methods: {},
        created() {
            this.$store.commit("headTitle", "训练记录");
        }
    };
</script>
<style lang="scss">
</style>