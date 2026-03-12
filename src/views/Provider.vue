<template>
    <div class="provider-management">
        <!-- 头部信息 -->
        <div class="header">
            <div class="title-desc">
                <h2>Provider管理</h2>
                <p class="description">
                    统一管理第三方服务与自有模型端点。新增或修改Provider后，可在上方各能力卡片中选择作为主/备Provider使用。
                </p>
            </div>
        </div>
        <div class="header-table">
            <div class="title-desc">
                <span class="provider-count">共 {{ providerList.length }} 个Provider</span>
            </div>
            <div class="header-stats">
                <el-button type="primary" @click="handleAdd">
                    <el-icon>
                        <Plus />
                    </el-icon> 新增Provider
                </el-button>
            </div>
        </div>

        <!-- 表格区域 -->
        <el-table :data="providerList" style="width: 100%">
            <el-table-column prop="name" label="Provider名称" min-width="150" />
            <el-table-column prop="type" label="类型" width="100" />
            <el-table-column prop="capability" label="支持能力" width="120">
                <template #default="{ row }">
                    <span>{{ row.capability.join(' / ') }}</span>
                </template>
            </el-table-column>
            <el-table-column prop="price" label="预估单价" min-width="140" />
            <el-table-column prop="status" label="状态" width="110">
                <template #default="{ row }">
                    <el-tag :type="getStatusType(row.status)" size="small" effect="light">
                        {{ row.status }}
                    </el-tag>
                </template>
            </el-table-column>
            <el-table-column label="操作" width="220">
                <template #default="{ row }">
                    <el-button type="primary" link @click="handleAdd">编辑</el-button>
                    <el-button type="primary" link @click="handleTest(row)">测试</el-button>
                    <el-button :type="row.enabled ? 'danger' : 'success'" link @click="toggleStatus(row)">
                        {{ row.enabled ? '停用' : '启用' }}
                    </el-button>
                </template>
            </el-table-column>
        </el-table>
        <!-- 新增/编辑弹窗 -->
        <AddProviderDialog ref="addProviderDialogRef" />
        <TranscriptionIframeDialog ref="transcriptionIframeDialogRef"></TranscriptionIframeDialog>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import type { TagProps } from 'element-plus'
import AddProviderDialog from '@/components/AddProviderDialog.vue'
import TranscriptionIframeDialog from '@/components/TranscriptionIframeDialog.vue'

const transcriptionIframeDialogRef = ref<InstanceType<typeof TranscriptionIframeDialog> | null>(null)
const addProviderDialogRef = ref<InstanceType<typeof AddProviderDialog> | null>(null)
// 定义 Provider 的数据结构
interface Provider {
    id: number
    name: string
    type: string
    capability: string[]
    price: string
    status: '健康' | '延迟偏高' | '维护中'
    enabled: boolean
}

// 表格数据（根据截图录入）
const providerList = ref<Provider[]>([
    {
        id: 1,
        name: '讯飞语音ASR',
        type: 'ASR',
        capability: ['转写'],
        price: '￥0.02/10秒音频',
        status: '健康',
        enabled: true,
    },
    {
        id: 2,
        name: 'Microsoft Speech',
        type: 'ASR',
        capability: ['转写'],
        price: '$0.024/分钟',
        status: '延迟偏高',
        enabled: true,
    },
    {
        id: 3,
        name: '自研ASR',
        type: 'ASR',
        capability: ['转写'],
        price: '内部计费',
        status: '维护中',
        enabled: true,
    },
    {
        id: 4,
        name: 'MicrosoftTranslator',
        type: '翻译',
        capability: ['翻译'],
        price: '$0.010/1Kchars',
        status: '健康',
        enabled: true,
    },
    {
        id: 5,
        name: '自研翻译模型',
        type: '翻译',
        capability: ['翻译'],
        price: '内部计费',
        status: '健康',
        enabled: true,
    },
    {
        id: 6,
        name: 'OpenAlGPT-4o',
        type: 'LLM',
        capability: ['翻译', 'Assistant'],
        price: '$0.005/1Ktokens',
        status: '健康',
        enabled: true,
    },
    {
        id: 7,
        name: '自研行业助手',
        type: 'LLM',
        capability: ['Assistant'],
        price: '内部计费',
        status: '健康',
        enabled: true,
    },
    {
        id: 8,
        name: '通用大模型（国内）',
        type: 'LLM',
        capability: ['Assistant'],
        price: '￥0.008/1Ktokens',
        status: '健康',
        enabled: true,
    },
])

// 状态对应的标签类型
const getStatusType = (status: string): TagProps['type'] => {
    switch (status) {
        case '健康':
            return 'success'
        case '延迟偏高':
            return 'warning'
        case '维护中':
            return 'danger'
        default:
            return 'info'
    }
}

// 新增
const handleAdd = () => {
    addProviderDialogRef.value?.open()
}

// 测试
const handleTest = (row: Provider) => {
    // ElMessage.success(`正在测试 ${row.name}，请稍后`)
    if (row.type === 'ASR') {
        if (row.name === '自研ASR') {
            transcriptionIframeDialogRef.value?.open();
            return
        }
    }
}

// 切换启用/停用
const toggleStatus = (row: Provider) => {
    row.enabled = !row.enabled
    ElMessage.success(`${row.name} 已${row.enabled ? '启用' : '停用'}`)
}
</script>

<style scoped lang="scss">
.provider-management {
    background-color: #f5f7fa;
    min-height: 100vh;
}

.header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 12px;
    border-radius: 8px;
}

.title-desc h2 {
    margin: 0 0 8px 0;
    font-size: 16px;
    font-weight: 600;
    color: #1f2f3d;
}

.description {
    margin: 0;
    color: #5e6b7a;
    font-size: 12px;
}

.header-stats {
    display: flex;
    align-items: center;
    gap: 16px;
}

.provider-count {
    font-size: 14px;
    color: #2c3e50;
    font-weight: 500;
    border-radius: 16px;
}

:deep(.el-table) {
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

:deep(.el-table th) {
    background-color: #f8f9fa;
    color: #1f2f3d;
    font-weight: 600;
}

:deep(.el-button--link) {
    margin-right: 8px;
}

:deep(.el-tag) {
    border-radius: 12px;
    padding: 0 8px;
}

.header-table {
    display: flex;
    justify-content: space-between;
    border: 1px solid #eee;
    border-bottom: none;
    padding: 8px;
    align-items: center;
}

:deep(.cell) {
    font-size: 12px;
}

:deep(.el-button span) {
    font-size: 12px;
}
</style>