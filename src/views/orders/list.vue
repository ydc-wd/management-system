<template>
  <div class="app-container">
    <el-card class="filter-container" shadow="never">
      <div>
        <i class="el-icon-search" />
        <span>筛选搜索</span>
        <el-button style="float:right" type="primary" size="small" @click="handleSearchList">查询</el-button>
        <el-button style="float:right;margin-right: 15px" size="small" @click="handleResetSearch">重置</el-button>
      </div>
      <div style="margin-top: 15px">
        <el-form :inline="true" :model="listQuery" size="small" label-width="140px">
          <el-form-item label="输入搜索：">
            <el-input v-model="listQuery.orderSn" class="input-width" placeholder="订单编号" clearable />
          </el-form-item>
          <el-form-item label="收货人：">
            <el-input v-model="listQuery.receiverKeyword" class="input-width" placeholder="收货人姓名/手机号码" clearable />
          </el-form-item>
          <el-form-item label="提交时间：">
            <el-date-picker
              v-model="listQuery.createTime"
              class="input-width"
              value-format="yyyy-MM-dd"
              type="date"
              placeholder="请选择时间"
              clearable
            />
          </el-form-item>
          <el-form-item label="订单状态：">
            <el-select v-model="listQuery.status" class="input-width" placeholder="全部" clearable>
              <el-option label="待付款" :value="0" />
              <el-option label="待发货" :value="1" />
              <el-option label="已发货" :value="2" />
              <el-option label="已完成" :value="3" />
              <el-option label="已关闭" :value="4" />
            </el-select>
          </el-form-item>
          <el-form-item label="订单分类：">
            <el-select v-model="listQuery.orderType" class="input-width" placeholder="全部" clearable>
              <el-option label="正常订单" :value="0" />
              <el-option label="秒杀订单" :value="1" />
              <el-option label="团购订单" :value="2" />
              <el-option label="促销订单" :value="3" />
            </el-select>
          </el-form-item>
          <el-form-item label="订单来源：">
            <el-select v-model="listQuery.sourceType" class="input-width" placeholder="全部" clearable>
              <el-option label="PC订单" :value="0" />
              <el-option label="APP订单" :value="1" />
            </el-select>
          </el-form-item>
        </el-form>
      </div>
    </el-card>

    <el-card class="operate-container" shadow="never">
      <i class="el-icon-tickets" />
      <span>数据列表</span>
      <el-button size="mini" class="btn-add" style="float: right" @click="handleBatchOperate">批量操作</el-button>
      <el-button size="mini" class="btn-add" style="float: right; margin-right: 10px" @click="handleBatchDelivery">批量发货</el-button>
    </el-card>

    <div class="table-container">
      <el-table ref="orderTable" v-loading="listLoading" :data="list" style="width: 100%" @selection-change="handleSelectionChange" border>
        <el-table-column type="selection" width="60" align="center" />
        <el-table-column label="编号" width="80" align="center">
          <template slot-scope="scope">{{ scope.row.id }}</template>
        </el-table-column>
        <el-table-column label="订单编号" width="180" align="center">
          <template slot-scope="scope">{{ scope.row.orderSn }}</template>
        </el-table-column>
        <el-table-column label="提交时间" width="180" align="center">
          <template slot-scope="scope">{{ scope.row.createTime }}</template>
        </el-table-column>
        <el-table-column label="用户账号" align="center">
          <template slot-scope="scope">{{ scope.row.memberUsername }}</template>
        </el-table-column>
        <el-table-column label="订单金额" width="120" align="center">
          <template slot-scope="scope">¥{{ scope.row.totalAmount }}</template>
        </el-table-column>
        <el-table-column label="支付方式" width="120" align="center">
          <template slot-scope="scope">{{ scope.row.payType | formatPayType }}</template>
        </el-table-column>
        <el-table-column label="订单来源" width="120" align="center">
          <template slot-scope="scope">{{ scope.row.sourceType | formatSourceType }}</template>
        </el-table-column>
        <el-table-column label="订单状态" width="120" align="center">
          <template slot-scope="scope">
            <el-tag :type="getStatusType(scope.row.status)">
              {{ scope.row.status | formatStatus }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" align="center">
          <template slot-scope="scope">
            <el-button size="mini" @click="handleViewOrder(scope.row)">查看订单</el-button>
            <el-button v-if="scope.row.status === 1" size="mini" type="primary" @click="handleDelivery(scope.row)">订单发货</el-button>
            <el-button v-if="scope.row.status === 2" size="mini" type="success" @click="handleViewLogistics(scope.row)">查看物流</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <div class="pagination-container">
      <el-pagination
        background
        layout="total, sizes,prev, pager, next,jumper"
        :page-size="listQuery.pageSize"
        :page-sizes="[5,10,15]"
        :current-page.sync="listQuery.pageNum"
        :total="total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>

    <!-- 订单发货对话框 -->
    <el-dialog title="订单发货" :visible.sync="deliveryDialogVisible" width="500px">
      <el-form :model="deliveryForm" label-width="100px">
        <el-form-item label="订单编号：">
          <span>{{ deliveryForm.orderSn }}</span>
        </el-form-item>
        <el-form-item label="收货人：">
          <span>{{ deliveryForm.receiverName }}</span>
        </el-form-item>
        <el-form-item label="手机号码：">
          <span>{{ deliveryForm.receiverPhone }}</span>
        </el-form-item>
        <el-form-item label="收货地址：">
          <span>{{ deliveryForm.address }}</span>
        </el-form-item>
        <el-form-item label="物流公司：" prop="deliveryCompany">
          <el-select v-model="deliveryForm.deliveryCompany" placeholder="请选择物流公司">
            <el-option label="顺丰速运" value="顺丰速运" />
            <el-option label="中通快递" value="中通快递" />
            <el-option label="圆通速递" value="圆通速递" />
            <el-option label="申通快递" value="申通快递" />
            <el-option label="韵达快递" value="韵达快递" />
            <el-option label="EMS" value="EMS" />
          </el-select>
        </el-form-item>
        <el-form-item label="物流单号：" prop="deliverySn">
          <el-input v-model="deliveryForm.deliverySn" placeholder="请输入物流单号" />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="deliveryDialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleConfirmDelivery">确 定</el-button>
      </span>
    </el-dialog>

    <!-- 查看物流对话框 -->
    <el-dialog title="物流信息" :visible.sync="logisticsDialogVisible" width="600px">
      <el-timeline>
        <el-timeline-item
          v-for="(activity, index) in logisticsList"
          :key="index"
          :icon="activity.icon"
          :type="activity.type"
          :color="activity.color"
          :timestamp="activity.time"
        >
          {{ activity.content }}
        </el-timeline-item>
      </el-timeline>
    </el-dialog>
  </div>
</template>

<script>
import { orderList } from '@/mock/data';

export default {
  name: 'OrderList',
  filters: {
    formatStatus(status) {
      const statusMap = {
        0: '待付款',
        1: '待发货',
        2: '已发货',
        3: '已完成',
        4: '已关闭'
      };
      return statusMap[status] || '未知';
    },
    formatPayType(type) {
      const typeMap = {
        0: '未支付',
        1: '支付宝',
        2: '微信',
        3: '银联'
      };
      return typeMap[type] || '未知';
    },
    formatSourceType(type) {
      const typeMap = {
        0: 'PC订单',
        1: 'APP订单'
      };
      return typeMap[type] || '未知';
    }
  },
  data() {
    return {
      listQuery: {
        orderSn: '',
        receiverKeyword: '',
        createTime: '',
        status: null,
        orderType: null,
        sourceType: null,
        pageNum: 1,
        pageSize: 10
      },
      list: [],
      total: 0,
      listLoading: false,
      multipleSelection: [],
      deliveryDialogVisible: false,
      deliveryForm: {
        orderId: null,
        orderSn: '',
        receiverName: '',
        receiverPhone: '',
        address: '',
        deliveryCompany: '',
        deliverySn: ''
      },
      logisticsDialogVisible: false,
      logisticsList: []
    };
  },
  created() {
    this.getList();
  },
  methods: {
    getList() {
      this.listLoading = true;
      setTimeout(() => {
        let filteredList = [...orderList];
        
        if (this.listQuery.orderSn) {
          filteredList = filteredList.filter(item => 
            item.orderSn.includes(this.listQuery.orderSn)
          );
        }
        if (this.listQuery.receiverKeyword) {
          filteredList = filteredList.filter(item => 
            item.receiverName.includes(this.listQuery.receiverKeyword) ||
            item.receiverPhone.includes(this.listQuery.receiverKeyword)
          );
        }
        if (this.listQuery.createTime) {
          filteredList = filteredList.filter(item => 
            item.createTime.startsWith(this.listQuery.createTime)
          );
        }
        if (this.listQuery.status !== null) {
          filteredList = filteredList.filter(item => item.status === this.listQuery.status);
        }
        if (this.listQuery.orderType !== null) {
          filteredList = filteredList.filter(item => item.orderType === this.listQuery.orderType);
        }
        if (this.listQuery.sourceType !== null) {
          filteredList = filteredList.filter(item => item.sourceType === this.listQuery.sourceType);
        }

        this.total = filteredList.length;
        const start = (this.listQuery.pageNum - 1) * this.listQuery.pageSize;
        this.list = filteredList.slice(start, start + this.listQuery.pageSize);
        this.listLoading = false;
      }, 300);
    },
    getStatusType(status) {
      const types = {
        0: 'warning',
        1: 'primary',
        2: 'success',
        3: 'success',
        4: 'danger'
      };
      return types[status] || 'info';
    },
    handleSearchList() {
      this.listQuery.pageNum = 1;
      this.getList();
    },
    handleResetSearch() {
      this.listQuery = {
        orderSn: '',
        receiverKeyword: '',
        createTime: '',
        status: null,
        orderType: null,
        sourceType: null,
        pageNum: 1,
        pageSize: 10
      };
      this.getList();
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    handleViewOrder(row) {
      this.$router.push({ path: '/orders/detail/' + row.id });
    },
    handleSizeChange(val) {
      this.listQuery.pageNum = 1;
      this.listQuery.pageSize = val;
      this.getList();
    },
    handleCurrentChange(val) {
      this.listQuery.pageNum = val;
      this.getList();
    },
    handleDelivery(row) {
      this.deliveryForm = {
        orderId: row.id,
        orderSn: row.orderSn,
        receiverName: row.receiverName,
        receiverPhone: row.receiverPhone,
        address: row.receiverProvince + row.receiverCity + row.receiverRegion + row.receiverDetailAddress,
        deliveryCompany: '',
        deliverySn: ''
      };
      this.deliveryDialogVisible = true;
    },
    handleConfirmDelivery() {
      if (!this.deliveryForm.deliveryCompany) {
        this.$message.warning('请选择物流公司');
        return;
      }
      if (!this.deliveryForm.deliverySn) {
        this.$message.warning('请输入物流单号');
        return;
      }
      
      const index = this.list.findIndex(item => item.id === this.deliveryForm.orderId);
      if (index > -1) {
        this.list[index].status = 2;
        this.list[index].deliveryCompany = this.deliveryForm.deliveryCompany;
        this.list[index].deliverySn = this.deliveryForm.deliverySn;
      }
      
      this.$message.success('发货成功');
      this.deliveryDialogVisible = false;
    },
    handleBatchOperate() {
      if (this.multipleSelection.length < 1) {
        this.$message.warning('请选择要操作的订单');
        return;
      }
      this.$message.success(`批量操作 ${this.multipleSelection.length} 个订单`);
    },
    handleBatchDelivery() {
      if (this.multipleSelection.length < 1) {
        this.$message.warning('请选择要发货的订单');
        return;
      }
      this.$message.success(`批量发货 ${this.multipleSelection.length} 个订单`);
    },
    handleViewLogistics(row) {
      this.logisticsList = [
        { content: '已签收，感谢使用', time: '2024-01-15 14:30:00', type: 'primary', icon: 'el-icon-check' },
        { content: '正在派送中，请保持电话畅通', time: '2024-01-15 08:30:00' },
        { content: '快件到达【' + row.receiverCity + '分拨中心】', time: '2024-01-14 23:30:00' },
        { content: '快件已发往【' + row.receiverCity + '】', time: '2024-01-14 18:00:00' },
        { content: '包裹已揽收', time: '2024-01-14 15:30:00' }
      ];
      this.logisticsDialogVisible = true;
    }
  }
};
</script>

<style lang="scss" scoped>
.filter-container {
  margin-bottom: 20px;
}

.input-width {
  width: 203px;
}

.operate-container {
  margin-bottom: 20px;
}

.table-container {
  margin-bottom: 20px;
}

.pagination-container {
  text-align: right;
}
</style>
