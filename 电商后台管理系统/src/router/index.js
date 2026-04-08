import Vue from 'vue';
import VueRouter from 'vue-router';
import Layout from '@/components/Layout.vue';

Vue.use(VueRouter);

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    hidden: true
  },
  {
    path: '/',
    component: Layout,
    redirect: '/dashboard',
    children: [{
      path: 'dashboard',
      name: 'Dashboard',
      component: () => import('@/views/dashboard/index.vue'),
      meta: { title: '仪表盘', icon: 'el-icon-s-home' }
    }]
  },
  {
    path: '/products',
    component: Layout,
    redirect: '/products/list',
    name: 'Products',
    meta: { title: '商品管理', icon: 'el-icon-s-goods' },
    children: [
      {
        path: 'list',
        name: 'ProductList',
        component: () => import('@/views/products/list.vue'),
        meta: { title: '商品列表' }
      },
      {
        path: 'category',
        name: 'ProductCategory',
        component: () => import('@/views/products/category.vue'),
        meta: { title: '商品分类' }
      },
      {
        path: 'brand',
        name: 'ProductBrand',
        component: () => import('@/views/products/brand.vue'),
        meta: { title: '品牌管理' }
      },
      {
        path: 'inventory',
        name: 'Inventory',
        component: () => import('@/views/products/inventory.vue'),
        meta: { title: '库存管理' }
      },
      {
        path: 'add',
        name: 'AddProduct',
        component: () => import('@/views/products/edit.vue'),
        meta: { title: '添加商品', hidden: true }
      },
      {
        path: 'edit/:id',
        name: 'EditProduct',
        component: () => import('@/views/products/edit.vue'),
        meta: { title: '编辑商品', hidden: true }
      }
    ]
  },
  {
    path: '/orders',
    component: Layout,
    redirect: '/orders/list',
    name: 'Orders',
    meta: { title: '订单管理', icon: 'el-icon-s-order' },
    children: [
      {
        path: 'list',
        name: 'OrderList',
        component: () => import('@/views/orders/list.vue'),
        meta: { title: '订单列表' }
      },
      {
        path: 'detail/:id',
        name: 'OrderDetail',
        component: () => import('@/views/orders/detail.vue'),
        meta: { title: '订单详情', hidden: true }
      },
      {
        path: 'refund',
        name: 'Refund',
        component: () => import('@/views/orders/refund.vue'),
        meta: { title: '退款/退货' }
      },
      {
        path: 'evaluation',
        name: 'Evaluation',
        component: () => import('@/views/orders/evaluation.vue'),
        meta: { title: '评价管理' }
      }
    ]
  },
  {
    path: '/users',
    component: Layout,
    redirect: '/users/list',
    name: 'Users',
    meta: { title: '用户管理', icon: 'el-icon-user-solid' },
    children: [
      {
        path: 'list',
        name: 'UserList',
        component: () => import('@/views/users/list.vue'),
        meta: { title: '用户列表' }
      },
      {
        path: 'level',
        name: 'UserLevel',
        component: () => import('@/views/users/level.vue'),
        meta: { title: '会员等级' }
      },
      {
        path: 'points',
        name: 'UserPoints',
        component: () => import('@/views/users/points.vue'),
        meta: { title: '积分管理' }
      }
    ]
  },
  {
    path: '/marketing',
    component: Layout,
    redirect: '/marketing/coupon',
    name: 'Marketing',
    meta: { title: '营销推广', icon: 'el-icon-s-promotion' },
    children: [
      {
        path: 'coupon',
        name: 'Coupon',
        component: () => import('@/views/marketing/coupon.vue'),
        meta: { title: '优惠券' }
      },
      {
        path: 'seckill',
        name: 'Seckill',
        component: () => import('@/views/marketing/seckill.vue'),
        meta: { title: '秒杀活动' }
      },
      {
        path: 'full-reduction',
        name: 'FullReduction',
        component: () => import('@/views/marketing/full-reduction.vue'),
        meta: { title: '满减活动' }
      },
      {
        path: 'advertisement',
        name: 'Advertisement',
        component: () => import('@/views/marketing/advertisement.vue'),
        meta: { title: '广告管理' }
      }
    ]
  },
  {
    path: '/statistics',
    component: Layout,
    redirect: '/statistics/overview',
    name: 'Statistics',
    meta: { title: '数据统计', icon: 'el-icon-s-data' },
    children: [
      {
        path: 'overview',
        name: 'DataOverview',
        component: () => import('@/views/statistics/overview.vue'),
        meta: { title: '数据概览' }
      },
      {
        path: 'sales',
        name: 'SalesStats',
        component: () => import('@/views/statistics/sales.vue'),
        meta: { title: '销售统计' }
      },
      {
        path: 'traffic',
        name: 'TrafficStats',
        component: () => import('@/views/statistics/traffic.vue'),
        meta: { title: '流量分析' }
      }
    ]
  },
  {
    path: '/system',
    component: Layout,
    redirect: '/system/settings',
    name: 'System',
    meta: { title: '系统设置', icon: 'el-icon-s-tools' },
    children: [
      {
        path: 'settings',
        name: 'Settings',
        component: () => import('@/views/system/settings.vue'),
        meta: { title: '基础设置' }
      },
      {
        path: 'logistics',
        name: 'Logistics',
        component: () => import('@/views/system/logistics.vue'),
        meta: { title: '物流设置' }
      },
      {
        path: 'admin',
        name: 'Admin',
        component: () => import('@/views/system/admin.vue'),
        meta: { title: '管理员管理' }
      },
      {
        path: 'role',
        name: 'Role',
        component: () => import('@/views/system/role.vue'),
        meta: { title: '角色权限' }
      }
    ]
  },
  { path: '*', redirect: '/404', hidden: true },
  {
    path: '/404',
    component: () => import('@/views/error/404.vue'),
    hidden: true
  }
];

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes,
  scrollBehavior: () => ({ y: 0 })
});

router.beforeEach((to, from, next) => {
  const isLoggedIn = localStorage.getItem('admin-token');
  if (to.path !== '/login' && !isLoggedIn) {
    next('/login');
  } else if (to.path === '/login' && isLoggedIn) {
    next('/');
  } else {
    next();
  }
});

export default router;
