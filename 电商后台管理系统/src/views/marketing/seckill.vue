<template>
  <div class="app-container">
    <el-card class="operate-container" shadow="never">
      <i class="el-icon-tickets" />
      <span>秒杀活动列表</span>
      <el-button size="mini" class="btn-add" style="float: right" @click="handleAdd">添加活动</el-button>
    </el-card>

    <div class="table-container">
      <el-table ref="seckillTable" v-loading="listLoading" :data="list" style="width: 100%" border>
        <el-table-column label="编号" width="80" align="center">
          <template slot-scope="scope">{{ scope.row.id }}</template>
        </el-table-column>
        <el-table-column label="活动名称" align="center">
          <template slot-scope="scope">{{ scope.row.name }}</template>
        </el-table-column>
        <el-table-column label="活动状态" width="100" align="center">
          <template slot-scope="scope">
            <el-tag :type="getStatusType(scope.row)">{{ getStatusText(scope.row) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="开始时间" width="180" align="center">
          <template slot-scope="scope">{{ scope.row.startTime }}</template>
        </el-table-column>
        <el-table-column label="结束时间" width="180" align="center">
          <template slot-scope="scope">{{ scope.row.endTime }}</template>
        </el-table-column>
        <el-table-column label="上线状态" width="100" align="center">
          <template slot-scope="scope">
            <el-switch v-model="scope.row.status" :active-value="1" :inactive-value="0" />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" align="center">
          <template slot-scope="scope">
            <el-button size="mini" @click="handleEdit(scope.row)">编辑</el-button>
            <el-button size="mini" type="primary" @click="handleSetProducts(scope.row)">设置商品</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 添加/编辑对话框 -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="500px">
      <el-form ref="seckillForm" :model="seckill" :rules="rules" label-width="120px">
        <el-form-item label="活动名称：" prop="name">
          <el-input v-model="seckill.name" />
        </el-form-item>
        <el-form-item label="活动时间段：" prop="timeRange">
          <el-date-picker
            v-model="seckill.timeRange"
            type="datetimerange"
            range-separator="至"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            value-format="yyyy-MM-dd HH:mm:ss"
          />
        </el-form-item>
        <el-form-item label="上线状态：">
          <el-radio-group v-model="seckill.status">
            <el-radio :label="1">上线</el-radio>
            <el-radio :label="0">下线</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSave">确 定</el-button>
      </span>
    </el-dialog>

    <!-- 设置商品对话框 -->
    <el-dialog title="设置秒杀商品" :visible.sync="productDialogVisible" width="800px">
      <el-button type="primary" size="small" style="margin-bottom: 10px;" @click="handleAddProduct">添加商品</el-button>
      <el-table :data="seckillProducts" border>
        <el-table-column prop="productName" label="商品名称" />
        <el-table-column prop="skuCode" label="SKU编号" width="150" />
        <el-table-column prop="seckillPrice" label="秒杀价" width="100" />
        <el-table-column prop="seckillStock" label="秒杀库存" width="100" />
        <el-table-column prop="limitNum" label="限购数量" width="100" />
        <el-table-column label="操作" width="100" align="center">
          <template slot-scope="scope">
            <el-button type="text" @click="handleRemoveProduct(scope.$index)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>

<script>
import { seckillList } from '@/mock/data';

export default {
  name: 'Seckill',
  data() {
    return {
      list: [],
      listLoading: false,
      dialogVisible: false,
      dialogTitle: '',
      seckill: {
        id: null,
        name: '',
        timeRange: [],
        status: 1
      },
      rules: {
        name: [{ required: true, message: '请输入活动名称', trigger: 'blur' }],
        timeRange: [{ required: true, message: '请选择活动时间段', trigger: 'change' }]
      },
      isEdit: false,
      productDialogVisible: false,
      seckillProducts: [],
      currentSeckill: null
    };
  },
  created() {
    this.getList();
  },
  methods: {
    getList() {
      this.listLoading = true;
      setTimeout(() => {
        this.list = seckillList;
        this.listLoading = false;
      }, 300);
    },
    getStatusType(row) {
      const now = new Date();
      const start = new Date(row.startTime);
      const end = new Date(row.endTime);
      if (now < start) return 'warning';
      if (now > end) return 'info';
      return 'success';
    },
    getStatusText(row) {
      const now = new Date();
      const start = new Date(row.startTime);
      const end = new Date(row.endTime);
      if (now < start) return '未开始';
      if (now > end) return '已结束';
      return '进行中';
    },
    handleAdd() {
      this.dialogTitle = '添加秒杀活动';
      this.isEdit = false;
      this.seckill = {
        id: null,
        name: '',
        timeRange: [],
        status: 1
      };
      this.dialogVisible = true;
    },
    handleEdit(row) {
      this.dialogTitle = '编辑秒杀活动';
      this.isEdit = true;
      this.seckill = {
        ...row,
        timeRange: [row.startTime, row.endTime]
      };
      this.dialogVisible = true;
    },
    handleSave() {
      this.$refs.seckillForm.validate(valid => {
        if (valid) {
          if (this.isEdit) {
            const index = this.list.findIndex(item => item.id === this.seckill.id);
            if (index > -1) {
              this.list[index] = {
                ...this.seckill,
                startTime: this.seckill.timeRange[0],
                endTime: this.seckill.timeRange[1]
              };
            }
            this.$message.success('修改成功');
          } else {
            const newSeckill = {
              ...this.seckill,
              id: Math.max(...this.list.map(item => item.id)) + 1,
              startTime: this.seckill.timeRange[0],
              endTime: this.seckill.timeRange[1],
              productCount: 0
            };
            this.list.unshift(newSeckill);
            this.$message.success('添加成功');
          }
          this.dialogVisible = false;
        }
      });
    },
    handleSetProducts(row) {
      this.currentSeckill = row;
      this.seckillProducts = [
        { productName: 'iPhone 15 Pro', skuCode: 'SKU001001', seckillPrice: 7999, seckillStock: 100, limitNum: 1 },
        { productName: 'AirPods Pro 2', skuCode: 'SKU003001', seckillPrice: 1499, seckillStock: 200, limitNum: 2 }
      ];
      this.productDialogVisible = true;
    },
    handleAddProduct() {
      this.seckillProducts.push({
        productName: '小米14',
        skuCode: 'SKU004001',
        seckillPrice: 3499,
        seckillStock: 50,
        limitNum: 1
      });
    },
    handleRemoveProduct(index) {
      this.seckillProducts.splice(index, 1);
    }
  }
};
</script>

<style lang="scss" scoped>
.operate-container {
  margin-bottom: 20px;
}

.table-container {
  margin-bottom: 20px;
}
</style>
