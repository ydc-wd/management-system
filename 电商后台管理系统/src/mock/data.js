// 商品列表数据
export const productList = [
  {
    id: 1,
    name: 'iPhone 15 Pro',
    pic: 'https://via.placeholder.com/150',
    productSn: 'PHONE2024001',
    price: 8999.00,
    originalPrice: 9999.00,
    brandName: 'Apple',
    brandId: 1,
    productCategoryId: 1,
    publishStatus: 1,
    newStatus: 1,
    recommandStatus: 1,
    verifyStatus: 1,
    sort: 100,
    sale: 1250,
    stock: 500,
    skuList: [
      { skuCode: 'SKU001001', price: 8999, stock: 200 },
      { skuCode: 'SKU001002', price: 9999, stock: 150 },
      { skuCode: 'SKU001003', price: 10999, stock: 150 }
    ]
  },
  {
    id: 2,
    name: 'MacBook Pro 14英寸',
    pic: 'https://via.placeholder.com/150',
    productSn: 'MBP2024001',
    price: 14999.00,
    originalPrice: 16999.00,
    brandName: 'Apple',
    brandId: 1,
    productCategoryId: 2,
    publishStatus: 1,
    newStatus: 1,
    recommandStatus: 1,
    verifyStatus: 1,
    sort: 90,
    sale: 850,
    stock: 300,
    skuList: [
      { skuCode: 'SKU002001', price: 14999, stock: 100 },
      { skuCode: 'SKU002002', price: 18999, stock: 100 },
      { skuCode: 'SKU002003', price: 24999, stock: 100 }
    ]
  },
  {
    id: 3,
    name: 'AirPods Pro 2',
    pic: 'https://via.placeholder.com/150',
    productSn: 'AIR2024001',
    price: 1999.00,
    originalPrice: 2499.00,
    brandName: 'Apple',
    brandId: 1,
    productCategoryId: 3,
    publishStatus: 1,
    newStatus: 0,
    recommandStatus: 1,
    verifyStatus: 1,
    sort: 80,
    sale: 3200,
    stock: 800,
    skuList: [
      { skuCode: 'SKU003001', price: 1999, stock: 500 },
      { skuCode: 'SKU003002', price: 2499, stock: 300 }
    ]
  },
  {
    id: 4,
    name: '小米14',
    pic: 'https://via.placeholder.com/150',
    productSn: 'XM2024001',
    price: 3999.00,
    originalPrice: 4299.00,
    brandName: '小米',
    brandId: 2,
    productCategoryId: 1,
    publishStatus: 1,
    newStatus: 1,
    recommandStatus: 1,
    verifyStatus: 1,
    sort: 95,
    sale: 2100,
    stock: 600,
    skuList: [
      { skuCode: 'SKU004001', price: 3999, stock: 200 },
      { skuCode: 'SKU004002', price: 4299, stock: 200 },
      { skuCode: 'SKU004003', price: 4599, stock: 200 }
    ]
  },
  {
    id: 5,
    name: '华为Mate 60 Pro',
    pic: 'https://via.placeholder.com/150',
    productSn: 'HW2024001',
    price: 6999.00,
    originalPrice: 7999.00,
    brandName: '华为',
    brandId: 3,
    productCategoryId: 1,
    publishStatus: 1,
    newStatus: 1,
    recommandStatus: 1,
    verifyStatus: 1,
    sort: 92,
    sale: 1800,
    stock: 400,
    skuList: [
      { skuCode: 'SKU005001', price: 6999, stock: 150 },
      { skuCode: 'SKU005002', price: 7999, stock: 150 },
      { skuCode: 'SKU005003', price: 8999, stock: 100 }
    ]
  },
  {
    id: 6,
    name: '索尼WH-1000XM5',
    pic: 'https://via.placeholder.com/150',
    productSn: 'SONY2024001',
    price: 2999.00,
    originalPrice: 3499.00,
    brandName: '索尼',
    brandId: 4,
    productCategoryId: 3,
    publishStatus: 1,
    newStatus: 0,
    recommandStatus: 0,
    verifyStatus: 1,
    sort: 70,
    sale: 560,
    stock: 200,
    skuList: [
      { skuCode: 'SKU006001', price: 2999, stock: 100 },
      { skuCode: 'SKU006002', price: 3299, stock: 100 }
    ]
  },
  {
    id: 7,
    name: 'Nike Air Force 1',
    pic: 'https://via.placeholder.com/150',
    productSn: 'NIKE2024001',
    price: 799.00,
    originalPrice: 899.00,
    brandName: 'Nike',
    brandId: 5,
    productCategoryId: 4,
    publishStatus: 1,
    newStatus: 0,
    recommandStatus: 1,
    verifyStatus: 1,
    sort: 85,
    sale: 2800,
    stock: 1500,
    skuList: [
      { skuCode: 'SKU007001', price: 799, stock: 500 },
      { skuCode: 'SKU007002', price: 849, stock: 500 },
      { skuCode: 'SKU007003', price: 899, stock: 500 }
    ]
  },
  {
    id: 8,
    name: 'Adidas Ultra Boost',
    pic: 'https://via.placeholder.com/150',
    productSn: 'ADS2024001',
    price: 1299.00,
    originalPrice: 1499.00,
    brandName: 'Adidas',
    brandId: 6,
    productCategoryId: 4,
    publishStatus: 1,
    newStatus: 0,
    recommandStatus: 0,
    verifyStatus: 1,
    sort: 75,
    sale: 1200,
    stock: 800,
    skuList: [
      { skuCode: 'SKU008001', price: 1299, stock: 300 },
      { skuCode: 'SKU008002', price: 1399, stock: 250 },
      { skuCode: 'SKU008003', price: 1499, stock: 250 }
    ]
  },
  {
    id: 9,
    name: '戴森V15吸尘器',
    pic: 'https://via.placeholder.com/150',
    productSn: 'DYSON2024001',
    price: 4999.00,
    originalPrice: 5999.00,
    brandName: '戴森',
    brandId: 7,
    productCategoryId: 5,
    publishStatus: 1,
    newStatus: 0,
    recommandStatus: 1,
    verifyStatus: 1,
    sort: 65,
    sale: 380,
    stock: 150,
    skuList: [
      { skuCode: 'SKU009001', price: 4999, stock: 80 },
      { skuCode: 'SKU009002', price: 5499, stock: 70 }
    ]
  },
  {
    id: 10,
    name: 'iPad Pro 12.9英寸',
    pic: 'https://via.placeholder.com/150',
    productSn: 'IPAD2024001',
    price: 8999.00,
    originalPrice: 9999.00,
    brandName: 'Apple',
    brandId: 1,
    productCategoryId: 6,
    publishStatus: 1,
    newStatus: 0,
    recommandStatus: 1,
    verifyStatus: 1,
    sort: 88,
    sale: 950,
    stock: 350,
    skuList: [
      { skuCode: 'SKU010001', price: 8999, stock: 120 },
      { skuCode: 'SKU010002', price: 10999, stock: 130 },
      { skuCode: 'SKU010003', price: 13999, stock: 100 }
    ]
  }
];

// 品牌列表
export const brandList = [
  { id: 1, name: 'Apple', firstLetter: 'A', logo: 'https://via.placeholder.com/100', showStatus: 1, sort: 100, productCount: 120, productCommentCount: 5800 },
  { id: 2, name: '小米', firstLetter: 'X', logo: 'https://via.placeholder.com/100', showStatus: 1, sort: 95, productCount: 200, productCommentCount: 12000 },
  { id: 3, name: '华为', firstLetter: 'H', logo: 'https://via.placeholder.com/100', showStatus: 1, sort: 90, productCount: 150, productCommentCount: 8900 },
  { id: 4, name: '索尼', firstLetter: 'S', logo: 'https://via.placeholder.com/100', showStatus: 1, sort: 85, productCount: 80, productCommentCount: 3200 },
  { id: 5, name: 'Nike', firstLetter: 'N', logo: 'https://via.placeholder.com/100', showStatus: 1, sort: 80, productCount: 300, productCommentCount: 15000 },
  { id: 6, name: 'Adidas', firstLetter: 'A', logo: 'https://via.placeholder.com/100', showStatus: 1, sort: 78, productCount: 280, productCommentCount: 13500 },
  { id: 7, name: '戴森', firstLetter: 'D', logo: 'https://via.placeholder.com/100', showStatus: 1, sort: 75, productCount: 25, productCommentCount: 1800 }
];

// 商品分类
export const categoryList = [
  { id: 1, name: '手机', level: 0, parentId: 0, productCount: 320, productUnit: '部', sort: 100, showStatus: 1, navStatus: 1 },
  { id: 2, name: '电脑', level: 0, parentId: 0, productCount: 180, productUnit: '台', sort: 95, showStatus: 1, navStatus: 1 },
  { id: 3, name: '耳机', level: 0, parentId: 0, productCount: 150, productUnit: '个', sort: 90, showStatus: 1, navStatus: 1 },
  { id: 4, name: '鞋靴', level: 0, parentId: 0, productCount: 500, productUnit: '双', sort: 85, showStatus: 1, navStatus: 1 },
  { id: 5, name: '家用电器', level: 0, parentId: 0, productCount: 200, productUnit: '台', sort: 80, showStatus: 1, navStatus: 1 },
  { id: 6, name: '平板', level: 0, parentId: 0, productCount: 80, productUnit: '台', sort: 75, showStatus: 1, navStatus: 1 },
  { id: 7, name: '智能手表', level: 0, parentId: 0, productCount: 60, productUnit: '个', sort: 70, showStatus: 1, navStatus: 0 },
  { id: 8, name: '数码配件', level: 0, parentId: 0, productCount: 300, productUnit: '个', sort: 65, showStatus: 1, navStatus: 0 }
];

// 订单列表
export const orderList = [
  { id: 1, orderSn: 'ORD2024001', createTime: '2024-01-15 10:30:00', memberUsername: 'user001', totalAmount: 8999.00, payType: 1, sourceType: 0, status: 3, receiverName: '张三', receiverPhone: '13800138001', receiverProvince: '广东省', receiverCity: '深圳市', receiverRegion: '南山区', receiverDetailAddress: '科技园南区1号', deliveryCompany: '顺丰速运', deliverySn: 'SF1234567890', orderType: 0 },
  { id: 2, orderSn: 'ORD2024002', createTime: '2024-01-15 11:20:00', memberUsername: 'user002', totalAmount: 1999.00, payType: 2, sourceType: 1, status: 2, receiverName: '李四', receiverPhone: '13800138002', receiverProvince: '广东省', receiverCity: '广州市', receiverRegion: '天河区', receiverDetailAddress: '天河路1号', deliveryCompany: '中通快递', deliverySn: 'ZT9876543210', orderType: 0 },
  { id: 3, orderSn: 'ORD2024003', createTime: '2024-01-15 14:15:00', memberUsername: 'user003', totalAmount: 3999.00, payType: 1, sourceType: 0, status: 1, receiverName: '王五', receiverPhone: '13800138003', receiverProvince: '北京市', receiverCity: '北京市', receiverRegion: '朝阳区', receiverDetailAddress: '朝阳路2号', deliveryCompany: '', deliverySn: '', orderType: 0 },
  { id: 4, orderSn: 'ORD2024004', createTime: '2024-01-15 16:45:00', memberUsername: 'user004', totalAmount: 1299.00, payType: 0, sourceType: 1, status: 0, receiverName: '赵六', receiverPhone: '13800138004', receiverProvince: '上海市', receiverCity: '上海市', receiverRegion: '浦东新区', receiverDetailAddress: '陆家嘴3号', deliveryCompany: '', deliverySn: '', orderType: 1 },
  { id: 5, orderSn: 'ORD2024005', createTime: '2024-01-15 18:30:00', memberUsername: 'user005', totalAmount: 6999.00, payType: 3, sourceType: 0, status: 3, receiverName: '钱七', receiverPhone: '13800138005', receiverProvince: '浙江省', receiverCity: '杭州市', receiverRegion: '西湖区', receiverDetailAddress: '西湖路4号', deliveryCompany: '圆通速递', deliverySn: 'YT555566667777', orderType: 0 },
  { id: 6, orderSn: 'ORD2024006', createTime: '2024-01-15 20:00:00', memberUsername: 'user006', totalAmount: 2999.00, payType: 1, sourceType: 0, status: 2, receiverName: '孙八', receiverPhone: '13800138006', receiverProvince: '江苏省', receiverCity: '南京市', receiverRegion: '玄武区', receiverDetailAddress: '中山路5号', deliveryCompany: '申通快递', deliverySn: 'ST111122223333', orderType: 0 },
  { id: 7, orderSn: 'ORD2024007', createTime: '2024-01-15 21:30:00', memberUsername: 'user007', totalAmount: 799.00, payType: 2, sourceType: 1, status: 1, receiverName: '周九', receiverPhone: '13800138007', receiverProvince: '四川省', receiverCity: '成都市', receiverRegion: '锦江区', receiverDetailAddress: '春熙路6号', deliveryCompany: '', deliverySn: '', orderType: 0 },
  { id: 8, orderSn: 'ORD2024008', createTime: '2024-01-15 22:15:00', memberUsername: 'user008', totalAmount: 4999.00, payType: 1, sourceType: 0, status: 4, receiverName: '吴十', receiverPhone: '13800138008', receiverProvince: '湖北省', receiverCity: '武汉市', receiverRegion: '武昌区', receiverDetailAddress: '解放路7号', deliveryCompany: '', deliverySn: '', orderType: 0 },
  { id: 9, orderSn: 'ORD2024009', createTime: '2024-01-16 09:00:00', memberUsername: 'user009', totalAmount: 14999.00, payType: 1, sourceType: 0, status: 1, receiverName: '郑十一', receiverPhone: '13800138009', receiverProvince: '重庆市', receiverCity: '重庆市', receiverRegion: '渝中区', receiverDetailAddress: '解放碑8号', deliveryCompany: '', deliverySn: '', orderType: 0 },
  { id: 10, orderSn: 'ORD2024010', createTime: '2024-01-16 10:30:00', memberUsername: 'user010', totalAmount: 299.00, payType: 2, sourceType: 1, status: 3, receiverName: '陈十二', receiverPhone: '13800138010', receiverProvince: '湖南省', receiverCity: '长沙市', receiverRegion: '芙蓉区', receiverDetailAddress: '五一广场9号', deliveryCompany: '韵达快递', deliverySn: 'YD888899990000', orderType: 0 }
];

// 库存预警列表
export const warningList = [
  { productName: 'iPhone 15 Pro', skuCode: 'SKU001001', specification: '原色钛金属/256GB', stock: 5, warningStock: 10, warehouse: '深圳仓' },
  { productName: 'MacBook Pro 14英寸', skuCode: 'SKU002001', specification: 'M3 Pro/18GB/512GB', stock: 3, warningStock: 10, warehouse: '上海仓' },
  { productName: 'AirPods Pro 2', skuCode: 'SKU003001', specification: '白色', stock: 8, warningStock: 20, warehouse: '深圳仓' },
  { productName: '小米14', skuCode: 'SKU004001', specification: '黑色/12GB+256GB', stock: 6, warningStock: 15, warehouse: '北京仓' },
  { productName: '华为Mate 60 Pro', skuCode: 'SKU005001', specification: '雅川青/12GB+256GB', stock: 4, warningStock: 10, warehouse: '深圳仓' },
  { productName: '索尼WH-1000XM5', skuCode: 'SKU006001', specification: '黑色', stock: 7, warningStock: 15, warehouse: '上海仓' },
  { productName: 'Nike Air Force 1', skuCode: 'SKU007001', specification: '白色/42码', stock: 9, warningStock: 30, warehouse: '北京仓' },
  { productName: 'Adidas Ultra Boost', skuCode: 'SKU008001', specification: '黑色/43码', stock: 5, warningStock: 20, warehouse: '上海仓' }
];

// 出入库记录
export const inventoryRecords = [
  { id: 'INV001', productName: 'iPhone 15 Pro', skuCode: 'SKU001001', type: 'in', quantity: 100, operator: '管理员A', createTime: '2024-01-15 09:00:00', remark: '新货入库' },
  { id: 'INV002', productName: '小米14', skuCode: 'SKU004001', type: 'out', quantity: 20, operator: '管理员B', createTime: '2024-01-15 10:30:00', remark: '订单发货' },
  { id: 'INV003', productName: 'AirPods Pro 2', skuCode: 'SKU003001', type: 'check', quantity: 0, operator: '管理员A', createTime: '2024-01-15 14:00:00', remark: '月度盘点' },
  { id: 'INV004', productName: '华为Mate 60 Pro', skuCode: 'SKU005001', type: 'out', quantity: 15, operator: '管理员C', createTime: '2024-01-15 16:00:00', remark: '订单发货' },
  { id: 'INV005', productName: 'MacBook Pro 14英寸', skuCode: 'SKU002001', type: 'in', quantity: 50, operator: '管理员A', createTime: '2024-01-16 09:00:00', remark: '新货入库' }
];

// 退款列表
export const refundList = [
  { id: 1, orderSn: 'ORD2024001', createTime: '2024-01-16 10:00:00', memberUsername: 'user001', refundAmount: 8999.00, reason: '商品质量问题', status: 0 },
  { id: 2, orderSn: 'ORD2024002', createTime: '2024-01-16 11:00:00', memberUsername: 'user002', refundAmount: 1999.00, reason: '不想要了', status: 1 },
  { id: 3, orderSn: 'ORD2024003', createTime: '2024-01-16 14:00:00', memberUsername: 'user003', refundAmount: 3999.00, reason: '描述不符', status: 2 },
  { id: 4, orderSn: 'ORD2024004', createTime: '2024-01-16 16:00:00', memberUsername: 'user004', refundAmount: 1299.00, reason: '未收到货', status: 0 },
  { id: 5, orderSn: 'ORD2024005', createTime: '2024-01-16 18:00:00', memberUsername: 'user005', refundAmount: 6999.00, reason: '尺寸不合适', status: 1 }
];

// 评价列表
export const evaluationList = [
  { id: 1, productName: 'iPhone 15 Pro', productPic: 'https://via.placeholder.com/60', memberUsername: 'user001', star: 5, content: '非常好的手机，拍照效果很棒！', pics: ['https://via.placeholder.com/50', 'https://via.placeholder.com/50'], createTime: '2024-01-16 10:00:00', status: 1, replyContent: '感谢您的支持！我们会继续努力提供更好的产品和服务！', replyTime: '2024-01-16 11:00:00' },
  { id: 2, productName: '小米14', productPic: 'https://via.placeholder.com/60', memberUsername: 'user002', star: 4, content: '性价比很高，使用流畅。', pics: [], createTime: '2024-01-16 11:00:00', status: 1, replyContent: '感谢您的评价！', replyTime: '2024-01-16 12:00:00' },
  { id: 3, productName: 'AirPods Pro 2', productPic: 'https://via.placeholder.com/60', memberUsername: 'user003', star: 3, content: '音质一般，降噪效果还可以。', pics: [], createTime: '2024-01-16 14:00:00', status: 0, replyContent: '', replyTime: '' },
  { id: 4, productName: '华为Mate 60 Pro', productPic: 'https://via.placeholder.com/60', memberUsername: 'user004', star: 5, content: '国货之光！信号非常好！', pics: ['https://via.placeholder.com/50'], createTime: '2024-01-16 16:00:00', status: 1, replyContent: '感谢您的支持！', replyTime: '2024-01-16 17:00:00' },
  { id: 5, productName: 'Nike Air Force 1', productPic: 'https://via.placeholder.com/60', memberUsername: 'user005', star: 2, content: '鞋子有点硬，不太舒服。', pics: [], createTime: '2024-01-16 18:00:00', status: 0, replyContent: '', replyTime: '' }
];

// 用户列表
export const userList = [
  { id: 1, username: 'user001', nickname: '张三', phone: '13800138001', email: 'user001@example.com', gender: 1, birthday: '1990-01-01', status: 1, createTime: '2023-01-01 10:00:00', level: 3, integration: 5800, growth: 15000, orderCount: 25, orderAmount: 45000 },
  { id: 2, username: 'user002', nickname: '李四', phone: '13800138002', email: 'user002@example.com', gender: 1, birthday: '1992-05-15', status: 1, createTime: '2023-02-15 14:00:00', level: 2, integration: 3200, growth: 8000, orderCount: 15, orderAmount: 28000 },
  { id: 3, username: 'user003', nickname: '王五', phone: '13800138003', email: 'user003@example.com', gender: 0, birthday: '1995-08-20', status: 1, createTime: '2023-03-10 09:00:00', level: 1, integration: 1200, growth: 3000, orderCount: 8, orderAmount: 12000 },
  { id: 4, username: 'user004', nickname: '赵六', phone: '13800138004', email: 'user004@example.com', gender: 1, birthday: '1988-12-01', status: 0, createTime: '2023-04-05 16:00:00', level: 0, integration: 0, growth: 0, orderCount: 0, orderAmount: 0 },
  { id: 5, username: 'user005', nickname: '钱七', phone: '13800138005', email: 'user005@example.com', gender: 0, birthday: '1993-06-10', status: 1, createTime: '2023-05-20 11:00:00', level: 3, integration: 8500, growth: 22000, orderCount: 35, orderAmount: 68000 }
];

// 会员等级
export const userLevels = [
  { id: 1, name: '普通会员', growthPoint: 0, defaultStatus: 1, freeFreightPoint: 0, commentGrowthPoint: 1, privilege: '享受基础会员价', status: 1 },
  { id: 2, name: '银卡会员', growthPoint: 1000, defaultStatus: 0, freeFreightPoint: 99, commentGrowthPoint: 2, privilege: '享受95折会员价，每月1次包邮', status: 1 },
  { id: 3, name: '金卡会员', growthPoint: 5000, defaultStatus: 0, freeFreightPoint: 79, commentGrowthPoint: 3, privilege: '享受9折会员价，每月2次包邮', status: 1 },
  { id: 4, name: '钻石会员', growthPoint: 15000, defaultStatus: 0, freeFreightPoint: 49, commentGrowthPoint: 5, privilege: '享受85折会员价，每月4次包邮', status: 1 }
];

// 积分记录
export const pointRecords = [
  { id: 1, memberUsername: 'user001', changeType: 1, changeCount: 100, operateMan: '系统', createTime: '2024-01-15 10:00:00', operateNote: '订单完成奖励' },
  { id: 2, memberUsername: 'user002', changeType: 0, changeCount: -500, operateMan: '系统', createTime: '2024-01-15 11:00:00', operateNote: '积分兑换优惠券' },
  { id: 3, memberUsername: 'user001', changeType: 1, changeCount: 50, operateMan: '管理员', createTime: '2024-01-15 14:00:00', operateNote: '好评奖励' },
  { id: 4, memberUsername: 'user003', changeType: 1, changeCount: 200, operateMan: '系统', createTime: '2024-01-15 16:00:00', operateNote: '注册赠送' }
];

// 优惠券列表
export const couponList = [
  { id: 1, name: '新人专享券', type: 0, value: 100, platform: 0, count: 1000, receiveCount: 850, useCount: 320, status: 1, startTime: '2024-01-01 00:00:00', endTime: '2024-12-31 23:59:59', minPoint: 200, publishStatus: 1 },
  { id: 2, name: '满减券', type: 0, value: 50, platform: 0, count: 2000, receiveCount: 1500, useCount: 800, status: 1, startTime: '2024-01-15 00:00:00', endTime: '2024-02-15 23:59:59', minPoint: 299, publishStatus: 1 },
  { id: 3, name: '品类券-数码', type: 0, value: 200, platform: 0, count: 500, receiveCount: 300, useCount: 150, status: 1, startTime: '2024-01-01 00:00:00', endTime: '2024-01-31 23:59:59', minPoint: 1000, publishStatus: 1 },
  { id: 4, name: '折扣券9折', type: 1, value: 0.9, platform: 0, count: 800, receiveCount: 600, useCount: 200, status: 1, startTime: '2024-02-01 00:00:00', endTime: '2024-02-28 23:59:59', minPoint: 0, publishStatus: 0 }
];

// 秒杀活动
export const seckillList = [
  { id: 1, name: '新年特惠秒杀', startTime: '2024-01-20 10:00:00', endTime: '2024-01-20 12:00:00', status: 1, productCount: 5 },
  { id: 2, name: '周末秒杀狂欢', startTime: '2024-01-21 00:00:00', endTime: '2024-01-21 23:59:59', status: 1, productCount: 10 },
  { id: 3, name: '会员专享秒杀', startTime: '2024-01-25 20:00:00', endTime: '2024-01-25 22:00:00', status: 0, productCount: 8 }
];

// 满减活动
export const fullReductionList = [
  { id: 1, name: '新春满减', fullPrice: 300, reducePrice: 30, startTime: '2024-01-20 00:00:00', endTime: '2024-02-10 23:59:59', status: 1 },
  { id: 2, name: '双旦满减', fullPrice: 500, reducePrice: 80, startTime: '2024-12-20 00:00:00', endTime: '2024-12-31 23:59:59', status: 0 },
  { id: 3, name: '周年庆满减', fullPrice: 1000, reducePrice: 200, startTime: '2024-03-01 00:00:00', endTime: '2024-03-15 23:59:59', status: 0 }
];

// 广告列表
export const advertisementList = [
  { id: 1, name: '首页Banner-1', type: 0, pic: 'https://via.placeholder.com/800x300', startTime: '2024-01-01 00:00:00', endTime: '2024-12-31 23:59:59', status: 1, clickCount: 12500, orderCount: 320 },
  { id: 2, name: '首页Banner-2', type: 0, pic: 'https://via.placeholder.com/800x300', startTime: '2024-01-15 00:00:00', endTime: '2024-02-15 23:59:59', status: 1, clickCount: 8900, orderCount: 180 },
  { id: 3, name: '秒杀活动广告', type: 1, pic: 'https://via.placeholder.com/400x400', startTime: '2024-01-20 00:00:00', endTime: '2024-01-21 23:59:59', status: 1, clickCount: 5600, orderCount: 120 },
  { id: 4, name: '新品推荐', type: 2, pic: 'https://via.placeholder.com/300x200', startTime: '2024-01-01 00:00:00', endTime: '2024-03-01 23:59:59', status: 0, clickCount: 3200, orderCount: 80 }
];

// 管理员列表
export const adminList = [
  { id: 1, username: 'admin', nickname: '超级管理员', email: 'admin@example.com', status: 1, loginTime: '2024-01-15 09:00:00', createTime: '2023-01-01 00:00:00' },
  { id: 2, username: 'operator1', nickname: '运营专员1', email: 'op1@example.com', status: 1, loginTime: '2024-01-15 08:30:00', createTime: '2023-02-01 00:00:00' },
  { id: 3, username: 'operator2', nickname: '运营专员2', email: 'op2@example.com', status: 1, loginTime: '2024-01-14 18:00:00', createTime: '2023-03-01 00:00:00' },
  { id: 4, username: 'customer1', nickname: '客服专员1', email: 'cs1@example.com', status: 1, loginTime: '2024-01-15 10:00:00', createTime: '2023-04-01 00:00:00' },
  { id: 5, username: 'finance1', nickname: '财务专员1', email: 'fn1@example.com', status: 0, loginTime: '2024-01-10 16:00:00', createTime: '2023-05-01 00:00:00' }
];

// 角色列表
export const roleList = [
  { id: 1, name: '超级管理员', description: '拥有所有权限', status: 1, createTime: '2023-01-01 00:00:00', adminCount: 1 },
  { id: 2, name: '运营人员', description: '负责商品、订单、营销活动管理', status: 1, createTime: '2023-02-01 00:00:00', adminCount: 2 },
  { id: 3, name: '客服人员', description: '负责订单查询、售后服务', status: 1, createTime: '2023-03-01 00:00:00', adminCount: 1 },
  { id: 4, name: '财务人员', description: '负责退款审核、财务报表', status: 1, createTime: '2023-04-01 00:00:00', adminCount: 1 }
];

// 物流公司列表
export const logisticsCompanyList = [
  { id: 1, name: '顺丰速运', code: 'SF', status: 1, sort: 100 },
  { id: 2, name: '中通快递', code: 'ZTO', status: 1, sort: 95 },
  { id: 3, name: '圆通速递', code: 'YTO', status: 1, sort: 90 },
  { id: 4, name: '申通快递', code: 'STO', status: 1, sort: 85 },
  { id: 5, name: '韵达快递', code: 'YD', status: 1, sort: 80 },
  { id: 6, name: 'EMS', code: 'EMS', status: 1, sort: 75 },
  { id: 7, name: '京东物流', code: 'JD', status: 1, sort: 70 },
  { id: 8, name: '德邦快递', code: 'DB', status: 0, sort: 65 }
];
