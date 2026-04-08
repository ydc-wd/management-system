<template>
  <div class="app-container">
    <el-card class="filter-container" shadow="never">
      <div>
        <i class="el-icon-search" />
        <span>筛选搜索</span>
        <el-button style="float:right" type="primary" size="small" @click="handleSearchList">查询</el-button>
        <el-button style="float:right;margin-right: 15px" size="small" @click="handleResetSearch">重置</el-button>
      </div>
    </el-card>

    <el-card class="operate-container" shadow="never">
      <i class="el-icon-tickets" />
      <span>数据列表</span>
      <el-button size="mini" class="btn-add" style="float: right" @click="handleAdd">添加</el-button>
    </el-card>

    <div class="table-container">
      <el-table ref="categoryTable" v-loading="listLoading" :data="list" style="width: 100%" border>
        <el-table-column label="编号" width="100" align="center">
          <template slot-scope="scope">{{ scope.row.id }}</template>
        </el-table-column>
        <el-table-column label="分类名称" align="center">
          <template slot-scope="scope">{{ scope.row.name }}</template>
        </el-table-column>
        <el-table-column label="级别" width="100" align="center">
          <template slot-scope="scope">{{ scope.row.level | levelFilter }}</template>
        </el-table-column>
        <el-table-column label="商品数量" width="100" align="center">
          <template slot-scope="scope">{{ scope.row.productCount }}</template>
        </el-table-column>
        <el-table-column label="数量单位" width="100" align="center">
          <template slot-scope="scope">{{ scope.row.productUnit }}</template>
        </el-table-column>
        <el-table-column label="导航栏" width="100" align="center">
          <template slot-scope="scope">
            <el-switch v-model="scope.row.navStatus" :active-value="1" :inactive-value="0" />
          </template>
        </el-table-column>
        <el-table-column label="是否显示" width="100" align="center">
          <template slot-scope="scope">
            <el-switch v-model="scope.row.showStatus" :active-value="1" :inactive-value="0" />
          </template>
        </el-table-column>
        <el-table-column label="排序" width="100" align="center">
          <template slot-scope="scope">{{ scope.row.sort }}</template>
        </el-table-column>
        <el-table-column label="设置" width="120" align="center">
          <template slot-scope="scope">
            <el-button size="mini" :disabled="scope.row.level | disableNextLevel" @click="handleShowNextLevel(scope.row)">查看下级</el-button>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" align="center">
          <template slot-scope="scope">
            <el-button size="mini" @click="handleUpdate(scope.row)">编辑</el-button>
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
      <el-form ref="categoryForm" :model="category" :rules="rules" label-width="150px">
        <el-form-item label="分类名称：" prop="name">
          <el-input v-model="category.name" />
        </el-form-item>
        <el-form-item label="上级分类：">
          <el-select v-model="category.parentId" placeholder="请选择分类" clearable>
            <el-option v-for="item in parentCategoryList" :key="item.id" :label="item.name" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="数量单位：">
          <el-input v-model="category.productUnit" />
        </el-form-item>
        <el-form-item label="排序：">
          <el-input v-model="category.sort" />
        </el-form-item>
        <el-form-item label="是否显示：">
          <el-radio-group v-model="category.showStatus">
            <el-radio :label="1">是</el-radio>
            <el-radio :label="0">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="是否显示在导航栏：">
          <el-radio-group v-model="category.navStatus">
            <el-radio :label="1">是</el-radio>
            <el-radio :label="0">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="分类图标：">
          <el-input v-model="category.icon" />
        </el-form-item>
        <el-form-item label="关键词：">
          <el-input v-model="category.keywords" type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item label="分类描述：">
          <el-input v-model="category.description" type="textarea" :rows="3" />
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
import { categoryList } from '@/mock/data';

export default {
  name: 'ProductCategory',
  filters: {
    levelFilter(value) {
      const levels = { 0: '一级', 1: '二级', 2: '三级' };
      return levels[value] || value;
    },
    disableNextLevel(value) {
      return value >= 2;
    }
  },
  data() {
    return {
      list: [],
      total: 0,
      listLoading: false,
      listQuery: {
        pageNum: 1,
        pageSize: 10
      },
      dialogVisible: false,
      dialogTitle: '',
      category: {
        id: null,
        name: '',
        parentId: null,
        productUnit: '',
        sort: 0,
        showStatus: 1,
        navStatus: 0,
        icon: '',
        keywords: '',
        description: ''
      },
      rules: {
        name: [{ required: true, message: '请输入分类名称', trigger: 'blur' }]
      },
      isEdit: false
    };
  },
  computed: {
    parentCategoryList() {
      return this.list.filter(item => item.level < 2);
    }
  },
  created() {
    this.getList();
  },
  methods: {
    getList() {
      this.listLoading = true;
      setTimeout(() => {
        this.list = categoryList;
        this.total = categoryList.length;
        this.listLoading = false;
      }, 300);
    },
    handleSearchList() {
      this.listQuery.pageNum = 1;
      this.getList();
    },
    handleResetSearch() {
      this.listQuery.pageNum = 1;
      this.getList();
    },
    handleAdd() {
      this.dialogTitle = '添加商品分类';
      this.isEdit = false;
      this.category = {
        id: null,
        name: '',
        parentId: null,
        productUnit: '',
        sort: 0,
        showStatus: 1,
        navStatus: 0,
        icon: '',
        keywords: '',
        description: ''
      };
      this.dialogVisible = true;
    },
    handleUpdate(row) {
      this.dialogTitle = '编辑商品分类';
      this.isEdit = true;
      this.category = { ...row };
      this.dialogVisible = true;
    },
    handleSave() {
      this.$refs.categoryForm.validate(valid => {
        if (valid) {
          if (this.isEdit) {
            const index = this.list.findIndex(item => item.id === this.category.id);
            if (index > -1) {
              this.list.splice(index, 1, this.category);
            }
            this.$message.success('修改成功');
          } else {
            const newCategory = {
              ...this.category,
              id: Math.max(...this.list.map(item => item.id)) + 1,
              level: this.category.parentId ? 1 : 0,
              productCount: 0
            };
            this.list.unshift(newCategory);
            this.total++;
            this.$message.success('添加成功');
          }
          this.dialogVisible = false;
        }
      });
    },
    handleDelete(row) {
      this.$confirm('是否要删除该分类？', '提示', {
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
    handleShowNextLevel(row) {
      this.$message.info(`查看 ${row.name} 的下级分类`);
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
