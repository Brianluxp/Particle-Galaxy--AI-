<template>
    <el-dialog v-model="dialogVisible" title="新增 Provider" width="500px" destroy-on-close @close="handleClose">
        <div class="provider-form">
            <p class="provider-config-success">配置新的 Provider 信息，测试连接成功后即可保存。</p>
            <!-- Provider 名称 -->
            <el-form ref="formRef" :model="formData" :rules="formRules" label-width="120px" label-position="top">
                <el-form-item label="Provider 名称" prop="name">
                    <el-input v-model="formData.name" placeholder="请输入 Provider 名称" clearable />
                </el-form-item>

                <!-- 类型 -->
                <el-form-item label="类型" prop="type">
                    <el-select v-model="formData.type" placeholder="选择类型" style="width: 100%">
                        <el-option label="ASR" value="asr" />
                        <el-option label="翻译" value="translation" />
                        <el-option label="LLM" value="ai" />
                        <el-option label="其他" value="other" />
                    </el-select>
                </el-form-item>

                <!-- API 地址 -->
                <el-form-item label="API 地址" prop="apiUrl">
                    <el-input v-model="formData.apiUrl" placeholder="https://api.xxx.com/v1/..." clearable>
                    </el-input>
                </el-form-item>

                <!-- API Key / Secret -->
                <el-form-item label="API Key/Secret" prop="apiKey">
                    <el-input v-model="formData.apiKey" placeholder="请输入 API Key" show-password clearable />
                </el-form-item>

                <!-- 预估单价 -->
                <el-form-item label="预估单价" prop="price">
                    <el-input v-model="formData.price" placeholder="如：￥0.02 / 1K tokens" clearable />
                </el-form-item>

                <!-- 支持能力（多选框） -->
                <el-form-item label="支持能力" prop="capabilities">
                    <el-checkbox-group v-model="formData.capabilities">
                        <el-checkbox label="transcribe" value="transcribe">转写</el-checkbox>
                        <el-checkbox label="translate" value="translate">翻译</el-checkbox>
                        <el-checkbox label="aiAssistant" value="aiAssistant">AI Assistant</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
            </el-form>

            <!-- 测试连接区域 -->
            <div class="test-section">
                <div class="test-actions">
                    <el-button :loading="testing" @click="handleTestConnection">
                        测试连接
                    </el-button>
                </div>
            </div>
        </div>

        <template #footer>
            <span class="dialog-footer">
                <el-button @click="dialogVisible = false">取消</el-button>
                <el-button type="primary" :loading="saving" @click="handleSave">
                    保存
                </el-button>
            </span>
        </template>
    </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, FormInstance, FormRules } from 'element-plus'

// 表单数据接口
interface ProviderForm {
    name: string
    type: string
    apiUrl: string
    apiKey: string
    price: string
    capabilities: string[]
}

// 弹窗显隐控制
const dialogVisible = ref(false)

// 表单引用
const formRef = ref<FormInstance>()

// 表单数据
const formData = reactive<ProviderForm>({
    name: '',
    type: '',
    apiUrl: '',
    apiKey: '',
    price: '',
    capabilities: [],
})

// 表单验证规则
const formRules = reactive<FormRules>({
    name: [
        { required: true, message: '请输入 Provider 名称', trigger: 'blur' },
        { min: 2, max: 50, message: '长度在 2 到 50 个字符', trigger: 'blur' },
    ],
    type: [
        { required: true, message: '请选择类型', trigger: 'change' },
    ],
    apiUrl: [
        { required: true, message: '请输入 API 地址', trigger: 'blur' },
        { pattern: /^[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]?\.[a-zA-Z]{2,}(\/.*)?$/, message: '请输入有效的域名地址', trigger: 'blur' },
    ],
    apiKey: [
        { required: true, message: '请输入 API Key', trigger: 'blur' },
        { min: 8, message: 'API Key 长度至少为 8 位', trigger: 'blur' },
    ],
    price: [
        { required: true, message: '请输入预估单价', trigger: 'blur' },
    ],
    capabilities: [
        { type: 'array', required: true, message: '请至少选择一项支持能力', trigger: 'change' },
    ],
})

// 测试连接状态
const testing = ref(false)
const testResult = ref<{
    type: 'success' | 'error' | null
    message: string
}>({
    type: null,
    message: '',
})

// 保存状态
const saving = ref(false)

// 打开弹窗的方法（供父组件调用）
const open = (initialData?: Partial<ProviderForm>) => {
    dialogVisible.value = true
    // 如果有初始数据，填充表单（用于编辑场景）
    if (initialData) {
        Object.assign(formData, initialData)
    } else {
        // 重置表单
        resetForm()
    }
    // 重置测试结果
    testResult.value = { type: null, message: '' }
}

// 重置表单
const resetForm = () => {
    formData.name = ''
    formData.type = ''
    formData.apiUrl = ''
    formData.apiKey = ''
    formData.price = ''
    formData.capabilities = []
    formRef.value?.clearValidate()
}

// 关闭弹窗的处理
const handleClose = () => {
    resetForm()
    testResult.value = { type: null, message: '' }
}

// 测试连接
const handleTestConnection = async () => {
    // 先验证必填字段
    if (!formData.apiUrl || !formData.apiKey) {
        ElMessage.warning('请先填写 API 地址和 Key')
        return
    }

    testing.value = true
    testResult.value = { type: null, message: '' }

    try {
        // 模拟测试连接 API 调用
        await new Promise(resolve => setTimeout(resolve, 1500))

        // 模拟随机测试结果（实际应调用真实接口）
        const success = Math.random() > 0.3

        if (success) {
            testResult.value = {
                type: 'success',
                message: '连接成功！Provider 配置可用。',
            }
            ElMessage.success('连接测试通过')
        } else {
            testResult.value = {
                type: 'error',
                message: '连接失败，请检查 API 地址和 Key 是否正确。',
            }
            ElMessage.error('连接测试失败')
        }
    } catch (error) {
        testResult.value = {
            type: 'error',
            message: '连接异常，请稍后重试。',
        }
        ElMessage.error('连接测试异常')
    } finally {
        testing.value = false
    }
}

// 保存
const handleSave = async () => {
    if (!formRef.value) return

    await formRef.value.validate(async (valid) => {
        if (valid) {
            saving.value = true

            try {
                // 模拟保存 API 调用
                await new Promise(resolve => setTimeout(resolve, 1000))

                // 组装保存的数据
                const saveData = {
                    ...formData,
                    // 可以添加一些额外字段
                    createdAt: new Date().toISOString(),
                    status: 'active',
                }

                ElMessage.success('Provider 保存成功')
                dialogVisible.value = false

                // 触发保存事件，将数据传递给父组件
                emit('save', saveData)
            } catch (error) {
                ElMessage.error('保存失败，请重试')
            } finally {
                saving.value = false
            }
        } else {
            // 验证失败
            ElMessage.warning('请填写完整的 Provider 信息')
        }
    })
}

// 定义 emits
const emit = defineEmits<{
    (e: 'save', data: any): void
}>()

// 暴露方法给父组件
defineExpose({
    open,
})
</script>

<style scoped lang="scss">
.provider-form {
    padding: 0 10px;
}

.test-section {
    margin-top: 20px;
    margin-bottom: 10px;

    .test-actions {
        width: 100%;
        margin-top: 10px;

        .el-button {
            width: 100%;
        }
    }

    .test-result {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 14px;

        &.success {
            color: #67c23a;
        }

        &.error {
            color: #f56c6c;
        }

        .el-icon {
            font-size: 16px;
        }
    }
}

:deep(.el-form-item) {
    margin-bottom: 22px;
}

:deep(.el-input-group__prepend) {
    width: 70px;
}

.provider-config-success {
    margin-bottom: 10px;
}

:deep(.el-form-item__label) {
    font-weight: 600;
}
</style>