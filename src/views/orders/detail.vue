<template>
  <div class="app-container">
    <el-card shadow="never">
      <div slot="header">
        <span>订单详情</span>
        <el-button style="float: right; padding: 3px 0" type="text" @click="$router.back()">返回</el-button>
      </div>

      <!-- 订单信息 -->
      <el-steps :active="getStepActive(order.status)" finish-status="success" align-center style="margin: 40px 0">
        <el-step title="提交订单" :description="order.createTime" />
        <el-step title="支付订单" :description="order.paymentTime" />
        <el-step title="平台发货" :description="order.deliveryTime" />
        <el-step title="确认收货" :description="order.receiveTime" />
        <el-step title="完成评论" :description="order.commentTime" />
      </el-steps>

      <!-- 订单基本信息 -->
      <el-card shadow="never" style="margin-bottom: 20px">
        <div slot="header">
          <span>基本信息</span>
        </div>
        <el-row :gutter="20">
          <el-col :span="6">
            <div class="info-item">
              <span class="label">订单编号：</span>
              <span class="value">{{ order.orderSn }}</span>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="info-item">
              <span class="label">订单状态：</span>
              <span class="value">
                <el-tag :type="getStatusType(order.status)">{{ getStatusText(order.status) }}</el-tag>
              </span>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="info-item">
              <span class="label">用户账号：</span>
              <span class="value">{{ order.memberUsername }}</span>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="info-item">
              <span class="label">订单类型：</span>
              <span class="value">{{ order.orderType | formatOrderType }}</span>
            </div>
          </el-col>
        </el-row>
        <el-row :gutter="20" style="margin-top: 15px">
          <el-col :span="6">
            <div class="info-item">
              <span class="label">支付方式：</span>
              <span class="value">{{ order.payType | formatPayType }}</span>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="info-item">
              <span class="label">订单来源：</span>
              <span class="value">{{ order.sourceType | formatSourceType }}</span>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="info-item">
              <span class="label">配送方式：</span>
              <span class="value">{{ order.deliveryCompany || '未发货' }}</span>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="info-item">
              <span class="label">物流单号：</span>
              <span class="value">{{ order.deliverySn || '-' }}</span>
            </div>
          </el-col>
        </el-row>
      </el-card>

      <!-- 收货人信息 -->
      <el-card shadow="never" style="margin-bottom: 20px">
        <div slot="header">
          <span>收货人信息</span>
        </div>
        <el-row :gutter="20">
          <el-col :span="6">
            <div class="info-item">
              <span class="label">收货人：</span>
              <span class="value">{{ order.receiverName }}</span>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="info-item">
              <span class="label">手机号码：</span>
              <span class="value">{{ order.receiverPhone }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-item">
              <span class="label">收货地址：</span>
              <span class="value">{{ order.receiverProvince }} {{ order.receiverCity }} {{ order.receiverRegion }} {{ order.receiverDetailAddress }}</span>
            </div>
          </el-col>
        </el-row>
      </el-card>

      <!-- 商品信息 -->
      <el-card shadow="never" style="margin-bottom: 20px">
        <div slot="header">
          <span>商品信息</span>
        </div>
        <el-table :data="orderItemList" border style="width: 100%">
          <el-table-column label="商品图片" width="120" align="center">
            <template slot-scope="scope">
              <img :src="scope.row.productPic" style="height: 80px; max-width: 100px;">
            </template>
          </el-table-column>
          <el-table-column label="商品名称" align="center">
            <template slot-scope="scope">
              <p>{{ scope.row.productName }}</p>
              <p style="color: #909399; font-size: 12px;">{{ scope.row.productAttr }}</p>
            </template>
          </el-table-column>
          <el-table-column label="价格" width="120" align="center">
            <template slot-scope="scope">¥{{ scope.row.productPrice }}</template>
          </el-table-column>
          <el-table-column label="数量" width="100" align="center">
            <template slot-scope="scope">{{ scope.row.productQuantity }}</template>
          </el-table-column>
          <el-table-column label="小计" width="120" align="center">
            <template slot-scope="scope">¥{{ scope.row.productPrice * scope.row.productQuantity }}</template>
          </el-table-column>
        </el-table>
        <div style="text-align: right; margin-top: 20px;">
          <div style="margin-bottom: 10px;">
            <span>商品总价：</span>
            <span style="color: #F56C6C; font-weight: bold;">¥{{ order.totalAmount }}</span>
          </div>
          <div style="margin-bottom: 10px;">
            <span>运费：</span>
            <span style="color: #F56C6C; font-weight: bold;">¥{{ order.freightAmount }}</span>
          </div>
          <div style="margin-bottom: 10px;">
            <span>优惠券抵扣：</span>
            <span style="color: #67C23A; font-weight: bold;">-¥{{ order.couponAmount }}</span>
          </div>
          <div style="margin-bottom: 10px;">
            <span>活动优惠：</span>
            <span style="color: #67C23A; font-weight: bold;">-¥{{ order.promotionAmount }}</span>
          </div>
          <div>
            <span>订单总金额：</span>
            <span style="color: #F56C6C; font-size: 20px; font-weight: bold;">¥{{ order.payAmount }}</span>
          </div>
        </div>
      </el-card>

      <!-- 费用信息 -->
      <el-card shadow="never" style="margin-bottom: 20px">
        <div slot="header">
          <span>费用信息</span>
        </div>
        <el-row :gutter="20">
          <el-col :span="6">
            <div class="info-item">
              <span class="label">商品合计：</span>
              <span class="value">¥{{ order.totalAmount }}</span>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="info-item">
              <span class="label">运费：</span>
              <span class="value">¥{{ order.freightAmount }}</span>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="info-item">
              <span class="label">优惠券：</span>
              <span class="value">-¥{{ order.couponAmount }}</span>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="info-item">
              <span class="label">活动优惠：</span>
              <span class="value">-¥{{ order.promotionAmount }}</span>
            </div>
          </el-col>
        </el-row>
        <el-row :gutter="20" style="margin-top: 15px">
          <el-col :span="6">
            <div class="info-item">
              <span class="label">订单总金额：</span>
              <span class="value" style="color: #F56C6C; font-weight: bold; font-size: 16px;">¥{{ order.payAmount }}</span>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="info-item">
              <span class="label">应付金额：</span>
              <span class="value" style="color: #F56C6C; font-weight: bold;">¥{{ order.payAmount }}</span>
            </div>
          </el-col>
        </el-row>
      </el-card>

      <!-- 操作信息 -->
      <el-card shadow="never">
        <div slot="header">
          <span>操作信息</span>
        </div>
        <el-table :data="historyList" border style="width: 100%">
          <el-table-column label="操作者" width="120" align="center">
            <template slot-scope="scope">{{ scope.row.operateMan }}</template>
          </el-table-column>
          <el-table-column label="操作时间" width="180" align="center">
            <template slot-scope="scope">{{ scope.row.createTime }}</template>
          </el-table-column>
          <el-table-column label="订单状态" width="120" align="center">
            <template slot-scope="scope">{{ scope.row.orderStatus | formatStatus }}</template>
          </el-table-column>
          <el-table-column label="付款状态" width="120" align="center">
            <template slot-scope="scope">{{ scope.row.payStatus | formatPayStatus }}</template>
          </el-table-column>
          <el-table-column label="发货状态" width="120" align="center">
            <template slot-scope="scope">{{ scope.row.deliveryStatus | formatDeliveryStatus }}</template>
          </el-table-column>
          <el-table-column label="备注" align="center">
            <template slot-scope="scope">{{ scope.row.note }}</template>
          </el-table-column>
        </el-table>
      </el-card>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'OrderDetail',
  filters: {
    formatOrderType(type) {
      const types = { 0: '正常订单', 1: '秒杀订单', 2: '团购订单', 3: '促销订单' };
      return types[type] || '未知';
    },
    formatPayType(type) {
      const types = { 0: '未支付', 1: '支付宝', 2: '微信', 3: '银联' };
      return types[type] || '未知';
    },
    formatSourceType(type) {
      const types = { 0: 'PC订单', 1: 'APP订单' };
      return types[type] || '未知';
    },
    formatStatus(status) {
      const statuses = { 0: '待付款', 1: '待发货', 2: '已发货', 3: '已完成', 4: '已关闭' };
      return statuses[status] || '未知';
    },
    formatPayStatus(status) {
      const statuses = { 0: '未支付', 1: '已支付' };
      return statuses[status] || '未知';
    },
    formatDeliveryStatus(status) {
      const statuses = { 0: '未发货', 1: '已发货', 2: '已收货' };
      return statuses[status] || '未知';
    }
  },
  data() {
    return {
      order: {},
      orderItemList: [],
      historyList: []
    };
  },
  created() {
    this.getDetail();
  },
  methods: {
    getDetail() {
      const id = this.$route.params.id;
      // 模拟获取订单详情
      setTimeout(() => {
        this.order = {
          id: id,
          orderSn: 'ORD202400' + id,
          createTime: '2024-01-10 10:30:00',
          paymentTime: '2024-01-10 10:35:00',
          deliveryTime: '2024-01-10 15:30:00',
          receiveTime: '2024-01-12 14:20:00',
          commentTime: '2024-01-12 16:00:00',
          status: 3,
          memberUsername: 'user' + id,
          orderType: 0,
          payType: 1,
          sourceType: 0,
          totalAmount: 2999.00,
          freightAmount: 20.00,
          couponAmount: 100.00,
          promotionAmount: 200.00,
          payAmount: 2719.00,
          receiverName: '张三',
          receiverPhone: '13800138000',
          receiverProvince: '广东省',
          receiverCity: '深圳市',
          receiverRegion: '南山区',
          receiverDetailAddress: '科技园南区某某大厦',
          deliveryCompany: '顺丰速运',
          deliverySn: 'SF1234567890'
        };
        
        this.orderItemList = [
          {
            id: 1,
            productPic: 'https://via.placeholder.com/100',
            productName: 'iPhone 15 Pro',
            productAttr: '颜色: 原色钛金属; 存储: 256GB',
            productPrice: 8999.00,
            productQuantity: 1
          },
          {
            id: 2,
            productPic: 'https://via.placeholder.com/100',
            productName: 'AirPods Pro 2',
            productAttr: '颜色: 白色',
            productPrice: 1999.00,
            productQuantity: 1
          }
        ];
        
        this.historyList = [
          {
            operateMan: '系统',
            createTime: '2024-01-10 10:30:00',
            orderStatus: 0,
            payStatus: 0,
            deliveryStatus: 0,
            note: '订单提交成功'
          },
          {
            operateMan: '张三',
            createTime: '2024-01-10 10:35:00',
            orderStatus: 1,
            payStatus: 1,
            deliveryStatus: 0,
            note: '订单支付成功，支付方式：支付宝'
          },
          {
            operateMan: '管理员',
            createTime: '2024-01-10 15:30:00',
            orderStatus: 2,
            payStatus: 1,
            deliveryStatus: 1,
            note: '订单发货，物流公司：顺丰速运，单号：SF1234567890'
          },
          {
            operateMan: '张三',
            createTime: '2024-01-12 14:20:00',
            orderStatus: 3,
            payStatus: 1,
            deliveryStatus: 2,
            note: '确认收货'
          }
        ];
      }, 300);
    },
    getStepActive(status) {
      const steps = { 0: 1, 1: 2, 2: 3, 3: 4, 4: 1 };
      return steps[status] || 1;
    },
    getStatusType(status) {
      const types = { 0: 'warning', 1: 'primary', 2: 'success', 3: 'success', 4: 'danger' };
      return types[status] || 'info';
    },
    getStatusText(status) {
      const texts = { 0: '待付款', 1: '待发货', 2: '已发货', 3: '已完成', 4: '已关闭' };
      return texts[status] || '未知';
    }
  }
};
</script>

<style lang="scss" scoped>
.info-item {
  display: flex;
  align-items: center;
  
  .label {
    color: #909399;
    margin-right: 5px;
  }
  
  .value {
    color: #303133;
  }
}
</style>
