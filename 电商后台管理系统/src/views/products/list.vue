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
            <el-input v-model="listQuery.keyword" class="input-width" placeholder="商品名称" clearable />
          </el-form-item>
          <el-form-item label="商品货号：">
            <el-input v-model="listQuery.productSn" class="input-width" placeholder="商品货号" clearable />
          </el-form-item>
          <el-form-item label="商品分类：">
            <el-select v-model="listQuery.productCategoryId" placeholder="请选择" clearable class="input-width">
              <el-option v-for="item in productCateList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="商品品牌：">
            <el-select v-model="listQuery.brandId" placeholder="请选择" clearable class="input-width">
              <el-option v-for="item in brandList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="上架状态：">
            <el-select v-model="listQuery.publishStatus" placeholder="全部" clearable class="input-width">
              <el-option label="上架" :value="1" />
              <el-option label="下架" :value="0" />
            </el-select>
          </el-form-item>
          <el-form-item label="审核状态：">
            <el-select v-model="listQuery.verifyStatus" placeholder="全部" clearable class="input-width">
              <el-option label="审核通过" :value="1" />
              <el-option label="未审核" :value="0" />
            </el-select>
          </el-form-item>
        </el-form>
      </div>
    </el-card>

    <el-card class="operate-container" shadow="never">
      <i class="el-icon-tickets" />
      <span>数据列表</span>
      <el-button size="mini" class="btn-add" style="float: right; margin-left: 10px" @click="handleAddProduct">添加</el-button>
      <el-button size="mini" class="btn-add" style="float: right; margin-left: 10px" @click="handleShowCategory">商品分类</el-button>
      <el-button size="mini" class="btn-add" style="float: right" @click="handleShowBrand">商品品牌</el-button>
    </el-card>

    <div class="table-container">
      <el-table ref="productTable" v-loading="listLoading" :data="list" style="width: 100%" border>
        <el-table-column type="selection" width="60" align="center" />
        <el-table-column label="编号" width="100" align="center">
          <template slot-scope="scope">{{ scope.row.id }}</template>
        </el-table-column>
        <el-table-column label="商品图片" width="120" align="center">
          <template slot-scope="scope">
            <img style="height: 80px" :src="scope.row.pic">
          </template>
        </el-table-column>
        <el-table-column label="商品名称" align="center">
          <template slot-scope="scope">
            <p>{{ scope.row.name }}</p>
            <p>品牌：{{ scope.row.brandName }}</p>
          </template>
        </el-table-column>
        <el-table-column label="价格/货号" width="120" align="center">
          <template slot-scope="scope">
            <p>价格：¥{{ scope.row.price }}</p>
            <p>货号：{{ scope.row.productSn }}</p>
          </template>
        </el-table-column>
        <el-table-column label="标签" width="140" align="center">
          <template slot-scope="scope">
            <p>
              上架：
              <el-switch v-model="scope.row.publishStatus" :active-value="1" :inactive-value="0" @change="handlePublishStatusChange(scope.row)" />
            </p>
            <p>
              新品：
              <el-switch v-model="scope.row.newStatus" :active-value="1" :inactive-value="0" />
            </p>
            <p>
              推荐：
              <el-switch v-model="scope.row.recommandStatus" :active-value="1" :inactive-value="0" />
            </p>
          </template>
        </el-table-column>
        <el-table-column label="排序" width="100" align="center">
          <template slot-scope="scope">{{ scope.row.sort }}</template>
        </el-table-column>
        <el-table-column label="SKU库存" width="100" align="center">
          <template slot-scope="scope">
            <el-button type="primary" size="mini" @click="handleShowSku(scope.row)">查看</el-button>
          </template>
        </el-table-column>
        <el-table-column label="销量" width="100" align="center">
          <template slot-scope="scope">{{ scope.row.sale }}</template>
        </el-table-column>
        <el-table-column label="审核状态" width="100" align="center">
          <template slot-scope="scope">
            <p>{{ scope.row.verifyStatus | verifyStatusFilter }}</p>
            <p>
              <el-button type="text" @click="handleShowVerifyDetail(scope.row)">审核详情</el-button>
            </p>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="160" align="center">
          <template slot-scope="scope">
            <p>
              <el-button size="mini" @click="handleUpdateProduct(scope.row)">编辑</el-button>
              <el-button size="mini" type="danger" @click="handleDelete(scope.row)">删除</el-button>
            </p>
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

    <!-- SKU库存对话框 -->
    <el-dialog title="SKU库存信息" :visible.sync="skuDialogVisible" width="600px">
      <el-table :data="skuList" border>
        <el-table-column property="skuCode" label="SKU编号" />
        <el-table-column property="price" label="销售价格" />
        <el-table-column property="stock" label="库存数量" />
        <el-table-column label="操作" width="100" align="center">
          <template slot-scope="scope">
            <el-button type="primary" size="mini" @click="handleEditSku(scope.row)">编辑</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>

    <!-- 编辑SKU对话框 -->
    <el-dialog title="编辑SKU库存" :visible.sync="editSkuDialogVisible" width="400px">
      <el-form :model="currentSku" label-width="100px">
        <el-form-item label="SKU编号：">
          <span>{{ currentSku.skuCode }}</span>
        </el-form-item>
        <el-form-item label="销售价格：">
          <el-input v-model="currentSku.price" />
        </el-form-item>
        <el-form-item label="库存数量：">
          <el-input-number v-model="currentSku.stock" :min="0" />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="editSkuDialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSaveSku">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { productList, brandList, categoryList } from '@/mock/data';

export default {
  name: 'ProductList',
  filters: {
    verifyStatusFilter(status) {
      return status === 1 ? '审核通过' : '未审核';
    }
  },
  data() {
    return {
      listQuery: {
        keyword: '',
        productSn: '',
        productCategoryId: null,
        brandId: null,
        publishStatus: null,
        verifyStatus: null,
        pageNum: 1,
        pageSize: 10
      },
      list: [],
      total: 0,
      listLoading: false,
      brandList: [],
      productCateList: [],
      skuDialogVisible: false,
      skuList: [],
      editSkuDialogVisible: false,
      currentSku: {}
    };
  },
  created() {
    this.getList();
    this.getBrandList();
    this.getProductCateList();
  },
  methods: {
    getList() {
      this.listLoading = true;
      setTimeout(() => {
        let filteredList = [...productList];
        
        if (this.listQuery.keyword) {
          filteredList = filteredList.filter(item => 
            item.name.includes(this.listQuery.keyword)
          );
        }
        if (this.listQuery.productSn) {
          filteredList = filteredList.filter(item => 
            item.productSn.includes(this.listQuery.productSn)
          );
        }
        if (this.listQuery.productCategoryId) {
          filteredList = filteredList.filter(item => 
            item.productCategoryId === this.listQuery.productCategoryId
          );
        }
        if (this.listQuery.brandId) {
          filteredList = filteredList.filter(item => 
            item.brandId === this.listQuery.brandId
          );
        }
        if (this.listQuery.publishStatus !== null) {
          filteredList = filteredList.filter(item => 
            item.publishStatus === this.listQuery.publishStatus
          );
        }
        if (this.listQuery.verifyStatus !== null) {
          filteredList = filteredList.filter(item => 
            item.verifyStatus === this.listQuery.verifyStatus
          );
        }

        this.total = filteredList.length;
        const start = (this.listQuery.pageNum - 1) * this.listQuery.pageSize;
        this.list = filteredList.slice(start, start + this.listQuery.pageSize);
        this.listLoading = false;
      }, 300);
    },
    getBrandList() {
      this.brandList = brandList.map(item => ({
        label: item.name,
        value: item.id
      }));
    },
    getProductCateList() {
      this.productCateList = categoryList.map(item => ({
        label: item.name,
        value: item.id
      }));
    },
    handleSearchList() {
      this.listQuery.pageNum = 1;
      this.getList();
    },
    handleResetSearch() {
      this.listQuery = {
        keyword: '',
        productSn: '',
        productCategoryId: null,
        brandId: null,
        publishStatus: null,
        verifyStatus: null,
        pageNum: 1,
        pageSize: 10
      };
      this.getList();
    },
    handleAddProduct() {
      this.$router.push({ path: '/products/add' }).catch(() => {});
    },
    handleShowCategory() {
      this.$router.push({ path: '/products/category' }).catch(() => {});
    },
    handleShowBrand() {
      this.$router.push({ path: '/products/brand' }).catch(() => {});
    },
    handleSizeChange(val) {
      this.listQuery.pageNum = 1;
      this.listQuery.pageSize = val;
      this.getList();
    },
    handleCurrentChange(val) {
      this.listQuery.pageNum = val;
      this.getList();
    },
    handlePublishStatusChange(row) {
      const status = row.publishStatus === 1 ? '上架' : '下架';
      this.$message.success(`商品 ${row.name} 已${status}`);
    },
    handleShowSku(row) {
      this.skuList = row.skuList || [];
      this.skuDialogVisible = true;
    },
    handleEditSku(row) {
      this.currentSku = { ...row };
      this.editSkuDialogVisible = true;
    },
    handleSaveSku() {
      const index = this.skuList.findIndex(item => item.skuCode === this.currentSku.skuCode);
      if (index > -1) {
        this.skuList.splice(index, 1, this.currentSku);
      }
      this.editSkuDialogVisible = false;
      this.$message.success('库存更新成功');
    },
    handleUpdateProduct(row) {
      this.$router.push({ path: '/products/edit/' + row.id }).catch(() => {});
    },
    handleDelete(row) {
      this.$confirm('是否要删除该商品？', '提示', {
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
    handleShowVerifyDetail(row) {
      this.$message.info(`商品 ${row.name} 的审核状态：${row.verifyStatus === 1 ? '已通过' : '未审核'}`);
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

.btn-add {
  margin-left: 10px;
}
</style>
