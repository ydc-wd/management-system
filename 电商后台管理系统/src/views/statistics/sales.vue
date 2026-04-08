<template>
  <div class="app-container">
    <el-row :gutter="20">
      <el-col :span="8">
        <el-card>
          <div slot="header">销售统计</div>
          <div class="stat-list">
            <div class="stat-row">
              <span class="label">今日销售额</span>
              <span class="value">¥89,450</span>
            </div>
            <div class="stat-row">
              <span class="label">本周销售额</span>
              <span class="value">¥586,750</span>
            </div>
            <div class="stat-row">
              <span class="label">本月销售额</span>
              <span class="value">¥2,458,900</span>
            </div>
            <div class="stat-row">
              <span class="label">本季销售额</span>
              <span class="value">¥7,125,600</span>
            </div>
            <div class="stat-row">
              <span class="label">年度销售额</span>
              <span class="value">¥28,569,800</span>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="16">
        <el-card>
          <div slot="header">月度销售趋势</div>
          <div ref="monthChart" class="chart-container" />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="12">
        <el-card>
          <div slot="header">品类销售排行</div>
          <div ref="categoryChart" class="chart-container" />
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card>
          <div slot="header">支付方式占比</div>
          <div ref="payChart" class="chart-container" />
        </el-card>
      </el-col>
    </el-row>

    <el-card style="margin-top: 20px;">
      <div slot="header">销售明细报表</div>
      <el-form :inline="true" :model="queryForm">
        <el-form-item label="时间范围：">
          <el-date-picker
            v-model="queryForm.dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="yyyy-MM-dd"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleQuery">查询</el-button>
          <el-button @click="handleExport">导出报表</el-button>
        </el-form-item>
      </el-form>
      <el-table :data="salesList" border stripe>
        <el-table-column prop="date" label="日期" />
        <el-table-column prop="orderCount" label="订单数" align="center" />
        <el-table-column prop="productCount" label="商品数" align="center" />
        <el-table-column prop="userCount" label="用户数" align="center" />
        <el-table-column prop="amount" label="销售额" align="right">
          <template slot-scope="scope">¥{{ scope.row.amount }}</template>
        </el-table-column>
        <el-table-column prop="avgAmount" label="客单价" align="right">
          <template slot-scope="scope">¥{{ scope.row.avgAmount }}</template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'SalesStats',
  data() {
    return {
      queryForm: {
        dateRange: []
      },
      salesList: [
        { date: '2024-01-15', orderCount: 248, productCount: 512, userCount: 198, amount: '89,450', avgAmount: '360' },
        { date: '2024-01-14', orderCount: 225, productCount: 468, userCount: 185, amount: '82,350', avgAmount: '366' },
        { date: '2024-01-13', orderCount: 198, productCount: 420, userCount: 165, amount: '76,800', avgAmount: '388' },
        { date: '2024-01-12', orderCount: 235, productCount: 495, userCount: 190, amount: '85,200', avgAmount: '363' },
        { date: '2024-01-11', orderCount: 210, productCount: 445, userCount: 175, amount: '78,950', avgAmount: '376' }
      ]
    };
  },
  mounted() {
    this.initCharts();
  },
  methods: {
    initCharts() {
      this.initMonthChart();
      this.initCategoryChart();
      this.initPayChart();
    },
    initMonthChart() {
      const chart = this.$echarts.init(this.$refs.monthChart);
      const option = {
        tooltip: {
          trigger: 'axis'
        },
        xAxis: {
          type: 'category',
          data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
        },
        yAxis: {
          type: 'value',
          name: '销售额（万元）'
        },
        series: [{
          data: [210, 195, 245, 268, 285, 320, 298, 315, 289, 340, 380, 245],
          type: 'bar',
          itemStyle: { color: '#409EFF' }
        }]
      };
      chart.setOption(option);
      window.addEventListener('resize', () => chart.resize());
    },
    initCategoryChart() {
      const chart = this.$echarts.init(this.$refs.categoryChart);
      const option = {
        tooltip: {
          trigger: 'axis',
          axisPointer: { type: 'shadow' }
        },
        xAxis: {
          type: 'category',
          data: ['手机', '电脑', '耳机', '鞋靴', '家电', '平板', '手表', '配件']
        },
        yAxis: {
          type: 'value',
          name: '销售额（万元）'
        },
        series: [{
          data: [850, 620, 380, 290, 450, 180, 120, 95],
          type: 'bar',
          itemStyle: { color: '#67C23A' }
        }]
      };
      chart.setOption(option);
      window.addEventListener('resize', () => chart.resize());
    },
    initPayChart() {
      const chart = this.$echarts.init(this.$refs.payChart);
      const option = {
        tooltip: {
          trigger: 'item'
        },
        legend: {
          orient: 'vertical',
          left: 'left'
        },
        series: [{
          type: 'pie',
          radius: '60%',
          data: [
            { value: 45, name: '支付宝', itemStyle: { color: '#1677FF' } },
            { value: 35, name: '微信支付', itemStyle: { color: '#07C160' } },
            { value: 15, name: '银行卡', itemStyle: { color: '#F5A623' } },
            { value: 5, name: '其他', itemStyle: { color: '#909399' } }
          ]
        }]
      };
      chart.setOption(option);
      window.addEventListener('resize', () => chart.resize());
    },
    handleQuery() {
      this.$message.success('查询成功');
    },
    handleExport() {
      this.$message.success('报表导出成功');
    }
  }
};
</script>

<style lang="scss" scoped>
.stat-list {
  .stat-row {
    display: flex;
    justify-content: space-between;
    padding: 15px 0;
    border-bottom: 1px solid #ebeef5;
    
    &:last-child {
      border-bottom: none;
    }
    
    .label {
      color: #606266;
    }
    
    .value {
      font-weight: bold;
      font-size: 18px;
      color: #F56C6C;
    }
  }
}

.chart-container {
  width: 100%;
  height: 300px;
}
</style>
