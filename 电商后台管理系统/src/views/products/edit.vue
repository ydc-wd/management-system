<template>
  <div class="app-container">
    <el-card class="form-container" shadow="never">
      <el-steps :active="active" finish-status="success" align-center>
        <el-step title="填写商品信息" />
        <el-step title="填写商品促销" />
        <el-step title="填写商品属性" />
        <el-step title="选择商品关联" />
      </el-steps>

      <el-form ref="productForm" :model="product" :rules="rules" label-width="120px" style="margin-top: 50px">
        <!-- 第一步：商品信息 -->
        <div v-show="active === 0">
          <el-form-item label="商品分类：" prop="productCategoryId">
            <el-cascader v-model="product.productCategoryId" :options="productCateOptions" :props="{ expandTrigger: 'hover' }" />
          </el-form-item>
          <el-form-item label="商品名称：" prop="name">
            <el-input v-model="product.name" />
          </el-form-item>
          <el-form-item label="副标题：" prop="subTitle">
            <el-input v-model="product.subTitle" />
          </el-form-item>
          <el-form-item label="商品品牌：" prop="brandId">
            <el-select v-model="product.brandId" placeholder="请选择品牌">
              <el-option v-for="item in brandList" :key="item.id" :label="item.name" :value="item.id" />
            </el-select>
          </el-form-item>
          <el-form-item label="商品介绍：">
            <el-input v-model="product.description" type="textarea" :rows="4" />
          </el-form-item>
          <el-form-item label="商品货号：">
            <el-input v-model="product.productSn" />
          </el-form-item>
          <el-form-item label="商品售价：">
            <el-input v-model="product.price" />
          </el-form-item>
          <el-form-item label="市场价：">
            <el-input v-model="product.originalPrice" />
          </el-form-item>
          <el-form-item label="商品库存：">
            <el-input v-model="product.stock" />
          </el-form-item>
          <el-form-item label="计量单位：">
            <el-input v-model="product.unit" />
          </el-form-item>
          <el-form-item label="商品重量：">
            <el-input v-model="product.weight" style="width: 300px" />
            <span style="margin-left: 20px">克</span>
          </el-form-item>
          <el-form-item label="排序：">
            <el-input v-model="product.sort" />
          </el-form-item>
          <el-form-item label="商品上架：">
            <el-switch v-model="product.publishStatus" :active-value="1" :inactive-value="0" />
          </el-form-item>
          <el-form-item label="商品推荐：">
            <span style="margin-right: 10px">新品</span>
            <el-switch v-model="product.newStatus" :active-value="1" :inactive-value="0" style="margin-right: 20px" />
            <span style="margin-right: 10px">推荐</span>
            <el-switch v-model="product.recommandStatus" :active-value="1" :inactive-value="0" />
          </el-form-item>
          <el-form-item label="服务保证：">
            <el-checkbox-group v-model="product.serviceIds">
              <el-checkbox :label="1">无忧退货</el-checkbox>
              <el-checkbox :label="2">快速退款</el-checkbox>
              <el-checkbox :label="3">免费包邮</el-checkbox>
            </el-checkbox-group>
          </el-form-item>
          <el-form-item label="详细页标题：">
            <el-input v-model="product.detailTitle" />
          </el-form-item>
          <el-form-item label="详细页描述：">
            <el-input v-model="product.detailDesc" type="textarea" :rows="4" />
          </el-form-item>
          <el-form-item label="商品关键字：">
            <el-input v-model="product.keywords" />
          </el-form-item>
          <el-form-item label="商品备注：">
            <el-input v-model="product.note" type="textarea" :rows="4" />
          </el-form-item>
          <el-form-item label="选择优惠方式：">
            <el-radio-group v-model="product.promotionType">
              <el-radio-button :label="0">无优惠</el-radio-button>
              <el-radio-button :label="1">特惠促销</el-radio-button>
              <el-radio-button :label="2">会员价格</el-radio-button>
              <el-radio-button :label="3">阶梯价格</el-radio-button>
              <el-radio-button :label="4">满减价格</el-radio-button>
              <el-radio-button :label="5">限时购</el-radio-button>
            </el-radio-group>
          </el-form-item>
        </div>

        <!-- 第二步：商品促销 -->
        <div v-show="active === 1">
          <div v-if="product.promotionType === 1">
            <el-form-item label="开始时间：">
              <el-date-picker v-model="product.promotionStartTime" type="datetime" placeholder="选择开始时间" />
            </el-form-item>
            <el-form-item label="结束时间：">
              <el-date-picker v-model="product.promotionEndTime" type="datetime" placeholder="选择结束时间" />
            </el-form-item>
            <el-form-item label="促销价格：">
              <el-input v-model="product.promotionPrice" />
            </el-form-item>
          </div>
          <div v-else-if="product.promotionType === 2">
            <el-form-item label="会员价格：">
              <el-input v-model="product.memberPrice" placeholder="请输入会员价格" style="width: 200px" />
            </el-form-item>
          </div>
          <div v-else-if="product.promotionType === 3">
            <el-form-item label="阶梯价格：">
              <el-table :data="product.ladderList" border style="width: 80%">
                <el-table-column label="数量" align="center">
                  <template slot-scope="scope">
                    <el-input v-model="scope.row.count" />
                  </template>
                </el-table-column>
                <el-table-column label="折扣" align="center">
                  <template slot-scope="scope">
                    <el-input v-model="scope.row.discount" />
                  </template>
                </el-table-column>
                <el-table-column label="操作" align="center">
                  <template slot-scope="scope">
                    <el-button type="text" @click="handleRemoveLadder(scope.$index)">删除</el-button>
                  </template>
                </el-table-column>
              </el-table>
              <el-button type="primary" size="small" style="margin-top: 10px" @click="handleAddLadder">添加</el-button>
            </el-form-item>
          </div>
          <div v-else-if="product.promotionType === 4">
            <el-form-item label="满减价格：">
              <div v-for="(item, index) in product.fullReductionList" :key="index" style="margin-bottom: 10px">
                <el-input v-model="item.fullPrice" style="width: 200px" placeholder="满" />
                <span style="margin: 0 10px">减</span>
                <el-input v-model="item.reducePrice" style="width: 200px" placeholder="减" />
                <el-button type="text" style="margin-left: 10px" @click="handleRemoveFullReduction(index)">删除</el-button>
              </div>
              <el-button type="primary" size="small" @click="handleAddFullReduction">添加</el-button>
            </el-form-item>
          </div>
          <div v-else-if="product.promotionType === 5">
            <el-form-item label="活动开始时间：">
              <el-date-picker v-model="product.flashPromotionStartTime" type="datetime" placeholder="选择开始时间" />
            </el-form-item>
            <el-form-item label="活动结束时间：">
              <el-date-picker v-model="product.flashPromotionEndTime" type="datetime" placeholder="选择结束时间" />
            </el-form-item>
            <el-form-item label="活动价格：">
              <el-input v-model="product.flashPromotionPrice" />
            </el-form-item>
            <el-form-item label="活动库存：">
              <el-input v-model="product.flashPromotionCount" />
            </el-form-item>
            <el-form-item label="限购数量：">
              <el-input v-model="product.flashPromotionLimit" />
            </el-form-item>
          </div>
          <div v-else>
            <p style="text-align: center; color: #909399; padding: 50px 0;">暂无促销信息，请先选择优惠方式</p>
          </div>
        </div>

        <!-- 第三步：商品属性 -->
        <div v-show="active === 2">
          <el-form-item label="属性类型：">
            <el-select v-model="product.productAttributeCategoryId" placeholder="请选择" @change="handleAttributeChange">
              <el-option v-for="item in productAttributeCategoryList" :key="item.id" :label="item.name" :value="item.id" />
            </el-select>
          </el-form-item>
          <el-form-item label="商品规格：">
            <el-card shadow="never" class="cardBg">
              <div v-for="(item, index) in selectProductAttr" :key="index" style="margin-bottom: 20px">
                <div style="margin-bottom: 10px">
                  <el-input v-model="item.name" style="width: 200px; margin-right: 10px" readonly />
                </div>
                <el-checkbox-group v-model="selectProductAttr[index].values">
                  <el-checkbox v-for="(item, index) in getProductAttrValues(item.inputList)" :key="index" :label="item" border />
                </el-checkbox-group>
              </div>
            </el-card>
          </el-form-item>
          <el-form-item label="商品参数：">
            <el-card shadow="never" class="cardBg">
              <el-form label-width="120px" inline class="demo-form-inline">
                <el-form-item v-for="(item, index) in selectProductParam" :key="index" :label="item.name">
                  <el-select v-if="item.inputType === 1" v-model="selectProductParam[index].value">
                    <el-option v-for="(item, index) in getProductParamInputList(item.inputList)" :key="index" :label="item" :value="item" />
                  </el-select>
                  <el-input v-else v-model="selectProductParam[index].value" />
                </el-form-item>
              </el-form>
            </el-card>
          </el-form-item>
        </div>

        <!-- 第四步：商品关联 -->
        <div v-show="active === 3">
          <el-form-item label="关联专题：">
            <el-transfer v-model="product.subjectProductRelations" :data="subjectList" :titles="['待选择', '已选择']" :button-texts="['移除', '添加']" />
          </el-form-item>
          <el-form-item label="关联优选：">
            <el-transfer v-model="product.prefrenceAreaProductRelations" :data="prefrenceAreaList" :titles="['待选择', '已选择']" :button-texts="['移除', '添加']" />
          </el-form-item>
        </div>

        <el-form-item style="text-align: center; margin-top: 50px">
          <el-button v-if="active > 0" @click="prev">上一步</el-button>
          <el-button v-if="active < 3" type="primary" @click="next">下一步</el-button>
          <el-button v-if="active === 3" type="primary" @click="handleSave">完成，提交商品</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script>
import { brandList, categoryList } from '@/mock/data';

export default {
  name: 'ProductEdit',
  data() {
    return {
      active: 0,
      product: {
        id: null,
        productCategoryId: null,
        name: '',
        subTitle: '',
        brandId: null,
        brandName: '',
        description: '',
        productSn: '',
        price: 0,
        originalPrice: 0,
        stock: 0,
        unit: '',
        weight: 0,
        sort: 0,
        publishStatus: 0,
        newStatus: 0,
        recommandStatus: 0,
        serviceIds: [],
        detailTitle: '',
        detailDesc: '',
        keywords: '',
        note: '',
        promotionType: 0,
        promotionStartTime: null,
        promotionEndTime: null,
        promotionPrice: null,
        memberPrice: null,
        ladderList: [],
        fullReductionList: [],
        flashPromotionStartTime: null,
        flashPromotionEndTime: null,
        flashPromotionPrice: null,
        flashPromotionCount: null,
        flashPromotionLimit: null,
        productAttributeCategoryId: null,
        subjectProductRelations: [],
        prefrenceAreaProductRelations: []
      },
      rules: {
        name: [{ required: true, message: '请输入商品名称', trigger: 'blur' }],
        productCategoryId: [{ required: true, message: '请选择商品分类', trigger: 'blur' }],
        brandId: [{ required: true, message: '请选择商品品牌', trigger: 'blur' }]
      },
      brandList: [],
      productCateOptions: [],
      productAttributeCategoryList: [],
      selectProductAttr: [],
      selectProductParam: [],
      subjectList: [],
      prefrenceAreaList: []
    };
  },
  created() {
    this.getBrandList();
    this.getProductCateList();
    this.getProductAttributeCategoryList();
    this.getSubjectList();
    this.getPrefrenceAreaList();
    
    if (this.$route.params.id) {
      this.getProduct(this.$route.params.id);
    }
  },
  methods: {
    getBrandList() {
      this.brandList = brandList;
    },
    getProductCateList() {
      this.productCateOptions = categoryList.map(item => ({
        value: item.id,
        label: item.name,
        children: item.children ? item.children.map(child => ({
          value: child.id,
          label: child.name
        })) : null
      }));
    },
    getProductAttributeCategoryList() {
      this.productAttributeCategoryList = [
        { id: 1, name: '服装-T恤' },
        { id: 2, name: '手机数码' },
        { id: 3, name: '家用电器' },
        { id: 4, name: '鞋靴' }
      ];
    },
    getSubjectList() {
      this.subjectList = [
        { key: 1, label: '夏季新衣' },
        { key: 2, label: '开学季' },
        { key: 3, label: '双十一' },
        { key: 4, label: '年终大促' }
      ];
    },
    getPrefrenceAreaList() {
      this.prefrenceAreaList = [
        { key: 1, label: '热销专区' },
        { key: 2, label: '新品上市' },
        { key: 3, label: '优惠专区' },
        { key: 4, label: '品牌专区' }
      ];
    },
    getProduct(id) {
      // 模拟获取商品详情
      setTimeout(() => {
        this.product = {
          ...this.product,
          id: id,
          name: '示例商品 ' + id,
          productCategoryId: 1,
          brandId: 1,
          price: 199,
          stock: 100
        };
      }, 200);
    },
    next() {
      if (this.active === 0) {
        this.$refs.productForm.validate(valid => {
          if (valid) {
            this.active++;
          } else {
            this.$message.error('请填写必要的商品信息');
          }
        });
      } else {
        this.active++;
      }
    },
    prev() {
      if (this.active-- < 0) this.active = 0;
    },
    handleAddLadder() {
      this.product.ladderList.push({ count: 0, discount: 0, price: 0 });
    },
    handleRemoveLadder(index) {
      this.product.ladderList.splice(index, 1);
    },
    handleAddFullReduction() {
      this.product.fullReductionList.push({ fullPrice: 0, reducePrice: 0 });
    },
    handleRemoveFullReduction(index) {
      this.product.fullReductionList.splice(index, 1);
    },
    handleAttributeChange(val) {
      // 模拟属性变化
      if (val === 1) {
        this.selectProductAttr = [
          { name: '颜色', inputList: '红色,蓝色,黑色', values: [] },
          { name: '尺码', inputList: 'S,M,L,XL', values: [] }
        ];
        this.selectProductParam = [
          { name: '材质', inputType: 0, value: '', inputList: '' },
          { name: '领型', inputType: 1, value: '', inputList: '圆领,V领' }
        ];
      } else if (val === 2) {
        this.selectProductAttr = [
          { name: '颜色', inputList: '黑色,白色,金色', values: [] },
          { name: '存储容量', inputList: '64GB,128GB,256GB', values: [] }
        ];
        this.selectProductParam = [
          { name: '屏幕尺寸', inputType: 0, value: '', inputList: '' },
          { name: '网络类型', inputType: 1, value: '', inputList: '全网通,移动4G,联通4G' }
        ];
      } else {
        this.selectProductAttr = [];
        this.selectProductParam = [];
      }
    },
    getProductAttrValues(inputList) {
      return inputList ? inputList.split(',') : [];
    },
    getProductParamInputList(inputList) {
      return inputList ? inputList.split(',') : [];
    },
    handleSave() {
      this.$refs.productForm.validate(valid => {
        if (valid) {
          this.$confirm('是否要提交该产品', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }).then(() => {
            this.$message.success('提交成功');
            this.$router.back();
          });
        } else {
          this.$message.error('请填写必要的信息');
        }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.form-container {
  width: 100%;
}

.cardBg {
  background: #F8F9FC;
}

.demo-form-inline {
  .el-form-item {
    margin-bottom: 10px;
  }
}
</style>
