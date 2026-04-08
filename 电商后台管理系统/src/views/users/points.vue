<template>
  <div class="app-container">
    <el-row :gutter="20">
      <el-col :span="8">
        <el-card>
          <div slot="header">积分统计</div>
          <div class="stats-item">
            <div class="stats-label">今日发放</div>
            <div class="stats-value" style="color: #67C23A;">+5,680</div>
          </div>
          <div class="stats-item">
            <div class="stats-label">今日消耗</div>
            <div class="stats-value" style="color: #F56C6C;">-3,250</div>
          </div>
          <div class="stats-item">
            <div class="stats-label">用户总积分</div>
            <div class="stats-value">2,580,000</div>
          </div>
          <div class="stats-item">
            <div class="stats-label">累计发放</div>
            <div class="stats-value">15,680,000</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="16">
        <el-card>
          <div slot="header">积分调整</div>
          <el-form :inline="true" :model="adjustForm" class="demo-form-inline">
            <el-form-item label="用户账号：">
              <el-input v-model="adjustForm.username" placeholder="请输入用户账号" />
            </el-form-item>
            <el-form-item label="调整积分：">
              <el-input-number v-model="adjustForm.points" :min="-10000" :max="10000" />
            </el-form-item>
            <el-form-item label="调整原因：">
              <el-input v-model="adjustForm.reason" placeholder="请输入调整原因" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleAdjust">调整</el-button>
            </el-form-item>
          </el-form>
        </el-card>
      </el-col>
    </el-row>

    <el-card style="margin-top: 20px;">
      <div slot="header">
        <span>积分明细</span>
        <el-button style="float: right; padding: 3px 0" type="text" @click="handleExport">导出数据</el-button>
      </div>
      <el-table :data="recordList" border v-loading="loading">
        <el-table-column prop="id" label="记录编号" width="100" />
        <el-table-column prop="memberUsername" label="用户账号" />
        <el-table-column prop="changeType" label="变动类型" width="120">
          <template slot-scope="scope">
            <el-tag :type="scope.row.changeType === 1 ? 'success' : 'danger'">
              {{ scope.row.changeType === 1 ? '获取' : '消耗' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="changeCount" label="变动积分" width="120">
          <template slot-scope="scope">
            <span :style="{ color: scope.row.changeType === 1 ? '#67C23A' : '#F56C6C', fontWeight: 'bold' }">
              {{ scope.row.changeType === 1 ? '+' : '' }}{{ scope.row.changeCount }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="operateMan" label="操作人" width="120" />
        <el-table-column prop="createTime" label="操作时间" width="180" />
        <el-table-column prop="operateNote" label="备注" />
      </el-table>
      <div class="pagination-container">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          :page-sizes="[10, 20, 50]"
          :page-size="query.pageSize"
          @size-change="handleSizeChange"
          @current-change="handlePageChange"
        />
      </div>
    </el-card>
  </div>
</template>

<script>
import { pointRecords } from '@/mock/data';

export default {
  name: 'UserPoints',
  data() {
    return {
      loading: false,
      recordList: [],
      total: 0,
      query: {
        pageNum: 1,
        pageSize: 10
      },
      adjustForm: {
        username: '',
        points: 0,
        reason: ''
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
        this.recordList = pointRecords;
        this.total = pointRecords.length;
        this.loading = false;
      }, 300);
    },
    handleSizeChange(val) {
      this.query.pageSize = val;
      this.getList();
    },
    handlePageChange(val) {
      this.query.pageNum = val;
      this.getList();
    },
    handleAdjust() {
      if (!this.adjustForm.username.trim()) {
        this.$message.warning('请输入用户账号');
        return;
      }
      if (this.adjustForm.points === 0) {
        this.$message.warning('调整积分不能为0');
        return;
      }
      if (!this.adjustForm.reason.trim()) {
        this.$message.warning('请输入调整原因');
        return;
      }
      
      const newRecord = {
        id: Math.max(...this.recordList.map(item => item.id)) + 1,
        memberUsername: this.adjustForm.username,
        changeType: this.adjustForm.points > 0 ? 1 : 0,
        changeCount: this.adjustForm.points,
        operateMan: '管理员',
        createTime: new Date().toLocaleString(),
        operateNote: this.adjustForm.reason
      };
      this.recordList.unshift(newRecord);
      this.total++;
      
      this.$message.success(`已成功为用户 ${this.adjustForm.username} ${this.adjustForm.points > 0 ? '增加' : '扣除'} ${Math.abs(this.adjustForm.points)} 积分`);
      
      this.adjustForm = {
        username: '',
        points: 0,
        reason: ''
      };
    },
    handleExport() {
      this.$message.success('数据导出成功');
    }
  }
};
</script>

<style lang="scss" scoped>
.stats-item {
  display: flex;
  justify-content: space-between;
  padding: 15px 0;
  border-bottom: 1px solid #ebeef5;
  
  &:last-child {
    border-bottom: none;
  }
  
  .stats-label {
    color: #606266;
  }
  
  .stats-value {
    font-weight: bold;
    font-size: 18px;
  }
}

.demo-form-inline {
  .el-form-item {
    margin-bottom: 10px;
  }
}

.pagination-container {
  text-align: right;
  margin-top: 15px;
}
</style>
