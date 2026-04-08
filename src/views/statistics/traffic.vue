<template>
  <div class="app-container">
    <el-row :gutter="20">
      <el-col :span="8">
        <el-card>
          <div slot="header">流量统计</div>
          <div class="stat-list">
            <div class="stat-row">
              <span class="label">今日PV</span>
              <span class="value">12,580</span>
            </div>
            <div class="stat-row">
              <span class="label">今日UV</span>
              <span class="value">8,350</span>
            </div>
            <div class="stat-row">
              <span class="label">今日IP数</span>
              <span class="value">6,200</span>
            </div>
            <div class="stat-row">
              <span class="label">跳出率</span>
              <span class="value">35.6%</span>
            </div>
            <div class="stat-row">
              <span class="label">平均停留时间</span>
              <span class="value">4分32秒</span>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="16">
        <el-card>
          <div slot="header">近7天流量趋势</div>
          <div ref="trendChart" class="chart-container" />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="12">
        <el-card>
          <div slot="header">访问来源TOP10</div>
          <el-table :data="sourceList" stripe size="small">
            <el-table-column type="index" label="排名" width="60" />
            <el-table-column prop="source" label="来源" />
            <el-table-column prop="uv" label="访客数" width="100" />
            <el-table-column prop="pv" label="浏览量" width="100" />
            <el-table-column prop="percent" label="占比" width="100">
              <template slot-scope="scope">{{ scope.row.percent }}%</template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card>
          <div slot="header">受访页面TOP10</div>
          <el-table :data="pageList" stripe size="small">
            <el-table-column type="index" label="排名" width="60" />
            <el-table-column prop="page" label="页面" />
            <el-table-column prop="uv" label="访客数" width="100" />
            <el-table-column prop="pv" label="浏览量" width="100" />
            <el-table-column prop="avgTime" label="平均停留" width="100" />
          </el-table>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="12">
        <el-card>
          <div slot="header">设备分布</div>
          <div ref="deviceChart" class="chart-container" />
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card>
          <div slot="header">地域分布TOP10</div>
          <div ref="regionChart" class="chart-container" />
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
  name: 'TrafficStats',
  data() {
    return {
      sourceList: [
        { source: '搜索引擎-百度', uv: 3250, pv: 6850, percent: 38.9 },
        { source: '直接访问', uv: 2100, pv: 4250, percent: 25.1 },
        { source: '外部链接', uv: 1280, pv: 2650, percent: 15.3 },
        { source: '搜索引擎-谷歌', uv: 850, pv: 1820, percent: 10.2 },
        { source: '社交媒体-微信', uv: 620, pv: 1350, percent: 7.4 },
        { source: '社交媒体-微博', uv: 180, pv: 420, percent: 2.2 },
        { source: '搜索引擎-360', uv: 120, pv: 280, percent: 1.4 },
        { source: '邮件营销', uv: 85, pv: 195, percent: 1.0 },
        { source: '广告投放', uv: 65, pv: 155, percent: 0.8 },
        { source: '其他', uv: 45, pv: 108, percent: 0.5 }
      ],
      pageList: [
        { page: '首页', uv: 6850, pv: 12580, avgTime: '2:35' },
        { page: '商品详情页', uv: 4250, pv: 8960, avgTime: '3:48' },
        { page: '购物车', uv: 2850, pv: 5250, avgTime: '1:25' },
        { page: '订单确认页', uv: 1950, pv: 3680, avgTime: '1:52' },
        { page: '商品列表页', uv: 1650, pv: 3120, avgTime: '2:18' },
        { page: '个人中心', uv: 1250, pv: 2450, avgTime: '2:05' },
        { page: '我的订单', uv: 980, pv: 1850, avgTime: '1:48' },
        { page: '优惠券', uv: 850, pv: 1620, avgTime: '1:12' },
        { page: '搜索页', uv: 720, pv: 1450, avgTime: '1:35' },
        { page: '帮助中心', uv: 450, pv: 980, avgTime: '3:15' }
      ]
    };
  },
  mounted() {
    this.initCharts();
  },
  methods: {
    initCharts() {
      this.initTrendChart();
      this.initDeviceChart();
      this.initRegionChart();
    },
    initTrendChart() {
      const chart = this.$echarts.init(this.$refs.trendChart);
      const option = {
        tooltip: {
          trigger: 'axis'
        },
        legend: {
          data: ['PV', 'UV']
        },
        xAxis: {
          type: 'category',
          data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
        },
        yAxis: {
          type: 'value'
        },
        series: [
          {
            name: 'PV',
            type: 'line',
            data: [11200, 10800, 11500, 12500, 13200, 14500, 12580],
            smooth: true,
            itemStyle: { color: '#409EFF' }
          },
          {
            name: 'UV',
            type: 'line',
            data: [7200, 6800, 7500, 8200, 8900, 9800, 8350],
            smooth: true,
            itemStyle: { color: '#67C23A' }
          }
        ]
      };
      chart.setOption(option);
      window.addEventListener('resize', () => chart.resize());
    },
    initDeviceChart() {
      const chart = this.$echarts.init(this.$refs.deviceChart);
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
            { value: 55, name: '移动端', itemStyle: { color: '#67C23A' } },
            { value: 38, name: '桌面端', itemStyle: { color: '#409EFF' } },
            { value: 7, name: '平板', itemStyle: { color: '#E6A23C' } }
          ]
        }]
      };
      chart.setOption(option);
      window.addEventListener('resize', () => chart.resize());
    },
    initRegionChart() {
      const chart = this.$echarts.init(this.$refs.regionChart);
      const option = {
        tooltip: {
          trigger: 'axis',
          axisPointer: { type: 'shadow' }
        },
        xAxis: {
          type: 'category',
          data: ['广东', '北京', '上海', '浙江', '江苏', '四川', '山东', '湖北', '福建', '湖南']
        },
        yAxis: {
          type: 'value'
        },
        series: [{
          data: [1850, 1420, 1280, 1150, 980, 820, 750, 680, 620, 580],
          type: 'bar',
          itemStyle: { color: '#409EFF' }
        }]
      };
      chart.setOption(option);
      window.addEventListener('resize', () => chart.resize());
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
      color: #409EFF;
    }
  }
}

.chart-container {
  width: 100%;
  height: 350px;
}
</style>
