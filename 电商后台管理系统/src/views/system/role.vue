<template>
  <div class="app-container">
    <el-card class="operate-container" shadow="never">
      <i class="el-icon-tickets" />
      <span>角色列表</span>
      <el-button size="mini" class="btn-add" style="float: right" @click="handleAdd">添加角色</el-button>
    </el-card>

    <div class="table-container">
      <el-table ref="roleTable" v-loading="listLoading" :data="list" style="width: 100%" border>
        <el-table-column label="编号" width="80" align="center">
          <template slot-scope="scope">{{ scope.row.id }}</template>
        </el-table-column>
        <el-table-column label="角色名称" align="center">
          <template slot-scope="scope">{{ scope.row.name }}</template>
        </el-table-column>
        <el-table-column label="描述" align="center">
          <template slot-scope="scope">{{ scope.row.description }}</template>
        </el-table-column>
        <el-table-column label="管理员数量" width="120" align="center">
          <template slot-scope="scope">{{ scope.row.adminCount }}</template>
        </el-table-column>
        <el-table-column label="状态" width="100" align="center">
          <template slot-scope="scope">
            <el-switch v-model="scope.row.status" :active-value="1" :inactive-value="0" />
          </template>
        </el-table-column>
        <el-table-column label="创建时间" width="180" align="center">
          <template slot-scope="scope">{{ scope.row.createTime }}</template>
        </el-table-column>
        <el-table-column label="操作" width="200" align="center">
          <template slot-scope="scope">
            <el-button size="mini" @click="handleUpdate(scope.row)">编辑</el-button>
            <el-button size="mini" type="primary" @click="handleSetPermission(scope.row)">分配权限</el-button>
            <el-button size="mini" type="danger" :disabled="scope.row.adminCount > 0" @click="handleDelete(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 添加/编辑对话框 -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="500px">
      <el-form ref="roleForm" :model="role" :rules="rules" label-width="100px">
        <el-form-item label="角色名称：" prop="name">
          <el-input v-model="role.name" />
        </el-form-item>
        <el-form-item label="描述：">
          <el-input v-model="role.description" type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item label="状态：">
          <el-radio-group v-model="role.status">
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

    <!-- 分配权限对话框 -->
    <el-dialog title="分配权限" :visible.sync="permissionDialogVisible" width="500px">
      <el-tree
        ref="permissionTree"
        :data="permissionTreeData"
        show-checkbox
        node-key="id"
        :default-expand-all="true"
        :default-checked-keys="checkedKeys"
        :props="{ label: 'name', children: 'children' }"
      />
      <span slot="footer" class="dialog-footer">
        <el-button @click="permissionDialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSavePermission">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { roleList } from '@/mock/data';

export default {
  name: 'Role',
  data() {
    return {
      list: [],
      listLoading: false,
      dialogVisible: false,
      dialogTitle: '',
      role: {
        id: null,
        name: '',
        description: '',
        status: 1
      },
      rules: {
        name: [{ required: true, message: '请输入角色名称', trigger: 'blur' }]
      },
      isEdit: false,
      permissionDialogVisible: false,
      currentRole: null,
      checkedKeys: [],
      permissionTreeData: [
        {
          id: 1,
          name: '仪表盘',
          children: [
            { id: 11, name: '查看仪表盘' }
          ]
        },
        {
          id: 2,
          name: '商品管理',
          children: [
            { id: 21, name: '商品列表' },
            { id: 22, name: '添加/编辑商品' },
            { id: 23, name: '商品分类' },
            { id: 24, name: '品牌管理' },
            { id: 25, name: '库存管理' }
          ]
        },
        {
          id: 3,
          name: '订单管理',
          children: [
            { id: 31, name: '订单列表' },
            { id: 32, name: '订单详情' },
            { id: 33, name: '发货管理' },
            { id: 34, name: '退款处理' },
            { id: 35, name: '评价管理' }
          ]
        },
        {
          id: 4,
          name: '用户管理',
          children: [
            { id: 41, name: '用户列表' },
            { id: 42, name: '会员等级' },
            { id: 43, name: '积分管理' }
          ]
        },
        {
          id: 5,
          name: '营销推广',
          children: [
            { id: 51, name: '优惠券' },
            { id: 52, name: '秒杀活动' },
            { id: 53, name: '满减活动' },
            { id: 54, name: '广告管理' }
          ]
        },
        {
          id: 6,
          name: '数据统计',
          children: [
            { id: 61, name: '数据概览' },
            { id: 62, name: '销售统计' },
            { id: 63, name: '流量分析' }
          ]
        },
        {
          id: 7,
          name: '系统设置',
          children: [
            { id: 71, name: '基础设置' },
            { id: 72, name: '物流设置' },
            { id: 73, name: '管理员管理' },
            { id: 74, name: '角色权限' }
          ]
        }
      ]
    };
  },
  created() {
    this.getList();
  },
  methods: {
    getList() {
      this.listLoading = true;
      setTimeout(() => {
        this.list = roleList;
        this.listLoading = false;
      }, 300);
    },
    handleAdd() {
      this.dialogTitle = '添加角色';
      this.isEdit = false;
      this.role = {
        id: null,
        name: '',
        description: '',
        status: 1
      };
      this.dialogVisible = true;
    },
    handleUpdate(row) {
      this.dialogTitle = '编辑角色';
      this.isEdit = true;
      this.role = { ...row };
      this.dialogVisible = true;
    },
    handleSave() {
      this.$refs.roleForm.validate(valid => {
        if (valid) {
          if (this.isEdit) {
            const index = this.list.findIndex(item => item.id === this.role.id);
            if (index > -1) {
              this.list.splice(index, 1, { ...this.role, adminCount: this.list[index].adminCount });
            }
            this.$message.success('修改成功');
          } else {
            const newRole = {
              ...this.role,
              id: Math.max(...this.list.map(item => item.id)) + 1,
              adminCount: 0,
              createTime: new Date().toLocaleString()
            };
            this.list.push(newRole);
            this.$message.success('添加成功');
          }
          this.dialogVisible = false;
        }
      });
    },
    handleDelete(row) {
      this.$confirm('确认删除该角色？', '提示', {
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
    },
    handleSetPermission(row) {
      this.currentRole = row;
      // 模拟加载该角色的权限
      if (row.id === 1) {
        this.checkedKeys = [11, 21, 22, 23, 24, 25, 31, 32, 33, 34, 35, 41, 42, 43, 51, 52, 53, 54, 61, 62, 63, 71, 72, 73, 74];
      } else if (row.id === 2) {
        this.checkedKeys = [11, 21, 22, 23, 24, 25, 31, 32, 33, 51, 52, 53, 54];
      } else {
        this.checkedKeys = [];
      }
      this.permissionDialogVisible = true;
    },
    handleSavePermission() {
      const checkedKeys = this.$refs.permissionTree.getCheckedKeys();
      this.$message.success(`已为角色 ${this.currentRole.name} 分配 ${checkedKeys.length} 项权限`);
      this.permissionDialogVisible = false;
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
