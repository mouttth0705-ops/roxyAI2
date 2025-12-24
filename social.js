// 帖子数据
const postsData = [
    {
        id: 1,
        username: 'travel_lover',
        avatar: '🌍',
        location: '巴黎, 法国',
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800',
        likes: 1234,
        caption: '埃菲尔铁塔的日落真是太美了！',
        comments: 56,
        time: '2小时前'
    },
    {
        id: 2,
        username: 'food_explorer',
        avatar: '🍜',
        location: '东京, 日本',
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800',
        likes: 892,
        caption: '今天尝试了最正宗的日式拉面，太好吃了！',
        comments: 34,
        time: '4小时前'
    },
    {
        id: 3,
        username: 'nature_pics',
        avatar: '🌲',
        location: '黄石国家公园',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        likes: 2156,
        caption: '大自然的鬼斧神工 #旅行 #风景',
        comments: 89,
        time: '6小时前'
    },
    {
        id: 4,
        username: 'fitness_guru',
        avatar: '💪',
        location: '健身房',
        image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800',
        likes: 567,
        caption: '坚持就是胜利！今天又是充实的一天 #健身 #健康生活',
        comments: 23,
        time: '8小时前'
    },
    {
        id: 5,
        username: 'coffee_addict',
        avatar: '☕',
        location: '本地咖啡馆',
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800',
        likes: 432,
        caption: '完美的一杯拿铁艺术 ☕️',
        comments: 18,
        time: '10小时前'
    },
    {
        id: 6,
        username: 'pet_lover',
        avatar: '🐕',
        location: '公园',
        image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800',
        likes: 1876,
        caption: '我家的小可爱今天特别开心！#宠物 #狗狗',
        comments: 67,
        time: '12小时前'
    },
    {
        id: 7,
        username: 'art_studio',
        avatar: '🎨',
        location: '工作室',
        image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800',
        likes: 923,
        caption: '新作品完成！花了整整一周时间 #艺术 #创作',
        comments: 41,
        time: '1天前'
    },
    {
        id: 8,
        username: 'ocean_vibes',
        avatar: '🌊',
        location: '马尔代夫',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
        likes: 3421,
        caption: '蓝色的梦境 🌊 #海滩 #度假',
        comments: 102,
        time: '1天前'
    }
];

// 推荐用户数据
const suggestionsData = [
    { username: 'travel_lover', avatar: '🌍', subtitle: '关注者关注了Ta' },
    { username: 'food_explorer', avatar: '🍜', subtitle: '推荐给你' },
    { username: 'nature_pics', avatar: '🌲', subtitle: '热门博主' },
    { username: 'fitness_guru', avatar: '💪', subtitle: '推荐给你' },
    { username: 'coffee_addict', avatar: '☕', subtitle: '可能认识' }
];

// 评论模板
const commentTemplates = [
    '太棒了！👍',
    '好美啊！😍',
    '喜欢这个！❤️',
    '太酷了！🔥',
    '继续加油！💪',
    '很赞！✨',
    '爱了爱了！💕',
    '真不错！👏',
    '太有才了！🎨',
    '好想去！✈️'
];

// 全局状态
let autoTaskRunning = false;
let taskStats = {
    postsViewed: 0,
    likes: 0,
    comments: 0,
    follows: 0
};
let currentViewMode = 'feed'; // 'feed' 或 'profile'
let currentProfile = null;

// 发布任务状态
let publishTaskRunning = false;
let currentVideoFile = null;
let publishedVideos = [];
let currentAccount = 'my_account';
let selectedFileForUpload = null;

// 初始化页面
function init() {
    renderPosts();
    renderSuggestions();
}

// 渲染帖子列表
function renderPosts() {
    const postList = document.getElementById('postList');
    postList.innerHTML = '';
    
    postsData.forEach((post, index) => {
        const postElement = createPostElement(post, index);
        postList.appendChild(postElement);
    });
}

// 创建帖子元素
function createPostElement(post, index) {
    const postDiv = document.createElement('div');
    postDiv.className = 'post';
    postDiv.style.animationDelay = `${index * 0.1}s`;
    postDiv.dataset.postId = post.id;
    
    postDiv.innerHTML = `
        <div class="post-header">
            <div class="post-user" onclick="viewProfile('${post.username}', '${post.avatar}')">
                <div class="user-avatar">${post.avatar}</div>
                <div class="user-info">
                    <div class="username">${post.username}</div>
                    <div class="location">${post.location}</div>
                </div>
            </div>
            <button class="action-btn">⋯</button>
        </div>
        <img src="${post.image}" alt="Post" class="post-image" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'800\\' height=\\'800\\' viewBox=\\'0 0 800 800\\'%3E%3Crect fill=\\'%23f0f0f0\\' width=\\'800\\' height=\\'800\\'/%3E%3Ctext x=\\'50%25\\' y=\\'50%25\\' dominant-baseline=\\'middle\\' text-anchor=\\'middle\\' font-family=\\'monospace\\' font-size=\\'48px\\' fill=\\'%23999\\'%3E${post.avatar} ${post.username}%3C/text%3E%3C/svg%3E'">
        <div class="post-actions">
            <button class="action-btn like-btn" onclick="likePost(${post.id})">❤️</button>
            <button class="action-btn" onclick="focusComment(${post.id})">💬</button>
            <button class="action-btn">📤</button>
        </div>
        <div class="post-likes">${post.likes.toLocaleString()} 次赞</div>
        <div class="post-caption">
            <span class="caption-username">${post.username}</span>
            ${post.caption}
        </div>
        <div class="post-comments">查看全部 ${post.comments} 条评论</div>
        <div class="post-time">${post.time}</div>
        <div class="comment-input-area">
            <input type="text" class="comment-input" placeholder="添加评论..." 
                   onkeyup="togglePostButton(${post.id})" 
                   onkeypress="if(event.key==='Enter') postComment(${post.id})">
            <button class="post-comment-btn" onclick="postComment(${post.id})">发布</button>
        </div>
    `;
    
    return postDiv;
}

// 渲染推荐用户
function renderSuggestions() {
    const suggestionsDiv = document.getElementById('suggestions');
    suggestionsDiv.innerHTML = '';
    
    suggestionsData.forEach(suggestion => {
        const suggestionElement = document.createElement('div');
        suggestionElement.className = 'suggestion-item';
        suggestionElement.innerHTML = `
            <div class="user-avatar" style="cursor: pointer;" onclick="viewProfile('${suggestion.username}', '${suggestion.avatar}')">${suggestion.avatar}</div>
            <div class="suggestion-info">
                <div class="suggestion-username" style="cursor: pointer;" onclick="viewProfile('${suggestion.username}', '${suggestion.avatar}')">${suggestion.username}</div>
                <div class="suggestion-subtitle">${suggestion.subtitle}</div>
            </div>
            <button class="follow-btn" onclick="followUser(this, '${suggestion.username}')">关注</button>
        `;
        suggestionsDiv.appendChild(suggestionElement);
    });
}

// 点赞帖子
function likePost(postId) {
    const postElement = document.querySelector(`[data-post-id="${postId}"]`);
    const likeBtn = postElement.querySelector('.like-btn');
    const likesDiv = postElement.querySelector('.post-likes');
    
    if (!likeBtn.classList.contains('liked')) {
        likeBtn.classList.add('liked');
        const post = postsData.find(p => p.id === postId);
        if (post) {
            post.likes++;
            likesDiv.textContent = `${post.likes.toLocaleString()} 次赞`;
        }
    }
}

// 关注用户
function followUser(button, username) {
    if (!button.classList.contains('followed')) {
        button.textContent = '已关注';
        button.classList.add('followed');
    } else {
        button.textContent = '关注';
        button.classList.remove('followed');
    }
}

// 关注个人主页
function followProfile() {
    const btn = document.getElementById('profileFollowBtn');
    if (!btn.classList.contains('followed')) {
        btn.textContent = '已关注';
        btn.classList.add('followed');
    } else {
        btn.textContent = '关注';
        btn.classList.remove('followed');
    }
}

// 切换评论发布按钮显示
function togglePostButton(postId) {
    const postElement = document.querySelector(`[data-post-id="${postId}"]`);
    const input = postElement.querySelector('.comment-input');
    const button = postElement.querySelector('.post-comment-btn');
    
    if (input.value.trim()) {
        button.classList.add('show');
    } else {
        button.classList.remove('show');
    }
}

// 聚焦评论输入框
function focusComment(postId) {
    const postElement = document.querySelector(`[data-post-id="${postId}"]`);
    const input = postElement.querySelector('.comment-input');
    input.focus();
}

// 发布评论
function postComment(postId) {
    const postElement = document.querySelector(`[data-post-id="${postId}"]`);
    const input = postElement.querySelector('.comment-input');
    const commentText = input.value.trim();
    
    if (commentText) {
        const post = postsData.find(p => p.id === postId);
        if (post) {
            post.comments++;
            const commentsDiv = postElement.querySelector('.post-comments');
            commentsDiv.textContent = `查看全部 ${post.comments} 条评论`;
        }
        input.value = '';
        togglePostButton(postId);
        
        // 显示评论成功提示
        showAutoActionIndicator('评论已发布！');
    }
}

// 查看用户主页
function viewProfile(username, avatar) {
    currentViewMode = 'profile';
    currentProfile = { username, avatar };
    
    const userProfile = document.getElementById('userProfile');
    const postList = document.getElementById('postList');
    const backToFeed = document.getElementById('backToFeed');
    
    // 更新主页信息
    document.getElementById('profileAvatar').textContent = avatar;
    document.getElementById('profileUsername').textContent = username;
    
    // 显示主页，隐藏帖子列表
    userProfile.classList.add('show');
    postList.style.display = 'none';
    backToFeed.classList.add('show');
    
    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 返回首页
function backToFeed() {
    currentViewMode = 'feed';
    currentProfile = null;
    
    const userProfile = document.getElementById('userProfile');
    const postList = document.getElementById('postList');
    const backToFeed = document.getElementById('backToFeed');
    
    userProfile.classList.remove('show');
    postList.style.display = 'block';
    backToFeed.classList.remove('show');
    
    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 显示自动操作指示器
function showAutoActionIndicator(text) {
    const indicator = document.getElementById('autoActionIndicator');
    indicator.textContent = text;
    indicator.classList.add('show');
    
    setTimeout(() => {
        indicator.classList.remove('show');
    }, 2000);
}

// 随机延迟
function randomDelay(min, max) {
    const delay = Math.random() * (max - min) + min;
    return new Promise(resolve => setTimeout(resolve, delay));
}

// 滚动到帖子
async function scrollToPost(postId) {
    const postElement = document.querySelector(`[data-post-id="${postId}"]`);
    if (postElement) {
        postElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        await randomDelay(800, 1500);
    }
}

// 自动化任务：浏览帖子并互动
async function autoTaskBrowsePosts() {
    const postsToView = [1, 2, 3, 4, 5, 6];
    
    for (const postId of postsToView) {
        if (!autoTaskRunning) break;
        
        // 滚动到帖子
        await scrollToPost(postId);
        taskStats.postsViewed++;
        
        // 随机决定是否点赞（70%概率）
        if (Math.random() > 0.3) {
            await randomDelay(1000, 2000);
            const postElement = document.querySelector(`[data-post-id="${postId}"]`);
            const likeBtn = postElement?.querySelector('.like-btn');
            if (likeBtn && !likeBtn.classList.contains('liked')) {
                likeBtn.click();
                taskStats.likes++;
                showAutoActionIndicator('👍 已点赞');
            }
        }
        
        // 随机决定是否评论（30%概率）
        if (Math.random() > 0.7) {
            await randomDelay(1500, 2500);
            const postElement = document.querySelector(`[data-post-id="${postId}"]`);
            const commentInput = postElement?.querySelector('.comment-input');
            if (commentInput) {
                const randomComment = commentTemplates[Math.floor(Math.random() * commentTemplates.length)];
                commentInput.value = randomComment;
                togglePostButton(postId);
                await randomDelay(500, 1000);
                postComment(postId);
                taskStats.comments++;
                showAutoActionIndicator('💬 已评论');
            }
        }
        
        // 随机浏览时间
        await randomDelay(2000, 4000);
        
        // 发送进度更新
        sendTaskUpdate(`📱 已浏览 ${taskStats.postsViewed} 个帖子，点赞 ${taskStats.likes} 次，评论 ${taskStats.comments} 条`);
    }
}

// 自动化任务：关注用户
async function autoTaskFollowUsers() {
    const usersToFollow = ['travel_lover', 'food_explorer', 'nature_pics'];
    
    for (const username of usersToFollow) {
        if (!autoTaskRunning) break;
        
        // 随机延迟
        await randomDelay(2000, 3000);
        
        // 查看用户主页
        const suggestion = suggestionsData.find(s => s.username === username);
        if (suggestion) {
            viewProfile(suggestion.username, suggestion.avatar);
            showAutoActionIndicator(`👀 正在查看 ${username} 的主页`);
            
            await randomDelay(2000, 3000);
            
            // 关注用户
            const followBtn = document.getElementById('profileFollowBtn');
            if (followBtn && !followBtn.classList.contains('followed')) {
                followBtn.click();
                taskStats.follows++;
                showAutoActionIndicator(`✅ 已关注 ${username}`);
            }
            
            await randomDelay(2000, 3000);
            
            // 返回首页
            backToFeed();
            await randomDelay(1000, 2000);
        }
        
        // 发送进度更新
        sendTaskUpdate(`👥 已关注 ${taskStats.follows} 位博主`);
    }
}

// 发送任务更新到父窗口
function sendTaskUpdate(message) {
    if (window.parent) {
        window.parent.postMessage({
            type: 'TASK_UPDATE',
            message: message
        }, '*');
    }
}

// 发送任务完成通知到父窗口
function sendTaskComplete() {
    if (window.parent) {
        window.parent.postMessage({
            type: 'TASK_COMPLETE',
            stats: taskStats
        }, '*');
    }
}

// 主自动化任务流程
async function runAutoTask() {
    if (autoTaskRunning) return;
    
    autoTaskRunning = true;
    taskStats = { postsViewed: 0, likes: 0, comments: 0, follows: 0 };
    
    try {
        // 显示任务开始提示
        showAutoActionIndicator('🚀 开始养号任务');
        await randomDelay(1500, 2000);
        
        // 第一阶段：浏览帖子并互动
        sendTaskUpdate('📱 第一阶段：浏览帖子并互动中...');
        await autoTaskBrowsePosts();
        
        if (!autoTaskRunning) return;
        
        // 第二阶段：关注用户
        sendTaskUpdate('👥 第二阶段：开始关注博主...');
        await autoTaskFollowUsers();
        
        if (!autoTaskRunning) return;
        
        // 任务完成
        await randomDelay(1000, 2000);
        showAutoActionIndicator('✅ 任务完成！');
        sendTaskComplete();
        
    } catch (error) {
        console.error('任务执行出错：', error);
        showAutoActionIndicator('❌ 任务执行出错');
    } finally {
        autoTaskRunning = false;
    }
}

// 停止自动化任务
function stopAutoTask() {
    autoTaskRunning = false;
    showAutoActionIndicator('⏸️ 任务已停止');
}

// 监听来自父窗口的消息
window.addEventListener('message', function(event) {
    if (event.data.type === 'START_AUTO_TASK') {
        runAutoTask();
    } else if (event.data.type === 'STOP_AUTO_TASK') {
        stopAutoTask();
    } else if (event.data.type === 'START_PUBLISH_TASK') {
        runPublishTask();
    }
});

// 页面加载完成后初始化
window.addEventListener('load', init);

// ==================== 发布任务功能 ====================

// 显示发布页面
function showPublishPage() {
    currentViewMode = 'publish';
    document.getElementById('postList').style.display = 'none';
    document.getElementById('userProfile').classList.remove('show');
    document.getElementById('backToFeed').classList.remove('show');
    document.getElementById('publishPage').classList.add('show');
    
    // 重置发布表单
    resetPublishForm();
}

// 返回首页
function showFeed() {
    currentViewMode = 'feed';
    document.getElementById('publishPage').classList.remove('show');
    document.getElementById('postList').style.display = 'block';
    backToFeed();
}

// 重置发布表单
function resetPublishForm() {
    document.getElementById('uploadArea').style.display = 'block';
    document.getElementById('videoPreview').classList.remove('show');
    document.getElementById('publishingProgress').classList.remove('show');
    document.getElementById('captionInput').value = '';
    document.getElementById('tagsInput').value = '';
    document.getElementById('locationInput').value = '';
    document.getElementById('charCount').textContent = '0/2200';
    currentVideoFile = null;
}

// 选择视频文件
function selectVideo() {
    document.getElementById('videoInput').click();
}

// 处理视频选择
function handleVideoSelect(event) {
    const file = event.target.files[0];
    if (file) {
        currentVideoFile = {
            name: file.name,
            size: file.size,
            type: file.type
        };
        
        // 显示视频预览
        document.getElementById('uploadArea').style.display = 'none';
        document.getElementById('videoPreview').classList.add('show');
        document.getElementById('videoFilename').textContent = file.name;
        
        showAutoActionIndicator('✅ 视频已选择: ' + file.name);
    }
}

// 显示文件选择对话框
function showFileDialog() {
    document.getElementById('fileDialogOverlay').classList.add('show');
}

// 关闭文件选择对话框
function closeFileDialog() {
    document.getElementById('fileDialogOverlay').classList.remove('show');
    selectedFileForUpload = null;
    document.getElementById('selectedFileName').textContent = '未选择文件';
    document.getElementById('confirmFileBtn').disabled = true;
    
    // 清除选中状态
    document.querySelectorAll('.file-item').forEach(item => {
        item.classList.remove('selected');
    });
}

// 选择文件项
function selectFileItem(element, filename) {
    // 清除其他选中状态
    document.querySelectorAll('.file-item').forEach(item => {
        item.classList.remove('selected');
    });
    
    // 选中当前项
    element.classList.add('selected');
    selectedFileForUpload = filename;
    document.getElementById('selectedFileName').textContent = filename;
    document.getElementById('confirmFileBtn').disabled = false;
}

// 确认文件选择
function confirmFileSelection() {
    if (selectedFileForUpload) {
        currentVideoFile = {
            name: selectedFileForUpload,
            size: Math.random() * 50000000 + 10000000,
            type: 'video/mp4'
        };
        
        // 显示视频预览
        document.getElementById('uploadArea').style.display = 'none';
        document.getElementById('videoPreview').classList.add('show');
        document.getElementById('videoFilename').textContent = selectedFileForUpload;
        
        closeFileDialog();
        showAutoActionIndicator('✅ 视频已选择: ' + selectedFileForUpload);
    }
}

// 自动选择视频（用于自动化任务）
async function autoSelectVideo(filename) {
    // 显示文件选择对话框
    showFileDialog();
    showAutoActionIndicator('📂 打开文件选择对话框...');
    await randomDelay(1000, 1500);
    
    // 模拟鼠标移动和选择
    const fileItems = document.querySelectorAll('.file-item');
    for (let item of fileItems) {
        if (item.textContent.includes(filename)) {
            showAutoActionIndicator('🖱️ 选择文件: ' + filename);
            await randomDelay(800, 1200);
            selectFileItem(item, filename);
            await randomDelay(500, 800);
            break;
        }
    }
    
    // 确认选择
    showAutoActionIndicator('✅ 确认选择并上传...');
    await randomDelay(800, 1200);
    confirmFileSelection();
    await randomDelay(500, 800);
}

// 模拟打字效果
async function typeText(element, text, speed = 80) {
    element.value = '';
    for (let i = 0; i < text.length; i++) {
        element.value += text[i];
        updateCharCount();
        await randomDelay(speed - 30, speed + 30); // 模拟真人打字的速度变化
    }
}

// 从文件加载文案
async function loadCaptionFromFile() {
    // 模拟从文案1.txt读取内容
    const captions = [
        '今天的vlog来啦！记录生活的美好瞬间 ✨ #生活 #vlog #日常',
        '分享一下最近的心情，希望大家也能开心每一天 💖 #心情 #分享',
        '旅行途中的美景，太治愈了！🌄 #旅行 #风景 #治愈',
        '美食探店！这家店真的太好吃了 🍜 #美食 #探店 #推荐',
        '健身打卡第30天，坚持就是胜利！💪 #健身 #运动 #坚持'
    ];
    
    const randomCaption = captions[Math.floor(Math.random() * captions.length)];
    const captionInput = document.getElementById('captionInput');
    
    showAutoActionIndicator('📄 正在导入文案...');
    await typeText(captionInput, randomCaption, 80);
    showAutoActionIndicator('✅ 文案导入完成');
}

// 更新字符计数
function updateCharCount() {
    const caption = document.getElementById('captionInput').value;
    document.getElementById('charCount').textContent = caption.length + '/2200';
}

// 添加标签
function addTag(tag) {
    const tagsInput = document.getElementById('tagsInput');
    const currentTags = tagsInput.value;
    if (currentTags) {
        tagsInput.value = currentTags + ' #' + tag;
    } else {
        tagsInput.value = '#' + tag;
    }
}

// 取消发布
function cancelPublish() {
    showFeed();
}

// 发布视频
async function publishVideo() {
    if (!currentVideoFile) {
        alert('请先选择视频文件');
        return;
    }
    
    // 隐藏表单，显示进度
    document.getElementById('videoPreview').classList.remove('show');
    document.getElementById('publishingProgress').classList.add('show');
    
    // 模拟上传进度
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    for (let i = 0; i <= 100; i += 5) {
        progressFill.style.width = i + '%';
        
        if (i < 60) {
            progressText.textContent = '上传中 ' + i + '%';
        } else if (i < 90) {
            progressText.textContent = '处理中 ' + i + '%';
        } else {
            progressText.textContent = '发布中 ' + i + '%';
        }
        
        await randomDelay(100, 200);
    }
    
    // 发布成功
    await randomDelay(500, 1000);
    
    // 记录已发布的视频
    publishedVideos.push({
        filename: currentVideoFile.name,
        account: currentAccount,
        timestamp: new Date().toISOString()
    });
    
    // 模拟删除本地文件
    showAutoActionIndicator('🗑️ 已删除本地视频: ' + currentVideoFile.name);
    await randomDelay(1000, 1500);
    
    // 返回首页
    showFeed();
    showAutoActionIndicator('✅ 视频发布成功！');
    
    // 通知父窗口
    if (window.parent) {
        window.parent.postMessage({
            type: 'VIDEO_PUBLISHED',
            video: currentVideoFile.name,
            account: currentAccount
        }, '*');
    }
}

// 切换账号
async function switchAccount(accountName) {
    currentAccount = accountName;
    
    const indicator = document.getElementById('accountSwitchIndicator');
    document.getElementById('switchAccountName').textContent = accountName;
    indicator.classList.add('show');
    
    await randomDelay(2000, 2500);
    
    indicator.classList.remove('show');
}

// 检查是否是第二个账号窗口
function isSecondAccount() {
    // 检查是否是social2.html
    return window.location.pathname.includes('social2.html');
}

// 自动化发布任务 - 单个账号版本
async function runPublishTask() {
    if (publishTaskRunning) return;
    
    publishTaskRunning = true;
    
    const isAccount2 = isSecondAccount();
    const videoFile = isAccount2 ? '旅行vlog_风景_2025.mp4' : 'vlog_日常记录_2025.mp4';
    const accountName = isAccount2 ? 'ins_account_2' : 'ins_account_1';
    const tag1 = isAccount2 ? '旅行' : '生活';
    const tag2 = isAccount2 ? '风景' : 'vlog';
    
    try {
        // 账号发布
        sendTaskUpdate(`📹 开始在${isAccount2 ? '第二个' : '第一个'}ins账号发今天的视频...`);
        await randomDelay(1000, 1500);
        
        // 打开发布页面
        showPublishPage();
        showAutoActionIndicator('📱 打开发布页面');
        await randomDelay(1500, 2000);
        
        // 选择视频
        await autoSelectVideo(videoFile);
        
        // 加载文案
        showAutoActionIndicator('📝 读取文案文件...');
        await randomDelay(1000, 1500);
        await loadCaptionFromFile();
        await randomDelay(1500, 2000);
        
        // 添加标签
        showAutoActionIndicator('🏷️ 添加标签...');
        addTag(tag1);
        await randomDelay(500, 800);
        addTag(tag2);
        await randomDelay(1500, 2000);
        
        // 发布视频
        showAutoActionIndicator('🚀 发布视频中...');
        currentAccount = accountName;
        await publishVideo();
        
        await randomDelay(2000, 2500);
        
        sendTaskUpdate(`✅ ${isAccount2 ? '第二个' : '第一个'}ins账号视频发布成功！`);
        
        if (!isAccount2) {
            // 第一个账号发布完成，通知父窗口关闭并打开第二个窗口
            await randomDelay(1500, 2000);
            sendTaskUpdate('🔄 关闭第一个窗口...');
            if (window.parent) {
                window.parent.postMessage({
                    type: 'CLOSE_FIRST_WINDOW'
                }, '*');
            }
            
            await randomDelay(1000, 1500);
            
            // 通知父窗口打开第二个窗口
            sendTaskUpdate('🔄 打开第二个窗口（ins账号2）...');
            if (window.parent) {
                window.parent.postMessage({
                    type: 'OPEN_SECOND_WINDOW',
                    account: 'ins_account_2'
                }, '*');
            }
        } else {
            // 第二个账号发布完成，通知任务完成
            await randomDelay(1500, 2000);
            sendPublishTaskComplete();
        }
        
    } catch (error) {
        console.error('发布任务出错：', error);
        showAutoActionIndicator('❌ 任务执行出错');
    } finally {
        publishTaskRunning = false;
    }
}

// 发送发布任务完成通知
function sendPublishTaskComplete() {
    if (window.parent) {
        window.parent.postMessage({
            type: 'PUBLISH_TASK_COMPLETE',
            videos: publishedVideos,
            stats: {
                videosPublished: publishedVideos.length,
                accountsUsed: 2
            }
        }, '*');
    }
}

// 监听字符计数
document.addEventListener('DOMContentLoaded', function() {
    const captionInput = document.getElementById('captionInput');
    if (captionInput) {
        captionInput.addEventListener('input', updateCharCount);
    }
});

