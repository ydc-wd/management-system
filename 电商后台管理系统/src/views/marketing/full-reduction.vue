<template>
  <div class="app-container">
    <el-card class="operate-container" shadow="never">
      <i class="el-icon-tickets" />
      <span>满减活动列表</span>
      <el-button size="mini" class="btn-add" style="float: right" @click="handleAdd">添加活动</el-button>
    </el-card>

    <div class="table-container">
      <el-table ref="fullReductionTable" v-loading="listLoading" :data="list" style="width: 100%" border>
        <el-table-column label="编号" width="80" align="center">
          <template slot-scope="scope">{{ scope.row.id }}</template>
        </el-table-column>
        <el-table-column label="活动名称" align="center">
          <template slot-scope="scope">{{ scope.row.name }}</template>
        </el-table-column>
        <el-table-column label="满减规则" width="200" align="center">
          <template slot-scope="scope">
            满¥{{ scope.row.fullPrice }} 减 ¥{{ scope.row.reducePrice }}
          </template>
        </el-table-column>
        <el-table-column label="开始时间" width="180" align="center">
          <template slot-scope="scope">{{ scope.row.startTime }}</template>
        </el-table-column>
        <el-table-column label="结束时间" width="180" align="center">
          <template slot-scope="scope">{{ scope.row.endTime }}</template>
        </el-table-column>
        <el-table-column label="状态" width="100" align="center">
          <template slot-scope="scope">
            <el-tag :type="scope.row.status === 1 ? 'success' : 'info'">{{ scope.row.status === 1 ? '进行中' : '已结束' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" align="center">
          <template slot-scope="scope">
            <el-button size="mini" @click="handleUpdate(scope.row)">编辑</el-button>
            <el-button size="mini" type="danger" @click="handleDelete(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 添加/编辑对话框 -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="500px">
      <el-form ref="form" :model="form" :rules="rules" label-width="120px">
        <el-form-item label="活动名称：" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="满：" prop="fullPrice">
          <el-input-number v-model="form.fullPrice" :min="1" :precision="2" />
        </el-form-item>
        <el-form-item label="减：" prop="reducePrice">
          <el-input-number v-model="form.reducePrice" :min="1" :precision="2" />
        </el-form-item>
        <el-form-item label="活动时间：" prop="timeRange">
          <el-date-picker
            v-model="form.timeRange"
            type="datetimerange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="yyyy-MM-dd HH:mm:ss"
          />
        </el-form-item>
        <el-form-item label="活动状态：">
          <el-radio-group v-model="form.status">
            <el-radio :label="1">进行中</el-radio>
            <el-radio :label="0">已结束</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSave">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { fullReductionList } from '@/mock/data';

export default {
  name: 'FullReduction',
  data() {
    return {
      list: [],
      listLoading: false,
      dialogVisible: false,
      dialogTitle: '',
      form: {
        id: null,
        name: '',
        fullPrice: 100,
        reducePrice: 10,
        timeRange: [],
        status: 1
      },
      rules: {
        name: [{ required: true, message: '请输入活动名称', trigger: 'blur' }],
        fullPrice: [{ required: true, message: '请输入满减金额', trigger: 'blur' }],
        reducePrice: [{ required: true, message: '请输入减免金额', trigger: 'blur' }],
        timeRange: [{ required: true, message: '请选择活动时间', trigger: 'change' }]
      },
      isEdit: false
    };
  },
  created() {
    this.getList();
  },
  methods: {
    getList() {
      this.listLoading = true;
      setTimeout(() => {
        this.list = fullReductionList;
        this.listLoading = false;
      }, 300);
    },
    handleAdd() {
      this.dialogTitle = '添加满减活动';
      this.isEdit = false;
      this.form = {
        id: null,
        name: '',
        fullPrice: 100,
        reducePrice: 10,
        timeRange: [],
        status: 1
      };
      this.dialogVisible = true;
    },
    handleUpdate(row) {
      this.dialogTitle = '编辑满减活动';
      this.isEdit = true;
      this.form = {
        ...row,
        timeRange: [row.startTime, row.endTime]
      };
      this.dialogVisible = true;
    },
    handleSave() {
      this.$refs.form.validate(valid => {
        if (valid) {
          if (this.isEdit) {
            const index = this.list.findIndex(item => item.id === this.form.id);
            if (index > -1) {
              this.list[index] = {
                ...this.form,
                startTime: this.form.timeRange[0],
                endTime: this.form.timeRange[1]
              };
            }
            this.$message.success('修改成功');
          } else {
            const newItem = {
              ...this.form,
              id: Math.max(...this.list.map(item => item.id)) + 1,
              startTime: this.form.timeRange[0],
              endTime: this.form.timeRange[1]
            };
            this.list.unshift(newItem);
            this.$message.success('添加成功');
          }
          this.dialogVisible = false;
        }
      });
    },
    handleDelete(row) {
      this.$confirm('确认删除该活动？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const index = this.list.findIndex(item => item.id === row.id);
        if (index > -1) {
          this.list.splice(index, 1);
        }
        this.$message.success('删除成功');
      });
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
