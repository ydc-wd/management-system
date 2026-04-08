<template>
  <div class="dashboard-container">
    <!-- 统计卡片 -->
    <el-row :gutter="20">
      <el-col :xs="24" :sm="12" :lg="6">
        <div class="card-panel">
          <div class="card-panel-icon-wrapper icon-people">
            <i class="el-icon-user card-panel-icon" />
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text">总用户数</div>
            <div class="card-panel-num">12,580</div>
          </div>
        </div>
      </el-col>
      <el-col :xs="24" :sm="12" :lg="6">
        <div class="card-panel">
          <div class="card-panel-icon-wrapper icon-message">
            <i class="el-icon-shopping-cart-full card-panel-icon" />
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text">今日订单</div>
            <div class="card-panel-num">1,248</div>
          </div>
        </div>
      </el-col>
      <el-col :xs="24" :sm="12" :lg="6">
        <div class="card-panel">
          <div class="card-panel-icon-wrapper icon-money">
            <i class="el-icon-coin card-panel-icon" />
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text">今日销售额</div>
            <div class="card-panel-num">¥89,450</div>
          </div>
        </div>
      </el-col>
      <el-col :xs="24" :sm="12" :lg="6">
        <div class="card-panel">
          <div class="card-panel-icon-wrapper icon-shopping">
            <i class="el-icon-goods card-panel-icon" />
          </div>
          <div class="card-panel-description">
            <div class="card-panel-text">商品总数</div>
            <div class="card-panel-num">3,680</div>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 图表区域 -->
    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :xs="24" :lg="16">
        <el-card class="chart-card">
          <div slot="header">
            <span>销售趋势</span>
          </div>
          <div ref="salesChart" class="chart-container" />
        </el-card>
      </el-col>
      <el-col :xs="24" :lg="8">
        <el-card class="chart-card">
          <div slot="header">
            <span>品类销售占比</span>
          </div>
          <div ref="categoryChart" class="chart-container" />
        </el-card>
      </el-col>
    </el-row>

    <!-- 待办事项和最新订单 -->
    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :xs="24" :lg="12">
        <el-card>
          <div slot="header">
            <span>待办事项</span>
            <el-button style="float: right; padding: 3px 0" type="text" @click="handleTodoMore">查看更多</el-button>
          </div>
          <el-table :data="todoList" style="width: 100%">
            <el-table-column prop="type" label="类型" width="80">
              <template slot-scope="scope">
                <el-tag :type="scope.row.type === 'urgent' ? 'danger' : 'warning'" size="small">
                  {{ scope.row.type === 'urgent' ? '紧急' : '普通' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="content" label="内容" />
            <el-table-column prop="time" label="时间" width="100" />
          </el-table>
        </el-card>
      </el-col>
      <el-col :xs="24" :lg="12">
        <el-card>
          <div slot="header">
            <span>最新订单</span>
            <el-button style="float: right; padding: 3px 0" type="text" @click="$router.push('/orders/list')">查看更多</el-button>
          </div>
          <el-table :data="latestOrders" style="width: 100%">
            <el-table-column prop="orderNo" label="订单号" width="120" />
            <el-table-column prop="customer" label="客户" />
            <el-table-column prop="amount" label="金额" width="80">
              <template slot-scope="scope">
                ¥{{ scope.row.amount }}
              </template>
            </el-table-column>
            <el-table-column prop="status" label="状态" width="80">
              <template slot-scope="scope">
                <el-tag :type="getStatusType(scope.row.status)" size="small">
                  {{ getStatusText(scope.row.status) }}
                </el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
  name: 'Dashboard',
  data() {
    return {
      todoList: [
        { type: 'urgent', content: '待发货订单 15 笔', time: '10分钟前' },
        { type: 'normal', content: '待审核退款申请 3 笔', time: '30分钟前' },
        { type: 'normal', content: '库存预警商品 8 件', time: '1小时前' },
        { type: 'urgent', content: '客户投诉待处理 2 件', time: '2小时前' },
        { type: 'normal', content: '待回复评价 12 条', time: '3小时前' }
      ],
      latestOrders: [
        { orderNo: 'ORD2024001', customer: '张三', amount: 299.00, status: 'pending' },
        { orderNo: 'ORD2024002', customer: '李四', amount: 1599.00, status: 'paid' },
        { orderNo: 'ORD2024003', customer: '王五', amount: 89.50, status: 'shipped' },
        { orderNo: 'ORD2024004', customer: '赵六', amount: 569.00, status: 'delivered' },
        { orderNo: 'ORD2024005', customer: '钱七', amount: 1299.00, status: 'paid' }
      ]
    };
  },
  mounted() {
    this.initSalesChart();
    this.initCategoryChart();
  },
  methods: {
    getStatusType(status) {
      const types = {
        pending: 'warning',
        paid: 'primary',
        shipped: 'success',
        delivered: 'success',
        cancelled: 'danger'
      };
      return types[status] || 'info';
    },
    getStatusText(status) {
      const texts = {
        pending: '待付款',
        paid: '已付款',
        shipped: '已发货',
        delivered: '已签收',
        cancelled: '已取消'
      };
      return texts[status] || status;
    },
    initSalesChart() {
      const chart = this.$echarts.init(this.$refs.salesChart);
      const option = {
        tooltip: {
          trigger: 'axis',
          axisPointer: { type: 'cross' }
        },
        legend: {
          data: ['销售额', '订单数']
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
        },
        yAxis: [
          {
            type: 'value',
            name: '销售额',
            axisLabel: { formatter: '¥{value}' }
          },
          {
            type: 'value',
            name: '订单数',
            minInterval: 1
          }
        ],
        series: [
          {
            name: '销售额',
            type: 'line',
            smooth: true,
            areaStyle: {
              color: new this.$echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: 'rgba(64, 158, 255, 0.3)' },
                { offset: 1, color: 'rgba(64, 158, 255, 0.05)' }
              ])
            },
            data: [82000, 93200, 90100, 93400, 129000, 133000, 132000],
            itemStyle: { color: '#409EFF' }
          },
          {
            name: '订单数',
            type: 'line',
            yAxisIndex: 1,
            smooth: true,
            data: [120, 132, 101, 134, 290, 330, 310],
            itemStyle: { color: '#67C23A' }
          }
        ]
      };
      chart.setOption(option);
      window.addEventListener('resize', () => chart.resize());
    },
    initCategoryChart() {
      const chart = this.$echarts.init(this.$refs.categoryChart);
      const option = {
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b}: {c} ({d}%)'
        },
        legend: {
          orient: 'vertical',
          left: 'left',
          top: 'center'
        },
        series: [
          {
            name: '销售占比',
            type: 'pie',
            radius: ['40%', '70%'],
            avoidLabelOverlap: false,
            itemStyle: {
              borderRadius: 10,
              borderColor: '#fff',
              borderWidth: 2
            },
            label: {
              show: false,
              position: 'center'
            },
            emphasis: {
              label: {
                show: true,
                fontSize: 20,
                fontWeight: 'bold'
              }
            },
            labelLine: {
              show: false
            },
            data: [
              { value: 1048, name: '数码电子' },
              { value: 735, name: '服装鞋包' },
              { value: 580, name: '家居日用' },
              { value: 484, name: '美妆护肤' },
              { value: 300, name: '食品饮料' }
            ]
          }
        ]
      };
      chart.setOption(option);
      window.addEventListener('resize', () => chart.resize());
    },
    handleTodoMore() {
      this.$message.info('待办事项功能开发中...');
    }
  }
};
</script>

<style lang="scss" scoped>
.dashboard-container {
  padding: 20px;

  .card-panel {
    height: 108px;
    cursor: pointer;
    font-size: 12px;
    position: relative;
    overflow: hidden;
    color: #666;
    background: #fff;
    box-shadow: 4px 4px 40px rgba(0, 0, 0, .05);
    border-color: rgba(0, 0, 0, .05);
    border-radius: 4px;
    display: flex;
    align-items: center;
    padding: 0 20px;

    &:hover {
      .card-panel-icon-wrapper {
        color: #fff;
      }

      .icon-people {
        background: #40c9c6;
      }

      .icon-message {
        background: #36a3f7;
      }

      .icon-money {
        background: #f4516c;
      }

      .icon-shopping {
        background: #34bfa3;
      }
    }

    .card-panel-icon-wrapper {
      width: 60px;
      height: 60px;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.38s ease-out;
      margin-right: 15px;

      i {
        font-size: 30px;
      }

      &.icon-people {
        color: #40c9c6;
      }

      &.icon-message {
        color: #36a3f7;
      }

      &.icon-money {
        color: #f4516c;
      }

      &.icon-shopping {
        color: #34bfa3;
      }
    }

    .card-panel-description {
      font-weight: bold;
      margin: 26px;
      margin-left: 0;

      .card-panel-text {
        line-height: 18px;
        color: rgba(0, 0, 0, 0.45);
        font-size: 16px;
        margin-bottom: 12px;
      }

      .card-panel-num {
        font-size: 20px;
      }
    }
  }

  .chart-card {
    margin-bottom: 20px;

    .chart-container {
      width: 100%;
      height: 350px;
    }
  }
}
</style>
