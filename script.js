// AI Agent状态管理
let isAIOpen = false;
let isTaskRunning = false;
let currentScript = null; // 当前执行的脚本
let hasMessages = false; // 是否有消息记录

// 窗口状态管理
let isMaximized = false;
let isMinimized = false;
let isDragging = false;
let dragStartX = 0;
let dragStartY = 0;
let windowStartX = 0;
let windowStartY = 0;

// AI Agent窗口状态管理
let isAIMaximized = false;
let isAIMinimized = false;
let isAIDragging = false;
let aiDragStartX = 0;
let aiDragStartY = 0;
let aiWindowStartX = 0;
let aiWindowStartY = 0;
let isAISidebarCollapsed = false;

// 对话历史管理
let conversationHistory = [];
let currentConversationId = null;
let currentConversationTokens = 0; // 当前对话的总token数

// 脚本详情页状态
let currentDetailScript = null;
let currentDetailScriptIsShared = false;

// 脚本编辑器状态
let editingScript = null;
let scriptVariables = [];

// 模型配置
let modelConfig = {
    apiKey: '',
    apiEndpoint: 'https://api.siliconflow.cn/v1',
    model: 'Pro/deepseek-ai/DeepSeek-V3.2',
    temperature: 0.7,
    maxTokens: 2048
};

// 多浏览器窗口管理
let openBrowserWindows = {}; // 存储所有打开的浏览器窗口
let browserWindowCounter = 0; // 浏览器窗口计数器

// 任务管理 - 任务历史记录
let taskHistory = [];
let taskIdCounter = 0;
let currentRunningTaskId = null; // 当前执行中的任务ID

// 脚本存储
let savedScripts = [
    {
        id: 'demo1',
        name: '养号任务',
        description: '打开窗口1并执行自动化养号操作',
        command: '打开窗口1，并开始今天的养号任务',
        createdAt: new Date().toISOString(),
        isShared: false,
        url: 'https://juejin.cn/hot/articles',
        variables: [
            { name: 'user', defaultValue: 'admin' }
        ],
        steps: [
            {
                type: 'scroll',
                name: '滚动',
                selector: '',
                xpath: '',
                value: '',
                url: '',
                duration: 0,
                x: 0,
                y: 3774,
                text: '',
                tag_name: '',
                attrs: null,
                description: '滚动到 X:0, Y:3774',
                intent: '加载更多内容以获取完整热榜列表'
            },
            {
                type: 'script',
                name: '执行JS',
                selector: 'div.hot-list-wrap',
                xpath: '//*[@id="juejin"]/div[1]/div[2]/div/main/div[2]/div[2]',
                value: '',
                url: '',
                duration: 0,
                x: 0,
                y: 0,
                text: '',
                tag_name: '',
                attrs: null,
                description: '提取热榜文章数据',
                intent: '抓取页面上所有热榜文章的标题、链接和热度信息',
                code: `(() => {
    const items = [];
    const elements = document.querySelectorAll('.hot-list .article-item-link');
    
    elements.forEach(el => {
        const titleEl = el.querySelector('.article-title');
        const authorEl = el.querySelector('.article-author-name');
        const authorImgEl = el.querySelector('.article-author-img');
        const hotNumberEl = el.querySelector('.hot-number');
        const authorTexts = el.querySelectorAll('.author-text');
        
        items.push({
            title: titleEl?.textContent?.trim() || '',
            url: el?.href || '',
            image: authorImgEl?.src || '',
            author: authorEl?.querySelector('.article-author-name-text')?.textContent?.trim() || '',
            authorUrl: authorEl?.href || '',
            rank: el.querySelector('.article-number')?.textContent?.trim() || '',
            hot: hotNumberEl?.textContent?.trim()?.replace(/[^\\d]/g, '') || '',
            interactions: authorTexts[0]?.textContent?.trim()?.replace(/[^\\d]/g, '') || '',
            collections: authorTexts[2]?.textContent?.trim()?.replace(/[^\\d]/g, '') || ''
        });
    });
    
    return items;
})()`
            },
            {
                type: 'scroll',
                name: '滚动',
                selector: '',
                xpath: '',
                value: '',
                url: '',
                duration: 0,
                x: 0,
                y: 3752,
                text: '',
                tag_name: '',
                attrs: null,
                description: '滚动到 X:0, Y:3752',
                intent: '根据变量控制是否需要滚动加载更多',
                condition: {
                    enabled: true,
                    variable: 'user',
                    operator: '=',
                    value: 'admin'
                }
            }
        ]
    },
    {
        id: 'demo2',
        name: '发布视频',
        description: '在前两个窗口的ins号发今天的视频',
        command: '在前两个窗口的ins号发今天的视频',
        createdAt: new Date().toISOString(),
        isShared: false,
        url: 'https://instagram.com',
        variables: [
            { name: 'videoFile', defaultValue: 'video.mp4' },
            { name: 'caption', defaultValue: '文案1.txt' }
        ],
        steps: [
            {
                type: 'navigate',
                name: '打开Instagram',
                selector: '',
                xpath: '',
                value: '',
                url: 'https://instagram.com',
                duration: 0,
                x: 0,
                y: 0,
                text: '',
                tag_name: '',
                attrs: null,
                description: '导航到Instagram',
                intent: ''
            },
            {
                type: 'upload',
                name: '上传视频',
                selector: 'input[type="file"]',
                xpath: '',
                value: '${videoFile}',
                url: '',
                duration: 0,
                x: 0,
                y: 0,
                text: '',
                tag_name: 'input',
                attrs: { type: 'file', accept: 'video/*' },
                description: '上传视频文件',
                intent: '选择并上传本地视频文件到平台'
            },
            {
                type: 'input',
                name: '填写文案',
                selector: 'textarea.caption-input',
                xpath: '',
                value: '${caption}',
                url: '',
                duration: 0,
                x: 0,
                y: 0,
                text: '',
                tag_name: 'textarea',
                attrs: null,
                description: '填写视频文案',
                intent: '使用预设文案变量填写视频描述内容'
            },
            {
                type: 'click',
                name: '点击发布',
                selector: 'button.publish-btn',
                xpath: '',
                value: '',
                url: '',
                duration: 0,
                x: 0,
                y: 0,
                text: '',
                tag_name: 'button',
                attrs: null,
                description: '点击发布按钮',
                intent: '确认发布视频到平台'
            }
        ]
    },
    {
        id: 'demo3',
        name: '批量发布视频',
        description: '同时打开多个窗口并批量发布视频',
        command: 'batch_publish',
        createdAt: new Date().toISOString(),
        isShared: false,
        url: '',
        variables: [],
        steps: [
            {
                type: 'click',
                name: '打开批量发布',
                selector: '',
                xpath: '',
                value: '',
                url: '',
                duration: 0,
                x: 0,
                y: 0,
                text: '',
                tag_name: '',
                attrs: null,
                description: '打开批量发布面板',
                intent: '触发批量发布功能以处理多个视频'
            }
        ]
    }
];

let sharedScripts = [
    {
        id: 'shared1',
        name: '批量点赞',
        description: '自动浏览帖子并点赞',
        command: '批量浏览帖子并点赞',
        sharedBy: '张三',
        sharedAt: new Date().toISOString(),
        isShared: true,
        isAccepted: false
    },
    {
        id: 'shared2',
        name: '关注推荐用户',
        description: '自动关注系统推荐的用户',
        command: '自动关注推荐用户列表',
        sharedBy: '李四',
        sharedAt: new Date().toISOString(),
        isShared: true,
        isAccepted: false
    }
];

// 初始化
window.addEventListener('load', function() {
    renderSavedScripts();
    updateTaskbarTime();
    setInterval(updateTaskbarTime, 1000); // 每秒更新时间
    
    // 初始化聊天视图为激活状态，确保输入框显示
    const chatView = document.getElementById('chatView');
    const inputArea = document.getElementById('aiInputArea');
    if (chatView) {
        chatView.classList.add('active');
    }
    if (inputArea) {
        inputArea.classList.remove('hidden');
    }
    
    // 初始化对话：如果没有当前对话ID且对话历史为空，创建第一个对话
    if (!currentConversationId && conversationHistory.length === 0) {
        const newConversationId = 'conv_' + Date.now();
        currentConversationId = newConversationId;
        
        // 添加初始对话到历史记录
        conversationHistory.unshift({
            id: newConversationId,
            title: '新对话',
            preview: '开始新的对话...',
            timestamp: new Date().toISOString(),
            messages: '',
            tokens: 0
        });
        
        // 初始化token计数
        currentConversationTokens = 0;
    }
    
    // 初始化对话历史列表
    updateConversationHistory();
    
    // 加载模型配置
    loadModelConfig();
    
    // 不自动打开AI Agent，等待用户手动点击
    // setTimeout(() => {
    //     toggleAI();
    // }, 500);
});

// 更新任务栏时间
function updateTaskbarTime() {
    const now = new Date();
    const timeElement = document.getElementById('taskbarTime');
    const dateElement = document.getElementById('taskbarDate');
    
    if (timeElement) {
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        timeElement.textContent = `${hours}:${minutes}`;
    }
    
    if (dateElement) {
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        dateElement.textContent = `${year}/${month}/${day}`;
    }
}

// 切换AI Agent显示/隐藏
function toggleAI() {
    const aiAssistant = document.getElementById('aiAssistant');
    const toggleBtn = document.getElementById('toggleAIBtn');
    
    isAIOpen = !isAIOpen;
    
    if (isAIOpen) {
        aiAssistant.classList.add('show');
        toggleBtn.classList.add('hidden');
    } else {
        aiAssistant.classList.remove('show');
        toggleBtn.classList.remove('hidden');
    }
}

// AI Agent窗口控制功能
function minimizeAIWindow() {
    const container = document.getElementById('aiAssistant');
    container.classList.add('minimized');
    isAIMinimized = true;
    isAIOpen = false;
    
    // 显示打开按钮
    const toggleBtn = document.getElementById('toggleAIBtn');
    toggleBtn.classList.remove('hidden');
}

function toggleAIMaximize() {
    const container = document.getElementById('aiAssistant');
    const maximizeBtn = document.getElementById('aiMaximizeBtn');
    
    isAIMaximized = !isAIMaximized;
    
    if (isAIMaximized) {
        // 保存当前位置和尺寸
        container.dataset.prevLeft = container.style.left || '';
        container.dataset.prevTop = container.style.top || '';
        container.dataset.prevWidth = container.style.width || '900px';
        container.dataset.prevHeight = container.style.height || '750px';
        container.dataset.prevRight = container.style.right || '30px';
        container.dataset.prevBottom = container.style.bottom || '80px';
        
        container.classList.add('maximized');
        // 更改为还原图标
        maximizeBtn.innerHTML = `
            <svg width="12" height="12" viewBox="0 0 12 12">
                <rect x="2" y="2" width="8" height="8" fill="none" stroke="currentColor" stroke-width="1"/>
                <rect x="2" y="0" width="8" height="2" fill="currentColor"/>
            </svg>
        `;
        maximizeBtn.title = '还原';
    } else {
        container.classList.remove('maximized');
        
        // 恢复之前的位置和尺寸
        if (container.dataset.prevLeft) {
            container.style.left = container.dataset.prevLeft;
            container.style.top = container.dataset.prevTop;
            container.style.width = container.dataset.prevWidth;
            container.style.height = container.dataset.prevHeight;
            container.style.right = 'auto';
            container.style.bottom = 'auto';
        } else {
            // 如果没有保存的位置，恢复到默认位置
            container.style.left = 'auto';
            container.style.top = 'auto';
            container.style.right = container.dataset.prevRight;
            container.style.bottom = container.dataset.prevBottom;
            container.style.width = container.dataset.prevWidth;
            container.style.height = container.dataset.prevHeight;
        }
        
        // 更改为最大化图标
        maximizeBtn.innerHTML = `
            <svg width="12" height="12" viewBox="0 0 12 12">
                <rect x="1" y="1" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1"/>
            </svg>
        `;
        maximizeBtn.title = '最大化';
    }
}

function closeAIWindow() {
    const container = document.getElementById('aiAssistant');
    
    // 添加关闭动画
    container.style.opacity = '0';
    container.style.transform = 'scale(0.9)';
    
    setTimeout(() => {
        container.classList.remove('show');
        container.style.opacity = '';
        container.style.transform = '';
        isAIOpen = false;
        isAIMinimized = true;
        
        // 显示打开按钮
        const toggleBtn = document.getElementById('toggleAIBtn');
        toggleBtn.classList.remove('hidden');
    }, 300);
}

function restoreAIWindow() {
    const container = document.getElementById('aiAssistant');
    if (isAIMinimized) {
        container.classList.remove('minimized');
        isAIMinimized = false;
    }
}

// 添加AI消息到聊天容器
function addMessage(text, isUser = false) {
    const chatContainer = document.getElementById('chatContainer');
    
    // 移除欢迎界面
    if (!hasMessages) {
        chatContainer.classList.remove('empty-state');
        const welcome = document.getElementById('aiWelcome');
        if (welcome) welcome.remove();
        hasMessages = true;
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `ai-message ${isUser ? 'ai-message-user' : 'ai-message-assistant'}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = isUser ? '👤' : '🤖';
    
    const content = document.createElement('div');
    content.className = 'message-content';
    
    const textDiv = document.createElement('div');
    textDiv.className = 'message-text';
    textDiv.innerHTML = text;
    
    content.appendChild(textDiv);
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    
    chatContainer.appendChild(messageDiv);
    
    // 滚动到底部
    scrollToBottom();
    
    return content;
}

// 滚动到底部
function scrollToBottom() {
    const chatContainer = document.getElementById('chatContainer');
    setTimeout(() => {
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }, 100);
}

// 添加带操作按钮的消息
function addMessageWithActions(text) {
    const content = addMessage(text);
    
    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'script-actions';
    
    const saveBtn = document.createElement('button');
    saveBtn.className = 'script-action-btn btn-save-script';
    saveBtn.innerHTML = '💾 收藏脚本';
    saveBtn.onclick = openSaveScriptModal;
    
    const shareBtn = document.createElement('button');
    shareBtn.className = 'script-action-btn btn-share-script';
    shareBtn.innerHTML = '📤 分享脚本';
    shareBtn.onclick = openShareScriptModal;
    
    actionsDiv.appendChild(saveBtn);
    actionsDiv.appendChild(shareBtn);
    content.appendChild(actionsDiv);
    
    scrollToBottom();
}

// 添加加载动画消息
function addLoadingMessage() {
    const chatContainer = document.getElementById('chatContainer');
    
    // 移除欢迎界面
    if (!hasMessages) {
        chatContainer.classList.remove('empty-state');
        const welcome = document.getElementById('aiWelcome');
        if (welcome) welcome.remove();
        hasMessages = true;
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'ai-message ai-message-assistant';
    messageDiv.id = 'loadingMessage';
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = '🤖';
    
    const content = document.createElement('div');
    content.className = 'message-content';
    
    const textDiv = document.createElement('div');
    textDiv.className = 'message-text';
    textDiv.innerHTML = `
        <div class="loading-dots">
            <div class="loading-dot"></div>
            <div class="loading-dot"></div>
            <div class="loading-dot"></div>
        </div>
    `;
    
    content.appendChild(textDiv);
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    
    chatContainer.appendChild(messageDiv);
    scrollToBottom();
}

// 移除加载动画
function removeLoadingMessage() {
    const loadingMsg = document.getElementById('loadingMessage');
    if (loadingMsg) {
        loadingMsg.remove();
    }
}

// 发送消息
function sendMessage() {
    const input = document.getElementById('userInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // 如果是新对话的第一条消息，更新标题
    if (currentConversationId && !hasMessages) {
        const existingIndex = conversationHistory.findIndex(c => c.id === currentConversationId);
        if (existingIndex !== -1) {
            const title = message.substring(0, 20) + (message.length > 20 ? '...' : '');
            const preview = message.substring(0, 30) + (message.length > 30 ? '...' : '');
            conversationHistory[existingIndex].title = title;
            conversationHistory[existingIndex].preview = preview;
            updateConversationHistory();
        }
    }
    
    // 添加用户消息
    addMessage(message, true);
    input.value = '';
    
    // 显示加载动画
    addLoadingMessage();
    
    // 处理消息
    setTimeout(() => {
        processUserMessage(message);
    }, 1000);
}

// 处理用户消息
async function processUserMessage(message) {
    removeLoadingMessage();
    
    // 保存当前脚本信息
    currentScript = {
        command: message,
        timestamp: new Date().toISOString()
    };
    
    // 检查是否是启动养号任务的指令
    const taskKeywords = ['打开窗口', '养号任务', '窗口1'];
    const isTaskCommand = taskKeywords.some(keyword => message.includes(keyword));
    
    // 检查是否是发布任务的指令
    const publishKeywords = ['发布', '上传视频', '发视频', '发今天的视频', 'ins号'];
    const isPublishCommand = publishKeywords.some(keyword => message.includes(keyword));
    
    if (isTaskCommand && message.includes('窗口1')) {
        startTaskSequence();
    } else if (isPublishCommand) {
        startPublishTaskSequence();
    } else {
        // 调用AI模型
        if (modelConfig.apiKey) {
            await callAIModel(message);
        } else {
            // 没有配置API，使用默认回复
            addMessage('收到您的指令。目前支持以下任务：<br><br>1. "打开窗口1，并开始今天的养号任务"<br>2. "在前两个窗口的ins号发今天的视频"<br><br>请在模型管理中配置API密钥以启用AI对话功能。');
        }
    }
}

// 调用AI模型
async function callAIModel(userMessage) {
    try {
        // 显示加载动画
        addLoadingMessage();
        
        // 构建对话历史
        const messages = [];
        
        // 添加系统提示
        messages.push({
            role: 'system',
            content: '你是RoxyAI的AI助手，专门帮助用户管理浏览器自动化任务、脚本执行和数字员工操作。你需要友好、专业地回答用户的问题，并在适当的时候引导用户使用系统功能。'
        });
        
        // 添加对话历史（最近10条）
        const chatContainer = document.getElementById('chatContainer');
        const messageElements = chatContainer.querySelectorAll('.ai-message');
        const recentMessages = Array.from(messageElements).slice(-10);
        
        recentMessages.forEach(msg => {
            if (msg.classList.contains('ai-message-user')) {
                messages.push({
                    role: 'user',
                    content: msg.querySelector('.message-text').textContent
                });
            } else if (msg.classList.contains('ai-message-assistant')) {
                messages.push({
                    role: 'assistant',
                    content: msg.querySelector('.message-text').textContent
                });
            }
        });
        
        // 添加当前消息
        messages.push({
            role: 'user',
            content: userMessage
        });
        
        // 构建完整的API URL
        const apiUrl = `${modelConfig.apiEndpoint}/chat/completions`;
        
        // 调用API
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${modelConfig.apiKey}`
            },
            body: JSON.stringify({
                model: modelConfig.model,
                messages: messages,
                temperature: modelConfig.temperature,
                max_tokens: modelConfig.maxTokens,
                stream: false
            })
        });
        
        removeLoadingMessage();
        
        if (!response.ok) {
            throw new Error(`API错误: ${response.status} ${response.statusText}`);
        }
        
        const data = await response.json();
        
        // 提取回复内容
        if (data.choices && data.choices.length > 0) {
            const aiReply = data.choices[0].message.content;
            
            // 提取token使用信息
            let tokenInfo = '';
            if (data.usage) {
                const promptTokens = data.usage.prompt_tokens || 0;
                const completionTokens = data.usage.completion_tokens || 0;
                const totalTokens = data.usage.total_tokens || 0;
                
                // 累加到当前对话总token
                currentConversationTokens += totalTokens;
                
                tokenInfo = `<div class="token-info">
                    <span class="token-badge">📊 本次: ${totalTokens} tokens (输入: ${promptTokens} | 输出: ${completionTokens})</span>
                    <span class="token-badge token-total">💰 本对话累计: ${currentConversationTokens} tokens</span>
                </div>`;
            }
            
            addMessage(aiReply + tokenInfo);
            
            // 更新对话历史中的token统计
            updateConversationTokens();
        } else {
            throw new Error('API返回格式错误');
        }
        
    } catch (error) {
        removeLoadingMessage();
        console.error('AI调用失败:', error);
        addMessage(`❌ AI调用失败: ${error.message}<br><br>请检查：<br>1. API密钥是否正确<br>2. 网络连接是否正常<br>3. API配额是否充足`);
    }
}

// 保存API配置
function saveApiConfig() {
    const apiKey = document.getElementById('apiKeyInput').value.trim();
    const modelName = document.getElementById('modelNameInput').value.trim();
    const temperature = parseFloat(document.getElementById('temperatureInput').value);
    const maxTokens = parseInt(document.getElementById('maxTokensInput').value);
    
    if (!apiKey) {
        alert('请输入API密钥');
        return;
    }
    
    if (!modelName) {
        alert('请输入模型名称');
        return;
    }
    
    modelConfig.apiKey = apiKey;
    modelConfig.model = modelName;
    modelConfig.temperature = temperature;
    modelConfig.maxTokens = maxTokens;
    
    // 保存到localStorage
    localStorage.setItem('modelConfig', JSON.stringify(modelConfig));
    
    alert('✅ 配置已保存！');
}

// 切换API密钥可见性
function toggleApiKeyVisibility() {
    const input = document.getElementById('apiKeyInput');
    if (input.type === 'password') {
        input.type = 'text';
    } else {
        input.type = 'password';
    }
}

// 设置预设模型
function setPresetModel(modelName) {
    document.getElementById('modelNameInput').value = modelName;
    modelConfig.model = modelName;
}

// 更新温度值显示
function updateTemperatureValue(value) {
    document.getElementById('temperatureValue').textContent = value;
}

// 使用AI生成完整脚本
async function generateScriptWithAI(name, description, command) {
    // 如果没有配置API，返回null
    if (!modelConfig.apiKey) {
        console.log('未配置API，跳过AI生成');
        return null;
    }
    
    try {
        // 构建提示词
        const systemPrompt = `你是一个专业的浏览器自动化脚本生成助手。你的任务是根据用户的需求，生成符合RoxyAI规范的自动化脚本JSON结构。

脚本JSON格式规范：
{
  "url": "目标网址",
  "variables": [
    {"name": "变量名", "defaultValue": "默认值"}
  ],
  "steps": [
    {
      "type": "步骤类型（scroll/click/input/script/wait/navigate/screenshot/upload）",
      "name": "步骤名称",
      "selector": "CSS选择器",
      "xpath": "XPath路径（可选）",
      "value": "输入值（input类型使用）",
      "url": "导航URL（navigate类型使用）",
      "duration": 等待时长（wait类型使用，单位ms）,
      "x": X坐标（scroll类型使用）,
      "y": Y坐标（scroll类型使用）,
      "text": "文本内容",
      "tag_name": "HTML标签名",
      "attrs": null或对象,
      "description": "步骤描述",
      "intent": "AI意图说明（为什么需要这个步骤，业务目的是什么）",
      "code": "JavaScript代码（script类型使用）"
    }
  ]
}

要求：
1. 只返回纯JSON，不要有任何其他文字
2. intent字段必须详细说明该步骤的业务意图
3. 根据实际需求选择合适的步骤类型
4. 变量使用\${变量名}语法
5. 确保steps数组至少有1个步骤`;

        const userPrompt = `请为以下自动化任务生成脚本JSON：

任务名称：${name}
任务描述：${description}
用户指令：${command}

请分析任务需求，生成包含url、variables和steps的完整JSON结构。`;

        // 调用API
        const apiUrl = `${modelConfig.apiEndpoint}/chat/completions`;
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${modelConfig.apiKey}`
            },
            body: JSON.stringify({
                model: modelConfig.model,
                messages: [
                    {role: 'system', content: systemPrompt},
                    {role: 'user', content: userPrompt}
                ],
                temperature: 0.3, // 降低温度以获得更稳定的JSON输出
                max_tokens: 2048
            })
        });
        
        if (!response.ok) {
            throw new Error(`API错误: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.choices && data.choices.length > 0) {
            const content = data.choices[0].message.content;
            
            // 提取JSON（可能包含markdown代码块）
            let jsonStr = content.trim();
            
            // 移除markdown代码块标记
            if (jsonStr.startsWith('```json')) {
                jsonStr = jsonStr.replace(/^```json\s*\n?/, '').replace(/\n?```\s*$/, '');
            } else if (jsonStr.startsWith('```')) {
                jsonStr = jsonStr.replace(/^```\s*\n?/, '').replace(/\n?```\s*$/, '');
            }
            
            // 解析JSON
            const scriptData = JSON.parse(jsonStr);
            
            // 验证必要字段
            if (!scriptData.steps || !Array.isArray(scriptData.steps)) {
                throw new Error('生成的脚本缺少steps字段');
            }
            
            // 补充默认字段
            scriptData.steps = scriptData.steps.map(step => ({
                type: step.type || 'click',
                name: step.name || '未命名步骤',
                selector: step.selector || '',
                xpath: step.xpath || '',
                value: step.value || '',
                url: step.url || '',
                duration: step.duration || 0,
                x: step.x || 0,
                y: step.y || 0,
                text: step.text || '',
                tag_name: step.tag_name || '',
                attrs: step.attrs || null,
                description: step.description || '',
                intent: step.intent || '',
                code: step.code || '',
                condition: step.condition || {
                    enabled: false,
                    variable: '',
                    operator: '==',
                    value: ''
                }
            }));
            
            console.log('AI生成脚本成功:', scriptData);
            return scriptData;
        } else {
            throw new Error('API返回格式错误');
        }
        
    } catch (error) {
        console.error('AI生成脚本失败:', error);
        return null;
    }
}

// 加载模型配置
function loadModelConfig() {
    const saved = localStorage.getItem('modelConfig');
    if (saved) {
        try {
            const config = JSON.parse(saved);
            modelConfig = { ...modelConfig, ...config };
            
            // 恢复UI
            const apiKeyInput = document.getElementById('apiKeyInput');
            const modelNameInput = document.getElementById('modelNameInput');
            const temperatureInput = document.getElementById('temperatureInput');
            const temperatureValue = document.getElementById('temperatureValue');
            const maxTokensInput = document.getElementById('maxTokensInput');
            
            if (apiKeyInput && modelConfig.apiKey) {
                apiKeyInput.value = modelConfig.apiKey;
            }
            if (modelNameInput && modelConfig.model) {
                modelNameInput.value = modelConfig.model;
            }
            if (temperatureInput) {
                temperatureInput.value = modelConfig.temperature;
            }
            if (temperatureValue) {
                temperatureValue.textContent = modelConfig.temperature;
            }
            if (maxTokensInput) {
                maxTokensInput.value = modelConfig.maxTokens;
            }
        } catch (e) {
            console.error('加载模型配置失败:', e);
        }
    }
}

// 执行快捷脚本
function executeScript(scriptId, isShared = false) {
    const scripts = isShared ? sharedScripts : savedScripts;
    const script = scripts.find(s => s.id === scriptId);
    
    if (!script) return;
    
    // 特殊处理批量发布
    if (script.command === 'batch_publish') {
        openBatchPublishPanel();
        return;
    }
    
    const input = document.getElementById('userInput');
    input.value = script.command;
    sendMessage();
}

// 开始任务序列
async function startTaskSequence() {
    if (isTaskRunning) {
        addMessage('任务正在执行中，请稍候...');
        return;
    }
    
    isTaskRunning = true;
    currentRunningTaskId = recordTaskStart('养号', '养号任务');
    
    // 步骤1: 确认指令
    addMessage('✅ 已接收指令！正在为您执行以下任务：<br>1. 打开窗口1<br>2. 启动养号任务<br>3. 随机浏览帖子并互动<br>4. 关注部分博主');
    
    await sleep(2000);
    
    // 步骤2: 打开窗口
    addMessage('🔧 正在打开窗口1...');
    await sleep(1500);
    openWindow('窗口1');
    
    await sleep(2000);
    
    // 步骤3: 初始化任务
    addMessage('✅ 窗口已打开！<br>🚀 开始执行养号任务...');
    
    await sleep(2000);
    
    // 步骤4: 启动社交媒体自动化任务
    const browserFrame = document.getElementById('browserFrame');
    if (browserFrame && browserFrame.contentWindow) {
        addMessage('📱 正在浏览社交媒体内容...<br>⏱️ 预计执行时间：2分钟');
        
        // 通知iframe开始自动化任务
        browserFrame.contentWindow.postMessage({
            type: 'START_AUTO_TASK',
            callback: 'taskUpdate'
        }, '*');
    }
}

// 开始发布任务序列
async function startPublishTaskSequence() {
    if (isTaskRunning) {
        addMessage('任务正在执行中，请稍候...');
        return;
    }
    
    isTaskRunning = true;
    currentRunningTaskId = recordTaskStart('发布视频', '发布视频');
    
    // 步骤1: 确认指令
    addMessage('✅ 已接收发布任务指令！正在为您执行以下任务：<br>1. 打开前两个窗口的ins账号<br>2. 上传今天的视频文件<br>3. 读取并填写文案（文案1.txt）<br>4. 添加标签和位置信息<br>5. 发布视频<br>6. 删除本地已发布视频<br>7. 切换到第二个账号并重复');
    
    await sleep(2000);
    
    // 步骤2: 打开窗口
    addMessage('🔧 正在打开窗口...');
    await sleep(1500);
    openWindow('窗口1');
    
    await sleep(2000);
    
    // 步骤3: 初始化任务
    addMessage('✅ 窗口已打开！<br>🚀 开始执行发布任务...');
    
    await sleep(2000);
    
    // 步骤4: 启动发布任务
    const browserFrame = document.getElementById('browserFrame');
    if (browserFrame && browserFrame.contentWindow) {
        addMessage('📹 正在执行视频发布流程...<br>⏱️ 预计执行时间：3-4分钟');
        
        // 通知iframe开始发布任务
        browserFrame.contentWindow.postMessage({
            type: 'START_PUBLISH_TASK'
        }, '*');
    }
}

// 接收来自iframe的消息
window.addEventListener('message', function(event) {
    if (event.data.type === 'TASK_UPDATE') {
        addMessage(event.data.message);
    } else if (event.data.type === 'TASK_COMPLETE') {
        recordTaskComplete(currentRunningTaskId, event.data.stats);
        currentRunningTaskId = null;
        
        // 设置可保存的脚本，使「收藏脚本」按钮可用
        if (!currentScript) {
            currentScript = { command: '打开窗口1，并开始今天的养号任务', timestamp: new Date().toISOString() };
        }
        
        const statsMessage = '✅ 养号任务已完成！<br><br>📊 任务统计：<br>• 浏览帖子：' + 
            event.data.stats.postsViewed + ' 个<br>• 点赞：' + 
            event.data.stats.likes + ' 次<br>• 评论：' + 
            event.data.stats.comments + ' 条<br>• 新增关注：' + 
            event.data.stats.follows + ' 人<br><br>🎉 所有操作已自然完成，账号活跃度提升！';
        
        addMessageWithActions(statsMessage);
        isTaskRunning = false;
    } else if (event.data.type === 'VIDEO_PUBLISHED') {
        if (event.data.batchMode && event.data.windowKey) {
            // 批量发布模式
            addMessage('✅ 窗口 ' + event.data.windowKey.replace('browser_', '') + ' - 视频《' + event.data.video + '》发布成功！');
        } else {
            addMessage('✅ 视频《' + event.data.video + '》发布成功！<br>📱 账号：' + event.data.account);
        }
    } else if (event.data.type === 'CLOSE_FIRST_WINDOW') {
        // 关闭第一个浏览器窗口
        closeBrowser();
        addMessage('✅ 第一个窗口已关闭');
    } else if (event.data.type === 'OPEN_SECOND_WINDOW') {
        // 打开第二个浏览器窗口
        setTimeout(() => {
            openWindow('窗口2', 2);
            addMessage('✅ 第二个窗口已打开（账号：' + event.data.account + '）');
            
            // 等待第二个窗口加载完成后启动发布任务
            setTimeout(() => {
                const browserFrame = document.getElementById('browserFrame');
                if (browserFrame && browserFrame.contentWindow) {
                    addMessage('📹 启动第二个账号的发布任务...');
                    browserFrame.contentWindow.postMessage({
                        type: 'START_PUBLISH_TASK'
                    }, '*');
                }
            }, 2000);
        }, 1000);
    } else if (event.data.type === 'PUBLISH_TASK_COMPLETE') {
        if (event.data.batchMode && event.data.windowKey) {
            // 批量发布模式 - 单个窗口完成
            const windowData = openBrowserWindows[event.data.windowKey];
            if (windowData) {
                windowData.publishStatus = 'completed';
                batchPublishStats.completedWindows++;
                batchPublishStats.publishedVideos.push({
                    windowKey: event.data.windowKey,
                    video: event.data.video,
                    account: event.data.account || windowData.windowId
                });
                
                addMessage(`✅ 窗口 ${event.data.windowKey.replace('browser_', '')} (${windowData.windowId}) 发布完成！<br>📹 视频：${event.data.video || '视频1.mp4'}`);
                
                // 检查是否所有窗口都完成了
                if (batchPublishStats.completedWindows >= batchPublishStats.totalWindows) {
                    setTimeout(() => {
                        showBatchPublishComplete();
                    }, 1000);
                }
            }
        } else {
            // 原有的单窗口发布模式
            recordTaskComplete(currentRunningTaskId, event.data.stats);
            currentRunningTaskId = null;
            
            const videos = event.data.videos;
            let videoList = '';
            videos.forEach((v, i) => {
                videoList += `${i + 1}. ${v.filename} (${v.account})<br>`;
            });
            
            // 设置可保存的脚本，使「收藏脚本」按钮可用（若用户未通过对话发起则补充默认指令）
            if (!currentScript) {
                currentScript = { command: '在前两个窗口的ins号发今天的视频', timestamp: new Date().toISOString() };
            }
            
            const statsMessage = '✅ 视频发布任务已完成！<br><br>📊 任务统计：<br>• 发布视频：' + 
                event.data.stats.videosPublished + ' 个<br>• 使用账号：' + 
                event.data.stats.accountsUsed + ' 个<br><br>📹 已发布视频：<br>' + 
                videoList + '<br>🎉 所有视频已成功发布，本地文件已清理！';
            
            addMessageWithActions(statsMessage);
            isTaskRunning = false;
        }
    } else if (event.data.type === 'BATCH_PUBLISH_READY') {
        // 批量发布准备就绪
        if (batchPublishStats.totalWindows === 0) {
            batchPublishStats.totalWindows = Object.keys(openBrowserWindows).length;
        }
    }
});

// 显示批量发布完成信息
function showBatchPublishComplete() {
    recordTaskComplete(currentRunningTaskId, {
        completedWindows: batchPublishStats.completedWindows,
        totalWindows: batchPublishStats.totalWindows,
        videosPublished: batchPublishStats.publishedVideos.length
    });
    currentRunningTaskId = null;
    
    // 设置可保存的脚本，使「收藏脚本」按钮可用
    currentScript = { command: '批量发布视频', timestamp: new Date().toISOString() };
    
    let videoList = '';
    batchPublishStats.publishedVideos.forEach((v, i) => {
        videoList += `${i + 1}. ${v.video || '视频' + (i + 1) + '.mp4'} (${v.account})<br>`;
    });
    
    const statsMessage = '✅ 批量视频发布任务已完成！<br><br>📊 任务统计：<br>• 发布视频：' + 
        batchPublishStats.completedWindows + ' 个<br>• 使用窗口：' + 
        batchPublishStats.totalWindows + ' 个<br><br>📹 已发布视频：<br>' + 
        videoList + '<br>🎉 所有视频已同时发布完成，本地文件已清理！';
    
    addMessageWithActions(statsMessage);
    
    // 关闭所有窗口
    setTimeout(() => {
        addMessage('🔧 正在关闭所有浏览器窗口...');
        setTimeout(() => {
            closeAllMultiBrowserWindows();
            addMessage('✅ 所有窗口已关闭');
        }, 1500);
    }, 2000);
    
    isTaskRunning = false;
    resetBatchPublishStats();
}

// 工具函数：延迟
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// 打开窗口（浏览器）
function openWindow(windowName, accountNumber = 1) {
    const browserWindow = document.getElementById('browserWindow');
    const browserFrame = document.getElementById('browserFrame');
    
    // 根据窗口名称加载不同的页面
    if (windowName === '窗口2' || accountNumber === 2) {
        browserFrame.src = 'social2.html';
        browserFrame.dataset.account = '2';
    } else {
        browserFrame.src = 'social.html';
        browserFrame.dataset.account = '1';
    }
    
    browserWindow.classList.add('show');
    
    // 高亮对应的窗口行
    const windowItems = document.querySelectorAll('.window-item');
    windowItems.forEach(item => {
        if (item.dataset.window === windowName) {
            item.style.background = '#e3f2fd';
            setTimeout(() => {
                item.style.background = '';
            }, 3000);
        }
    });
}

// 关闭浏览器窗口
function closeBrowser() {
    const browserWindow = document.getElementById('browserWindow');
    browserWindow.classList.remove('show');
    
    // 停止iframe中的任务
    const browserFrame = document.getElementById('browserFrame');
    if (browserFrame && browserFrame.contentWindow) {
        browserFrame.contentWindow.postMessage({
            type: 'STOP_AUTO_TASK'
        }, '*');
    }
    
    isTaskRunning = false;
}

// 渲染已保存的脚本
function renderSavedScripts() {
    const scriptsArea = document.getElementById('savedScriptsArea');
    scriptsArea.innerHTML = '';
    
    // 只显示前5个脚本
    const displayScripts = savedScripts.slice(0, 5);
    
    displayScripts.forEach(script => {
        const chip = document.createElement('div');
        chip.className = 'script-chip';
        chip.innerHTML = `
            <span class="script-chip-icon">📄</span>
            <span>${script.name}</span>
        `;
        chip.onclick = () => executeScript(script.id);
        scriptsArea.appendChild(chip);
    });
    
    // 显示已接受的分享脚本
    const acceptedShared = sharedScripts.filter(s => s.isAccepted).slice(0, 5 - displayScripts.length);
    acceptedShared.forEach(script => {
        const chip = document.createElement('div');
        chip.className = 'script-chip shared';
        chip.innerHTML = `
            <span class="script-chip-icon">🔗</span>
            <span>${script.name}</span>
        `;
        chip.onclick = () => executeScript(script.id, true);
        scriptsArea.appendChild(chip);
    });
}

// 打开保存脚本模态框
function openSaveScriptModal() {
    // 新建脚本模式下，先检查是否有可保存的脚本
    if (!document.getElementById('saveScriptModal').dataset.editingId && !currentScript) {
        alert('此网页显示 没有可保存的脚本');
        return;
    }
    
    const modal = document.getElementById('saveScriptModal');
    modal.classList.add('show');
    
    // 自动填充脚本名称建议
    const scriptNameInput = document.getElementById('scriptName');
    if (currentScript) {
        // 智能生成脚本名称
        const command = currentScript.command;
        if (command.includes('养号')) {
            scriptNameInput.value = '养号任务';
        } else if (command.includes('点赞')) {
            scriptNameInput.value = '批量点赞';
        } else if (command.includes('关注')) {
            scriptNameInput.value = '关注用户';
        }
    }
    
    scriptNameInput.focus();
}

// 关闭保存脚本模态框
function closeSaveScriptModal() {
    const modal = document.getElementById('saveScriptModal');
    modal.classList.remove('show');
    
    // 清空输入
    document.getElementById('scriptName').value = '';
    document.getElementById('scriptDesc').value = '';
}

// 确认保存脚本
async function confirmSaveScript() {
    const modal = document.getElementById('saveScriptModal');
    const name = document.getElementById('scriptName').value.trim();
    const description = document.getElementById('scriptDesc').value.trim();
    
    if (!name) {
        alert('请输入脚本名称');
        return;
    }
    
    // 检查是否是编辑模式
    if (modal.dataset.editingId) {
        const scriptId = modal.dataset.editingId;
        const isShared = modal.dataset.isShared === 'true';
        const scripts = isShared ? sharedScripts : savedScripts;
        const script = scripts.find(s => s.id === scriptId);
        
        if (script) {
            script.name = name;
            script.description = description;
            
            // 更新UI
            renderSavedScripts();
            if (isShared) {
                renderScriptList(sharedScripts, true);
            } else {
                renderScriptList(savedScripts, false);
            }
            
            addMessage(`✅ 脚本"${name}"已更新！`);
        }
        
        // 清除编辑标记
        delete modal.dataset.editingId;
        delete modal.dataset.isShared;
        closeSaveScriptModal();
    } else {
        // 新建脚本模式 - 使用AI生成完整脚本
        if (!currentScript) {
            alert('没有可保存的脚本');
            return;
        }
        
        closeSaveScriptModal();
        
        // 显示生成提示
        addMessage('🤖 正在使用AI智能生成脚本结构，请稍候...');
        
        // 调用AI生成脚本
        const generatedScript = await generateScriptWithAI(name, description, currentScript.command);
        
        if (generatedScript) {
            // AI生成成功
            const newScript = {
                id: 'script_' + Date.now(),
                name: name,
                description: description,
                command: currentScript.command,
                createdAt: new Date().toISOString(),
                isShared: false,
                url: generatedScript.url || '',
                variables: generatedScript.variables || [],
                steps: generatedScript.steps || []
            };
            
            savedScripts.unshift(newScript);
            renderSavedScripts();
            renderScriptList(savedScripts, false);
            
            addMessage(`✅ 脚本已保存！AI已生成 ${newScript.steps.length} 个步骤。<br>💡 可以在脚本库中查看和编辑详细配置。`);
        } else {
            // AI生成失败，创建基础脚本
            const newScript = {
                id: 'script_' + Date.now(),
                name: name,
                description: description,
                command: currentScript.command,
                createdAt: new Date().toISOString(),
                isShared: false,
                url: '',
                variables: [],
                steps: []
            };
            
            savedScripts.unshift(newScript);
            renderSavedScripts();
            renderScriptList(savedScripts, false);
            
            addMessage(`✅ 脚本已保存！<br>⚠️ AI生成失败或未配置API，已创建空白脚本。<br>💡 请在脚本库中编辑添加执行步骤。`);
        }
    }
}

// 打开分享脚本模态框
function openShareScriptModal() {
    const modal = document.getElementById('shareScriptModal');
    modal.classList.add('show');
}

// 关闭分享脚本模态框
function closeShareScriptModal() {
    const modal = document.getElementById('shareScriptModal');
    modal.classList.remove('show');
    
    // 清空选择
    const checkboxes = document.querySelectorAll('#teamMemberList input[type="checkbox"]');
    checkboxes.forEach(cb => cb.checked = false);
}

// 确认分享脚本
function confirmShareScript() {
    const checkboxes = document.querySelectorAll('#teamMemberList input[type="checkbox"]:checked');
    
    if (checkboxes.length === 0) {
        alert('请选择至少一个团队成员');
        return;
    }
    
    const memberNames = [];
    checkboxes.forEach(cb => {
        const item = cb.closest('.team-member-item');
        const name = item.querySelector('.team-member-name').textContent;
        memberNames.push(name);
    });
    
    closeShareScriptModal();
    
    // 显示成功消息
    addMessage(`✅ 脚本已分享给：${memberNames.join('、')}！`);
}

// 显示脚本库
function showScriptLibrary() {
    // 切换到脚本库视图
    switchAIView('scriptLibraryView');
    
    // 默认显示我的脚本
    switchScriptTab('saved');
}

// 隐藏脚本库
function hideScriptLibrary() {
    // 返回聊天视图
    switchAIView('chatView');
}

// 显示模型管理
function showModelManagement() {
    switchAIView('modelView');
}

// 隐藏模型管理
function hideModelManagement() {
    switchAIView('chatView');
}

// 记录任务开始
function recordTaskStart(type, name, extra = {}) {
    const task = {
        id: 'task_' + (++taskIdCounter),
        type,
        name,
        status: 'running',
        startTime: new Date().toISOString(),
        endTime: null,
        stats: null,
        ...extra
    };
    taskHistory.unshift(task);
    return task.id;
}

// 记录任务完成
function recordTaskComplete(taskId, stats = null) {
    const task = taskHistory.find(t => t.id === taskId);
    if (task) {
        task.status = 'completed';
        task.endTime = new Date().toISOString();
        task.stats = stats;
    }
}

// 记录任务（无预存ID时直接添加完成记录）
function recordCompletedTask(type, name, stats = null) {
    taskHistory.unshift({
        id: 'task_' + (++taskIdCounter),
        type,
        name,
        status: 'completed',
        startTime: new Date().toISOString(),
        endTime: new Date().toISOString(),
        stats
    });
}

// 渲染任务管理视图
function renderTaskManagement() {
    const content = document.getElementById('taskContent');
    if (!content) return;
    
    const typeLabels = { '养号': '📱 养号任务', '发布视频': '📹 发布视频', '批量发布': '📹 批量发布视频' };
    const typeColors = { '养号': '#4caf50', '发布视频': '#2196f3', '批量发布': '#9c27b0' };
    
    // 统计
    const totalTasks = taskHistory.length;
    const completedTasks = taskHistory.filter(t => t.status === 'completed').length;
    const runningTasks = taskHistory.filter(t => t.status === 'running').length;
    const typeCounts = {};
    taskHistory.forEach(t => {
        typeCounts[t.type] = (typeCounts[t.type] || 0) + 1;
    });
    
    content.innerHTML = `
        <div class="task-management">
            <div class="task-stats-cards">
                <div class="task-stat-card">
                    <div class="task-stat-value">${totalTasks}</div>
                    <div class="task-stat-label">总任务数</div>
                </div>
                <div class="task-stat-card">
                    <div class="task-stat-value">${completedTasks}</div>
                    <div class="task-stat-label">已完成</div>
                </div>
                <div class="task-stat-card">
                    <div class="task-stat-value">${runningTasks}</div>
                    <div class="task-stat-label">执行中</div>
                </div>
            </div>
            
            <div class="task-section">
                <h3 class="task-section-title">📋 任务执行历史</h3>
                <div class="task-list" id="taskList">
                    ${taskHistory.length === 0 ? `
                        <div class="task-empty">
                            <div class="task-empty-icon">📭</div>
                            <p>暂无任务记录</p>
                            <p class="task-empty-hint">在对话中输入指令执行任务后，历史将显示在这里</p>
                        </div>
                    ` : taskHistory.map(t => {
                        const duration = t.endTime ? Math.round((new Date(t.endTime) - new Date(t.startTime)) / 1000) : '-';
                        const timeStr = new Date(t.startTime).toLocaleString('zh-CN');
                        const statsHtml = t.stats ? `
                            <div class="task-item-stats">
                                ${t.stats.postsViewed !== undefined ? `浏览 ${t.stats.postsViewed} 帖 · 点赞 ${t.stats.likes} 次 · 关注 ${t.stats.follows || 0} 人` : ''}
                                ${t.stats.videosPublished !== undefined && t.type === '发布视频' ? `发布 ${t.stats.videosPublished} 个视频` : ''}
                                ${t.stats.completedWindows !== undefined ? `${t.stats.completedWindows}/${t.stats.totalWindows || t.stats.completedWindows} 个窗口完成 · 发布 ${t.stats.videosPublished || 0} 个视频` : ''}
                            </div>
                        ` : '';
                        return `
                            <div class="task-item task-status-${t.status}" data-task-id="${t.id}">
                                <div class="task-item-icon" style="background: ${typeColors[t.type] || '#666'}20; color: ${typeColors[t.type] || '#666'}">${typeLabels[t.type]?.split(' ')[0] || t.type}</div>
                                <div class="task-item-main">
                                    <div class="task-item-name">${typeLabels[t.type] || t.name}</div>
                                    <div class="task-item-meta">${timeStr} · ${t.status === 'completed' ? '已完成' : '执行中'}${duration !== '-' ? ' · 耗时 ' + duration + '秒' : ''}</div>
                                    ${statsHtml}
                                </div>
                                <div class="task-item-status">
                                    <span class="task-status-badge task-status-${t.status}">${t.status === 'completed' ? '✓ 完成' : '⏳ 执行中'}</span>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
            
            <div class="task-section">
                <h3 class="task-section-title">⏰ 定时任务</h3>
                <div class="task-schedule-placeholder">
                    <p>定时任务功能即将推出，支持设置每日/每周自动执行养号、发布等任务。</p>
                </div>
            </div>
        </div>
    `;
}

// 打开创建任务模态框
function openCreateTaskModal() {
    const modal = document.getElementById('createTaskModal');
    if (modal) modal.classList.add('show');
}

// 关闭创建任务模态框
function closeCreateTaskModal() {
    const modal = document.getElementById('createTaskModal');
    if (modal) modal.classList.remove('show');
}

// 执行创建的任务
function executeCreatedTask() {
    const selected = document.querySelector('input[name="taskType"]:checked');
    if (!selected) return;
    
    const taskType = selected.value;
    closeCreateTaskModal();
    
    // 确保 AI Agent 打开并切换到聊天视图
    if (!isAIOpen) toggleAI();
    switchAIView('chatView');
    document.getElementById('aiInputArea')?.classList.remove('hidden');
    
    switch (taskType) {
        case '养号': {
            const msg = '打开窗口1，并开始今天的养号任务';
            addMessage(msg, true);
            addLoadingMessage();
            setTimeout(() => processUserMessage(msg), 500);
            break;
        }
        case '发布视频': {
            const msg = '在前两个窗口的ins号发今天的视频';
            addMessage(msg, true);
            addLoadingMessage();
            setTimeout(() => processUserMessage(msg), 500);
            break;
        }
        case '批量发布':
            openBatchPublishPanel();
            break;
        default:
            addMessage('未知任务类型');
    }
    
    renderTaskManagement(); // 刷新任务列表（若有 running 任务）
}

// 显示任务管理
function showTaskManagement() {
    switchAIView('taskView');
    renderTaskManagement();
}

// 隐藏任务管理
function hideTaskManagement() {
    switchAIView('chatView');
}

// 显示帮助中心
function showHelpCenter() {
    switchAIView('helpView');
}

// 隐藏帮助中心
function hideHelpCenter() {
    switchAIView('chatView');
}

// 切换AI Agent视图
function switchAIView(viewId) {
    const views = document.querySelectorAll('.ai-view');
    views.forEach(view => {
        if (view.id === viewId) {
            view.classList.add('active');
        } else {
            view.classList.remove('active');
        }
    });
    
    // 控制输入框显示/隐藏
    const inputArea = document.getElementById('aiInputArea');
    if (inputArea) {
        // 只在聊天视图时显示输入框
        if (viewId === 'chatView') {
            inputArea.classList.remove('hidden');
        } else {
            inputArea.classList.add('hidden');
        }
    }
    
    // 更新导航项的激活状态
    updateNavActiveState(viewId);
}

// 更新导航激活状态
function updateNavActiveState(viewId) {
    const navItems = document.querySelectorAll('.ai-nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
    });
    
    // 根据视图ID激活对应的导航项
    // 由于导航项通过onclick绑定，这里暂不添加active类
    // 可以后续优化添加视觉反馈
}

// 切换脚本库标签
function switchScriptTab(tab) {
    // 更新标签样式
    const tabs = document.querySelectorAll('.script-tab');
    tabs.forEach(t => {
        if (t.dataset.tab === tab) {
            t.classList.add('active');
        } else {
            t.classList.remove('active');
        }
    });
    
    // 渲染对应的脚本列表
    if (tab === 'saved') {
        renderScriptList(savedScripts, false);
    } else {
        renderScriptList(sharedScripts, true);
    }
}

// 渲染脚本列表
function renderScriptList(scripts, isShared = false) {
    const content = document.getElementById('scriptListContent');
    
    if (scripts.length === 0) {
        content.innerHTML = `
            <div style="text-align: center; color: #999; padding: 40px 20px;">
                ${isShared ? '暂无团队分享的脚本' : '还没有保存的脚本'}
            </div>
        `;
        return;
    }
    
    const listDiv = document.createElement('div');
    listDiv.className = 'script-list';
    
    scripts.forEach(script => {
        const item = document.createElement('div');
        item.className = 'script-item';
        item.dataset.scriptId = script.id;
        
        const badge = script.isShared && !script.isAccepted ? 
            `<span class="script-item-badge">新分享</span>` : '';
        
        const sharedInfo = script.isShared ? 
            `来自：${script.sharedBy}` : 
            `${new Date(script.createdAt).toLocaleDateString('zh-CN')}`;
        
        const stepCount = script.steps ? script.steps.length : 0;
        const stepInfo = stepCount > 0 ? `${stepCount}步` : '';
        
        let actionButtons = '';
        if (script.isShared && !script.isAccepted) {
            actionButtons = `
                <button class="script-item-btn btn-accept" onclick="acceptSharedScript('${script.id}'); event.stopPropagation();" title="接受">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M13 3L5.5 11L3 8.5l1-1 1.5 1.5L12 2z"/>
                    </svg>
                </button>
                <button class="script-item-btn btn-delete" onclick="rejectSharedScript('${script.id}'); event.stopPropagation();" title="拒绝">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M12 4L8 8l4 4-1 1-4-4-4 4-1-1 4-4-4-4 1-1 4 4 4-4z"/>
                    </svg>
                </button>
            `;
        } else {
            actionButtons = `
                <button class="script-item-btn btn-edit" onclick="editScript('${script.id}', ${isShared}); event.stopPropagation();" title="编辑">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M12.5 1.5l2 2-9 9H3.5v-2l9-9zM14 0l-1.5 1.5 2 2L16 2l-2-2z"/>
                    </svg>
                </button>
                <button class="script-item-btn btn-run" onclick="executeScript('${script.id}', ${isShared}); hideScriptLibrary(); event.stopPropagation();" title="执行">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M4 2v12l10-6z"/>
                    </svg>
                </button>
                <button class="script-item-btn btn-download" onclick="downloadScript('${script.id}', ${isShared}); event.stopPropagation();" title="下载">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M8 11L3 6h3V2h4v4h3zM2 12h12v2H2z"/>
                    </svg>
                </button>
                <button class="script-item-btn btn-delete" onclick="deleteScript('${script.id}', ${isShared}); event.stopPropagation();" title="删除">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M6 2V1h4v1h4v2H2V2h4zM3 5h10v9a1 1 0 01-1 1H4a1 1 0 01-1-1V5z"/>
                    </svg>
                </button>
            `;
        }
        
        // 渲染步骤列表
        let stepsHTML = '';
        if (script.steps && script.steps.length > 0) {
            stepsHTML = '<div class="script-steps">';
            script.steps.forEach((step, index) => {
                const stepIcon = getStepIcon(step.type);
                const stepConfig = renderStepConfig(step);
                
                stepsHTML += `
                    <div class="script-step-item">
                        <div class="script-step-header">
                            <span class="script-step-number">#${index + 1}</span>
                            <span class="script-step-icon">${stepIcon}</span>
                            <span class="script-step-name">${step.name}</span>
                            <span class="script-step-type">${getStepTypeName(step.type)}</span>
                        </div>
                        ${stepConfig}
                    </div>
                `;
            });
            stepsHTML += '</div>';
        }
        
        item.innerHTML = `
            <div class="script-item-main" onclick="showScriptDetail('${script.id}', ${isShared})">
                <div class="script-item-header">
                    <div class="script-item-title">
                        ${script.isShared ? '🔗' : '📄'} ${script.name}
                        ${badge}
                    </div>
                </div>
                <div class="script-item-desc">${script.description || '暂无描述'}</div>
                <div class="script-item-meta">
                    <div class="script-item-meta-info">
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                            <path d="M8 0a8 8 0 110 16A8 8 0 018 0zm0 14.5a6.5 6.5 0 100-13 6.5 6.5 0 000 13zM7 4h2v5H7V4zm0 6h2v2H7v-2z"/>
                        </svg>
                        <span>${sharedInfo}</span>
                        ${stepInfo ? `<span class="step-count-text">${stepInfo}</span>` : ''}
                    </div>
                    <div class="script-item-actions">
                        ${actionButtons}
                    </div>
                </div>
            </div>
        `;
        
        listDiv.appendChild(item);
    });
    
    content.innerHTML = '';
    content.appendChild(listDiv);
    
    // 更新通知徽章
    updateNotificationBadge();
}

// 获取步骤图标
function getStepIcon(type) {
    const icons = {
        'scroll': '↕️',
        'click': '👆',
        'input': '⌨️',
        'script': '📜',
        'wait': '⏱️',
        'navigate': '🧭',
        'screenshot': '📷',
        'upload': '📤',
        'action': '⚡',
        'selector': '🎯',
        'loop': '🔄',
        'condition': '🔀'
    };
    return icons[type] || '📌';
}

// 获取步骤类型名称
function getStepTypeName(type) {
    const names = {
        'scroll': '滚动',
        'click': '点击',
        'input': '输入',
        'script': '执行JS',
        'wait': '等待',
        'navigate': '导航',
        'screenshot': '截图',
        'upload': '上传文件',
        'action': '操作',
        'selector': '选择器',
        'loop': '循环',
        'condition': '条件'
    };
    return names[type] || '步骤';
}

// 渲染步骤配置（详情页显示）
function renderStepConfig(step) {
    let configHTML = '<div class="script-step-config">';
    
    // 显示description
    if (step.description) {
        configHTML += `
            <div class="config-item">
                <span class="config-label">描述:</span>
                <span class="config-value">${step.description}</span>
            </div>
        `;
    }
    
    // 根据类型显示相关字段
    if (step.type === 'script' && step.code) {
        const stepId = Math.random().toString(36).substr(2, 9);
        configHTML += `
            <div class="config-item config-item-full">
                <div class="config-code-header">
                    <span class="config-label">JavaScript 代码:</span>
                </div>
                <div class="config-code-editor" id="code-${stepId}">
                    <pre class="config-code-display" spellcheck="false">${escapeHtml(step.code)}</pre>
                </div>
            </div>
        `;
        
        if (step.selector || step.xpath) {
            configHTML += '<div class="config-divider"></div>';
            if (step.selector) {
                configHTML += `
                    <div class="config-item">
                        <span class="config-label">选择器:</span>
                        <code class="config-value">${step.selector}</code>
                    </div>
                `;
            }
            if (step.xpath) {
                configHTML += `
                    <div class="config-item">
                        <span class="config-label">XPath:</span>
                        <code class="config-value">${step.xpath}</code>
                    </div>
                `;
            }
        }
    } else if (step.type === 'scroll') {
        configHTML += `
            <div class="config-item">
                <span class="config-label">位置:</span>
                <span class="config-value">X: ${step.x || 0}, Y: ${step.y || 0}</span>
            </div>
        `;
        if (step.duration) {
            configHTML += `
                <div class="config-item">
                    <span class="config-label">持续时间:</span>
                    <span class="config-value">${step.duration}ms</span>
                </div>
            `;
        }
    } else if (step.type === 'click') {
        if (step.selector || step.xpath) {
            if (step.selector) {
                configHTML += `
                    <div class="config-item">
                        <span class="config-label">选择器:</span>
                        <code class="config-value">${step.selector}</code>
                    </div>
                `;
            }
            if (step.xpath) {
                configHTML += `
                    <div class="config-item">
                        <span class="config-label">XPath:</span>
                        <code class="config-value">${step.xpath}</code>
                    </div>
                `;
            }
        } else if (step.x || step.y) {
            configHTML += `
                <div class="config-item">
                    <span class="config-label">坐标:</span>
                    <span class="config-value">X: ${step.x || 0}, Y: ${step.y || 0}</span>
                </div>
            `;
        }
    } else if (step.type === 'input') {
        if (step.selector || step.xpath) {
            if (step.selector) {
                configHTML += `
                    <div class="config-item">
                        <span class="config-label">选择器:</span>
                        <code class="config-value">${step.selector}</code>
                    </div>
                `;
            }
            if (step.xpath) {
                configHTML += `
                    <div class="config-item">
                        <span class="config-label">XPath:</span>
                        <code class="config-value">${step.xpath}</code>
                    </div>
                `;
            }
        }
        if (step.value) {
            configHTML += `
                <div class="config-item">
                    <span class="config-label">输入值:</span>
                    <span class="config-value">${step.value}</span>
                </div>
            `;
        }
    } else if (step.type === 'wait') {
        configHTML += `
            <div class="config-item">
                <span class="config-label">等待时长:</span>
                <span class="config-value">${step.duration || 1000}ms</span>
            </div>
        `;
    } else if (step.type === 'navigate') {
        configHTML += `
            <div class="config-item">
                <span class="config-label">目标URL:</span>
                <code class="config-value">${step.url || ''}</code>
            </div>
        `;
    }
    
    // 显示条件执行
    if (step.condition && step.condition.enabled) {
        configHTML += '<div class="config-divider"></div>';
        configHTML += `
            <div class="config-item">
                <span class="config-label">条件执行:</span>
                <span class="config-value">
                    \${${step.condition.variable}} ${step.condition.operator} ${step.condition.value}
                </span>
            </div>
        `;
    }
    
    configHTML += '</div>';
    return configHTML;
}

// HTML转义
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// 切换代码编辑模式
function toggleCodeEdit(stepId) {
    const editor = document.getElementById(`code-${stepId}`);
    const display = editor.querySelector('.config-code-display');
    
    if (display.classList.contains('editing')) {
        display.classList.remove('editing');
        display.blur();
    } else {
        display.classList.add('editing');
        display.focus();
        // 移动光标到末尾
        const range = document.createRange();
        const sel = window.getSelection();
        range.selectNodeContents(display);
        range.collapse(false);
        sel.removeAllRanges();
        sel.addRange(range);
    }
}

// 显示脚本详情
function showScriptDetail(scriptId, isShared = false) {
    const scripts = isShared ? sharedScripts : savedScripts;
    const script = scripts.find(s => s.id === scriptId);
    
    if (!script) return;
    
    // 保存当前脚本信息
    currentDetailScript = script;
    currentDetailScriptIsShared = isShared;
    
    // 切换到脚本详情视图
    switchAIView('scriptDetailView');
    
    // 更新标题
    const titleEl = document.getElementById('scriptDetailTitle');
    titleEl.textContent = `${script.isShared ? '🔗' : '📄'} ${script.name}`;
    
    // 渲染详情内容
    renderScriptDetail(script);
}

// 隐藏脚本详情
function hideScriptDetail() {
    currentDetailScript = null;
    currentDetailScriptIsShared = false;
    switchAIView('scriptLibraryView');
}

// 打开脚本编辑器
function openScriptEditor() {
    if (!currentDetailScript) return;
    
    editingScript = JSON.parse(JSON.stringify(currentDetailScript)); // 深拷贝
    scriptVariables = editingScript.variables || [];
    
    switchAIView('scriptEditorView');
    renderScriptEditor();
}

// 关闭脚本编辑器
function closeScriptEditor() {
    editingScript = null;
    scriptVariables = [];
    switchAIView('scriptDetailView');
}

// 保存脚本编辑
function saveScriptEditor() {
    if (!editingScript) return;
    
    // 更新原脚本
    const scripts = currentDetailScriptIsShared ? sharedScripts : savedScripts;
    const index = scripts.findIndex(s => s.id === editingScript.id);
    
    if (index !== -1) {
        scripts[index] = editingScript;
        currentDetailScript = editingScript;
        
        // 更新UI
        renderScriptDetail(editingScript);
        renderSavedScripts();
        
        addMessage('✅ 脚本已保存！');
        closeScriptEditor();
    }
}

// 渲染脚本编辑器
function renderScriptEditor() {
    const content = document.getElementById('scriptEditorContent');
    
    let stepsHTML = '';
    if (editingScript.steps && editingScript.steps.length > 0) {
        editingScript.steps.forEach((step, index) => {
            stepsHTML += renderStepEditor(step, index);
        });
    }
    
    content.innerHTML = `
        <div class="script-editor-main">
            <!-- 基本信息 -->
            <div class="editor-section">
                <h3 class="editor-section-title">📝 基本信息</h3>
                <div class="editor-form">
                    <div class="editor-form-group">
                        <label>脚本名称</label>
                        <input type="text" class="editor-input" value="${editingScript.name}" 
                               onchange="editingScript.name = this.value" placeholder="输入脚本名称">
                    </div>
                    <div class="editor-form-group">
                        <label>脚本描述</label>
                        <textarea class="editor-textarea" rows="2" 
                                  onchange="editingScript.description = this.value" 
                                  placeholder="输入脚本描述">${editingScript.description || ''}</textarea>
                    </div>
                    <div class="editor-form-group">
                        <label>URL地址</label>
                        <input type="text" class="editor-input" value="${editingScript.url || ''}" 
                               onchange="editingScript.url = this.value" placeholder="https://example.com">
                    </div>
                </div>
            </div>

            <!-- 脚本变量 -->
            <div class="editor-section">
                <div class="editor-section-header">
                    <h3 class="editor-section-title">🔧 脚本变量</h3>
                    <button class="editor-add-btn" onclick="addScriptVariable()">
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                            <path d="M14 8H8V2H6v6H0v2h6v6h2v-6h6z"/>
                        </svg>
                        添加变量
                    </button>
                </div>
                <div class="variables-list" id="variablesList">
                    ${renderVariablesList()}
                </div>
            </div>

            <!-- 操作步骤 -->
            <div class="editor-section">
                <div class="editor-section-header">
                    <h3 class="editor-section-title">📋 操作步骤详情</h3>
                    <button class="editor-add-btn" onclick="addScriptStep()">
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                            <path d="M14 8H8V2H6v6H0v2h6v6h2v-6h6z"/>
                        </svg>
                        添加操作
                    </button>
                </div>
                <div class="steps-editor-list" id="stepsEditorList">
                    ${stepsHTML}
                </div>
            </div>
        </div>
    `;
}

// 渲染变量列表
function renderVariablesList() {
    if (scriptVariables.length === 0) {
        return '<div class="empty-hint">暂无变量，点击"添加变量"创建</div>';
    }
    
    let html = '';
    scriptVariables.forEach((variable, index) => {
        html += `
            <div class="variable-item">
                <div class="variable-item-drag">⋮⋮</div>
                <div class="variable-item-content">
                    <input type="text" class="variable-name-input" value="\${${variable.name}}" 
                           placeholder="变量名 (如: username)" 
                           onchange="updateVariableName(${index}, this.value)">
                    <input type="text" class="variable-value-input" value="${variable.defaultValue || ''}" 
                           placeholder="变量默认值" 
                           onchange="scriptVariables[${index}].defaultValue = this.value">
                </div>
                <button class="variable-item-delete" onclick="deleteVariable(${index})" title="删除">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M6 2V1h4v1h4v2H2V2h4zM3 5h10v9a1 1 0 01-1 1H4a1 1 0 01-1-1V5z"/>
                    </svg>
                </button>
            </div>
        `;
    });
    return html;
}

// 渲染步骤编辑器
function renderStepEditor(step, index) {
    const stepIcon = getStepIcon(step.type);
    const hasCondition = step.condition && step.condition.enabled;
    
    return `
        <div class="step-editor-item" data-step-index="${index}">
            <div class="step-editor-header">
                <div class="step-editor-drag">⋮⋮</div>
                <span class="step-editor-number">#${index + 1}</span>
                <span class="step-editor-icon">${stepIcon}</span>
                <input type="text" class="step-editor-name" value="${step.name}" 
                       onchange="editingScript.steps[${index}].name = this.value" 
                       placeholder="步骤名称">
                <select class="step-editor-type" onchange="updateStepType(${index}, this.value)">
                    <option value="scroll" ${step.type === 'scroll' ? 'selected' : ''}>滚动</option>
                    <option value="click" ${step.type === 'click' ? 'selected' : ''}>点击</option>
                    <option value="input" ${step.type === 'input' ? 'selected' : ''}>输入</option>
                    <option value="script" ${step.type === 'script' ? 'selected' : ''}>执行JS</option>
                    <option value="wait" ${step.type === 'wait' ? 'selected' : ''}>等待</option>
                    <option value="navigate" ${step.type === 'navigate' ? 'selected' : ''}>导航</option>
                    <option value="screenshot" ${step.type === 'screenshot' ? 'selected' : ''}>截图</option>
                    <option value="upload" ${step.type === 'upload' ? 'selected' : ''}>上传文件</option>
                </select>
                <div class="step-editor-actions">
                    <button class="step-editor-btn" onclick="duplicateStep(${index})" title="复制">
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                            <path d="M4 2h8v2H4V2zm0 4h8v2H4V6zm0 4h8v2H4v-2z"/>
                        </svg>
                    </button>
                    <button class="step-editor-btn" onclick="deleteStep(${index})" title="删除">
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                            <path d="M6 2V1h4v1h4v2H2V2h4zM3 5h10v9a1 1 0 01-1 1H4a1 1 0 01-1-1V5z"/>
                        </svg>
                    </button>
                </div>
            </div>
            
            <!-- 条件执行 -->
            <div class="step-editor-condition">
                <label class="condition-checkbox">
                    <input type="checkbox" ${hasCondition ? 'checked' : ''} 
                           onchange="toggleStepCondition(${index}, this.checked)">
                    <span>启用条件执行</span>
                </label>
                ${hasCondition ? renderConditionEditor(step.condition, index) : ''}
            </div>
            
            <!-- 步骤配置 -->
            <div class="step-editor-config">
                ${renderStepConfigEditor(step, index)}
            </div>
        </div>
    `;
}

// 渲染条件编辑器
function renderConditionEditor(condition, stepIndex) {
    return `
        <div class="condition-editor">
            <select class="condition-select" onchange="updateStepCondition(${stepIndex}, 'variable', this.value)">
                <option value="">选择变量</option>
                ${scriptVariables.map(v => `
                    <option value="${v.name}" ${condition.variable === v.name ? 'selected' : ''}>
                        \${${v.name}}
                    </option>
                `).join('')}
            </select>
            <select class="condition-select" onchange="updateStepCondition(${stepIndex}, 'operator', this.value)">
                <option value="=" ${condition.operator === '=' ? 'selected' : ''}>等于 (=)</option>
                <option value="!=" ${condition.operator === '!=' ? 'selected' : ''}>不等于 (!=)</option>
                <option value=">" ${condition.operator === '>' ? 'selected' : ''}>大于 (>)</option>
                <option value="<" ${condition.operator === '<' ? 'selected' : ''}>小于 (<)</option>
                <option value=">=" ${condition.operator === '>=' ? 'selected' : ''}>大于等于 (>=)</option>
                <option value="<=" ${condition.operator === '<=' ? 'selected' : ''}>小于等于 (<=)</option>
                <option value="contains" ${condition.operator === 'contains' ? 'selected' : ''}>包含</option>
                <option value="!contains" ${condition.operator === '!contains' ? 'selected' : ''}>不包含</option>
            </select>
            <input type="text" class="condition-input" value="${condition.value || ''}" 
                   onchange="updateStepCondition(${stepIndex}, 'value', this.value)" 
                   placeholder="条件值">
        </div>
    `;
}

// 渲染步骤配置编辑器
function renderStepConfigEditor(step, index) {
    // 初始化步骤属性
    if (!step.selector) step.selector = '';
    if (!step.xpath) step.xpath = '';
    if (!step.value) step.value = '';
    if (!step.url) step.url = '';
    if (!step.duration) step.duration = 0;
    if (!step.x) step.x = 0;
    if (!step.y) step.y = 0;
    if (!step.text) step.text = '';
    if (!step.tag_name) step.tag_name = '';
    if (!step.attrs) step.attrs = null;
    if (!step.description) step.description = '';
    if (!step.intent) step.intent = '';
    
    let html = '<div class="config-editor-fields">';
    
    // 公共字段
    html += `
        <div class="config-editor-group">
            <label>描述 (description):</label>
            <input type="text" class="config-input" value="${step.description || ''}" 
                   onchange="updateStepField(${index}, 'description', this.value)" 
                   placeholder="步骤描述">
        </div>
    `;
    
    // 根据type显示不同字段
    if (step.type === 'scroll') {
        html += `
            <div class="config-editor-row">
                <div class="config-editor-group">
                    <label>X 坐标:</label>
                    <input type="number" class="config-input" value="${step.x || 0}" 
                           onchange="updateStepField(${index}, 'x', parseInt(this.value))" 
                           placeholder="0">
                </div>
                <div class="config-editor-group">
                    <label>Y 坐标:</label>
                    <input type="number" class="config-input" value="${step.y || 0}" 
                           onchange="updateStepField(${index}, 'y', parseInt(this.value))" 
                           placeholder="0">
                </div>
            </div>
            <div class="config-editor-group">
                <label>持续时间 (duration, 毫秒):</label>
                <input type="number" class="config-input" value="${step.duration || 0}" 
                       onchange="updateStepField(${index}, 'duration', parseInt(this.value))" 
                       placeholder="0">
            </div>
        `;
    } else if (step.type === 'click') {
        html += `
            <div class="config-editor-group">
                <label>CSS选择器 (selector):</label>
                <input type="text" class="config-input" value="${step.selector || ''}" 
                       onchange="updateStepField(${index}, 'selector', this.value)" 
                       placeholder=".button-class">
            </div>
            <div class="config-editor-group">
                <label>XPath:</label>
                <input type="text" class="config-input" value="${step.xpath || ''}" 
                       onchange="updateStepField(${index}, 'xpath', this.value)" 
                       placeholder="//*[@id='button']">
            </div>
            <div class="config-editor-row">
                <div class="config-editor-group">
                    <label>X 坐标:</label>
                    <input type="number" class="config-input" value="${step.x || 0}" 
                           onchange="updateStepField(${index}, 'x', parseInt(this.value))">
                </div>
                <div class="config-editor-group">
                    <label>Y 坐标:</label>
                    <input type="number" class="config-input" value="${step.y || 0}" 
                           onchange="updateStepField(${index}, 'y', parseInt(this.value))">
                </div>
            </div>
        `;
    } else if (step.type === 'input') {
        html += `
            <div class="config-editor-group">
                <label>CSS选择器 (selector):</label>
                <input type="text" class="config-input" value="${step.selector || ''}" 
                       onchange="updateStepField(${index}, 'selector', this.value)" 
                       placeholder="input[name='username']">
            </div>
            <div class="config-editor-group">
                <label>XPath:</label>
                <input type="text" class="config-input" value="${step.xpath || ''}" 
                       onchange="updateStepField(${index}, 'xpath', this.value)" 
                       placeholder="//input[@name='username']">
            </div>
            <div class="config-editor-group">
                <label>输入值 (value):</label>
                <input type="text" class="config-input" value="${step.value || ''}" 
                       onchange="updateStepField(${index}, 'value', this.value)" 
                       placeholder="输入的内容">
            </div>
            <div class="config-editor-group">
                <label>文本 (text):</label>
                <input type="text" class="config-input" value="${step.text || ''}" 
                       onchange="updateStepField(${index}, 'text', this.value)" 
                       placeholder="显示文本">
            </div>
        `;
    } else if (step.type === 'script') {
        html += `
            <div class="config-editor-group">
                <label>CSS选择器 (selector):</label>
                <input type="text" class="config-input" value="${step.selector || ''}" 
                       onchange="updateStepField(${index}, 'selector', this.value)" 
                       placeholder="可选">
            </div>
            <div class="config-editor-group">
                <label>XPath:</label>
                <input type="text" class="config-input" value="${step.xpath || ''}" 
                       onchange="updateStepField(${index}, 'xpath', this.value)" 
                       placeholder="可选">
            </div>
            <div class="config-editor-group">
                <label>JavaScript 代码 (code):</label>
                <textarea class="config-code-textarea" rows="10" 
                          onchange="updateStepField(${index}, 'code', this.value)">${step.code || ''}</textarea>
            </div>
        `;
    } else if (step.type === 'wait') {
        html += `
            <div class="config-editor-group">
                <label>等待时长 (duration, 毫秒):</label>
                <input type="number" class="config-input" value="${step.duration || 1000}" 
                       onchange="updateStepField(${index}, 'duration', parseInt(this.value))" 
                       placeholder="1000">
            </div>
        `;
    } else if (step.type === 'navigate') {
        html += `
            <div class="config-editor-group">
                <label>目标URL (url):</label>
                <input type="text" class="config-input" value="${step.url || ''}" 
                       onchange="updateStepField(${index}, 'url', this.value)" 
                       placeholder="https://example.com">
            </div>
        `;
    }
    
    // 高级字段
    html += `
        <div class="config-editor-advanced">
            <button class="config-advanced-toggle" onclick="toggleAdvancedConfig(${index})">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M5 6l3 3 3-3z"/>
                </svg>
                高级选项
            </button>
            <div class="config-advanced-content" id="advanced-${index}">
                <div class="config-editor-group">
                    <label>标签名 (tag_name):</label>
                    <input type="text" class="config-input" value="${step.tag_name || ''}" 
                           onchange="updateStepField(${index}, 'tag_name', this.value)" 
                           placeholder="div">
                </div>
                <div class="config-editor-group">
                    <label>属性 (attrs, JSON):</label>
                    <textarea class="config-input" rows="3" 
                              onchange="updateStepField(${index}, 'attrs', this.value ? JSON.parse(this.value) : null)" 
                              placeholder='{"class": "button", "id": "submit"}'>${step.attrs ? JSON.stringify(step.attrs) : ''}</textarea>
                </div>
                <div class="config-editor-group">
                    <label>意图 (intent):</label>
                    <input type="text" class="config-input" value="${step.intent || ''}" 
                           onchange="updateStepField(${index}, 'intent', this.value)" 
                           placeholder="操作意图说明">
                </div>
            </div>
        </div>
    `;
    
    html += '</div>';
    return html;
}

// 更新步骤字段
function updateStepField(index, field, value) {
    if (!editingScript.steps[index]) return;
    editingScript.steps[index][field] = value;
}

// 切换高级配置显示
function toggleAdvancedConfig(index) {
    const content = document.getElementById(`advanced-${index}`);
    if (content) {
        content.classList.toggle('show');
    }
}

// 添加脚本变量
function addScriptVariable() {
    scriptVariables.push({
        name: `user${scriptVariables.length + 1}`,
        defaultValue: ''
    });
    editingScript.variables = scriptVariables;
    document.getElementById('variablesList').innerHTML = renderVariablesList();
}

// 更新变量名
function updateVariableName(index, value) {
    const name = value.replace(/^\$\{|\}$/g, '');
    scriptVariables[index].name = name;
}

// 删除变量
function deleteVariable(index) {
    if (confirm('确定要删除这个变量吗？')) {
        scriptVariables.splice(index, 1);
        editingScript.variables = scriptVariables;
        document.getElementById('variablesList').innerHTML = renderVariablesList();
    }
}

// 添加步骤
function addScriptStep() {
    if (!editingScript.steps) editingScript.steps = [];
    editingScript.steps.push({
        type: 'scroll',
        name: '新步骤',
        selector: '',
        xpath: '',
        value: '',
        url: '',
        duration: 0,
        x: 0,
        y: 0,
        text: '',
        tag_name: '',
        attrs: null,
        description: '',
        intent: ''
    });
    renderScriptEditor();
}

// 删除步骤
function deleteStep(index) {
    if (confirm('确定要删除这个步骤吗？')) {
        editingScript.steps.splice(index, 1);
        renderScriptEditor();
    }
}

// 复制步骤
function duplicateStep(index) {
    const step = JSON.parse(JSON.stringify(editingScript.steps[index]));
    editingScript.steps.splice(index + 1, 0, step);
    renderScriptEditor();
}

// 切换步骤条件
function toggleStepCondition(index, enabled) {
    if (!editingScript.steps[index].condition) {
        editingScript.steps[index].condition = {};
    }
    editingScript.steps[index].condition.enabled = enabled;
    if (enabled && !editingScript.steps[index].condition.operator) {
        editingScript.steps[index].condition.operator = '=';
    }
    renderScriptEditor();
}

// 更新步骤条件
function updateStepCondition(index, field, value) {
    if (!editingScript.steps[index].condition) {
        editingScript.steps[index].condition = { enabled: true };
    }
    editingScript.steps[index].condition[field] = value;
}

// 更新步骤类型
function updateStepType(index, type) {
    editingScript.steps[index].type = type;
    renderScriptEditor();
}

// 执行当前脚本
function executeCurrentScript() {
    if (!currentDetailScript) return;
    executeScript(currentDetailScript.id, currentDetailScriptIsShared);
    hideScriptLibrary();
}

// 渲染脚本详情
function renderScriptDetail(script) {
    const content = document.getElementById('scriptDetailContent');
    
    const stepCount = script.steps ? script.steps.length : 0;
    const createDate = new Date(script.createdAt).toLocaleString('zh-CN');
    
    let stepsHTML = '';
    if (script.steps && script.steps.length > 0) {
        stepsHTML = '<div class="script-steps-header">📋 执行步骤</div>';
        script.steps.forEach((step, index) => {
            const stepIcon = getStepIcon(step.type);
            const stepConfig = renderStepConfig(step);
            
            stepsHTML += `
                <div class="script-step-item">
                    <div class="script-step-header">
                        <span class="script-step-number">#${index + 1}</span>
                        <span class="script-step-icon">${stepIcon}</span>
                        <span class="script-step-name">${step.name}</span>
                        <span class="script-step-type">${getStepTypeName(step.type)}</span>
                    </div>
                    ${stepConfig}
                </div>
            `;
        });
    } else {
        stepsHTML = '<div class="script-steps-header">📋 执行步骤</div><div style="text-align: center; color: #999; padding: 40px 20px;">暂无步骤</div>';
    }
    
    const sharedInfo = script.isShared ? `
        <div class="script-detail-meta-item">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 0a8 8 0 110 16A8 8 0 018 0zm1 4H7v5l4.25 2.5.75-1.25-3-1.75V4z"/>
            </svg>
            <span>来自：${script.sharedBy}</span>
        </div>
    ` : '';
    
    content.innerHTML = `
        <div class="script-detail-info">
            <div class="script-detail-name">
                ${script.isShared ? '🔗' : '📄'} ${script.name}
            </div>
            <div class="script-detail-desc">${script.description || '暂无描述'}</div>
            <div class="script-detail-meta">
                <div class="script-detail-meta-item">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M8 0a8 8 0 110 16A8 8 0 018 0zm0 14.5a6.5 6.5 0 100-13 6.5 6.5 0 000 13zM7 4h2v5H7V4zm0 6h2v2H7v-2z"/>
                    </svg>
                    <span>创建时间：${createDate}</span>
                </div>
                <div class="script-detail-meta-item">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M2 3h12v2H2V3zm0 4h12v2H2V7zm0 4h8v2H2v-2z"/>
                    </svg>
                    <span>步骤数量：${stepCount}</span>
                </div>
                ${sharedInfo}
            </div>
        </div>
        <div class="script-steps">
            ${stepsHTML}
        </div>
    `;
}

// 编辑脚本
function editScript(scriptId, isShared = false) {
    const scripts = isShared ? sharedScripts : savedScripts;
    const script = scripts.find(s => s.id === scriptId);
    
    if (!script) return;
    
    // 打开编辑模态框
    const modal = document.getElementById('saveScriptModal');
    modal.classList.add('show');
    
    document.getElementById('scriptName').value = script.name;
    document.getElementById('scriptDesc').value = script.description || '';
    
    // 保存编辑的脚本ID
    modal.dataset.editingId = scriptId;
    modal.dataset.isShared = isShared;
}

// 下载脚本
function downloadScript(scriptId, isShared = false) {
    const scripts = isShared ? sharedScripts : savedScripts;
    const script = scripts.find(s => s.id === scriptId);
    
    if (!script) return;
    
    // 创建导出数据（移除内部字段）
    const exportData = {
        name: script.name,
        description: script.description,
        url: script.url || '',
        variables: script.variables || [],
        steps: script.steps || []
    };
    
    const scriptData = JSON.stringify(exportData, null, 2);
    const blob = new Blob([scriptData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${script.name}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    addMessage(`✅ 脚本"${script.name}"已下载！`);
}

// 下载脚本模板
function downloadScriptTemplate() {
    const template = {
        name: "示例脚本",
        description: "这是一个示例脚本",
        url: "https://example.com",
        variables: [
            { name: "username", defaultValue: "admin" },
            { name: "password", defaultValue: "" }
        ],
        steps: [
            {
                type: "navigate",
                name: "打开网页",
                selector: "",
                xpath: "",
                value: "",
                url: "https://example.com",
                duration: 0,
                x: 0,
                y: 0,
                text: "",
                tag_name: "",
                attrs: null,
                description: "导航到目标网页",
                intent: "打开登录页面准备进行身份验证"
            },
            {
                type: "input",
                name: "输入用户名",
                selector: "input[name='username']",
                xpath: "",
                value: "${username}",
                url: "",
                duration: 0,
                x: 0,
                y: 0,
                text: "",
                tag_name: "input",
                attrs: null,
                description: "填写用户名",
                intent: "使用预设的用户名变量填充登录表单"
            },
            {
                type: "click",
                name: "点击登录",
                selector: "button.login-btn",
                xpath: "",
                value: "",
                url: "",
                duration: 0,
                x: 0,
                y: 0,
                text: "",
                tag_name: "button",
                attrs: null,
                description: "点击登录按钮",
                intent: "提交登录表单完成用户认证"
            }
        ]
    };
    
    const templateData = JSON.stringify(template, null, 2);
    const blob = new Blob([templateData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'script-template.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// 打开导入脚本模态框
function openImportScriptModal() {
    const modal = document.getElementById('importScriptModal');
    if (!modal) {
        alert('模态框元素未找到，请刷新页面重试');
        return;
    }
    modal.classList.add('show');
    switchImportTab('file');
}

// 关闭导入脚本模态框
function closeImportScriptModal() {
    const modal = document.getElementById('importScriptModal');
    modal.classList.remove('show');
    clearFilePreview();
    document.getElementById('pasteScriptInput').value = '';
}

// 切换导入标签
function switchImportTab(tab) {
    const tabs = document.querySelectorAll('.import-tab[data-tab]');
    tabs.forEach(t => {
        if (t.dataset.tab === tab) {
            t.classList.add('active');
        } else {
            t.classList.remove('active');
        }
    });
    
    if (tab === 'file') {
        document.getElementById('importFileContent').style.display = 'block';
        document.getElementById('importPasteContent').style.display = 'none';
    } else if (tab === 'paste') {
        document.getElementById('importFileContent').style.display = 'none';
        document.getElementById('importPasteContent').style.display = 'block';
    }
}

// 处理文件上传
function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const jsonData = e.target.result;
            document.getElementById('filePreviewCode').textContent = jsonData;
            document.getElementById('filePreview').style.display = 'block';
        } catch (error) {
            alert('文件读取失败：' + error.message);
        }
    };
    reader.readAsText(file);
}

// 清除文件预览
function clearFilePreview() {
    document.getElementById('filePreview').style.display = 'none';
    document.getElementById('filePreviewCode').textContent = '';
    document.getElementById('scriptFileInput').value = '';
}

// 复制模板到剪贴板
function copyTemplateToClipboard() {
    const template = document.querySelector('.paste-example-code').textContent;
    navigator.clipboard.writeText(template).then(() => {
        alert('✅ 模板已复制到剪贴板！');
    }).catch(err => {
        alert('复制失败：' + err);
    });
}

// 确认导入脚本
function confirmImportScript() {
    const activeTab = document.querySelector('.import-tab.active');
    let jsonData = '';
    
    if (activeTab.dataset.tab === 'file') {
        // 文件上传模式
        jsonData = document.getElementById('filePreviewCode').textContent;
        if (!jsonData) {
            alert('请先上传文件');
            return;
        }
    } else if (activeTab.dataset.tab === 'paste') {
        // 粘贴模式
        jsonData = document.getElementById('pasteScriptInput').value.trim();
        if (!jsonData) {
            alert('请粘贴JSON数据');
            return;
        }
    }
    
    try {
        const scriptData = JSON.parse(jsonData);
        
        // 验证必需字段
        if (!scriptData.name) {
            alert('脚本必须包含 name 字段');
            return;
        }
        
        // 创建新脚本
        const newScript = {
            id: 'script_' + Date.now(),
            name: scriptData.name,
            description: scriptData.description || '',
            url: scriptData.url || '',
            command: scriptData.command || '',
            createdAt: new Date().toISOString(),
            isShared: false,
            variables: scriptData.variables || [],
            steps: scriptData.steps || []
        };
        
        // 添加到脚本列表
        savedScripts.unshift(newScript);
        
        // 更新UI
        renderSavedScripts();
        renderScriptList(savedScripts, false);
        
        // 关闭模态框
        closeImportScriptModal();
        
        // 显示成功消息
        addMessage(`✅ 脚本"${newScript.name}"导入成功！包含 ${newScript.steps.length} 个步骤。`);
        
    } catch (error) {
        alert('JSON格式错误：' + error.message);
    }
}


// 接受分享的脚本
function acceptSharedScript(scriptId) {
    const script = sharedScripts.find(s => s.id === scriptId);
    if (script) {
        script.isAccepted = true;
        renderScriptList(sharedScripts, true);
        renderSavedScripts();
        addMessage(`✅ 已接受来自 ${script.sharedBy} 分享的脚本"${script.name}"！`);
    }
}

// 拒绝分享的脚本
function rejectSharedScript(scriptId) {
    const index = sharedScripts.findIndex(s => s.id === scriptId);
    if (index !== -1) {
        const script = sharedScripts[index];
        if (confirm(`确定要拒绝来自 ${script.sharedBy} 分享的脚本"${script.name}"吗？`)) {
            sharedScripts.splice(index, 1);
            renderScriptList(sharedScripts, true);
            updateNotificationBadge();
        }
    }
}

// 删除脚本
function deleteScript(scriptId, isShared = false) {
    const scripts = isShared ? sharedScripts : savedScripts;
    const index = scripts.findIndex(s => s.id === scriptId);
    
    if (index !== -1) {
        const script = scripts[index];
        if (confirm(`确定要删除脚本"${script.name}"吗？`)) {
            scripts.splice(index, 1);
            renderScriptList(scripts, isShared);
            renderSavedScripts();
        }
    }
}

// 更新通知徽章
function updateNotificationBadge() {
    const unacceptedCount = sharedScripts.filter(s => !s.isAccepted).length;
    const badge = document.querySelector('.notification-badge');
    
    if (unacceptedCount > 0) {
        badge.setAttribute('data-count', unacceptedCount);
        badge.classList.add('notification-badge');
    } else {
        badge.removeAttribute('data-count');
        badge.classList.remove('notification-badge');
    }
}

// 关闭通知栏
document.querySelector('.close-notification')?.addEventListener('click', function() {
    document.querySelector('.notification-bar').style.display = 'none';
});

// 支持回车发送消息
document.getElementById('userInput')?.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

// 点击模态框外部关闭
document.getElementById('saveScriptModal')?.addEventListener('click', function(e) {
    if (e.target === this) {
        closeSaveScriptModal();
    }
});

document.getElementById('createTaskModal')?.addEventListener('click', function(e) {
    if (e.target === this) {
        closeCreateTaskModal();
    }
});

document.getElementById('shareScriptModal')?.addEventListener('click', function(e) {
    if (e.target === this) {
        closeShareScriptModal();
    }
});

// 窗口控制功能
function minimizeWindow() {
    const container = document.getElementById('mainWindow');
    container.classList.add('minimized');
    isMinimized = true;
    
    // 在任务栏显示最小化效果
    const taskbarApp = document.querySelector('.taskbar-app.active');
    if (taskbarApp) {
        taskbarApp.style.transform = 'scale(0.9)';
        setTimeout(() => {
            taskbarApp.style.transform = '';
        }, 200);
    }
}

function toggleMaximize() {
    const container = document.getElementById('mainWindow');
    const maximizeBtn = document.getElementById('maximizeBtn');
    
    isMaximized = !isMaximized;
    
    if (isMaximized) {
        container.classList.add('maximized');
        // 更改为还原图标
        maximizeBtn.innerHTML = `
            <svg width="12" height="12" viewBox="0 0 12 12">
                <rect x="2" y="2" width="8" height="8" fill="none" stroke="currentColor" stroke-width="1"/>
                <rect x="2" y="0" width="8" height="2" fill="currentColor"/>
            </svg>
        `;
        maximizeBtn.title = '还原';
    } else {
        container.classList.remove('maximized');
        // 更改为最大化图标
        maximizeBtn.innerHTML = `
            <svg width="12" height="12" viewBox="0 0 12 12">
                <rect x="1" y="1" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1"/>
            </svg>
        `;
        maximizeBtn.title = '最大化';
    }
}

function closeWindow() {
    const container = document.getElementById('mainWindow');
    
    // 添加关闭动画
    container.style.opacity = '0';
    container.style.transform = 'translate(-50%, -50%) scale(0.9)';
    
    setTimeout(() => {
        container.classList.add('minimized');
        container.style.opacity = '';
        container.style.transform = '';
        isMinimized = true;
    }, 300);
}

// 从任务栏恢复窗口
function restoreWindow() {
    const container = document.getElementById('mainWindow');
    if (isMinimized) {
        container.classList.remove('minimized');
        isMinimized = false;
    }
}

// 窗口拖拽功能（添加拖动阈值，避免单击/缩放后意外移动）
const MAIN_DRAG_THRESHOLD = 10;
let mainDragPending = false;

const windowControls = document.querySelector('.window-controls');
if (windowControls) {
    windowControls.addEventListener('mousedown', function(e) {
        if (e.target.closest('.window-btn')) return;
        if (isMaximized) return;
        
        const container = document.getElementById('mainWindow');
        const rect = container.getBoundingClientRect();
        
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        windowStartX = rect.left + rect.width / 2;
        windowStartY = rect.top + rect.height / 2;
        
        mainDragPending = true;
    });
}

document.addEventListener('mousemove', function(e) {
    // 主窗口：检查是否达到拖动阈值
    if (mainDragPending && !isDragging) {
        const deltaX = e.clientX - dragStartX;
        const deltaY = e.clientY - dragStartY;
        if (Math.abs(deltaX) > MAIN_DRAG_THRESHOLD || Math.abs(deltaY) > MAIN_DRAG_THRESHOLD) {
            isDragging = true;
            mainDragPending = false;
            const container = document.getElementById('mainWindow');
            container.style.transition = 'none';
            document.body.style.userSelect = 'none';
        }
    }
    
    if (!isDragging) return;
    
    const container = document.getElementById('mainWindow');
    const deltaX = e.clientX - dragStartX;
    const deltaY = e.clientY - dragStartY;
    
    const newX = windowStartX + deltaX;
    const newY = windowStartY + deltaY;
    
    container.style.left = newX + 'px';
    container.style.top = newY + 'px';
    container.style.transform = 'translate(-50%, -50%)';
});

document.addEventListener('mouseup', function() {
    mainDragPending = false;
    if (isDragging) {
        isDragging = false;
        const container = document.getElementById('mainWindow');
        container.style.transition = '';
        document.body.style.userSelect = '';
    }
});

// 任务栏点击恢复窗口
document.querySelector('.taskbar-app.active')?.addEventListener('click', function() {
    restoreWindow();
});

// 双击标题栏最大化/还原
windowControls?.addEventListener('dblclick', function(e) {
    if (!e.target.closest('.window-btn')) {
        toggleMaximize();
    }
});

// AI Agent窗口拖拽功能
const aiHeader = document.querySelector('.ai-assistant .ai-header');
if (aiHeader) {
    aiHeader.addEventListener('mousedown', function(e) {
        if (e.target.closest('.ai-window-btn') || e.target.closest('.header-btn')) return;
        
        isAIDragging = true;
        const container = document.getElementById('aiAssistant');
        const rect = container.getBoundingClientRect();
        
        aiDragStartX = e.clientX;
        aiDragStartY = e.clientY;
        aiWindowStartX = rect.left;
        aiWindowStartY = rect.top;
        
        // 如果是最大化状态，先恢复为普通状态
        if (isAIMaximized) {
            // 计算鼠标相对于窗口的位置百分比
            const mousePercentX = (e.clientX - rect.left) / rect.width;
            
            // 恢复窗口
            isAIMaximized = false;
            container.classList.remove('maximized');
            
            // 恢复尺寸
            const prevWidth = container.dataset.prevWidth || '900px';
            const prevHeight = container.dataset.prevHeight || '750px';
            container.style.width = prevWidth;
            container.style.height = prevHeight;
            
            // 计算新位置，使鼠标保持在窗口相同的相对位置
            const newWidth = parseInt(prevWidth);
            const newLeft = e.clientX - (newWidth * mousePercentX);
            const newTop = e.clientY - 20; // 标题栏高度约20px
            
            container.style.left = newLeft + 'px';
            container.style.top = newTop + 'px';
            container.style.right = 'auto';
            container.style.bottom = 'auto';
            
            // 更新拖拽起始位置
            aiWindowStartX = newLeft;
            aiWindowStartY = newTop;
            
            // 更新最大化按钮图标
            const maximizeBtn = document.getElementById('aiMaximizeBtn');
            maximizeBtn.innerHTML = `
                <svg width="12" height="12" viewBox="0 0 12 12">
                    <rect x="1" y="1" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1"/>
                </svg>
            `;
            maximizeBtn.title = '最大化';
        }
        
        container.style.transition = 'none';
        document.body.style.userSelect = 'none';
    });
}

document.addEventListener('mousemove', function(e) {
    // RoxyBrowser窗口拖动
    if (isDragging) {
        const container = document.getElementById('mainWindow');
        const deltaX = e.clientX - dragStartX;
        const deltaY = e.clientY - dragStartY;
        
        const newX = windowStartX + deltaX;
        const newY = windowStartY + deltaY;
        
        container.style.left = newX + 'px';
        container.style.top = newY + 'px';
        container.style.transform = 'translate(-50%, -50%)';
    }
    
    // AI Agent窗口拖动
    if (isAIDragging) {
        const container = document.getElementById('aiAssistant');
        const deltaX = e.clientX - aiDragStartX;
        const deltaY = e.clientY - aiDragStartY;
        
        const newLeft = aiWindowStartX + deltaX;
        const newTop = aiWindowStartY + deltaY;
        
        container.style.left = newLeft + 'px';
        container.style.top = newTop + 'px';
        container.style.right = 'auto';
        container.style.bottom = 'auto';
        container.style.transform = 'none';
    }
});

document.addEventListener('mouseup', function() {
    if (isAIDragging) {
        isAIDragging = false;
        const container = document.getElementById('aiAssistant');
        container.style.transition = '';
        document.body.style.userSelect = '';
    }
});

// 双击AI Agent标题栏最大化/还原
aiHeader?.addEventListener('dblclick', function(e) {
    if (!e.target.closest('.ai-window-btn') && !e.target.closest('.header-btn')) {
        // 防止拖拽事件干扰
        isAIDragging = false;
        toggleAIMaximize();
    }
});

// ============= AI Agent 左侧边栏功能 =============

// 折叠/展开侧边栏
function toggleAISidebar() {
    const sidebar = document.getElementById('aiSidebar');
    isAISidebarCollapsed = !isAISidebarCollapsed;
    
    if (isAISidebarCollapsed) {
        sidebar.classList.add('collapsed');
    } else {
        sidebar.classList.remove('collapsed');
    }
}


// 开始新对话
function startNewConversation() {
    const chatContainer = document.getElementById('chatContainer');
    
    // 如果当前有对话内容，先保存到历史记录
    if (hasMessages && currentConversationId) {
        const messages = chatContainer.querySelectorAll('.ai-message');
        
        if (messages.length > 0) {
            // 获取第一条用户消息作为标题
            let title = '新对话';
            let preview = '暂无消息';
            
            for (let msg of messages) {
                if (msg.classList.contains('ai-message-user')) {
                    const text = msg.querySelector('.message-text').textContent.trim();
                    title = text.substring(0, 20) + (text.length > 20 ? '...' : '');
                    preview = text.substring(0, 30) + (text.length > 30 ? '...' : '');
                    break;
                }
            }
            
            // 检查是否已存在，避免重复保存
            const existingIndex = conversationHistory.findIndex(c => c.id === currentConversationId);
            if (existingIndex === -1) {
                // 添加到历史记录
                conversationHistory.unshift({
                    id: currentConversationId,
                    title: title,
                    preview: preview,
                    timestamp: new Date().toISOString(),
                    messages: chatContainer.innerHTML,
                    tokens: currentConversationTokens
                });
            } else {
                // 更新现有记录
                conversationHistory[existingIndex].title = title;
                conversationHistory[existingIndex].preview = preview;
                conversationHistory[existingIndex].messages = chatContainer.innerHTML;
                conversationHistory[existingIndex].timestamp = new Date().toISOString();
                conversationHistory[existingIndex].tokens = currentConversationTokens;
            }
        }
    }
    
    // 创建新对话ID
    const newConversationId = 'conv_' + Date.now();
    currentConversationId = newConversationId;
    
    // 重置token计数
    currentConversationTokens = 0;
    
    // 添加新对话到历史记录（占位，标题为"新对话"）
    conversationHistory.unshift({
        id: newConversationId,
        title: '新对话',
        preview: '开始新的对话...',
        timestamp: new Date().toISOString(),
        messages: '',
        tokens: 0
    });
    
    // 清空当前对话界面
    chatContainer.innerHTML = `
        <div class="ai-welcome" id="aiWelcome">
            <div class="ai-welcome-icon">🤖</div>
            <h2>您好！我是 AI Agent</h2>
            <p>我可以帮您执行各种自动化任务，包括：</p>
            <div style="text-align: left; margin: 20px auto; max-width: 380px; font-size: 14px;">
                <p style="margin: 12px 0;">📱 <strong>养号任务</strong><br/>
                <span style="color: #666; font-size: 13px;">自动浏览、点赞、评论、关注</span></p>
                <p style="margin: 12px 0;">📹 <strong>发布视频</strong><br/>
                <span style="color: #666; font-size: 13px;">在前两个窗口的ins号发今天的视频</span></p>
            </div>
            <p style="margin-top: 20px;">您可以直接输入指令，或使用下方的快捷脚本。</p>
        </div>
    `;
    chatContainer.classList.add('empty-state');
    hasMessages = false;
    
    // 更新历史列表
    updateConversationHistory();
    
    // 切换到聊天视图
    switchAIView('chatView');
}

// 更新对话历史列表
function updateConversationHistory() {
    const historyList = document.getElementById('aiHistoryList');
    
    let html = '';
    
    // 如果没有对话，显示提示
    if (conversationHistory.length === 0) {
        html = `
            <div class="ai-history-empty">
                <div style="text-align: center; padding: 20px; color: #999; font-size: 13px;">
                    <div style="font-size: 32px; margin-bottom: 8px;">💬</div>
                    <div>暂无对话记录</div>
                    <div style="font-size: 12px; margin-top: 4px;">点击上方 + 开始新对话</div>
                </div>
            </div>
        `;
    } else {
        // 添加历史对话（倒序显示，最新的在上面）
        conversationHistory.forEach(conv => {
            const date = new Date(conv.timestamp);
            const timeStr = date.toLocaleString('zh-CN', { 
                month: '2-digit', 
                day: '2-digit', 
                hour: '2-digit', 
                minute: '2-digit' 
            });
            
            html += `
                <div class="ai-history-item ${currentConversationId === conv.id ? 'active' : ''}" 
                     data-conversation-id="${conv.id}" onclick="switchConversation('${conv.id}')">
                    <div class="ai-history-item-icon">💬</div>
                    <div class="ai-history-item-content">
                        <div class="ai-history-item-title">${conv.title}</div>
                        <div class="ai-history-item-preview">${conv.preview}</div>
                        <div class="ai-history-item-time">${timeStr}</div>
                    </div>
                    <button class="ai-history-item-delete" onclick="event.stopPropagation(); deleteConversation('${conv.id}')" title="删除对话">
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                            <path d="M11 2H5L4 3H1v2h14V3h-3l-1-1zM3 6v8c0 1.1.9 2 2 2h6c1.1 0 2-.9 2-2V6H3z"/>
                        </svg>
                    </button>
                </div>
            `;
        });
    }
    
    historyList.innerHTML = html;
}

// 删除对话
function deleteConversation(conversationId) {
    // 确认删除
    if (!confirm('确定要删除这个对话吗？')) {
        return;
    }
    
    // 从历史记录中删除
    const index = conversationHistory.findIndex(c => c.id === conversationId);
    if (index !== -1) {
        conversationHistory.splice(index, 1);
    }
    
    // 如果删除的是当前对话，切换到其他对话
    if (currentConversationId === conversationId) {
        if (conversationHistory.length > 0) {
            // 切换到列表中的第一个对话（最新的）
            switchConversation(conversationHistory[0].id);
        } else {
            // 如果没有其他对话，清空界面
            currentConversationId = null;
            hasMessages = false;
            
            const chatContainer = document.getElementById('chatContainer');
            chatContainer.innerHTML = `
                <div class="ai-welcome" id="aiWelcome">
                    <div class="ai-welcome-icon">🤖</div>
                    <h2>您好！我是 AI Agent</h2>
                    <p>我可以帮您执行各种自动化任务，包括：</p>
                    <div style="text-align: left; margin: 20px auto; max-width: 380px; font-size: 14px;">
                        <p style="margin: 12px 0;">📱 <strong>养号任务</strong><br/>
                        <span style="color: #666; font-size: 13px;">自动浏览、点赞、评论、关注</span></p>
                        <p style="margin: 12px 0;">📹 <strong>发布视频</strong><br/>
                        <span style="color: #666; font-size: 13px;">在前两个窗口的ins号发今天的视频</span></p>
                    </div>
                    <p style="margin-top: 20px;">您可以直接输入指令，或使用下方的快捷脚本。</p>
                </div>
            `;
            chatContainer.classList.add('empty-state');
        }
    }
    
    // 更新历史列表
    updateConversationHistory();
}

// 切换对话
function switchConversation(conversationId) {
    if (conversationId === currentConversationId) {
        // 如果点击的是当前对话，仍然切换到聊天视图
        switchAIView('chatView');
        return;
    }
    
    const chatContainer = document.getElementById('chatContainer');
    const aiWelcome = document.getElementById('aiWelcome');
    
    // 加载历史对话
    const conv = conversationHistory.find(c => c.id === conversationId);
    if (conv) {
        currentConversationId = conversationId;
        chatContainer.innerHTML = conv.messages;
        chatContainer.classList.remove('empty-state');
        if (aiWelcome) aiWelcome.style.display = 'none';
        hasMessages = conv.messages ? true : false;
        
        // 恢复该对话的token统计
        currentConversationTokens = conv.tokens || 0;
        
        scrollToBottom();
        
        // 更新活动状态
        updateConversationHistory();
        
        // 切换到聊天视图
        switchAIView('chatView');
    }
}

// 更新对话token统计
function updateConversationTokens() {
    const conv = conversationHistory.find(c => c.id === currentConversationId);
    if (conv) {
        conv.tokens = currentConversationTokens;
    }
}

// ============= 任务配置 / 批量发布功能 =============

// 从脚本配置获取默认路径（发布视频脚本 demo2）
function getTaskConfigDefaults() {
    const publishScript = savedScripts.find(s => s.id === 'demo2' || s.command?.includes('发今天的视频'));
    const videoVar = publishScript?.variables?.find(v => v.name === 'videoFile');
    const captionVar = publishScript?.variables?.find(v => v.name === 'caption');
    return {
        videoPath: videoVar?.defaultValue || 'video.mp4',
        captionPath: captionVar?.defaultValue || '文案1.txt, 文案2.txt, 文案3.txt'
    };
}

// 打开任务配置面板
function openBatchPublishPanel() {
    const modal = document.getElementById('batchPublishModal');
    const defaults = getTaskConfigDefaults();
    
    // 填充默认值
    const videoInput = document.getElementById('taskConfigVideoPath');
    const captionInput = document.getElementById('taskConfigCaptionPath');
    if (videoInput) videoInput.value = videoInput.value || defaults.videoPath;
    if (captionInput) captionInput.value = captionInput.value || defaults.captionPath;
    
    // 定时任务字段默认隐藏
    const scheduleFields = document.getElementById('taskScheduleFields');
    const scheduleCheck = document.getElementById('taskConfigScheduled');
    if (scheduleFields) scheduleFields.style.display = scheduleCheck?.checked ? 'block' : 'none';
    
    // 默认日期为今天
    const dateInput = document.getElementById('taskConfigDate');
    if (dateInput && !dateInput.value) {
        dateInput.value = new Date().toISOString().slice(0, 10);
    }
    
    modal.classList.add('show');
}

// 关闭任务配置面板
function closeBatchPublishPanel() {
    const modal = document.getElementById('batchPublishModal');
    modal.classList.remove('show');
}

// 定时任务列表（用于存储待执行任务）
let scheduledTasks = [];

// 检查并执行到期的定时任务
function checkScheduledTasks() {
    const now = new Date();
    const toExecute = scheduledTasks.filter(task => new Date(task.runAt) <= now);
    const toKeep = scheduledTasks.filter(task => new Date(task.runAt) > now);
    
    toExecute.forEach(task => {
        executeScheduledBatchPublish(task);
        if (task.repeat === 'daily') {
            const next = new Date(task.runAt);
            next.setDate(next.getDate() + 1);
            toKeep.push({ ...task, runAt: next.toISOString() });
        } else if (task.repeat === 'weekly') {
            const next = new Date(task.runAt);
            next.setDate(next.getDate() + 7);
            toKeep.push({ ...task, runAt: next.toISOString() });
        }
    });
    
    scheduledTasks = toKeep;
}

// 初始化任务配置相关事件
document.addEventListener('DOMContentLoaded', function() {
    const scheduleCheck = document.getElementById('taskConfigScheduled');
    const scheduleFields = document.getElementById('taskScheduleFields');
    if (scheduleCheck && scheduleFields) {
        scheduleCheck.addEventListener('change', function() {
            scheduleFields.style.display = this.checked ? 'block' : 'none';
        });
    }
    // 每分钟检查定时任务
    setInterval(checkScheduledTasks, 60000);
});

// 创建新的浏览器窗口
function createBrowserWindow(windowId, windowName, accountNumber) {
    browserWindowCounter++;
    const windowKey = `browser_${browserWindowCounter}`;
    
    const container = document.getElementById('browserWindowsContainer');
    
    // 创建窗口元素
    const browserWindow = document.createElement('div');
    browserWindow.className = 'browser-window multi-window';
    browserWindow.id = windowKey;
    browserWindow.dataset.windowId = windowId;
    browserWindow.dataset.accountNumber = accountNumber;
    
    // 计算窗口位置（错开显示）
    const offsetX = (browserWindowCounter - 1) * 30;
    const offsetY = (browserWindowCounter - 1) * 30;
    browserWindow.style.left = `calc(50% + ${offsetX}px)`;
    browserWindow.style.top = `calc(50% + ${offsetY}px)`;
    
    browserWindow.innerHTML = `
        <div class="browser-header">
            <div class="browser-tabs">
                <div class="browser-tab active">
                    <span class="tab-icon">📷</span>
                    <span class="tab-title">InstaShare - ${windowName}</span>
                    <button class="tab-close">✕</button>
                </div>
            </div>
            <button class="browser-close" onclick="closeMultiBrowserWindow('${windowKey}')">✕</button>
        </div>
        <div class="browser-addressbar">
            <button class="nav-btn">←</button>
            <button class="nav-btn">→</button>
            <button class="nav-btn">🔄</button>
            <input type="text" value="https://instashare.social" class="address-input" readonly>
            <button class="nav-btn">⋮</button>
        </div>
        <iframe class="browser-frame-multi" data-account="${accountNumber}"></iframe>
        <div class="resize-handle resize-e"></div>
        <div class="resize-handle resize-s"></div>
        <div class="resize-handle resize-w"></div>
        <div class="resize-handle resize-n"></div>
        <div class="resize-handle resize-se"></div>
        <div class="resize-handle resize-sw"></div>
        <div class="resize-handle resize-ne"></div>
        <div class="resize-handle resize-nw"></div>
    `;
    
    container.appendChild(browserWindow);
    
    // 加载对应的社交媒体页面
    const iframe = browserWindow.querySelector('iframe');
    if (accountNumber === 1) {
        iframe.src = 'social.html';
    } else if (accountNumber === 2) {
        iframe.src = 'social2.html';
    } else {
        // 对于更多账号，可以循环使用现有页面
        iframe.src = accountNumber % 2 === 1 ? 'social.html' : 'social2.html';
    }
    
    // 延迟显示窗口
    setTimeout(() => {
        browserWindow.classList.add('show');
    }, 100);
    
    // 保存窗口引用
    openBrowserWindows[windowKey] = {
        element: browserWindow,
        iframe: iframe,
        windowId: windowId,
        windowName: windowName,
        accountNumber: accountNumber,
        publishStatus: 'pending'
    };
    
    // 初始化窗口拖动和缩放
    initBrowserWindowDragResize(browserWindow);
    
    return windowKey;
}

// 关闭多窗口浏览器窗口
function closeMultiBrowserWindow(windowKey) {
    const windowData = openBrowserWindows[windowKey];
    if (windowData) {
        // 停止iframe中的任务
        if (windowData.iframe && windowData.iframe.contentWindow) {
            windowData.iframe.contentWindow.postMessage({
                type: 'STOP_AUTO_TASK'
            }, '*');
        }
        
        // 移除窗口
        windowData.element.classList.remove('show');
        setTimeout(() => {
            windowData.element.remove();
            delete openBrowserWindows[windowKey];
        }, 300);
    }
}

// 关闭所有批量窗口
function closeAllMultiBrowserWindows() {
    Object.keys(openBrowserWindows).forEach(windowKey => {
        closeMultiBrowserWindow(windowKey);
    });
    openBrowserWindows = {};
}

// 获取任务配置表单数据
function getTaskConfigData() {
    const selectedWindows = Array.from(document.querySelectorAll('#windowSelectionList input[type="checkbox"]:checked')).map(cb => cb.value);
    return {
        name: document.getElementById('taskConfigName')?.value?.trim() || '批量发布视频',
        description: document.getElementById('taskConfigDesc')?.value?.trim() || '',
        videoPath: document.getElementById('taskConfigVideoPath')?.value?.trim() || getTaskConfigDefaults().videoPath,
        captionPath: document.getElementById('taskConfigCaptionPath')?.value?.trim() || getTaskConfigDefaults().captionPath,
        scheduled: document.getElementById('taskConfigScheduled')?.checked || false,
        scheduleDate: document.getElementById('taskConfigDate')?.value || '',
        scheduleTime: document.getElementById('taskConfigTime')?.value || '09:00',
        scheduleRepeat: document.getElementById('taskConfigRepeat')?.value || 'once',
        selectedWindows
    };
}

// 执行定时任务（内部调用）
function executeScheduledBatchPublish(taskConfig) {
    if (isTaskRunning) return;
    startBatchPublish(taskConfig);
}

// 开始批量发布（config 可选，定时任务时传入）
async function startBatchPublish(configOverride) {
    const config = configOverride || getTaskConfigData();
    
    if (config.selectedWindows.length === 0) {
        alert('请至少选择一个窗口');
        return;
    }
    
    if (config.selectedWindows.length > 4) {
        alert('最多同时支持4个窗口');
        return;
    }
    
    if (isTaskRunning) {
        alert('任务正在执行中，请稍候...');
        return;
    }
    
    // 若启用定时，则加入定时队列（仅从表单提交时）
    if (!configOverride && config.scheduled && config.scheduleDate && config.scheduleTime) {
        const runAt = new Date(`${config.scheduleDate}T${config.scheduleTime}`);
        if (runAt <= new Date()) {
            alert('定时执行时间必须晚于当前时间');
            return;
        }
        scheduledTasks.push({
            id: 'scheduled_' + Date.now(),
            ...config,
            runAt: runAt.toISOString(),
            repeat: config.scheduleRepeat
        });
        addMessage(`⏰ 已添加定时任务「${config.name}」，将于 ${runAt.toLocaleString('zh-CN')} 执行`);
        closeBatchPublishPanel();
        return;
    }
    
    // 关闭模态框（仅从表单提交时）
    if (!configOverride) closeBatchPublishPanel();
    
    // 确保AI Agent面板打开
    if (!isAIOpen) {
        toggleAI();
    }
    
    isTaskRunning = true;
    currentRunningTaskId = recordTaskStart('批量发布', config.name || '批量发布视频');
    
    // 步骤1: 确认指令
    const selectedWindows = config.selectedWindows || [];
    addMessage(`✅ 已接收批量发布任务！<br>📱 将同时在 ${selectedWindows.length} 个窗口执行发布任务：<br>${selectedWindows.map((w, i) => `${i + 1}. ${w}`).join('<br>')}`);
    
    await sleep(2000);
    
    // 步骤2: 打开所有选中的窗口
    addMessage('🔧 正在打开所有窗口...');
    
    const windowKeys = [];
    for (let i = 0; i < selectedWindows.length; i++) {
        const windowId = selectedWindows[i];
        const accountNumber = i + 1;
        const windowKey = createBrowserWindow(windowId, windowId, accountNumber);
        windowKeys.push(windowKey);
        await sleep(500); // 错开窗口打开时间
    }
    
    await sleep(2000);
    
    // 步骤3: 开始执行发布任务
    addMessage(`✅ 所有窗口已打开！<br>🚀 开始在 ${selectedWindows.length} 个窗口同时执行发布任务...`);
    
    await sleep(1500);
    
    // 步骤4: 通知所有窗口开始发布
    addMessage('📹 正在同时执行视频发布流程...<br>⏱️ 预计执行时间：3-4分钟');
    
    windowKeys.forEach((windowKey, index) => {
        const windowData = openBrowserWindows[windowKey];
        if (windowData && windowData.iframe && windowData.iframe.contentWindow) {
            // 解析视频/文案路径（逗号分隔，按账号索引取）
            const videoPaths = (config.videoPath || '').split(/[,，]/).map(s => s.trim()).filter(Boolean);
            const captionPaths = (config.captionPath || '').split(/[,，]/).map(s => s.trim()).filter(Boolean);
            const videoFile = videoPaths[index] || videoPaths[0] || 'video.mp4';
            const captionFile = captionPaths[index] || captionPaths[0] || '文案1.txt';
            // 等待iframe加载完成
            setTimeout(() => {
                windowData.iframe.contentWindow.postMessage({
                    type: 'START_PUBLISH_TASK',
                    batchMode: true,
                    accountNumber: windowData.accountNumber,
                    windowKey: windowKey,
                    videoPath: videoFile,
                    captionPath: captionFile
                }, '*');
            }, 2000 + index * 500);
        }
    });
}

// 监听批量发布的消息更新
let batchPublishStats = {
    totalWindows: 0,
    completedWindows: 0,
    publishedVideos: []
};

// 重置批量发布统计
function resetBatchPublishStats() {
    batchPublishStats = {
        totalWindows: 0,
        completedWindows: 0,
        publishedVideos: []
    };
}

// 点击模态框外部关闭
document.getElementById('batchPublishModal')?.addEventListener('click', function(e) {
    if (e.target === this) {
        closeBatchPublishPanel();
    }
});

// ============= 浏览器窗口拖动和缩放功能 =============

let activeDragWindow = null;
let activeResizeWindow = null;
let resizeDirection = null;
let browserDragStartX = 0;
let browserDragStartY = 0;
let browserWindowStartLeft = 0;
let browserWindowStartTop = 0;
let browserWindowStartWidth = 0;
let browserWindowStartHeight = 0;
let browserDragOffsetX = 0; // 点击位置相对窗口左上角的 X 偏移
let browserDragOffsetY = 0; // 点击位置相对窗口左上角的 Y 偏移

// 初始化浏览器窗口的拖动和缩放
const DRAG_THRESHOLD = 10; // 超过10像素才视为拖动，避免单击/缩放后意外移动
let browserDragPending = false;
let pendingDragWindow = null;
let justFinishedBrowserDrag = false; // 刚结束拖动，需阻止 click 穿透

function initBrowserWindowDragResize(browserWindow) {
    const header = browserWindow.querySelector('.browser-header');
    
    // 拖动功能：使用点击位置相对窗口的偏移，避免 transform 导致坐标计算错误
    header.addEventListener('mousedown', function(e) {
        // 忽略按钮点击
        if (e.target.closest('.browser-close') || e.target.closest('.tab-close')) {
            return;
        }
        // 忽略地址栏、导航按钮等可交互区域（地址栏是 header 的兄弟节点，但多窗口模式下结构可能不同）
        if (e.target.closest('.browser-addressbar') || e.target.closest('.nav-btn') || e.target.closest('.address-input')) {
            return;
        }
        
        e.preventDefault();
        const rect = browserWindow.getBoundingClientRect();
        // 记录点击位置相对窗口左上角的偏移（用于拖动时保持相对位置）
        browserDragStartX = e.clientX;
        browserDragStartY = e.clientY;
        browserWindowStartLeft = rect.left;
        browserWindowStartTop = rect.top;
        browserDragOffsetX = e.clientX - rect.left;
        browserDragOffsetY = e.clientY - rect.top;
        
        pendingDragWindow = browserWindow;
        browserDragPending = true;
    });
    
    // 缩放功能
    const resizeHandles = browserWindow.querySelectorAll('.resize-handle');
    resizeHandles.forEach(handle => {
        handle.addEventListener('mousedown', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            activeResizeWindow = browserWindow;
            
            // 确定缩放方向
            if (handle.classList.contains('resize-e')) resizeDirection = 'e';
            else if (handle.classList.contains('resize-s')) resizeDirection = 's';
            else if (handle.classList.contains('resize-w')) resizeDirection = 'w';
            else if (handle.classList.contains('resize-n')) resizeDirection = 'n';
            else if (handle.classList.contains('resize-se')) resizeDirection = 'se';
            else if (handle.classList.contains('resize-sw')) resizeDirection = 'sw';
            else if (handle.classList.contains('resize-ne')) resizeDirection = 'ne';
            else if (handle.classList.contains('resize-nw')) resizeDirection = 'nw';
            
            browserDragStartX = e.clientX;
            browserDragStartY = e.clientY;
            
            const rect = browserWindow.getBoundingClientRect();
            browserWindowStartLeft = rect.left;
            browserWindowStartTop = rect.top;
            browserWindowStartWidth = rect.width;
            browserWindowStartHeight = rect.height;
            
            browserWindow.style.transition = 'none';
            browserWindow.classList.add('resizing');
            document.body.style.userSelect = 'none';
        });
    });
}

// 全局鼠标移动事件
document.addEventListener('mousemove', function(e) {
    // 检查是否达到拖动阈值，避免单击时意外移动窗口
    if (browserDragPending && pendingDragWindow) {
        const deltaX = e.clientX - browserDragStartX;
        const deltaY = e.clientY - browserDragStartY;
        if (Math.abs(deltaX) > DRAG_THRESHOLD || Math.abs(deltaY) > DRAG_THRESHOLD) {
            activeDragWindow = pendingDragWindow;
            browserDragPending = false;
            pendingDragWindow = null;
            const rect = activeDragWindow.getBoundingClientRect();
            browserWindowStartWidth = rect.width;
            browserWindowStartHeight = rect.height;
            activeDragWindow.style.transition = 'none';
            activeDragWindow.classList.add('dragging');
            document.body.style.userSelect = 'none';
        }
    }
    
    // 处理拖动：使用点击偏移计算，保持点击处相对光标位置不变，避免窗口突然跳跃
    if (activeDragWindow) {
        // transform: translate(-50%, -50%) 时 left/top 表示中心点
        // 中心 = (clientX - 点击处距左上角X + width/2, clientY - 点击处距左上角Y + height/2)
        const centerX = e.clientX - browserDragOffsetX + browserWindowStartWidth / 2;
        const centerY = e.clientY - browserDragOffsetY + browserWindowStartHeight / 2;
        
        activeDragWindow.style.left = centerX + 'px';
        activeDragWindow.style.top = centerY + 'px';
        activeDragWindow.style.transform = 'translate(-50%, -50%) scale(1)'; // 确保居中 transform 不被覆盖
    }
    
    // 处理缩放
    if (activeResizeWindow && resizeDirection) {
        const deltaX = e.clientX - browserDragStartX;
        const deltaY = e.clientY - browserDragStartY;
        
        let newWidth = browserWindowStartWidth;
        let newHeight = browserWindowStartHeight;
        let newLeft = browserWindowStartLeft;
        let newTop = browserWindowStartTop;
        
        // 根据方向调整大小和位置
        if (resizeDirection.includes('e')) {
            newWidth = Math.max(400, browserWindowStartWidth + deltaX);
        }
        if (resizeDirection.includes('w')) {
            newWidth = Math.max(400, browserWindowStartWidth - deltaX);
            newLeft = browserWindowStartLeft + deltaX;
            if (newWidth === 400) {
                newLeft = browserWindowStartLeft + browserWindowStartWidth - 400;
            }
        }
        if (resizeDirection.includes('s')) {
            newHeight = Math.max(300, browserWindowStartHeight + deltaY);
        }
        if (resizeDirection.includes('n')) {
            newHeight = Math.max(300, browserWindowStartHeight - deltaY);
            newTop = browserWindowStartTop + deltaY;
            if (newHeight === 300) {
                newTop = browserWindowStartTop + browserWindowStartHeight - 300;
            }
        }
        
        activeResizeWindow.style.width = newWidth + 'px';
        activeResizeWindow.style.height = newHeight + 'px';
        activeResizeWindow.style.left = newLeft + 'px';
        activeResizeWindow.style.top = newTop + 'px';
        activeResizeWindow.style.transform = 'none';
    }
});

// 全局鼠标释放事件
document.addEventListener('mouseup', function() {
    if (activeDragWindow) {
        justFinishedBrowserDrag = true;
        activeDragWindow.style.transition = '';
        activeDragWindow.classList.remove('dragging');
        document.body.style.userSelect = '';
        activeDragWindow = null;
    }
    browserDragPending = false;
    pendingDragWindow = null;
    
    if (activeResizeWindow) {
        justFinishedBrowserDrag = true; // 缩放结束后也需阻止 click 穿透
        activeResizeWindow.style.transition = '';
        activeResizeWindow.classList.remove('resizing');
        document.body.style.userSelect = '';
        activeResizeWindow = null;
        resizeDirection = null;
    }
});

// 防止拖动/缩放结束后 click 穿透到下方按钮（如"打开"）导致意外新建窗口
document.addEventListener('click', function(e) {
    if (justFinishedBrowserDrag) {
        e.preventDefault();
        e.stopPropagation();
        justFinishedBrowserDrag = false;
    }
}, true); // 使用捕获阶段，优先于目标元素的 click

// 兜底：100ms 后重置标志，防止异常情况下一直阻止点击
document.addEventListener('mouseup', function() {
    setTimeout(() => { justFinishedBrowserDrag = false; }, 100);
});

// 初始化主浏览器窗口的拖动和缩放
window.addEventListener('load', function() {
    const mainBrowserWindow = document.getElementById('browserWindow');
    if (mainBrowserWindow) {
        initBrowserWindowDragResize(mainBrowserWindow);
    }
    
    // 点击模态框外部关闭
    const importModal = document.getElementById('importScriptModal');
    if (importModal) {
        importModal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeImportScriptModal();
            }
        });
    }
});
