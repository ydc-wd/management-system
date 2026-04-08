<template>
  <div class="app-container">
    <el-card class="operate-container" shadow="never">
      <i class="el-icon-tickets" />
      <span>广告列表</span>
      <el-button size="mini" class="btn-add" style="float: right" @click="handleAdd">添加广告</el-button>
    </el-card>

    <div class="table-container">
      <el-table ref="adTable" v-loading="listLoading" :data="list" style="width: 100%" border>
        <el-table-column label="编号" width="80" align="center">
          <template slot-scope="scope">{{ scope.row.id }}</template>
        </el-table-column>
        <el-table-column label="广告名称" align="center">
          <template slot-scope="scope">{{ scope.row.name }}</template>
        </el-table-column>
        <el-table-column label="广告位置" width="120" align="center">
          <template slot-scope="scope">{{ getTypeText(scope.row.type) }}</template>
        </el-table-column>
        <el-table-column label="广告图片" width="200" align="center">
          <template slot-scope="scope">
            <img :src="scope.row.pic" style="height: 60px; max-width: 180px;">
          </template>
        </el-table-column>
        <el-table-column label="开始时间" width="180" align="center">
          <template slot-scope="scope">{{ scope.row.startTime }}</template>
        </el-table-column>
        <el-table-column label="结束时间" width="180" align="center">
          <template slot-scope="scope">{{ scope.row.endTime }}</template>
        </el-table-column>
        <el-table-column label="上线/下线" width="100" align="center">
          <template slot-scope="scope">
            <el-switch v-model="scope.row.status" :active-value="1" :inactive-value="0" />
          </template>
        </el-table-column>
        <el-table-column label="点击数/订单数" width="120" align="center">
          <template slot-scope="scope">{{ scope.row.clickCount }} / {{ scope.row.orderCount }}</template>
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
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="600px">
      <el-form ref="form" :model="form" :rules="rules" label-width="120px">
        <el-form-item label="广告名称：" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="广告位置：" prop="type">
          <el-select v-model="form.type" placeholder="请选择">
            <el-option label="PC首页轮播" :value="0" />
            <el-option label="APP首页轮播" :value="1" />
            <el-option label="分类页面广告" :value="2" />
          </el-select>
        </el-form-item>
        <el-form-item label="广告图片：">
          <el-input v-model="form.pic" placeholder="请输入图片URL" />
        </el-form-item>
        <el-form-item label="广告时间：" prop="timeRange">
          <el-date-picker
            v-model="form.timeRange"
            type="datetimerange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="yyyy-MM-dd HH:mm:ss"
          />
        </el-form-item>
        <el-form-item label="上下线状态：">
          <el-radio-group v-model="form.status">
            <el-radio :label="1">上线</el-radio>
            <el-radio :label="0">下线</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="链接地址：">
          <el-input v-model="form.url" placeholder="请输入跳转链接" />
        </el-form-item>
        <el-form-item label="备注：">
          <el-input v-model="form.note" type="textarea" :rows="3" />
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
import { advertisementList } from '@/mock/data';

export default {
  name: 'Advertisement',
  data() {
    return {
      list: [],
      listLoading: false,
      dialogVisible: false,
      dialogTitle: '',
      form: {
        id: null,
        name: '',
        type: 0,
        pic: '',
        timeRange: [],
        status: 1,
        url: '',
        note: ''
      },
      rules: {
        name: [{ required: true, message: '请输入广告名称', trigger: 'blur' }],
        type: [{ required: true, message: '请选择广告位置', trigger: 'change' }],
        timeRange: [{ required: true, message: '请选择广告时间', trigger: 'change' }]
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
        this.list = advertisementList;
        this.listLoading = false;
      }, 300);
    },
    getTypeText(type) {
      const types = { 0: 'PC首页轮播', 1: 'APP首页轮播', 2: '分类页面广告' };
      return types[type] || '未知';
    },
    handleAdd() {
      this.dialogTitle = '添加广告';
      this.isEdit = false;
      this.form = {
        id: null,
        name: '',
        type: 0,
        pic: '',
        timeRange: [],
        status: 1,
        url: '',
        note: ''
      };
      this.dialogVisible = true;
    },
    handleUpdate(row) {
      this.dialogTitle = '编辑广告';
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
                endTime: this.form.timeRange[1],
                clickCount: this.list[index].clickCount,
                orderCount: this.list[index].orderCount
              };
            }
            this.$message.success('修改成功');
          } else {
            const newItem = {
              ...this.form,
              id: Math.max(...this.list.map(item => item.id)) + 1,
              startTime: this.form.timeRange[0],
              endTime: this.form.timeRange[1],
              clickCount: 0,
              orderCount: 0
            };
            this.list.unshift(newItem);
            this.$message.success('添加成功');
          }
          this.dialogVisible = false;
        }
      });
    },
    handleDelete(row) {
      this.$confirm('确认删除该广告？', '提示', {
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
