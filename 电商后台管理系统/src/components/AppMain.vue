<template>
  <section class="app-main">
    <transition name="fade-transform" mode="out-in">
      <keep-alive :include="cachedViews">
        <router-view :key="key" />
      </keep-alive>
    </transition>
  </section>
</template>

<script>
export default {
  name: 'AppMain',
  computed: {
    cachedViews() {
      return this.$store.state.cachedViews;
    },
    key() {
      return this.$route.path;
    }
  }
};
</script>

<style lang="scss" scoped>
.app-main {
  min-height: calc(100vh - 50px - 34px);
  width: 100%;
  position: relative;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 20px;
  background: #f0f2f5;
  flex: 1;
}

.fixed-header + .app-main {
  padding-top: 50px;
}

.hasTagsView {
  .app-main {
    min-height: calc(100vh - 84px - 34px);
  }

  .fixed-header + .app-main {
    padding-top: 84px;
  }
}
</style>
