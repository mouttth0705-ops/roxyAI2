// 数字员工状态管理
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

// 多浏览器窗口管理
let openBrowserWindows = {}; // 存储所有打开的浏览器窗口
let browserWindowCounter = 0; // 浏览器窗口计数器

// 脚本存储
let savedScripts = [
    {
        id: 'demo1',
        name: '养号任务',
        description: '打开窗口1并执行自动化养号操作',
        command: '打开窗口1，并开始今天的养号任务',
        createdAt: new Date().toISOString(),
        isShared: false
    },
    {
        id: 'demo2',
        name: '发布视频',
        description: '在前两个窗口的ins号发今天的视频',
        command: '在前两个窗口的ins号发今天的视频',
        createdAt: new Date().toISOString(),
        isShared: false
    },
    {
        id: 'demo3',
        name: '批量发布视频',
        description: '同时打开多个窗口并批量发布视频',
        command: 'batch_publish',
        createdAt: new Date().toISOString(),
        isShared: false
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
    setTimeout(() => {
        toggleAI();
    }, 500);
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

// 切换数字员工显示/隐藏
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
function processUserMessage(message) {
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
        // 其他指令的回复
        addMessage('收到您的指令。目前支持以下任务：<br><br>1. "打开窗口1，并开始今天的养号任务"<br>2. "在前两个窗口的ins号发今天的视频"<br><br>请尝试输入这些指令来查看演示效果！');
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
            const videos = event.data.videos;
            let videoList = '';
            videos.forEach((v, i) => {
                videoList += `${i + 1}. ${v.filename} (${v.account})<br>`;
            });
            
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
function confirmSaveScript() {
    const name = document.getElementById('scriptName').value.trim();
    const description = document.getElementById('scriptDesc').value.trim();
    
    if (!name) {
        alert('请输入脚本名称');
        return;
    }
    
    if (!currentScript) {
        alert('没有可保存的脚本');
        return;
    }
    
    // 保存脚本
    const newScript = {
        id: 'script_' + Date.now(),
        name: name,
        description: description,
        command: currentScript.command,
        createdAt: new Date().toISOString(),
        isShared: false
    };
    
    savedScripts.unshift(newScript);
    
    // 更新UI
    renderSavedScripts();
    closeSaveScriptModal();
    
    // 显示成功消息
    addMessage('✅ 脚本已保存！您可以在输入框上方或脚本库中找到它。');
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
    const library = document.getElementById('scriptLibrary');
    library.classList.add('show');
    
    // 默认显示我的脚本
    switchScriptTab('saved');
}

// 隐藏脚本库
function hideScriptLibrary() {
    const library = document.getElementById('scriptLibrary');
    library.classList.remove('show');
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
        
        const badge = script.isShared && !script.isAccepted ? 
            `<span class="script-item-badge">新分享</span>` : '';
        
        const sharedInfo = script.isShared ? 
            `<div>来自：${script.sharedBy}</div>` : 
            `<div>创建时间：${new Date(script.createdAt).toLocaleString('zh-CN')}</div>`;
        
        const actionButton = script.isShared && !script.isAccepted ?
            `<button class="script-item-btn" onclick="acceptSharedScript('${script.id}')" title="接受">✓</button>
             <button class="script-item-btn" onclick="rejectSharedScript('${script.id}')" title="拒绝">✗</button>` :
            `<button class="script-item-btn" onclick="deleteScript('${script.id}', ${isShared})" title="删除">🗑️</button>`;
        
        item.innerHTML = `
            <div class="script-item-header">
                <div class="script-item-title">
                    ${script.isShared ? '🔗' : '📄'} ${script.name}
                    ${badge}
                </div>
                <div class="script-item-actions">
                    ${actionButton}
                </div>
            </div>
            <div class="script-item-desc">${script.description || '无描述'}</div>
            <div class="script-item-meta">
                ${sharedInfo}
            </div>
        `;
        
        // 点击项目执行脚本（除了按钮区域）
        item.addEventListener('click', (e) => {
            if (!e.target.closest('.script-item-actions')) {
                hideScriptLibrary();
                setTimeout(() => {
                    executeScript(script.id, isShared);
                }, 300);
            }
        });
        
        listDiv.appendChild(item);
    });
    
    content.innerHTML = '';
    content.appendChild(listDiv);
    
    // 更新通知徽章
    updateNotificationBadge();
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

// 窗口拖拽功能
const windowControls = document.querySelector('.window-controls');
if (windowControls) {
    windowControls.addEventListener('mousedown', function(e) {
        if (e.target.closest('.window-btn')) return;
        if (isMaximized) return;
        
        isDragging = true;
        const container = document.getElementById('mainWindow');
        const rect = container.getBoundingClientRect();
        
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        windowStartX = rect.left + rect.width / 2;
        windowStartY = rect.top + rect.height / 2;
        
        container.style.transition = 'none';
        document.body.style.userSelect = 'none';
    });
}

document.addEventListener('mousemove', function(e) {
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

// ============= 批量发布视频功能 =============

// 打开批量发布面板
function openBatchPublishPanel() {
    const modal = document.getElementById('batchPublishModal');
    modal.classList.add('show');
}

// 关闭批量发布面板
function closeBatchPublishPanel() {
    const modal = document.getElementById('batchPublishModal');
    modal.classList.remove('show');
}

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

// 开始批量发布
async function startBatchPublish() {
    // 获取选中的窗口
    const checkboxes = document.querySelectorAll('#windowSelectionList input[type="checkbox"]:checked');
    
    if (checkboxes.length === 0) {
        alert('请至少选择一个窗口');
        return;
    }
    
    if (checkboxes.length > 4) {
        alert('最多同时支持4个窗口');
        return;
    }
    
    if (isTaskRunning) {
        alert('任务正在执行中，请稍候...');
        return;
    }
    
    // 关闭模态框
    closeBatchPublishPanel();
    
    // 确保数字员工面板打开
    if (!isAIOpen) {
        toggleAI();
    }
    
    isTaskRunning = true;
    
    // 步骤1: 确认指令
    const selectedWindows = Array.from(checkboxes).map(cb => cb.value);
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
            // 等待iframe加载完成
            setTimeout(() => {
                windowData.iframe.contentWindow.postMessage({
                    type: 'START_PUBLISH_TASK',
                    batchMode: true,
                    accountNumber: windowData.accountNumber,
                    windowKey: windowKey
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

// 初始化浏览器窗口的拖动和缩放
function initBrowserWindowDragResize(browserWindow) {
    const header = browserWindow.querySelector('.browser-header');
    
    // 拖动功能
    header.addEventListener('mousedown', function(e) {
        // 忽略按钮点击
        if (e.target.closest('.browser-close') || e.target.closest('.tab-close')) {
            return;
        }
        
        e.preventDefault();
        activeDragWindow = browserWindow;
        
        browserDragStartX = e.clientX;
        browserDragStartY = e.clientY;
        
        const rect = browserWindow.getBoundingClientRect();
        browserWindowStartLeft = rect.left + rect.width / 2;
        browserWindowStartTop = rect.top + rect.height / 2;
        
        browserWindow.style.transition = 'none';
        browserWindow.classList.add('dragging');
        document.body.style.userSelect = 'none';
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
    // 处理拖动
    if (activeDragWindow) {
        const deltaX = e.clientX - browserDragStartX;
        const deltaY = e.clientY - browserDragStartY;
        
        const newLeft = browserWindowStartLeft + deltaX;
        const newTop = browserWindowStartTop + deltaY;
        
        activeDragWindow.style.left = newLeft + 'px';
        activeDragWindow.style.top = newTop + 'px';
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
        activeDragWindow.style.transition = '';
        activeDragWindow.classList.remove('dragging');
        document.body.style.userSelect = '';
        activeDragWindow = null;
    }
    
    if (activeResizeWindow) {
        activeResizeWindow.style.transition = '';
        activeResizeWindow.classList.remove('resizing');
        document.body.style.userSelect = '';
        activeResizeWindow = null;
        resizeDirection = null;
    }
});

// 初始化主浏览器窗口的拖动和缩放
window.addEventListener('load', function() {
    const mainBrowserWindow = document.getElementById('browserWindow');
    if (mainBrowserWindow) {
        initBrowserWindowDragResize(mainBrowserWindow);
    }
});
