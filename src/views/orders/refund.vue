<template>
  <div class="app-container">
    <el-card class="filter-container" shadow="never">
      <div>
        <i class="el-icon-search" />
        <span>退款申请处理</span>
      </div>
    </el-card>

    <el-row :gutter="20">
      <el-col :span="6">
        <el-card>
          <div slot="header">退款统计</div>
          <div class="refund-stats">
            <div class="stat-item">
              <span class="stat-label">待处理：</span>
              <span class="stat-value" style="color: #E6A23C;">{{ stats.pending }}</span>
            </div>
            <div class="stat-item">
              <span class="stat-label">已同意：</span>
              <span class="stat-value" style="color: #67C23A;">{{ stats.approved }}</span>
            </div>
            <div class="stat-item">
              <span class="stat-label">已拒绝：</span>
              <span class="stat-value" style="color: #F56C6C;">{{ stats.rejected }}</span>
            </div>
            <div class="stat-item">
              <span class="stat-label">退款总额：</span>
              <span class="stat-value">¥{{ stats.totalAmount }}</span>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="18">
        <el-card>
          <div slot="header">
            <span>退款申请列表</span>
            <el-button style="float: right" type="primary" size="small" @click="handleSearch">查询</el-button>
          </div>
          <el-table :data="refundList" border v-loading="loading">
            <el-table-column prop="id" label="申请编号" width="100" />
            <el-table-column prop="orderSn" label="订单编号" width="180" />
            <el-table-column prop="createTime" label="申请时间" width="150" />
            <el-table-column prop="memberUsername" label="申请人" />
            <el-table-column prop="refundAmount" label="退款金额" width="100">
              <template slot-scope="scope">¥{{ scope.row.refundAmount }}</template>
            </el-table-column>
            <el-table-column prop="reason" label="退款原因" />
            <el-table-column prop="status" label="状态" width="100">
              <template slot-scope="scope">
                <el-tag :type="getStatusType(scope.row.status)">{{ getStatusText(scope.row.status) }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="200" align="center">
              <template slot-scope="scope">
                <el-button type="primary" size="mini" @click="handleProcess(scope.row)">处理</el-button>
                <el-button size="mini" @click="handleViewDetail(scope.row)">详情</el-button>
              </template>
            </el-table-column>
          </el-table>
          <div class="pagination-container">
            <el-pagination
              background
              layout="prev, pager, next"
              :total="total"
              :page-size="10"
              @current-change="handlePageChange"
            />
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 处理退款对话框 -->
    <el-dialog title="处理退款申请" :visible.sync="processDialogVisible" width="500px">
      <el-form :model="processForm" label-width="100px">
        <el-form-item label="申请编号：">
          <span>{{ processForm.id }}</span>
        </el-form-item>
        <el-form-item label="订单编号：">
          <span>{{ processForm.orderSn }}</span>
        </el-form-item>
        <el-form-item label="申请人：">
          <span>{{ processForm.memberUsername }}</span>
        </el-form-item>
        <el-form-item label="退款金额：">
          <span style="color: #F56C6C; font-weight: bold;">¥{{ processForm.refundAmount }}</span>
        </el-form-item>
        <el-form-item label="退款原因：">
          <span>{{ processForm.reason }}</span>
        </el-form-item>
        <el-form-item label="处理结果：">
          <el-radio-group v-model="processForm.result">
            <el-radio :label="1">同意退款</el-radio>
            <el-radio :label="2">拒绝退款</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="处理备注：">
          <el-input v-model="processForm.remark" type="textarea" :rows="3" />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="processDialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="confirmProcess">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { refundList } from '@/mock/data';

export default {
  name: 'Refund',
  data() {
    return {
      loading: false,
      refundList: [],
      total: 0,
      stats: {
        pending: 12,
        approved: 45,
        rejected: 8,
        totalAmount: 15890.50
      },
      processDialogVisible: false,
      processForm: {
        id: null,
        orderSn: '',
        memberUsername: '',
        refundAmount: 0,
        reason: '',
        result: 1,
        remark: ''
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    getList() {
      this.loading = true;
      setTimeout(() => {
        this.refundList = refundList;
        this.total = refundList.length;
        this.loading = false;
      }, 300);
    },
    getStatusType(status) {
      const types = { 0: 'warning', 1: 'success', 2: 'danger' };
      return types[status] || 'info';
    },
    getStatusText(status) {
      const texts = { 0: '待处理', 1: '已同意', 2: '已拒绝' };
      return texts[status] || '未知';
    },
    handleSearch() {
      this.getList();
    },
    handlePageChange(val) {
      this.getList();
    },
    handleProcess(row) {
      this.processForm = {
        id: row.id,
        orderSn: row.orderSn,
        memberUsername: row.memberUsername,
        refundAmount: row.refundAmount,
        reason: row.reason,
        result: 1,
        remark: ''
      };
      this.processDialogVisible = true;
    },
    confirmProcess() {
      const index = this.refundList.findIndex(item => item.id === this.processForm.id);
      if (index > -1) {
        this.refundList[index].status = this.processForm.result;
      }
      this.$message.success('处理成功');
      this.processDialogVisible = false;
    },
    handleViewDetail(row) {
      this.$message.info(`查看退款申请 ${row.id} 的详细信息`);
    }
  }
};
</script>

<style lang="scss" scoped>
.refund-stats {
  .stat-item {
    display: flex;
    justify-content: space-between;
    padding: 10px 0;
    border-bottom: 1px solid #ebeef5;
    
    &:last-child {
      border-bottom: none;
    }
    
    .stat-label {
      color: #606266;
    }
    
    .stat-value {
      font-weight: bold;
      font-size: 16px;
    }
  }
}

.pagination-container {
  text-align: right;
  margin-top: 15px;
}
</style>
