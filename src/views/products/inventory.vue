<template>
  <div class="app-container">
    <el-card class="filter-container" shadow="never">
      <div>
        <i class="el-icon-search" />
        <span>库存预警</span>
      </div>
    </el-card>

    <el-row :gutter="20" style="margin-bottom: 20px;">
      <el-col :span="6">
        <el-card>
          <div slot="header">库存总览</div>
          <div class="inventory-stats">
            <div class="stat-item">
              <span class="stat-label">商品总数：</span>
              <span class="stat-value">3,680</span>
            </div>
            <div class="stat-item">
              <span class="stat-label">库存充足：</span>
              <span class="stat-value" style="color: #67C23A;">3,450</span>
            </div>
            <div class="stat-item">
              <span class="stat-label">库存预警：</span>
              <span class="stat-value" style="color: #E6A23C;">180</span>
            </div>
            <div class="stat-item">
              <span class="stat-label">已售罄：</span>
              <span class="stat-value" style="color: #F56C6C;">50</span>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="18">
        <el-card>
          <div slot="header">库存预警商品</div>
          <el-table :data="warningList" border v-loading="loading" style="width: 100%">
            <el-table-column prop="productName" label="商品名称" />
            <el-table-column prop="skuCode" label="SKU编号" width="150" />
            <el-table-column prop="specification" label="规格" width="150" />
            <el-table-column prop="stock" label="当前库存" width="100" align="center">
              <template slot-scope="scope">
                <span style="color: #F56C6C; font-weight: bold;">{{ scope.row.stock }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="warningStock" label="预警阈值" width="100" align="center" />
            <el-table-column prop="warehouse" label="所在仓库" width="150" />
            <el-table-column label="操作" width="200" align="center">
              <template slot-scope="scope">
                <el-button type="primary" size="mini" @click="handleAddStock(scope.row)">补货</el-button>
                <el-button size="mini" @click="handleViewDetail(scope.row)">详情</el-button>
              </template>
            </el-table-column>
          </el-table>
          <div class="pagination-container">
            <el-pagination
              background
              layout="prev, pager, next"
              :total="warningTotal"
              :page-size="10"
              @current-change="handleWarningPageChange"
            />
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-card>
      <div slot="header">出入库记录</div>
      <el-form :inline="true" :model="recordQuery" class="demo-form-inline">
        <el-form-item label="商品名称：">
          <el-input v-model="recordQuery.productName" placeholder="请输入商品名称" clearable />
        </el-form-item>
        <el-form-item label="操作类型：">
          <el-select v-model="recordQuery.type" placeholder="全部" clearable>
            <el-option label="入库" value="in" />
            <el-option label="出库" value="out" />
            <el-option label="盘点" value="check" />
          </el-select>
        </el-form-item>
        <el-form-item label="时间范围：">
          <el-date-picker
            v-model="recordQuery.dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="yyyy-MM-dd"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearchRecords">查询</el-button>
          <el-button @click="handleResetRecords">重置</el-button>
        </el-form-item>
      </el-form>

      <el-table :data="recordList" border v-loading="recordLoading" style="width: 100%">
        <el-table-column prop="id" label="记录编号" width="120" />
        <el-table-column prop="productName" label="商品名称" />
        <el-table-column prop="skuCode" label="SKU编号" width="150" />
        <el-table-column prop="type" label="操作类型" width="100" align="center">
          <template slot-scope="scope">
            <el-tag :type="getRecordTypeType(scope.row.type)">
              {{ getRecordTypeText(scope.row.type) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="quantity" label="数量" width="100" align="center">
          <template slot-scope="scope">
            <span :style="{ color: scope.row.type === 'out' ? '#F56C6C' : '#67C23A' }">
              {{ scope.row.type === 'out' ? '-' : '+' }}{{ scope.row.quantity }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="operator" label="操作人" width="120" />
        <el-table-column prop="createTime" label="操作时间" width="180" />
        <el-table-column prop="remark" label="备注" />
      </el-table>
      <div class="pagination-container">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="recordTotal"
          :page-sizes="[10, 20, 50]"
          :page-size="recordQuery.pageSize"
          @size-change="handleRecordSizeChange"
          @current-change="handleRecordPageChange"
        />
      </div>
    </el-card>

    <!-- 补货对话框 -->
    <el-dialog title="商品补货" :visible.sync="addStockDialogVisible" width="400px">
      <el-form :model="stockForm" label-width="100px">
        <el-form-item label="商品名称：">
          <span>{{ stockForm.productName }}</span>
        </el-form-item>
        <el-form-item label="SKU编号：">
          <span>{{ stockForm.skuCode }}</span>
        </el-form-item>
        <el-form-item label="当前库存：">
          <span>{{ stockForm.currentStock }}</span>
        </el-form-item>
        <el-form-item label="补货数量：">
          <el-input-number v-model="stockForm.quantity" :min="1" :max="10000" />
        </el-form-item>
        <el-form-item label="备注：">
          <el-input v-model="stockForm.remark" type="textarea" :rows="2" />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="addStockDialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="confirmAddStock">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { warningList, inventoryRecords } from '@/mock/data';

export default {
  name: 'Inventory',
  data() {
    return {
      loading: false,
      warningList: [],
      warningTotal: 0,
      warningQuery: {
        pageNum: 1,
        pageSize: 10
      },
      recordLoading: false,
      recordList: [],
      recordTotal: 0,
      recordQuery: {
        productName: '',
        type: '',
        dateRange: [],
        pageNum: 1,
        pageSize: 10
      },
      addStockDialogVisible: false,
      stockForm: {
        productName: '',
        skuCode: '',
        currentStock: 0,
        quantity: 100,
        remark: ''
      }
    };
  },
  created() {
    this.getWarningList();
    this.getRecordList();
  },
  methods: {
    getWarningList() {
      this.loading = true;
      setTimeout(() => {
        this.warningList = warningList.slice(0, 10);
        this.warningTotal = warningList.length;
        this.loading = false;
      }, 300);
    },
    getRecordList() {
      this.recordLoading = true;
      setTimeout(() => {
        this.recordList = inventoryRecords;
        this.recordTotal = inventoryRecords.length;
        this.recordLoading = false;
      }, 300);
    },
    handleWarningPageChange(val) {
      this.warningQuery.pageNum = val;
      const start = (val - 1) * 10;
      this.warningList = warningList.slice(start, start + 10);
    },
    handleSearchRecords() {
      this.recordQuery.pageNum = 1;
      let filtered = [...inventoryRecords];
      
      if (this.recordQuery.productName) {
        filtered = filtered.filter(item => 
          item.productName.includes(this.recordQuery.productName)
        );
      }
      if (this.recordQuery.type) {
        filtered = filtered.filter(item => item.type === this.recordQuery.type);
      }
      if (this.recordQuery.dateRange && this.recordQuery.dateRange.length === 2) {
        filtered = filtered.filter(item => {
          const date = item.createTime.substring(0, 10);
          return date >= this.recordQuery.dateRange[0] && date <= this.recordQuery.dateRange[1];
        });
      }
      
      this.recordList = filtered.slice(0, this.recordQuery.pageSize);
      this.recordTotal = filtered.length;
    },
    handleResetRecords() {
      this.recordQuery = {
        productName: '',
        type: '',
        dateRange: [],
        pageNum: 1,
        pageSize: 10
      };
      this.getRecordList();
    },
    handleRecordSizeChange(val) {
      this.recordQuery.pageSize = val;
      this.getRecordList();
    },
    handleRecordPageChange(val) {
      this.recordQuery.pageNum = val;
      const start = (val - 1) * this.recordQuery.pageSize;
      this.recordList = inventoryRecords.slice(start, start + this.recordQuery.pageSize);
    },
    getRecordTypeType(type) {
      const types = { in: 'success', out: 'danger', check: 'warning' };
      return types[type] || 'info';
    },
    getRecordTypeText(type) {
      const texts = { in: '入库', out: '出库', check: '盘点' };
      return texts[type] || type;
    },
    handleAddStock(row) {
      this.stockForm = {
        productName: row.productName,
        skuCode: row.skuCode,
        currentStock: row.stock,
        quantity: 100,
        remark: ''
      };
      this.addStockDialogVisible = true;
    },
    confirmAddStock() {
      this.$message.success(`商品 ${this.stockForm.productName} 已成功补货 ${this.stockForm.quantity} 件`);
      this.addStockDialogVisible = false;
    },
    handleViewDetail(row) {
      this.$message.info(`查看 ${row.productName} (${row.skuCode}) 的库存详情`);
    }
  }
};
</script>

<style lang="scss" scoped>
.inventory-stats {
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

.demo-form-inline {
  margin-bottom: 20px;
}
</style>
