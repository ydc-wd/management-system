<template>
  <div class="app-container">
    <el-card class="filter-container" shadow="never">
      <div>
        <i class="el-icon-search" />
        <span>筛选搜索</span>
        <el-button style="float:right" type="primary" size="small" @click="handleSearch">查询</el-button>
        <el-button style="float:right;margin-right: 15px" size="small" @click="handleReset">重置</el-button>
      </div>
      <div style="margin-top: 15px">
        <el-form :inline="true" :model="listQuery" size="small" label-width="140px">
          <el-form-item label="商品名称：">
            <el-input v-model="listQuery.productName" class="input-width" placeholder="商品名称" clearable />
          </el-form-item>
          <el-form-item label="评价状态：">
            <el-select v-model="listQuery.status" class="input-width" placeholder="全部" clearable>
              <el-option label="待回复" :value="0" />
              <el-option label="已回复" :value="1" />
            </el-select>
          </el-form-item>
          <el-form-item label="评分：">
            <el-select v-model="listQuery.star" class="input-width" placeholder="全部" clearable>
              <el-option label="5星" :value="5" />
              <el-option label="4星" :value="4" />
              <el-option label="3星" :value="3" />
              <el-option label="2星" :value="2" />
              <el-option label="1星" :value="1" />
            </el-select>
          </el-form-item>
        </el-form>
      </div>
    </el-card>

    <el-card>
      <div slot="header">
        <span>评价列表</span>
      </div>
      <el-table :data="evaluationList" border v-loading="loading">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="productName" label="商品名称" min-width="200">
          <template slot-scope="scope">
            <div style="display: flex; align-items: center;">
              <img :src="scope.row.productPic" style="width: 60px; height: 60px; margin-right: 10px;">
              <span>{{ scope.row.productName }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="memberUsername" label="评价用户" width="120" />
        <el-table-column prop="star" label="评分" width="150">
          <template slot-scope="scope">
            <el-rate v-model="scope.row.star" disabled show-score text-color="#ff9900" />
          </template>
        </el-table-column>
        <el-table-column prop="content" label="评价内容" min-width="250">
          <template slot-scope="scope">
            <div>{{ scope.row.content }}</div>
            <div v-if="scope.row.pics && scope.row.pics.length > 0" style="margin-top: 10px;">
              <img v-for="(pic, index) in scope.row.pics" :key="index" :src="pic" style="width: 50px; height: 50px; margin-right: 5px;">
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="评价时间" width="150" />
        <el-table-column prop="status" label="状态" width="100">
          <template slot-scope="scope">
            <el-tag :type="scope.row.status === 0 ? 'warning' : 'success'">
              {{ scope.row.status === 0 ? '待回复' : '已回复' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" align="center">
          <template slot-scope="scope">
            <el-button type="primary" size="mini" @click="handleReply(scope.row)">{{ scope.row.status === 0 ? '回复' : '查看' }}</el-button>
            <el-button size="mini" type="danger" @click="handleDelete(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination-container">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          :page-sizes="[10, 20, 50]"
          :page-size="listQuery.pageSize"
          @size-change="handleSizeChange"
          @current-change="handlePageChange"
        />
      </div>
    </el-card>

    <!-- 回复对话框 -->
    <el-dialog :title="currentEvaluation.status === 0 ? '回复评价' : '查看评价'" :visible.sync="replyDialogVisible" width="600px">
      <div v-if="currentEvaluation.status === 1" class="reply-section">
        <h4>用户原评价：</h4>
        <el-card shadow="never" style="margin-bottom: 20px;">
          <div style="margin-bottom: 10px;">
            <el-rate v-model="currentEvaluation.star" disabled show-score />
          </div>
          <div>{{ currentEvaluation.content }}</div>
        </el-card>
        <h4>商家回复：</h4>
        <el-card shadow="never">
          <div>{{ currentEvaluation.replyContent }}</div>
          <div style="color: #909399; font-size: 12px; margin-top: 10px;">回复时间：{{ currentEvaluation.replyTime }}</div>
        </el-card>
      </div>
      <div v-else>
        <h4>用户评价：</h4>
        <el-card shadow="never" style="margin-bottom: 20px;">
          <div style="margin-bottom: 10px;">
            <el-rate v-model="currentEvaluation.star" disabled show-score />
          </div>
          <div>{{ currentEvaluation.content }}</div>
        </el-card>
        <el-form :model="replyForm" label-width="80px">
          <el-form-item label="回复内容：" prop="replyContent">
            <el-input v-model="replyForm.replyContent" type="textarea" :rows="4" placeholder="请输入回复内容" />
          </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="replyDialogVisible = false">关 闭</el-button>
        <el-button v-if="currentEvaluation.status === 0" type="primary" @click="confirmReply">回 复</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { evaluationList } from '@/mock/data';

export default {
  name: 'Evaluation',
  data() {
    return {
      loading: false,
      evaluationList: [],
      total: 0,
      listQuery: {
        productName: '',
        status: null,
        star: null,
        pageNum: 1,
        pageSize: 10
      },
      replyDialogVisible: false,
      currentEvaluation: {},
      replyForm: {
        replyContent: ''
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    getList() {
      this.loading = true;
      setTimeout(() => {
        let list = [...evaluationList];
        if (this.listQuery.productName) {
          list = list.filter(item => item.productName.includes(this.listQuery.productName));
        }
        if (this.listQuery.status !== null) {
          list = list.filter(item => item.status === this.listQuery.status);
        }
        if (this.listQuery.star !== null) {
          list = list.filter(item => item.star === this.listQuery.star);
        }
        this.evaluationList = list;
        this.total = list.length;
        this.loading = false;
      }, 300);
    },
    handleSearch() {
      this.listQuery.pageNum = 1;
      this.getList();
    },
    handleReset() {
      this.listQuery = {
        productName: '',
        status: null,
        star: null,
        pageNum: 1,
        pageSize: 10
      };
      this.getList();
    },
    handleSizeChange(val) {
      this.listQuery.pageSize = val;
      this.getList();
    },
    handlePageChange(val) {
      this.listQuery.pageNum = val;
      this.getList();
    },
    handleReply(row) {
      this.currentEvaluation = { ...row };
      this.replyForm.replyContent = '';
      this.replyDialogVisible = true;
    },
    confirmReply() {
      if (!this.replyForm.replyContent.trim()) {
        this.$message.warning('请输入回复内容');
        return;
      }
      const index = this.evaluationList.findIndex(item => item.id === this.currentEvaluation.id);
      if (index > -1) {
        this.evaluationList[index].status = 1;
        this.evaluationList[index].replyContent = this.replyForm.replyContent;
        this.evaluationList[index].replyTime = new Date().toLocaleString();
      }
      this.$message.success('回复成功');
      this.replyDialogVisible = false;
    },
    handleDelete(row) {
      this.$confirm('确认删除该评价？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const index = this.evaluationList.findIndex(item => item.id === row.id);
        if (index > -1) {
          this.evaluationList.splice(index, 1);
          this.total--;
        }
        this.$message.success('删除成功');
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.input-width {
  width: 203px;
}

.pagination-container {
  text-align: right;
  margin-top: 15px;
}

.reply-section {
  h4 {
    margin-bottom: 10px;
    color: #606266;
  }
}
</style>
