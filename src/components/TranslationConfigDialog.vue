<template>
    <el-dialog v-model="dialogVisible" title="编辑「翻译（Translation）」能力配置" width="600px" destroy-on-close
        @close="handleClose" @opened="initSortable">
        <div class="config-container">
            <p class="tip-text">请选择本能力可用的 Provider，并拖拽调整优先级。系统会根据策略模式和 Provider 状态进行路由。</p>

            <!-- 可用 Provider 表格 + 拖拽排序 -->
            <div class="providers-section">
                <div class="section-title">可用 Provider</div>
                <el-table :data="providers" row-key="name" style="width: 100%" ref="tableRef">
                    <el-table-column type="selection" width="55" />
                    <el-table-column prop="name" label="Provider 名称" />
                    <el-table-column prop="scenes" label="支持场景" show-overflow-tooltip />
                    <el-table-column prop="price" label="预估单价" width="180" />
                    <el-table-column prop="status" label="当前状态" width="100">
                        <template #default="{ row }">
                            <div class="operation-icon">
                                <el-tag :type="getStatusType(row.status)" size="small">{{ row.status }}</el-tag>
                                <el-icon class="drag-handle" style="cursor: move">
                                    <Grid />
                                </el-icon>
                            </div>
                        </template>
                    </el-table-column>
                </el-table>
            </div>

            <!-- 策略模式 -->
            <div class="strategy-section">
                <div class="section-title">策略模式</div>
                <el-radio-group v-model="strategy">
                    <el-radio value="cost">成本优先</el-radio>
                    <el-radio value="experience">体验优先</el-radio>
                    <el-radio value="fixed">固定 Provider</el-radio>
                </el-radio-group>
                <!-- 当选择固定 Provider 时，可让用户选择具体的 Provider -->
                <el-select v-if="strategy === 'fixed'" v-model="fixedProvider" placeholder="请选择固定的 Provider"
                    class="fixed-provider-select" size="small">
                    <el-option v-for="p in providers" :key="p.name" :label="p.name" :value="p.name"
                        :disabled="p.status !== '健康' && p.status !== '延迟高'" />
                </el-select>
            </div>
            <div class="save-hint">保存后，新请求将立即按最新配置进行路由。</div>
        </div>
        <template #footer>
            <span class="dialog-footer">
                <el-button @click="dialogVisible = false">取消</el-button>
                <el-button type="primary" @click="handleSave">保存</el-button>
            </span>
        </template>
    </el-dialog>
</template>

<script setup lang="ts">
import { ref, nextTick } from 'vue'
import { ElMessage, ElTable } from 'element-plus'
import { Grid } from '@element-plus/icons-vue'
import Sortable from 'sortablejs'

// 定义 Provider 数据类型
interface Provider {
    name: string
    scenes: string
    price: string
    status: '健康' | '延迟高' | '维护中'
}

// 弹窗显隐控制
const dialogVisible = ref(false)

// 表格数据（可用 Provider）
const providers = ref<Provider[]>([
    {
        name: '讯飞语音 ASR',
        scenes: '中文·噪声环境友好',
        price: '¥0.02 / 10 秒音频',
        status: '健康',
    },
    {
        name: 'Microsoft Speech',
        scenes: '多语种·会议语音',
        price: '$0.024 / 分钟',
        status: '延迟高',
    },
    {
        name: '自研 ASR',
        scenes: '本地部署·敏感数据',
        price: '内部计费',
        status: '维护中',
    },
])

// 策略模式
const strategy = ref<'cost' | 'experience' | 'fixed'>('cost')
// 当策略为固定 Provider 时选中的值
const fixedProvider = ref<string>('')

// 表格引用
const tableRef = ref<InstanceType<typeof ElTable>>()

// Sortable 实例
let sortableInstance: Sortable | null = null

// 根据状态返回 tag 类型
const getStatusType = (status: string) => {
    switch (status) {
        case '健康':
            return 'success'
        case '延迟高':
            return 'warning'
        case '维护中':
            return 'danger'
        default:
            return 'info'
    }
}

// 初始化拖拽排序
const initSortable = () => {
    nextTick(() => {
        if (!tableRef.value) return

        // 获取表格的 tbody 元素
        const el = tableRef.value.$el.querySelector('.el-table__body-wrapper tbody')
        if (!el) return

        // 销毁已有实例
        if (sortableInstance) {
            sortableInstance.destroy()
        }

        // 创建新的 Sortable 实例
        sortableInstance = new Sortable(el, {
            handle: '.drag-handle', // 只有点击拖拽图标才能拖动
            animation: 150,
            onEnd: (evt) => {
                const { oldIndex, newIndex } = evt
                if (oldIndex === undefined || newIndex === undefined || oldIndex === newIndex) return

                // 重新排序 providers 数组
                const newProviders = [...providers.value]
                const [movedItem] = newProviders.splice(oldIndex, 1)
                newProviders.splice(newIndex, 0, movedItem)
                providers.value = newProviders
            }
        })
    })
}

// 打开弹窗的方法（供父组件调用）
const open = (initialData?: any) => {
    dialogVisible.value = true
    // 如果有初始数据，设置初始值
    if (initialData) {
        strategy.value = initialData.strategy || 'cost'
        fixedProvider.value = initialData.fixedProvider || ''
        // 如果有 providers 排序，也可以在这里设置
        if (initialData.providers) {
            providers.value = initialData.providers
        }
    } else {
        // 重置为默认值
        strategy.value = 'cost'
        fixedProvider.value = ''
        providers.value = [
            {
                name: '讯飞语音 ASR',
                scenes: '中文·噪声环境友好',
                price: '¥0.02 / 10 秒音频',
                status: '健康',
            },
            {
                name: 'Microsoft Speech',
                scenes: '多语种·会议语音',
                price: '$0.024 / 分钟',
                status: '延迟高',
            },
            {
                name: '自研 ASR',
                scenes: '本地部署·敏感数据',
                price: '内部计费',
                status: '维护中',
            },
        ]
    }
}

// 关闭弹窗的处理
const handleClose = () => {
    // 销毁 Sortable 实例
    if (sortableInstance) {
        sortableInstance.destroy()
        sortableInstance = null
    }
}

// 保存
const handleSave = () => {
    // 组装最终配置
    const config = {
        strategy: strategy.value,
        fixedProvider: strategy.value === 'fixed' ? fixedProvider.value : null,
        providers: providers.value, // 保存排序后的 providers
    }

    ElMessage.success('配置已保存，新请求将立即按最新配置进行路由。')
    dialogVisible.value = false

    // 触发保存事件，将配置传递给父组件
    emit('save', config)
}

// 定义 emits
const emit = defineEmits<{
    (e: 'save', config: any): void
}>()

// 暴露 open 方法给父组件
defineExpose({
    open,
})
</script>

<style scoped lang="scss">
.config-container {
    padding: 0 4px;
}

.tip-text {
    font-size: 12px;
    color: #606266;
    margin-bottom: 20px;
    line-height: 1.5;
}

.section-title {
    font-weight: 600;
    font-size: 12px;
    margin-bottom: 12px;
    color: #1f2f3d;
}

.providers-section {
    margin-bottom: 30px;
}

.drag-handle {
    cursor: move;
    color: #909399;
}

.fixed-provider-select {
    margin-top: 12px;
    width: 280px;
    display: block;
}

.save-hint {
    font-size: 12px;
    padding: 8px 12px;
    border-radius: 4px;
    margin-bottom: 10px;
}

.operation-icon {
    display: flex;
    align-items: center;

    .el-tag {
        width: 80px;
        margin-right: 10px;
    }
}

:deep(.el-radio-group) {
    display: block;
}

:deep(.el-radio) {
    display: block;
}

:deep(.el-radio__label) {
    font-size: 12px;
}

:deep(.cell) {
    font-size: 12px;
}
</style>