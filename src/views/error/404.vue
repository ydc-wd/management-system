<template>
  <div class="app-container">
    <el-card>
      <div class="error-page">
        <div class="error-code">404</div>
        <div class="error-desc">抱歉，您访问的页面不存在</div>
        <div class="error-handle">
          <el-button type="primary" size="large" @click="goBack">返回上一页</el-button>
          <el-button type="default" size="large" @click="goHome">返回首页</el-button>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'Error404',
  methods: {
    goBack() {
      this.$router.back();
    },
    goHome() {
      this.$router.push('/');
    }
  }
};
</script>

<style lang="scss" scoped>
.error-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100px 0;
  
  .error-code {
    font-size: 150px;
    font-weight: bold;
    color: #409EFF;
    line-height: 1;
    margin-bottom: 20px;
  }
  
  .error-desc {
    font-size: 24px;
    color: #606266;
    margin-bottom: 30px;
  }
  
  .error-handle {
    .el-button {
      margin: 0 10px;
    }
  }
}
</style>
