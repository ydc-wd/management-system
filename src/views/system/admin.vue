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
            <el-input v-model="listQuery.keyword" class="input-width" placeholder="账号/昵称" clearable />
          </el-form-item>
          <el-form-item label="状态：">
            <el-select v-model="listQuery.status" class="input-width" placeholder="全部" clearable>
              <el-option label="启用" :value="1" />
              <el-option label="禁用" :value="0" />
            </el-select>
          </el-form-item>
        </el-form>
      </div>
    </el-card>

    <el-card class="operate-container" shadow="never">
      <i class="el-icon-tickets" />
      <span>管理员列表</span>
      <el-button size="mini" class="btn-add" style="float: right" @click="handleAdd">添加管理员</el-button>
    </el-card>

    <div class="table-container">
      <el-table ref="adminTable" v-loading="listLoading" :data="list" style="width: 100%" border>
        <el-table-column label="编号" width="80" align="center">
          <template slot-scope="scope">{{ scope.row.id }}</template>
        </el-table-column>
        <el-table-column label="账号" align="center">
          <template slot-scope="scope">{{ scope.row.username }}</template>
        </el-table-column>
        <el-table-column label="昵称" align="center">
          <template slot-scope="scope">{{ scope.row.nickname }}</template>
        </el-table-column>
        <el-table-column label="邮箱" width="180" align="center">
          <template slot-scope="scope">{{ scope.row.email }}</template>
        </el-table-column>
        <el-table-column label="最后登录" width="180" align="center">
          <template slot-scope="scope">{{ scope.row.loginTime }}</template>
        </el-table-column>
        <el-table-column label="状态" width="100" align="center">
          <template slot-scope="scope">
            <el-switch v-model="scope.row.status" :active-value="1" :inactive-value="0" @change="handleStatusChange(scope.row)" />
          </template>
        </el-table-column>
        <el-table-column label="创建时间" width="180" align="center">
          <template slot-scope="scope">{{ scope.row.createTime }}</template>
        </el-table-column>
        <el-table-column label="操作" width="200" align="center">
          <template slot-scope="scope">
            <el-button size="mini" @click="handleUpdate(scope.row)">编辑</el-button>
            <el-button size="mini" type="danger" @click="handleDelete(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 添加/编辑对话框 -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="500px">
      <el-form ref="adminForm" :model="admin" :rules="rules" label-width="120px">
        <el-form-item label="账号：" prop="username">
          <el-input v-model="admin.username" :disabled="isEdit" />
        </el-form-item>
        <el-form-item label="昵称：" prop="nickname">
          <el-input v-model="admin.nickname" />
        </el-form-item>
        <el-form-item label="邮箱：" prop="email">
          <el-input v-model="admin.email" />
        </el-form-item>
        <el-form-item v-if="!isEdit" label="密码：" prop="password">
          <el-input v-model="admin.password" type="password" placeholder="请输入密码" />
        </el-form-item>
        <el-form-item label="角色：" prop="roleId">
          <el-select v-model="admin.roleId" placeholder="请选择角色">
            <el-option v-for="role in roleList" :key="role.id" :label="role.name" :value="role.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态：">
          <el-radio-group v-model="admin.status">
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
import { adminList } from '@/mock/data';

export default {
  name: 'Admin',
  data() {
    return {
      listQuery: {
        keyword: '',
        status: null,
        pageNum: 1,
        pageSize: 10
      },
      list: [],
      total: 0,
      listLoading: false,
      dialogVisible: false,
      dialogTitle: '',
      admin: {
        id: null,
        username: '',
        nickname: '',
        email: '',
        password: '',
        roleId: null,
        status: 1
      },
      rules: {
        username: [{ required: true, message: '请输入账号', trigger: 'blur' }],
        nickname: [{ required: true, message: '请输入昵称', trigger: 'blur' }],
        email: [{ required: true, message: '请输入邮箱', trigger: 'blur' }],
        password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
        roleId: [{ required: true, message: '请选择角色', trigger: 'change' }]
      },
      isEdit: false,
      roleList: [
        { id: 1, name: '超级管理员' },
        { id: 2, name: '运营人员' },
        { id: 3, name: '客服人员' },
        { id: 4, name: '财务人员' }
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
        let filteredList = [...adminList];
        
        if (this.listQuery.keyword) {
          filteredList = filteredList.filter(item => 
            item.username.includes(this.listQuery.keyword) ||
            item.nickname.includes(this.listQuery.keyword)
          );
        }
        if (this.listQuery.status !== null) {
          filteredList = filteredList.filter(item => item.status === this.listQuery.status);
        }

        this.total = filteredList.length;
        const start = (this.listQuery.pageNum - 1) * this.listQuery.pageSize;
        this.list = filteredList.slice(start, start + this.listQuery.pageSize);
        this.listLoading = false;
      }, 300);
    },
    handleSearchList() {
      this.listQuery.pageNum = 1;
      this.getList();
    },
    handleResetSearch() {
      this.listQuery = {
        keyword: '',
        status: null,
        pageNum: 1,
        pageSize: 10
      };
      this.getList();
    },
    handleAdd() {
      this.dialogTitle = '添加管理员';
      this.isEdit = false;
      this.admin = {
        id: null,
        username: '',
        nickname: '',
        email: '',
        password: '',
        roleId: null,
        status: 1
      };
      this.dialogVisible = true;
    },
    handleUpdate(row) {
      this.dialogTitle = '编辑管理员';
      this.isEdit = true;
      this.admin = { 
        ...row,
        password: ''
      };
      this.dialogVisible = true;
    },
    handleSave() {
      this.$refs.adminForm.validate(valid => {
        if (valid) {
          if (this.isEdit) {
            const index = this.list.findIndex(item => item.id === this.admin.id);
            if (index > -1) {
              this.list.splice(index, 1, this.admin);
            }
            this.$message.success('修改成功');
          } else {
            const newAdmin = {
              ...this.admin,
              id: Math.max(...adminList.map(item => item.id)) + 1,
              loginTime: '-',
              createTime: new Date().toLocaleString()
            };
            this.list.unshift(newAdmin);
            this.total++;
            this.$message.success('添加成功');
          }
          this.dialogVisible = false;
        }
      });
    },
    handleDelete(row) {
      this.$confirm('是否要删除该管理员？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const index = this.list.findIndex(item => item.id === row.id);
        if (index > -1) {
          this.list.splice(index, 1);
          this.total--;
        }
        this.$message.success('删除成功');
      });
    },
    handleStatusChange(row) {
      const status = row.status === 1 ? '启用' : '禁用';
      this.$message.success(`管理员 ${row.username} 已${status}`);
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
</style>
