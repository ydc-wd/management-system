<template>
  <div class="app-container">
    <el-card class="operate-container" shadow="never">
      <i class="el-icon-tickets" />
      <span>物流公司列表</span>
      <el-button size="mini" class="btn-add" style="float: right" @click="handleAdd">添加</el-button>
    </el-card>

    <div class="table-container">
      <el-table ref="logisticsTable" v-loading="listLoading" :data="list" style="width: 100%" border>
        <el-table-column label="编号" width="80" align="center">
          <template slot-scope="scope">{{ scope.row.id }}</template>
        </el-table-column>
        <el-table-column label="物流公司名称" align="center">
          <template slot-scope="scope">{{ scope.row.name }}</template>
        </el-table-column>
        <el-table-column label="物流公司代码" width="150" align="center">
          <template slot-scope="scope">{{ scope.row.code }}</template>
        </el-table-column>
        <el-table-column label="排序" width="100" align="center">
          <template slot-scope="scope">{{ scope.row.sort }}</template>
        </el-table-column>
        <el-table-column label="状态" width="100" align="center">
          <template slot-scope="scope">
            <el-switch v-model="scope.row.status" :active-value="1" :inactive-value="0" />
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
        <el-form-item label="物流公司名称：" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="物流公司代码：" prop="code">
          <el-input v-model="form.code" />
        </el-form-item>
        <el-form-item label="排序：">
          <el-input-number v-model="form.sort" :min="0" />
        </el-form-item>
        <el-form-item label="状态：">
          <el-radio-group v-model="form.status">
            <el-radio :label="1">启用</el-radio>
            <el-radio :label="0">禁用</el-radio>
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
import { logisticsCompanyList } from '@/mock/data';

export default {
  name: 'Logistics',
  data() {
    return {
      list: [],
      listLoading: false,
      dialogVisible: false,
      dialogTitle: '',
      form: {
        id: null,
        name: '',
        code: '',
        sort: 100,
        status: 1
      },
      rules: {
        name: [{ required: true, message: '请输入物流公司名称', trigger: 'blur' }],
        code: [{ required: true, message: '请输入物流公司代码', trigger: 'blur' }]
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
        this.list = logisticsCompanyList;
        this.listLoading = false;
      }, 300);
    },
    handleAdd() {
      this.dialogTitle = '添加物流公司';
      this.isEdit = false;
      this.form = {
        id: null,
        name: '',
        code: '',
        sort: 100,
        status: 1
      };
      this.dialogVisible = true;
    },
    handleUpdate(row) {
      this.dialogTitle = '编辑物流公司';
      this.isEdit = true;
      this.form = { ...row };
      this.dialogVisible = true;
    },
    handleSave() {
      this.$refs.form.validate(valid => {
        if (valid) {
          if (this.isEdit) {
            const index = this.list.findIndex(item => item.id === this.form.id);
            if (index > -1) {
              this.list.splice(index, 1, this.form);
            }
            this.$message.success('修改成功');
          } else {
            const newItem = {
              ...this.form,
              id: Math.max(...this.list.map(item => item.id)) + 1
            };
            this.list.push(newItem);
            this.$message.success('添加成功');
          }
          this.dialogVisible = false;
        }
      });
    },
    handleDelete(row) {
      this.$confirm('确认删除该物流公司？', '提示', {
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
