import Vue from 'vue';
import Vuex from 'vuex';

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    user: JSON.parse(localStorage.getItem('admin-user') || '{}'),
    sidebar: {
      opened: true,
      withoutAnimation: false
    },
    device: 'desktop',
    visitedViews: [],
    cachedViews: []
  },
  mutations: {
    SET_USER: (state, user) => {
      state.user = user;
      localStorage.setItem('admin-user', JSON.stringify(user));
    },
    CLEAR_USER: (state) => {
      state.user = {};
      localStorage.removeItem('admin-user');
      localStorage.removeItem('admin-token');
    },
    TOGGLE_SIDEBAR: state => {
      state.sidebar.opened = !state.sidebar.opened;
      state.sidebar.withoutAnimation = false;
    },
    CLOSE_SIDEBAR: (state, withoutAnimation) => {
      state.sidebar.opened = false;
      state.sidebar.withoutAnimation = withoutAnimation;
    },
    OPEN_SIDEBAR: (state, withoutAnimation) => {
      state.sidebar.opened = true;
      state.sidebar.withoutAnimation = withoutAnimation;
    },
    TOGGLE_DEVICE: (state, device) => {
      state.device = device;
    },
    ADD_VISITED_VIEW: (state, view) => {
      if (state.visitedViews.some(v => v.path === view.path)) return;
      state.visitedViews.push({
        name: view.name,
        path: view.path,
        title: view.meta.title || 'no-name'
      });
    },
    DEL_VISITED_VIEW: (state, view) => {
      for (const [i, v] of state.visitedViews.entries()) {
        if (v.path === view.path) {
          state.visitedViews.splice(i, 1);
          break;
        }
      }
    },
    DEL_OTHERS_VISITED_VIEWS: (state, view) => {
      state.visitedViews = state.visitedViews.filter(v => {
        return v.path === view.path || (v.meta && v.meta.affix);
      });
    },
    DEL_ALL_VISITED_VIEWS: state => {
      state.visitedViews = state.visitedViews.filter(v => v.meta && v.meta.affix);
    },
    UPDATE_VISITED_VIEW: (state, view) => {
      for (let v of state.visitedViews) {
        if (v.path === view.path) {
          v = Object.assign(v, view);
          break;
        }
      }
    },
    DEL_CACHED_VIEW: (state, view) => {
      const index = state.cachedViews.indexOf(view.name);
      if (index > -1) {
        state.cachedViews.splice(index, 1);
      }
    }
  },
  actions: {
    login({ commit }, userInfo) {
      return new Promise((resolve) => {
        setTimeout(() => {
          const user = {
            username: userInfo.username,
            avatar: 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif',
            roles: ['admin'],
            name: 'Admin'
          };
          localStorage.setItem('admin-token', 'mock-token-123456');
          commit('SET_USER', user);
          resolve(user);
        }, 500);
      });
    },
    logout({ commit }) {
      return new Promise((resolve) => {
        commit('CLEAR_USER');
        resolve();
      });
    },
    toggleSideBar({ commit }) {
      commit('TOGGLE_SIDEBAR');
    },
    closeSideBar({ commit }, { withoutAnimation }) {
      commit('CLOSE_SIDEBAR', withoutAnimation);
    },
    addView({ dispatch }, view) {
      dispatch('addVisitedView', view);
    },
    addVisitedView({ commit }, view) {
      commit('ADD_VISITED_VIEW', view);
    },
    delView({ dispatch, state }, view) {
      return new Promise(resolve => {
        dispatch('delVisitedView', view);
        resolve({ visitedViews: [...state.visitedViews] });
      });
    },
    delVisitedView({ commit, state }, view) {
      return new Promise(resolve => {
        commit('DEL_VISITED_VIEW', view);
        resolve([...state.visitedViews]);
      });
    },
    updateVisitedView({ commit }, view) {
      commit('UPDATE_VISITED_VIEW', view);
    },
    delCachedView({ commit, state }, view) {
      return new Promise(resolve => {
        commit('DEL_CACHED_VIEW', view);
        resolve([...state.cachedViews]);
      });
    },
    delOthersViews({ commit, state }, view) {
      return new Promise(resolve => {
        commit('DEL_OTHERS_VISITED_VIEWS', view);
        resolve({ visitedViews: [...state.visitedViews] });
      });
    },
    delAllViews({ commit, state }) {
      return new Promise(resolve => {
        commit('DEL_ALL_VISITED_VIEWS');
        resolve({ visitedViews: [...state.visitedViews] });
      });
    }
  }
});
