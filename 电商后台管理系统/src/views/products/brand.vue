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
      <el-table ref="brandTable" v-loading="listLoading" :data="list" style="width: 100%" border>
        <el-table-column label="编号" width="100" align="center">
          <template slot-scope="scope">{{ scope.row.id }}</template>
        </el-table-column>
        <el-table-column label="品牌名称" align="center">
          <template slot-scope="scope">{{ scope.row.name }}</template>
        </el-table-column>
        <el-table-column label="品牌首字母" width="100" align="center">
          <template slot-scope="scope">{{ scope.row.firstLetter }}</template>
        </el-table-column>
        <el-table-column label="品牌LOGO" width="200" align="center">
          <template slot-scope="scope">
            <img v-if="scope.row.logo" :src="scope.row.logo" style="height: 50px; max-width: 180px;">
            <span v-else>暂无</span>
          </template>
        </el-table-column>
        <el-table-column label="品牌专区大图" width="200" align="center">
          <template slot-scope="scope">
            <span v-if="scope.row.bigPic">有</span>
            <span v-else>无</span>
          </template>
        </el-table-column>
        <el-table-column label="品牌故事" align="center">
          <template slot-scope="scope">{{ scope.row.brandStory | formatBrandStory }}</template>
        </el-table-column>
        <el-table-column label="排序" width="100" align="center">
          <template slot-scope="scope">{{ scope.row.sort }}</template>
        </el-table-column>
        <el-table-column label="是否显示" width="100" align="center">
          <template slot-scope="scope">
            <el-switch v-model="scope.row.showStatus" :active-value="1" :inactive-value="0" @change="handleShowStatusChange(scope.row)" />
          </template>
        </el-table-column>
        <el-table-column label="相关" width="220" align="center">
          <template slot-scope="scope">
            <span>商品：{{ scope.row.productCount }}</span>
            <span style="margin-left: 10px">评论：{{ scope.row.productCommentCount }}</span>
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
      <el-form ref="brandForm" :model="brand" :rules="rules" label-width="150px">
        <el-form-item label="品牌名称：" prop="name">
          <el-input v-model="brand.name" />
        </el-form-item>
        <el-form-item label="品牌首字母：">
          <el-input v-model="brand.firstLetter" maxlength="1" />
        </el-form-item>
        <el-form-item label="品牌LOGO：">
          <el-input v-model="brand.logo" placeholder="请输入图片URL" />
        </el-form-item>
        <el-form-item label="品牌专区大图：">
          <el-input v-model="brand.bigPic" placeholder="请输入图片URL" />
        </el-form-item>
        <el-form-item label="品牌故事：">
          <el-input v-model="brand.brandStory" type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item label="排序：">
          <el-input v-model="brand.sort" />
        </el-form-item>
        <el-form-item label="是否显示：">
          <el-radio-group v-model="brand.showStatus">
            <el-radio :label="1">是</el-radio>
            <el-radio :label="0">否</el-radio>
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
import { brandList } from '@/mock/data';

export default {
  name: 'ProductBrand',
  filters: {
    formatBrandStory(value) {
      if (!value) return '暂无';
      return value.length > 20 ? value.substring(0, 20) + '...' : value;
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
      brand: {
        id: null,
        name: '',
        firstLetter: '',
        logo: '',
        bigPic: '',
        brandStory: '',
        sort: 0,
        showStatus: 1,
        productCount: 0,
        productCommentCount: 0
      },
      rules: {
        name: [{ required: true, message: '请输入品牌名称', trigger: 'blur' }]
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
        this.list = brandList;
        this.total = brandList.length;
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
      this.dialogTitle = '添加品牌';
      this.isEdit = false;
      this.brand = {
        id: null,
        name: '',
        firstLetter: '',
        logo: '',
        bigPic: '',
        brandStory: '',
        sort: 0,
        showStatus: 1,
        productCount: 0,
        productCommentCount: 0
      };
      this.dialogVisible = true;
    },
    handleUpdate(row) {
      this.dialogTitle = '编辑品牌';
      this.isEdit = true;
      this.brand = { ...row };
      this.dialogVisible = true;
    },
    handleSave() {
      this.$refs.brandForm.validate(valid => {
        if (valid) {
          if (this.isEdit) {
            const index = this.list.findIndex(item => item.id === this.brand.id);
            if (index > -1) {
              this.list.splice(index, 1, this.brand);
            }
            this.$message.success('修改成功');
          } else {
            const newBrand = {
              ...this.brand,
              id: Math.max(...this.list.map(item => item.id)) + 1
            };
            this.list.unshift(newBrand);
            this.total++;
            this.$message.success('添加成功');
          }
          this.dialogVisible = false;
        }
      });
    },
    handleDelete(row) {
      this.$confirm('是否要删除该品牌？', '提示', {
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
    handleShowStatusChange(row) {
      const status = row.showStatus === 1 ? '显示' : '隐藏';
      this.$message.success(`品牌 ${row.name} 已${status}`);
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
