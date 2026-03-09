<template>
    <el-menu :default-active="activeMenu" class="el-menu-vertical-demo" :collapse="isCollapse" :unique-opened="true"
        :router="true" background-color="#304156" text-color="#bfcbd9" active-text-color="#409eff">
        <template v-for="route in menuRoutes" :key="route.path">
            <!-- 有子菜单的项 -->
            <el-sub-menu v-if="route.children && route.children.length > 0" :index="route.path">
                <template #title>
                    <el-icon v-if="route.meta.icon">
                        <component :is="route.meta.icon" />
                    </el-icon>
                    <span>{{ route.meta.title }}</span>
                </template>

                <el-menu-item v-for="child in route.children" :key="child.path" :index="route.path + '/' + child.path">
                    <el-icon v-if="child.meta.icon">
                        <component :is="child.meta.icon" />
                    </el-icon>
                    <span>{{ child.meta.title }}</span>
                </el-menu-item>
            </el-sub-menu>

            <!-- 没有子菜单的项 -->
            <el-menu-item v-else :index="route.path">
                <el-icon v-if="route.meta.icon">
                    <component :is="route.meta.icon" />
                </el-icon>
                <span>{{ route.meta.title }}</span>
            </el-menu-item>
        </template>
    </el-menu>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const props = defineProps({
    isCollapse: {
        type: Boolean,
        default: false
    },
    routes: {
        type: Array,
        default: () => []
    }
})

const route = useRoute()

// 计算当前激活的菜单
const activeMenu = computed(() => {
    const { meta, path } = route
    // 如果有设置激活菜单，就使用设置的
    if (meta.activeMenu) {
        return meta.activeMenu
    }
    return path
})

// 过滤出需要显示在菜单中的路由
const menuRoutes = computed(() => {
    return props.routes.filter(route =>
        route.meta && route.meta.title && !route.meta.hidden
    )
})
</script>

<style scoped>
.el-menu-vertical-demo:not(.el-menu--collapse) {
    width: 190px;
    min-height: 400px;
}

.el-menu {
    border-right: none;
    height: 100vh;
}

.el-sub-menu .el-menu-item {
    min-width: 0;
}
</style>