<!-- src/components/Layout/index.vue -->
<template>
    <div class="app-wrapper">
        <!-- 侧边栏 -->
        <div class="sidebar-container" :style="{ width: sidebar.collapse ? '64px' : '160px' }">
            <!-- 菜单组件 -->
            <SideMenu :isCollapse="sidebar.collapse" :routes="menuRoutes" />
        </div>

        <!-- 主内容区 -->
        <div class="main-container" :style="{ marginLeft: sidebar.collapse ? '64px' : '160px' }"
            :class="sidebar.collapse ? 'sideWidth' : ''">
            <!-- 顶部导航栏 -->
            <div class="navbar">
                <div class="left">
                    <!-- 折叠按钮 -->
                    <el-button link :icon="sidebar.collapse ? 'Expand' : 'Fold'" @click="toggleSidebar"
                        class="collapse-btn" />
                    <!-- 面包屑 -->
                    <el-breadcrumb separator="/">
                        <el-breadcrumb-item v-for="item in breadcrumbList" :key="item.path">
                            {{ item.meta.title }}
                        </el-breadcrumb-item>
                    </el-breadcrumb>
                </div>

                <div class="right">
                    <!-- 用户信息 -->
                    <el-dropdown @command="handleCommand">
                        <span class="user-info">
                            <el-avatar :size="30" :src="user.avatar" />
                            <span class="username">{{ user.name }}</span>
                        </span>
                        <template #dropdown>
                            <el-dropdown-menu>
                                <el-dropdown-item command="logout">
                                    <el-icon>
                                        <SwitchButton />
                                    </el-icon>退出登录
                                </el-dropdown-item>
                            </el-dropdown-menu>
                        </template>
                    </el-dropdown>
                </div>
            </div>

            <!-- 页面内容 -->
            <div class="app-main">
                <router-view v-slot="{ Component }">
                    <transition name="fade-transform" mode="out-in">
                        <component :is="Component" />
                    </transition>
                </router-view>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'  // 正确导入
import { ElMessageBox } from 'element-plus'
import SideMenu from './SideMenu.vue'
import { useFullscreen } from '@vueuse/core'

// 正确使用 useRouter
const route = useRoute()
const router = useRouter()  // 定义 router

// 侧边栏状态
const sidebar = ref({
    collapse: false
})

// 用户信息
const user = ref({
    name: '管理员',
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
})

// 从路由中获取菜单数据 - 使用 router.options.routes
const menuRoutes = computed(() => {
    // 确保 router 已定义
    if (!router || !router.options || !router.options.routes) {
        return []
    }
    const routes = router.options.routes
    return routes.filter(route =>
        route.meta && route.meta.title && !route.meta.hidden
    )
})

// 面包屑导航
const breadcrumbList = computed(() => {
    const matched = route.matched.filter(item => item.meta && item.meta.title)
    return matched
})

// 切换侧边栏折叠
const toggleSidebar = () => {
    sidebar.value.collapse = !sidebar.value.collapse
}

// 处理用户操作
const handleCommand = async (command) => {
    if (command === 'logout') {
        await handleLogout()
    } else if (command === 'profile') {
        router.push('/profile')  // 现在可以正确使用 router
    } else if (command === 'settings') {
        router.push('/settings')
    }
}

// 退出登录
const handleLogout = async () => {
    try {
        await ElMessageBox.confirm('确定要退出登录吗？', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
        })

        // 清除token
        localStorage.removeItem('token')

        // 跳转到登录页
        router.push('/login')  // 现在可以正确使用 router

        ElMessage.success('已退出登录')
    } catch {
        // 用户取消
    }
}

// 响应式处理
const handleResize = () => {
    if (window.innerWidth < 768) {
        sidebar.value.collapse = true
    }
}

onMounted(() => {
    window.addEventListener('resize', handleResize)
    handleResize()
})

onUnmounted(() => {
    window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
.app-wrapper {
    display: flex;
    width: 100%;
    height: 100vh;
}

.sidebar-container {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    z-index: 1001;
    overflow: hidden;
    background-color: #304156;
    transition: width 0.3s;
}

.logo {
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 20px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    color: white;
    font-size: 16px;
    font-weight: bold;
}

.logo img {
    height: 32px;
    margin-right: 10px;
}

.logo.collapse img {
    margin-right: 0;
}

.main-container {
    width: calc(100% - 160px);
    height: 100%;
    transition: margin-left 0.3s;
}

.sideWidth {
    width: calc(100% - 64px);
    height: 100%;
    transition: margin-left 0.3s;
}

.navbar {
    height: 50px;
    background: #fff;
    border-bottom: 1px solid #e6e6e6;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: sticky;
    top: 0;
    z-index: 1000;
    padding: 0 16px;
}

.navbar .left {
    display: flex;
    align-items: center;
}

.collapse-btn {
    font-size: 18px;
    margin-right: 15px;
    color: #666;
}

.user-info {
    display: flex;
    align-items: center;
    cursor: pointer;
}

.username {
    margin-left: 10px;
}

.app-main {
    width: 100%;
    height: calc(100% - 51px);
    overflow-y: auto;
    overflow-x: hidden;
    padding: 16px;
    background-color: #f5f7fa;
}

/* 路由切换动画 */
.fade-transform-leave-active,
.fade-transform-enter-active {
    transition: all 0.3s;
}

.fade-transform-enter-from {
    opacity: 0;
    transform: translateX(-30px);
}

.fade-transform-leave-to {
    opacity: 0;
    transform: translateX(30px);
}

:deep(.el-menu-item.is-active) {
    background: #000;
    color: #fff;
}
</style>