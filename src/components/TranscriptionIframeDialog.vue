<template>
    <el-dialog v-model="dialogVisible" title="" width="600px" destroy-on-close
        @close="handleClose" custom-class="custom-dialog">
        <div class="iframe-container">
            <iframe :src="iframeUrl" frameborder="0" width="100%" height="100%" sandbox="allow-same-origin allow-scripts allow-audio allow-microphone allow-pointer-lock allow-popups" allow="microphone"></iframe>
        </div>
        <!-- <template #footer>
            <span class="dialog-footer">
                <el-button @click="dialogVisible = false">关闭</el-button>
            </span>
        </template> -->
    </el-dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// 弹窗显隐控制
const dialogVisible = ref(false)

// iframe地址
const iframeUrl = ref('http://localhost:8000/')

// 打开弹窗的方法（供父组件调用）
const open = () => {
    dialogVisible.value = true
}

// 关闭弹窗的处理
const handleClose = () => {
    dialogVisible.value = false
}

// 暴露 open 方法给父组件
defineExpose({
    open,
})
</script>

<style scoped lang="scss">
.iframe-container {
    width: 100%;
    height: 700px;
    overflow: hidden;
    display: flex;
}

.iframe-container iframe {
    flex: 1;
    min-height: 100%;
}

.dialog-footer {
    text-align: center;
}

:deep(.custom-dialog) {
    .el-dialog__body {
        padding: 0;
        height: 700px;
        margin: 0;
    }
}
</style>