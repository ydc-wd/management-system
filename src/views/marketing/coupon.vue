<template>
  <div class="app-container">
    <el-card class="operate-container" shadow="never">
      <i class="el-icon-tickets" />
      <span>优惠券列表</span>
      <el-button size="mini" class="btn-add" style="float: right" @click="handleAdd">添加优惠券</el-button>
    </el-card>

    <div class="table-container">
      <el-table ref="couponTable" v-loading="listLoading" :data="list" style="width: 100%" border>
        <el-table-column label="编号" width="80" align="center">
          <template slot-scope="scope">{{ scope.row.id }}</template>
        </el-table-column>
        <el-table-column label="优惠券名称" align="center">
          <template slot-scope="scope">{{ scope.row.name }}</template>
        </el-table-column>
        <el-table-column label="优惠券类型" width="120" align="center">
          <template slot-scope="scope">{{ scope.row.type === 0 ? '满减券' : '折扣券' }}</template>
        </el-table-column>
        <el-table-column label="面额/折扣" width="120" align="center">
          <template slot-scope="scope">
            <span v-if="scope.row.type === 0">¥{{ scope.row.value }}</span>
            <span v-else>{{ scope.row.value * 10 }}折</span>
          </template>
        </el-table-column>
        <el-table-column label="使用门槛" width="120" align="center">
          <template slot-scope="scope">满¥{{ scope.row.minPoint }}可用</template>
        </el-table-column>
        <el-table-column label="有效期" width="280" align="center">
          <template slot-scope="scope">{{ scope.row.startTime }} 至 {{ scope.row.endTime }}</template>
        </el-table-column>
        <el-table-column label="发行量/领取量/使用量" width="150" align="center">
          <template slot-scope="scope">
            {{ scope.row.count }} / {{ scope.row.receiveCount }} / {{ scope.row.useCount }}
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100" align="center">
          <template slot-scope="scope">
            <el-switch v-model="scope.row.status" :active-value="1" :inactive-value="0" />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" align="center">
          <template slot-scope="scope">
            <el-button size="mini" @click="handleUpdate(scope.row)">编辑</el-button>
            <el-button size="mini" @click="handleViewRecord(scope.row)">领取记录</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 添加/编辑对话框 -->
    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="600px">
      <el-form ref="couponForm" :model="coupon" :rules="rules" label-width="120px">
        <el-form-item label="优惠券名称：" prop="name">
          <el-input v-model="coupon.name" />
        </el-form-item>
        <el-form-item label="优惠券类型：" prop="type">
          <el-radio-group v-model="coupon.type">
            <el-radio :label="0">满减券</el-radio>
            <el-radio :label="1">折扣券</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="面值/折扣：" prop="value">
          <el-input v-model="coupon.value" placeholder="满减券填写金额，折扣券填写0-1之间的小数" />
        </el-form-item>
        <el-form-item label="使用门槛：" prop="minPoint">
          <el-input-number v-model="coupon.minPoint" :min="0" />
          <span style="margin-left: 10px;">满多少可用，0表示无门槛</span>
        </el-form-item>
        <el-form-item label="发行数量：" prop="count">
          <el-input-number v-model="coupon.count" :min="1" />
        </el-form-item>
        <el-form-item label="有效期：" prop="timeRange">
          <el-date-picker
            v-model="coupon.timeRange"
            type="datetimerange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="yyyy-MM-dd HH:mm:ss"
          />
        </el-form-item>
        <el-form-item label="状态：">
          <el-radio-group v-model="coupon.status">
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
import { couponList } from '@/mock/data';

export default {
  name: 'Coupon',
  data() {
    return {
      list: [],
      listLoading: false,
      dialogVisible: false,
      dialogTitle: '',
      coupon: {
        id: null,
        name: '',
        type: 0,
        value: '',
        minPoint: 0,
        count: 100,
        timeRange: [],
        status: 1
      },
      rules: {
        name: [{ required: true, message: '请输入优惠券名称', trigger: 'blur' }],
        type: [{ required: true, message: '请选择优惠券类型', trigger: 'change' }],
        value: [{ required: true, message: '请输入面值或折扣', trigger: 'blur' }],
        minPoint: [{ required: true, message: '请输入使用门槛', trigger: 'blur' }],
        count: [{ required: true, message: '请输入发行数量', trigger: 'blur' }],
        timeRange: [{ required: true, message: '请选择有效期', trigger: 'change' }]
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
        this.list = couponList;
        this.listLoading = false;
      }, 300);
    },
    handleAdd() {
      this.dialogTitle = '添加优惠券';
      this.isEdit = false;
      this.coupon = {
        id: null,
        name: '',
        type: 0,
        value: '',
        minPoint: 0,
        count: 100,
        timeRange: [],
        status: 1
      };
      this.dialogVisible = true;
    },
    handleUpdate(row) {
      this.dialogTitle = '编辑优惠券';
      this.isEdit = true;
      this.coupon = {
        ...row,
        timeRange: [row.startTime, row.endTime]
      };
      this.dialogVisible = true;
    },
    handleSave() {
      this.$refs.couponForm.validate(valid => {
        if (valid) {
          if (this.isEdit) {
            const index = this.list.findIndex(item => item.id === this.coupon.id);
            if (index > -1) {
              this.list[index] = {
                ...this.coupon,
                startTime: this.coupon.timeRange[0],
                endTime: this.coupon.timeRange[1]
              };
            }
            this.$message.success('修改成功');
          } else {
            const newCoupon = {
              ...this.coupon,
              id: Math.max(...this.list.map(item => item.id)) + 1,
              startTime: this.coupon.timeRange[0],
              endTime: this.coupon.timeRange[1],
              receiveCount: 0,
              useCount: 0,
              platform: 0
            };
            this.list.unshift(newCoupon);
            this.$message.success('添加成功');
          }
          this.dialogVisible = false;
        }
      });
    },
    handleViewRecord(row) {
      this.$message.info(`查看优惠券 ${row.name} 的领取记录`);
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
