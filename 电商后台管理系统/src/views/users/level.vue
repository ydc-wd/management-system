<template>
  <div class="app-container">
    <el-card class="operate-container" shadow="never">
      <i class="el-icon-tickets" />
      <span>会员等级设置</span>
      <el-button size="mini" class="btn-add" style="float: right" @click="handleAdd">添加等级</el-button>
    </el-card>

    <div class="table-container">
      <el-table ref="levelTable" v-loading="listLoading" :data="list" style="width: 100%" border>
        <el-table-column label="编号" width="80" align="center">
          <template slot-scope="scope">{{ scope.row.id }}</template>
        </el-table-column>
        <el-table-column label="等级名称" align="center">
          <template slot-scope="scope">{{ scope.row.name }}</template>
        </el-table-column>
        <el-table-column label="所需成长值" width="120" align="center">
          <template slot-scope="scope">{{ scope.row.growthPoint }}</template>
        </el-table-column>
        <el-table-column label="默认等级" width="100" align="center">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.defaultStatus === 1" type="success">是</el-tag>
            <el-tag v-else type="info">否</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="免邮标准" width="120" align="center">
          <template slot-scope="scope">¥{{ scope.row.freeFreightPoint }}</template>
        </el-table-column>
        <el-table-column label="评论奖励" width="100" align="center">
          <template slot-scope="scope">{{ scope.row.commentGrowthPoint }}积分</template>
        </el-table-column>
        <el-table-column label="特权" min-width="250" align="center">
          <template slot-scope="scope">{{ scope.row.privilege }}</template>
        </el-table-column>
        <el-table-column label="状态" width="100" align="center">
          <template slot-scope="scope">
            <el-switch v-model="scope.row.status" :active-value="1" :inactive-value="0" />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" align="center">
          <template slot-scope="scope">
            <el-button size="mini" @click="handleUpdate(scope.row)">编辑</el-button>
            <el-button size="mini" type="danger" :disabled="scope.row.defaultStatus === 1" @click="handleDelete(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 添加/编辑对话框 -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="600px">
      <el-form ref="levelForm" :model="level" :rules="rules" label-width="150px">
        <el-form-item label="等级名称：" prop="name">
          <el-input v-model="level.name" />
        </el-form-item>
        <el-form-item label="所需成长值：" prop="growthPoint">
          <el-input-number v-model="level.growthPoint" :min="0" />
        </el-form-item>
        <el-form-item label="是否默认等级：">
          <el-radio-group v-model="level.defaultStatus">
            <el-radio :label="1">是</el-radio>
            <el-radio :label="0">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="免邮标准：">
          <el-input-number v-model="level.freeFreightPoint" :min="0" />
          <span style="margin-left: 10px; color: #909399;">满此金额免邮费，0表示不免邮</span>
        </el-form-item>
        <el-form-item label="评论奖励：">
          <el-input-number v-model="level.commentGrowthPoint" :min="0" />
          <span style="margin-left: 10px;">积分</span>
        </el-form-item>
        <el-form-item label="等级特权：">
          <el-input v-model="level.privilege" type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item label="状态：">
          <el-radio-group v-model="level.status">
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
import { userLevels } from '@/mock/data';

export default {
  name: 'UserLevel',
  data() {
    return {
      list: [],
      listLoading: false,
      dialogVisible: false,
      dialogTitle: '',
      level: {
        id: null,
        name: '',
        growthPoint: 0,
        defaultStatus: 0,
        freeFreightPoint: 0,
        commentGrowthPoint: 0,
        privilege: '',
        status: 1
      },
      rules: {
        name: [{ required: true, message: '请输入等级名称', trigger: 'blur' }],
        growthPoint: [{ required: true, message: '请输入所需成长值', trigger: 'blur' }]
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
        this.list = userLevels;
        this.listLoading = false;
      }, 300);
    },
    handleAdd() {
      this.dialogTitle = '添加等级';
      this.isEdit = false;
      this.level = {
        id: null,
        name: '',
        growthPoint: 0,
        defaultStatus: 0,
        freeFreightPoint: 0,
        commentGrowthPoint: 0,
        privilege: '',
        status: 1
      };
      this.dialogVisible = true;
    },
    handleUpdate(row) {
      this.dialogTitle = '编辑等级';
      this.isEdit = true;
      this.level = { ...row };
      this.dialogVisible = true;
    },
    handleSave() {
      this.$refs.levelForm.validate(valid => {
        if (valid) {
          if (this.isEdit) {
            const index = this.list.findIndex(item => item.id === this.level.id);
            if (index > -1) {
              this.list.splice(index, 1, this.level);
            }
            this.$message.success('修改成功');
          } else {
            const newLevel = {
              ...this.level,
              id: Math.max(...this.list.map(item => item.id)) + 1,
              createTime: new Date().toLocaleString()
            };
            this.list.push(newLevel);
            this.$message.success('添加成功');
          }
          this.dialogVisible = false;
        }
      });
    },
    handleDelete(row) {
      this.$confirm('是否要删除该等级？', '提示', {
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
