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
            <el-input v-model="listQuery.keyword" class="input-width" placeholder="账号/昵称/手机号" clearable />
          </el-form-item>
          <el-form-item label="用户状态：">
            <el-select v-model="listQuery.status" class="input-width" placeholder="全部" clearable>
              <el-option label="启用" :value="1" />
              <el-option label="禁用" :value="0" />
            </el-select>
          </el-form-item>
          <el-form-item label="会员等级：">
            <el-select v-model="listQuery.level" class="input-width" placeholder="全部" clearable>
              <el-option label="普通会员" :value="1" />
              <el-option label="银卡会员" :value="2" />
              <el-option label="金卡会员" :value="3" />
              <el-option label="钻石会员" :value="4" />
            </el-select>
          </el-form-item>
          <el-form-item label="注册时间：">
            <el-date-picker
              v-model="listQuery.createTime"
              class="input-width"
              value-format="yyyy-MM-dd"
              type="date"
              placeholder="请选择时间"
              clearable
            />
          </el-form-item>
        </el-form>
      </div>
    </el-card>

    <el-card class="operate-container" shadow="never">
      <i class="el-icon-tickets" />
      <span>数据列表</span>
      <el-button size="mini" class="btn-add" style="float: right" @click="handleAdd">添加用户</el-button>
    </el-card>

    <div class="table-container">
      <el-table ref="userTable" v-loading="listLoading" :data="list" style="width: 100%" border>
        <el-table-column label="编号" width="80" align="center">
          <template slot-scope="scope">{{ scope.row.id }}</template>
        </el-table-column>
        <el-table-column label="用户账号" align="center">
          <template slot-scope="scope">{{ scope.row.username }}</template>
        </el-table-column>
        <el-table-column label="昵称" align="center">
          <template slot-scope="scope">{{ scope.row.nickname }}</template>
        </el-table-column>
        <el-table-column label="手机号" width="120" align="center">
          <template slot-scope="scope">{{ scope.row.phone }}</template>
        </el-table-column>
        <el-table-column label="邮箱" width="180" align="center">
          <template slot-scope="scope">{{ scope.row.email }}</template>
        </el-table-column>
        <el-table-column label="性别" width="80" align="center">
          <template slot-scope="scope">{{ scope.row.gender | formatGender }}</template>
        </el-table-column>
        <el-table-column label="会员等级" width="100" align="center">
          <template slot-scope="scope">
            <el-tag :type="getLevelType(scope.row.level)">{{ getLevelText(scope.row.level) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="积分" width="80" align="center">
          <template slot-scope="scope">{{ scope.row.integration }}</template>
        </el-table-column>
        <el-table-column label="订单数/金额" width="120" align="center">
          <template slot-scope="scope">
            <div>{{ scope.row.orderCount }}笔</div>
            <div style="color: #F56C6C;">¥{{ scope.row.orderAmount }}</div>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="80" align="center">
          <template slot-scope="scope">
            <el-switch v-model="scope.row.status" :active-value="1" :inactive-value="0" @change="handleStatusChange(scope.row)" />
          </template>
        </el-table-column>
        <el-table-column label="注册时间" width="180" align="center">
          <template slot-scope="scope">{{ scope.row.createTime }}</template>
        </el-table-column>
        <el-table-column label="操作" width="200" align="center">
          <template slot-scope="scope">
            <el-button size="mini" @click="handleUpdate(scope.row)">编辑</el-button>
            <el-button size="mini" @click="handleViewOrders(scope.row)">订单</el-button>
            <el-button size="mini" type="danger" @click="handleDelete(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <div class="pagination-container">
      <el-pagination
        background
        layout="total, sizes,prev, pager, next,jumper"
        :page-size="listQuery.pageSize"
        :page-sizes="[5,10,15]"
        :current-page.sync="listQuery.pageNum"
        :total="total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>

    <!-- 添加/编辑对话框 -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="600px">
      <el-form ref="userForm" :model="user" :rules="rules" label-width="120px">
        <el-form-item label="用户账号：" prop="username">
          <el-input v-model="user.username" :disabled="isEdit" />
        </el-form-item>
        <el-form-item label="昵称：" prop="nickname">
          <el-input v-model="user.nickname" />
        </el-form-item>
        <el-form-item label="手机号：" prop="phone">
          <el-input v-model="user.phone" />
        </el-form-item>
        <el-form-item label="邮箱：" prop="email">
          <el-input v-model="user.email" />
        </el-form-item>
        <el-form-item label="性别：">
          <el-radio-group v-model="user.gender">
            <el-radio :label="0">未知</el-radio>
            <el-radio :label="1">男</el-radio>
            <el-radio :label="2">女</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="生日：">
          <el-date-picker v-model="user.birthday" type="date" placeholder="选择日期" value-format="yyyy-MM-dd" />
        </el-form-item>
        <el-form-item label="会员等级：">
          <el-select v-model="user.level" placeholder="请选择">
            <el-option label="普通会员" :value="1" />
            <el-option label="银卡会员" :value="2" />
            <el-option label="金卡会员" :value="3" />
            <el-option label="钻石会员" :value="4" />
          </el-select>
        </el-form-item>
        <el-form-item label="积分：">
          <el-input-number v-model="user.integration" :min="0" />
        </el-form-item>
        <el-form-item label="成长值：">
          <el-input-number v-model="user.growth" :min="0" />
        </el-form-item>
        <el-form-item label="状态：">
          <el-radio-group v-model="user.status">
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
import { userList } from '@/mock/data';

export default {
  name: 'UserList',
  filters: {
    formatGender(gender) {
      const genders = { 0: '未知', 1: '男', 2: '女' };
      return genders[gender] || '未知';
    }
  },
  data() {
    return {
      listQuery: {
        keyword: '',
        status: null,
        level: null,
        createTime: '',
        pageNum: 1,
        pageSize: 10
      },
      list: [],
      total: 0,
      listLoading: false,
      dialogVisible: false,
      dialogTitle: '',
      user: {
        id: null,
        username: '',
        nickname: '',
        phone: '',
        email: '',
        gender: 1,
        birthday: '',
        level: 1,
        integration: 0,
        growth: 0,
        status: 1
      },
      rules: {
        username: [{ required: true, message: '请输入用户账号', trigger: 'blur' }],
        nickname: [{ required: true, message: '请输入昵称', trigger: 'blur' }],
        phone: [{ required: true, message: '请输入手机号', trigger: 'blur' }],
        email: [{ required: true, message: '请输入邮箱', trigger: 'blur' }]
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
        let filteredList = [...userList];
        
        if (this.listQuery.keyword) {
          filteredList = filteredList.filter(item => 
            item.username.includes(this.listQuery.keyword) ||
            item.nickname.includes(this.listQuery.keyword) ||
            item.phone.includes(this.listQuery.keyword)
          );
        }
        if (this.listQuery.status !== null) {
          filteredList = filteredList.filter(item => item.status === this.listQuery.status);
        }
        if (this.listQuery.level !== null) {
          filteredList = filteredList.filter(item => item.level === this.listQuery.level);
        }
        if (this.listQuery.createTime) {
          filteredList = filteredList.filter(item => 
            item.createTime.startsWith(this.listQuery.createTime)
          );
        }

        this.total = filteredList.length;
        const start = (this.listQuery.pageNum - 1) * this.listQuery.pageSize;
        this.list = filteredList.slice(start, start + this.listQuery.pageSize);
        this.listLoading = false;
      }, 300);
    },
    getLevelType(level) {
      const types = { 1: '', 2: 'success', 3: 'warning', 4: 'danger' };
      return types[level] || '';
    },
    getLevelText(level) {
      const texts = { 1: '普通会员', 2: '银卡会员', 3: '金卡会员', 4: '钻石会员' };
      return texts[level] || '普通会员';
    },
    handleSearchList() {
      this.listQuery.pageNum = 1;
      this.getList();
    },
    handleResetSearch() {
      this.listQuery = {
        keyword: '',
        status: null,
        level: null,
        createTime: '',
        pageNum: 1,
        pageSize: 10
      };
      this.getList();
    },
    handleAdd() {
      this.dialogTitle = '添加用户';
      this.isEdit = false;
      this.user = {
        id: null,
        username: '',
        nickname: '',
        phone: '',
        email: '',
        gender: 1,
        birthday: '',
        level: 1,
        integration: 0,
        growth: 0,
        status: 1
      };
      this.dialogVisible = true;
    },
    handleUpdate(row) {
      this.dialogTitle = '编辑用户';
      this.isEdit = true;
      this.user = { ...row };
      this.dialogVisible = true;
    },
    handleSave() {
      this.$refs.userForm.validate(valid => {
        if (valid) {
          if (this.isEdit) {
            const index = this.list.findIndex(item => item.id === this.user.id);
            if (index > -1) {
              this.list.splice(index, 1, this.user);
            }
            this.$message.success('修改成功');
          } else {
            const newUser = {
              ...this.user,
              id: Math.max(...userList.map(item => item.id)) + 1,
              createTime: new Date().toLocaleString(),
              orderCount: 0,
              orderAmount: 0
            };
            this.list.unshift(newUser);
            this.total++;
            this.$message.success('添加成功');
          }
          this.dialogVisible = false;
        }
      });
    },
    handleDelete(row) {
      this.$confirm('是否要删除该用户？', '提示', {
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
      this.$message.success(`用户 ${row.username} 已${status}`);
    },
    handleViewOrders(row) {
      this.$router.push({ path: '/orders/list', query: { memberUsername: row.username } });
    },
    handleSizeChange(val) {
      this.listQuery.pageNum = 1;
      this.listQuery.pageSize = val;
      this.getList();
    },
    handleCurrentChange(val) {
      this.listQuery.pageNum = val;
      this.getList();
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

.pagination-container {
  text-align: right;
}
</style>
