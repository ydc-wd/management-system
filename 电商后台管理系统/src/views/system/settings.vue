<template>
  <div class="app-container">
    <el-card>
      <div slot="header">基础设置</div>
      <el-form ref="form" :model="form" label-width="150px" style="width: 600px;">
        <el-form-item label="网站名称：">
          <el-input v-model="form.siteName" />
        </el-form-item>
        <el-form-item label="网站Logo：">
          <el-input v-model="form.logo" placeholder="请输入Logo图片URL" />
        </el-form-item>
        <el-form-item label="网站描述：">
          <el-input v-model="form.description" type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item label="联系电话：">
          <el-input v-model="form.phone" />
        </el-form-item>
        <el-form-item label="联系邮箱：">
          <el-input v-model="form.email" />
        </el-form-item>
        <el-form-item label="公司地址：">
          <el-input v-model="form.address" />
        </el-form-item>
        <el-form-item label="版权信息：">
          <el-input v-model="form.copyright" />
        </el-form-item>
        <el-form-item label="ICP备案号：">
          <el-input v-model="form.icp" />
        </el-form-item>
        <el-form-item label="客服QQ：">
          <el-input v-model="form.qq" />
        </el-form-item>
        <el-form-item label="客服微信：">
          <el-input v-model="form.wechat" />
        </el-form-item>
        <el-form-item label="关闭注册：">
          <el-switch v-model="form.closeRegister" :active-value="1" :inactive-value="0" />
        </el-form-item>
        <el-form-item label="关闭评论：">
          <el-switch v-model="form.closeComment" :active-value="1" :inactive-value="0" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSave">保存设置</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'Settings',
  data() {
    return {
      form: {
        siteName: '电商后台管理系统',
        logo: '',
        description: '专业的电商管理后台，提供商品、订单、用户、营销等全方位管理功能',
        phone: '400-123-4567',
        email: 'service@example.com',
        address: '北京市朝阳区xxx大厦',
        copyright: 'Copyright 2024 电商管理系统 All Rights Reserved',
        icp: '京ICP备12345678号',
        qq: '123456789',
        wechat: 'example_mall',
        closeRegister: 0,
        closeComment: 0
      }
    };
  },
  methods: {
    handleSave() {
      this.$message.success('设置保存成功');
    },
    handleReset() {
      this.$confirm('确认重置所有设置？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.form = {
          siteName: '电商后台管理系统',
          logo: '',
          description: '专业的电商管理后台，提供商品、订单、用户、营销等全方位管理功能',
          phone: '400-123-4567',
          email: 'service@example.com',
          address: '北京市朝阳区xxx大厦',
          copyright: 'Copyright 2024 电商管理系统 All Rights Reserved',
          icp: '京ICP备12345678号',
          qq: '123456789',
          wechat: 'example_mall',
          closeRegister: 0,
          closeComment: 0
        };
        this.$message.success('重置成功');
      });
    }
  }
};
</script>

<style lang="scss" scoped>
</style>
