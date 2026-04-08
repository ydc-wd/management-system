<template>
  <div class="app-container">
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card class="data-card">
          <div class="card-icon" style="background-color: #409EFF;">
            <i class="el-icon-s-order" />
          </div>
          <div class="card-info">
            <div class="card-title">今日订单数</div>
            <div class="card-value">1,248</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="data-card">
          <div class="card-icon" style="background-color: #67C23A;">
            <i class="el-icon-s-goods" />
          </div>
          <div class="card-info">
            <div class="card-title">今日销售额</div>
            <div class="card-value">¥89,450</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="data-card">
          <div class="card-icon" style="background-color: #E6A23C;">
            <i class="el-icon-s-custom" />
          </div>
          <div class="card-info">
            <div class="card-title">今日新增用户</div>
            <div class="card-value">156</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="data-card">
          <div class="card-icon" style="background-color: #F56C6C;">
            <i class="el-icon-s-flag" />
          </div>
          <div class="card-info">
            <div class="card-title">今日访问PV</div>
            <div class="card-value">12,580</div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="12">
        <el-card>
          <div slot="header">近7天销售趋势</div>
          <div ref="salesChart" class="chart-container" />
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card>
          <div slot="header">近7天用户增长</div>
          <div ref="userChart" class="chart-container" />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="12">
        <el-card>
          <div slot="header">订单来源分布</div>
          <div ref="sourceChart" class="chart-container" />
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card>
          <div slot="header">热销商品TOP10</div>
          <el-table :data="hotProducts" stripe style="width: 100%" size="small">
            <el-table-column type="index" label="排名" width="60" />
            <el-table-column prop="name" label="商品名称" />
            <el-table-column prop="sales" label="销量" width="100" />
            <el-table-column prop="amount" label="销售额" width="120">
              <template slot-scope="scope">¥{{ scope.row.amount }}</template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
  name: 'DataOverview',
  data() {
    return {
      hotProducts: [
        { name: 'iPhone 15 Pro', sales: 1250, amount: '11,248,750' },
        { name: '小米14', sales: 2100, amount: '8,379,000' },
        { name: 'AirPods Pro 2', sales: 3200, amount: '6,396,800' },
        { name: '华为Mate 60 Pro', sales: 1800, amount: '12,598,200' },
        { name: 'Nike Air Force 1', sales: 2800, amount: '2,237,200' },
        { name: 'MacBook Pro 14英寸', sales: 850, amount: '12,749,150' },
        { name: '戴森V15吸尘器', sales: 380, amount: '1,899,620' },
        { name: 'Adidas Ultra Boost', sales: 1200, amount: '1,558,800' },
        { name: '索尼WH-1000XM5', sales: 560, amount: '1,679,440' },
        { name: 'iPad Pro 12.9英寸', sales: 950, amount: '8,549,050' }
      ]
    };
  },
  mounted() {
    this.initCharts();
  },
  methods: {
    initCharts() {
      this.initSalesChart();
      this.initUserChart();
      this.initSourceChart();
    },
    initSalesChart() {
      const chart = this.$echarts.init(this.$refs.salesChart);
      const option = {
        tooltip: {
          trigger: 'axis'
        },
        xAxis: {
          type: 'category',
          data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
        },
        yAxis: {
          type: 'value',
          name: '销售额（元）'
        },
        series: [{
          data: [65000, 72000, 68000, 85000, 92000, 105000, 89450],
          type: 'line',
          smooth: true,
          areaStyle: {
            color: new this.$echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(64, 158, 255, 0.3)' },
              { offset: 1, color: 'rgba(64, 158, 255, 0.05)' }
            ])
          },
          itemStyle: { color: '#409EFF' }
        }]
      };
      chart.setOption(option);
      window.addEventListener('resize', () => chart.resize());
    },
    initUserChart() {
      const chart = this.$echarts.init(this.$refs.userChart);
      const option = {
        tooltip: {
          trigger: 'axis'
        },
        xAxis: {
          type: 'category',
          data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
        },
        yAxis: {
          type: 'value',
          name: '新增用户'
        },
        series: [{
          data: [120, 145, 138, 162, 178, 195, 156],
          type: 'bar',
          itemStyle: { color: '#67C23A' }
        }]
      };
      chart.setOption(option);
      window.addEventListener('resize', () => chart.resize());
    },
    initSourceChart() {
      const chart = this.$echarts.init(this.$refs.sourceChart);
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
          radius: '50%',
          data: [
            { value: 650, name: 'PC端' },
            { value: 480, name: '移动端APP' },
            { value: 320, name: '小程序' },
            { value: 180, name: 'H5页面' }
          ],
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)'
            }
          }
        }]
      };
      chart.setOption(option);
      window.addEventListener('resize', () => chart.resize());
    }
  }
};
</script>

<style lang="scss" scoped>
.data-card {
  .el-card__body {
    display: flex;
    align-items: center;
    padding: 20px;
  }
  
  .card-icon {
    width: 60px;
    height: 60px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 15px;
    
    i {
      font-size: 30px;
      color: white;
    }
  }
  
  .card-info {
    flex: 1;
    
    .card-title {
      color: #909399;
      font-size: 14px;
      margin-bottom: 8px;
    }
    
    .card-value {
      font-size: 24px;
      font-weight: bold;
      color: #303133;
    }
  }
}

.chart-container {
  width: 100%;
  height: 300px;
}
</style>
