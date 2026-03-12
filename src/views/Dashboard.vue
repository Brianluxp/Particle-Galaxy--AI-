<template>
    <div class="particle-galaxy-config">
        <div class="header">
            <h2>Particle Galaxy-Al眼镜能力路由与配置中台</h2>
            <div class="selection-row">
                <div class="selection-item">
                    <el-select v-model="selectedEnterprise" placeholder="选择企业">
                        <el-option label="颗粒数字 · 内部演示环境" value="1"></el-option>
                        <el-option label="客户A · 工厂事业部" value="2"></el-option>
                        <el-option label="客户B · 海外销售团队" value="3"></el-option>
                    </el-select>
                </div>
                <div class="selection-item">
                    <el-select v-model="selectedApp" placeholder="选择应用/终端">
                        <el-option label="巡检眼镜 App" value="app1"></el-option>
                        <el-option label="会议记录眼镜" value="app2"></el-option>
                        <el-option label="口译眼镜 Demo" value="app3"></el-option>
                    </el-select>
                </div>
            </div>
        </div>
        <h3 class="config-panel__heading">能力配置</h3>
        <p class="subtitle">为三类核心能力选择默认Provider和备份Provider，并设定路由策略。所有变更实时生效，无需升级终端应用</p>
        <div class="ability-section">
            <el-row :gutter="8">
                <el-col :span="7">
                    <!-- 转写能力 -->
                    <div class="ability-card">
                        <div class="ability-header">
                            <div class="title-row">
                                <h4 @click="handleTranscriptionClick()">转写 Transcription</h4>
                                <div class="action-buttons">
                                    <el-icon color="#bbb">
                                        <Operation />
                                    </el-icon>
                                    <p>查看调用统计</p>
                                </div>
                            </div>
                            <p class="ability-desc">将语音实时转写为文本，适用于巡检记录、会议纪要等场景</p>
                            <div class="config-panel__item">
                                <h4 class="config-panel__heading">启用转写功能</h4>
                                <div class="action-close">
                                    <p>关闭后，本应用不在发送任何请求</p>
                                    <el-switch v-model="abilityEnabled.transcription" active-text="" inactive-text="" />
                                </div>
                            </div>
                            <el-divider />
                        </div>

                        <div class="provider-config">
                            <div class="provider-item">
                                <label>主Provider</label>
                                <div>
                                    <el-button color="#ddd">讯飞语音ASR·通用中文</el-button>
                                    <p class="hint">当前所有转写请求将优先发送给此Provider</p>
                                </div>
                            </div>
                            <div class="provider-item">
                                <label>备份Provider</label>
                                <div class="provider-detail">
                                    <p>1. MicrosoftSpeech·海外通用</p>
                                    <p>2. 自研ASR·工厂噪音场景</p>
                                    <span class="hint">当主Provider不可用时，将按上方顺序依次尝试备份Provider</span>
                                </div>
                            </div>
                            <el-button type="primary" class="edit-btn" @click="editAbility()">编辑此能力</el-button>
                        </div>
                    </div>
                </el-col>
                <el-col :span="10">
                    <!-- 翻译能力 -->
                    <div class="ability-card">
                        <div class="ability-header">
                            <div class="title-row">
                                <h4>翻译 Translation</h4>
                                <div class="action-buttons">
                                    <el-icon color="#bbb">
                                        <Operation />
                                    </el-icon>
                                    <p>查看调用统计</p>
                                </div>
                            </div>
                            <p class="ability-desc">将文本在不同语言之间进行翻译</p>
                            <div class="config-panel__item">
                                <h4 class="config-panel__heading">启用转写功能</h4>
                                <div class="action-close">
                                    <p>关闭后，本应用不再发送任何翻译请求</p>
                                    <el-switch v-model="abilityEnabled.transcription1" active-text=""
                                        inactive-text="" />
                                </div>
                            </div>
                            <el-divider />
                        </div>
                        <div class="provider-config">
                            <div class="routing-header">
                                <p>语言对路由规则</p>
                                <el-button type="primary" size="small" @click="editAbility()">
                                    + 编辑语言对规则
                                </el-button>
                            </div>
                            <p class="routing-desc">为不同语言对配置各自的Provider顺序，翻译请求将优先按此规则匹配</p>
                            <div class="language-routing">
                                <el-table :data="languageRules" class="routing-table">
                                    <el-table-column prop="langPair" label="语言对"></el-table-column>
                                    <el-table-column prop="mainProvider" label="主Provider">
                                        <template #default="scope">
                                            <span v-if="scope.row.mainProvider">{{ scope.row.mainProvider }}</span>
                                            <span v-else class="unset">未配置</span>
                                        </template>
                                    </el-table-column>
                                    <el-table-column prop="backupProvider" label="备份Provider">
                                        <template #default="scope">
                                            <span v-if="scope.row.backupProvider">{{ scope.row.backupProvider }}</span>
                                            <span v-else class="unset">未配置</span>
                                        </template>
                                    </el-table-column>
                                    <el-table-column label="操作">
                                        <template>
                                            <el-button type="primary" link size="small">编辑</el-button>
                                            <el-button type="primary" link size="small">删除</el-button>
                                        </template>
                                    </el-table-column>
                                </el-table>
                            </div>
                            <div class="provider-item">
                                <label>主Provider</label>
                                <div class="provider-detail">
                                    <el-button color="#ddd">Microsoft Translator</el-button>
                                    <p class="hint">未匹配到特定语言规则的翻译请求，将优先发送至此Provider</p>
                                </div>
                            </div>
                            <div class="provider-item">
                                <label>备份Provider</label>
                                <div class="provider-detail">
                                    <p>1. 自研翻译模型·制造业专用术语</p>
                                    <p>2. ChatGPT5.1·长难句优化</p>
                                    <span class="hint">当主Provider不可用时，将按上方顺序依次尝试备份Provider</span>
                                </div>
                            </div>
                            <el-button type="primary" class="edit-btn" @click="editAbility()">编辑此能力</el-button>
                        </div>
                    </div>
                </el-col>
                <el-col :span="7">
                    <!-- 智能助手能力 -->
                    <div class="ability-card">
                        <div class="ability-header">
                            <div class="title-row">
                                <h4>智能助手 AlAssistant</h4>
                                <div class="action-buttons">
                                    <el-icon color="#bbb">
                                        <Operation />
                                    </el-icon>
                                    <p>查看调用统计</p>
                                </div>
                            </div>
                            <p class="ability-desc">用于对话式助手场景，如巡检问答、设备手册查询、现场操作指导等</p>
                            <p class="ability-status" v-if="!abilityEnabled.alAssistant">关闭后，本应用不再发送任何AlAssistant请求</p>
                        </div>
                        <div class="config-panel__item">
                            <h4 class="config-panel__heading">启用Al Assistant功能</h4>
                            <div class="action-close">
                                <p>关闭后，本应用不再发送任何翻译请求</p>
                                <el-switch v-model="abilityEnabled.transcription2" active-text="" inactive-text="" />
                            </div>
                            <el-divider />
                        </div>

                        <div class="provider-config">
                            <div class="provider-item">
                                <label>主Provider</label>
                                <div class="provider-detail">
                                    <el-button color="#ddd">自研ASR·工业巡检</el-button>
                                    <p class="hint">AlAssistant请求将优先发送至此Provider</p>
                                </div>
                            </div>
                            <div class="provider-item">
                                <label>备份Provider</label>
                                <div class="provider-detail">
                                    <p>1. Gemini3·海外通用</p>
                                    <p>2. 通义千问·商务场景</p>
                                    <span class="hint">当主Provider不可用时，将按上方顺序依次尝试备份Provider</span>
                                </div>
                            </div>
                            <el-button type="primary" class="edit-btn" @click="editAbility()">编辑此能力</el-button>
                        </div>
                    </div>
                </el-col>
            </el-row>
        </div>
        <TranslationConfigDialog ref="translationConfigDialogRef"></TranslationConfigDialog>
        <TranscriptionIframeDialog ref="transcriptionIframeDialogRef"></TranscriptionIframeDialog>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import TranslationConfigDialog from '@/components/TranslationConfigDialog.vue'
import TranscriptionIframeDialog from '@/components/TranscriptionIframeDialog.vue'

// 选择器数据
const selectedEnterprise = ref('')
const selectedApp = ref('')
// 创建对子组件的引用
const translationConfigDialogRef = ref<InstanceType<typeof TranslationConfigDialog> | null>(null)
const transcriptionIframeDialogRef = ref<InstanceType<typeof TranscriptionIframeDialog> | null>(null)

// 能力启用状态
const abilityEnabled = reactive({
    transcription: true,
    transcription1: true,
    transcription2: true,
    translation: true,
    alAssistant: true
})

// 语言对路由规则数据
const languageRules = ref([
    { langPair: '中文-英文', mainProvider: '', backupProvider: '' },
    { langPair: '中文-日语', mainProvider: '', backupProvider: '' },
    { langPair: '中文-西语', mainProvider: '', backupProvider: '' },
    { langPair: '中文-泰语', mainProvider: '', backupProvider: '' }
])

// 方法
const editAbility = () => {
    translationConfigDialogRef.value?.open()
}

// 处理转写按钮点击
const handleTranscriptionClick = () => {
    // 转写按钮被点击，这里可以添加逻辑
}

// 处理Provider点击
const handleProviderClick = (providerName: string) => {
    if (providerName === 'Microsoft Speech') {
        transcriptionIframeDialogRef.value?.open()
    }
}
</script>

<style scoped lang="scss">
.particle-galaxy-config {
    background-color: #f5f7fa;
}

.header {
    text-align: center;
    margin-bottom: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    h2 {
        margin: 0;
        color: #303133;
        font-size: 24px;
        font-weight: bold;
    }
}

.subtitle {
    color: #909399;
    margin-bottom: 10px;
    font-size: 12px;
}

.selection-row {
    display: flex;
    align-items: center;
    gap: 30px;

    .selection-item {
        width: 260px;

        label {
            display: block;
            margin-bottom: 8px;
            font-weight: bold;
            color: #606266;
        }
    }
}

.ability-section {
    display: flex;

    h3 {
        margin-top: 0;
        color: #303133;
        font-size: 20px;
    }
}

.ability-card {
    border: 1px solid #e4e7ed;
    border-radius: 6px;
    padding: 20px;
    background: #fafbfc;

    .ability-header {

        .title-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 8px;

            h4 {
                margin: 0;
                color: #303133;
                font-weight: 600;
            }

            .action-buttons {
                display: flex;
                align-items: center;
                gap: 5px;

                p {
                    font-size: 12px;
                    color: #888;
                }
            }
        }

        .ability-desc {
            margin: 8px 0 4px;
            color: #909399;
            font-size: 12px;
        }

        .ability-status {
            margin: 4px 0 0;
            color: #f56c6c;
            font-size: 13px;
        }
    }

    .provider-config {

        .routing-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 8px;

            p {
                font-weight: 600;
            }
        }

        .routing-desc {
            margin: 0 0 8px;
            color: #909399;
            font-size: 12px;
        }

        .provider-item {
            margin-top: 15px;
            margin-bottom: 20px;

            label {
                display: block;
                font-weight: bold;
                color: #606266;
                margin-bottom: 8px;
            }

            .hint {
                margin-top: 5px;
                font-size: 12px;
                color: #909399;
            }

            .provider-detail {
                p {
                    margin: 4px 0;
                    color: #303133;
                    font-size: 12px;
                }

                .hint {
                    color: #909399;
                    font-size: 12px;
                }
            }
        }

        .language-routing {
            padding: 20px;
            background: #fff;
            border: 1px solid #dcdfe6;
            border-radius: 6px;

            .routing-table {
                width: 100%;

                :deep(.el-table__cell) {
                    padding: 12px 0;
                }

                .unset {
                    color: #c0c4cc;
                }
            }
        }

        .edit-btn {
            margin-top: 20px;
        }
    }
}

.action-close {
    display: flex;
    justify-content: space-between;
    align-items: center;

    p {
        font-size: 12px;
        color: #909399;
    }
}

.config-panel__heading {
    font-weight: 600;
}

.config-panel__item {
    margin-top: 10px;
}
</style>