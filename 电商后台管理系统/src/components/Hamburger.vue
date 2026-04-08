<template>
  <div class="hamburger-container" @click="toggleClick">
    <i :class="isActive ? 'el-icon-s-fold' : 'el-icon-s-unfold'" style="font-size: 20px; color: #909399;" />
  </div>
</template>

<script>
export default {
  name: 'Hamburger',
  props: {
    isActive: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    toggleClick() {
      this.$emit('toggleClick');
    }
  }
};
</script>

<style lang="scss" scoped>
.hamburger-container {
  padding: 0 15px;
  cursor: pointer;
}
</style>
