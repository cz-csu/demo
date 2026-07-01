/* ========== 衣不惑 Demo - 核心交互逻辑 ========== */

// 9 大身体软肋数据集
const SOFT_SPOTS = [
  {
    id: 'auxiliary_breast',
    name: '副乳',
    icon: '🩱',
    desc: '侧缝会挤出来的吊带/无袖/抹胸',
    categories: ['吊带', '无袖', '抹胸', '内衣'],
    checkupQuestion: '你有没有过穿吊带时，侧缝挤出一点的经历？',
    levelRule: 'high',
    bodyMapPos: { x: 55, y: 95, label: '副乳' },
    detail: '侧缝位置 8cm 高，会压到 5cm 的副乳区域',
  },
  {
    id: 'sloping_shoulder',
    name: '溜肩/圆肩',
    icon: '🧥',
    desc: '肩线会让你更明显的西装/衬衫',
    categories: ['西装', '衬衫', '一字肩'],
    checkupQuestion: '你的肩膀是不是容易往下溜？穿衬衫时肩线总不在正确位置？',
    levelRule: 'high',
    bodyMapPos: { x: 70, y: 85, label: '溜肩' },
    detail: '肩线过硬会让溜肩更明显，锁骨凹陷会被突出',
  },
  {
    id: 'false_wide_hip',
    name: '假胯宽',
    icon: '牛仔裤',
    desc: '裤缝会卡在大腿外侧的裤子/半裙',
    categories: ['裤子', '半身裙', '连衣裙'],
    checkupQuestion: '穿裤子时，大腿外侧是不是总卡住？',
    levelRule: 'mid',
    bodyMapPos: { x: 118, y: 195, label: '假胯宽' },
    detail: '裤缝会卡在大腿外侧，视觉上增加胯部宽度',
  },
  {
    id: 'x_o_leg',
    name: 'X腿/O腿',
    icon: '🩳',
    desc: '膝盖长度会显出来的短裙/短裤',
    categories: ['短裙', '短裤', '紧身裤'],
    checkupQuestion: '你的膝盖是不是自然合拢时，小腿之间有空隙？',
    levelRule: 'mid',
    bodyMapPos: { x: 100, y: 300, label: 'X/O腿' },
    detail: '短裙膝盖长度会显出腿型不直的问题',
  },
  {
    id: 'flat_chest_hunchback',
    name: '平胸/驼背',
    icon: '👔',
    desc: '修身上衣会显得更平/V领撑不起来',
    categories: ['修身上衣', 'V领'],
    checkupQuestion: '穿修身上衣时，是不是总觉得胸前空空的？',
    levelRule: 'low',
    bodyMapPos: { x: 100, y: 100, label: '平胸' },
    detail: '修身上衣会让平胸更明显，V领撑不起来',
  },
  {
    id: 'big_hip',
    name: '大屁股',
    icon: '👗',
    desc: '高腰裤/紧身裙会包不住',
    categories: ['高腰裤', '紧身裙'],
    checkupQuestion: '穿紧身裙时，是不是屁股总是显得特别大？',
    levelRule: 'mid',
    bodyMapPos: { x: 100, y: 210, label: '大屁股' },
    detail: '高腰裤和紧身裙会包不住，视觉放大臀部',
  },
  {
    id: 'short_neck',
    name: '短脖子',
    icon: '🧣',
    desc: '高领/项链穿搭显脖子更短',
    categories: ['高领', '项链穿搭'],
    checkupQuestion: '穿高领毛衣时，是不是觉得脖子消失了？',
    levelRule: 'low',
    bodyMapPos: { x: 100, y: 72, label: '短脖子' },
    detail: '高领完全包裹颈部，让短脖子更不明显',
  },
  {
    id: 'post_surgery',
    name: '术后',
    icon: '💪',
    desc: '领口/侧缝可能露出疤痕位置',
    categories: ['全品类'],
    checkupQuestion: '你是否经历过手术（乳腺/甲状腺等），担心疤痕会露出来？',
    levelRule: 'high',
    bodyMapPos: { x: 145, y: 95, label: '术后疤痕' },
    detail: '领口和侧缝可能露出术后疤痕位置',
  },
  {
    id: 'scar_sensitive_skin',
    name: '疤痕',
    icon: '✨',
    desc: '无袖/领口可能暴露疤痕位置',
    categories: ['无袖', '领口'],
    checkupQuestion: '你的手臂或脖子附近，有没有不想被人看到的疤痕？',
    levelRule: 'mid',
    bodyMapPos: { x: 145, y: 130, label: '疤痕' },
    detail: '无袖和领口设计可能暴露疤痕区域',
  },
];

// 商品数据集（3 个演示商品，每个触发不同的软肋）
const PRODUCTS = [
  {
    id: 'product_1',
    name: '白色一字肩吊带',
    icon: '🤍',
    price: '¥129',
    clothingColor: '#E8E8E8',
    triggerSpots: ['auxiliary_breast', 'sloping_shoulder'],
    reasons: [
      '① 肩线宽度会让你的溜肩更明显——锁骨凹陷被突出',
      '② 侧缝 8cm 高，会压到你 5cm 的副乳区域',
      '③ 一字肩的横向切割线让肩颈比例失衡',
    ],
    alternatives: [
      {
        name: 'V领收侧位吊带',
        icon: '🖤',
        avoidReason: '收侧位设计避开了副乳',
        detail: '侧缝收窄 3cm，V领拉伸肩颈线条',
        price: '¥139',
      },
      {
        name: '垫肩修身衬衫',
        icon: '🤎',
        avoidReason: '垫肩填补溜肩空隙',
        detail: '内嵌轻薄垫肩，肩线自然上提2cm',
        price: '¥159',
      },
      {
        name: '方领宽松上衣',
        icon: '🩶',
        avoidReason: '方领避开副乳+宽松肩线不挤压',
        detail: '方领露出锁骨而非侧缝，宽松版型不压腋下',
        price: '¥99',
      },
    ],
    problemZone: { top: '55px', height: '20px', left: '0px', width: '100%' },
  },
  {
    id: 'product_2',
    name: '修身高腰铅笔裙',
    icon: '🩷',
    price: '¥199',
    clothingColor: '#C4A882',
    triggerSpots: ['false_wide_hip', 'x_o_leg', 'big_hip'],
    reasons: [
      '① 高腰缝线会卡在大腿外侧——假胯宽更突出',
      '② 膝盖长度会显出X/O腿型——腿部线条不流畅',
      '③ 紧身版型完全包裹臀部——视觉放大',
    ],
    alternatives: [
      {
        name: 'A字半身裙',
        icon: '🩵',
        avoidReason: 'A字版型不卡胯部',
        detail: 'A字自然展开，不挤压大腿外侧',
        price: '¥169',
      },
      {
        name: '中长直筒裙',
        icon: '🩳',
        avoidReason: '直筒不贴腿+中长遮膝盖',
        detail: '膝盖以下长度遮住腿型问题',
        price: '¥149',
      },
      {
        name: '阔腿裤',
        icon: '👖',
        avoidReason: '阔腿版型完全遮盖胯和腿',
        detail: '从胯到脚自然展开，不压迫任何部位',
        price: '¥179',
      },
    ],
    problemZone: { top: '60px', height: '30px', left: '0px', width: '100%' },
  },
  {
    id: 'product_3',
    name: '圆领修身连衣裙',
    icon: '🩱',
    price: '¥259',
    clothingColor: '#D4766C',
    triggerSpots: ['post_surgery', 'flat_chest_hunchback', 'short_neck'],
    reasons: [
      '① 圆领会露出术后疤痕位置——领口刚好在疤痕上方2cm',
      '② 修身版型让平胸更明显——胸前贴合无空间',
      '③ 圆领包裹颈部——短脖子完全消失',
    ],
    alternatives: [
      {
        name: '船领宽松连衣裙',
        icon: '🛶',
        avoidReason: '船领避开疤痕+宽松不压胸',
        detail: '横向船领拉宽肩线，避开侧面疤痕',
        price: '¥239',
      },
      {
        name: '翻领A字连衣裙',
        icon: '👔',
        avoidReason: '翻领遮盖疤痕+A字不修身',
        detail: '翻领自然遮挡颈部疤痕，A字版型不贴身',
        price: '¥219',
      },
      {
        name: 'V领针织开衫+直筒裙',
        icon: '🧶',
        avoidReason: 'V领拉伸颈部+开衫遮盖疤痕',
        detail: 'V领延长颈部线条，开衫遮挡侧面',
        price: '¥189',
      },
    ],
    problemZone: { top: '35px', height: '15px', left: '0px', width: '100%' },
  },
];

// ========== 状态管理 ==========

const AppState = {
  currentStep: 1,
  selectedSpots: [],
  mineProfile: [],
  currentProduct: null,
  videoTimer: null,
  videoElapsed: 0,
  videoDuration: 30,
  video60sTimer: null,
  video60sElapsed: 0,
};

// ========== 初始化 ==========

function init() {
  renderCheckupCards();
  bindEvents();
  updateProgressBar();
  startSloganCycle();
}

// ========== Slogan 轮播 ==========

function startSloganCycle() {
  const slogans = document.querySelectorAll('.slogan-item');
  if (slogans.length === 0) return;
  let currentIndex = 0;
  setInterval(() => {
    slogans.forEach(s => s.classList.remove('active'));
    currentIndex = (currentIndex + 1) % slogans.length;
    slogans[currentIndex].classList.add('active');
  }, 3000);
}

// ========== 第一步：自检问卷 ==========

function renderCheckupCards() {
  const container = document.getElementById('checkup-container');
  container.innerHTML = SOFT_SPOTS.map(spot => `
    <div class="checkup-card" data-spot-id="${spot.id}">
      <span class="card-icon">${spot.icon}</span>
      <div class="card-name">${spot.name}</div>
      <div class="card-desc">${spot.desc}</div>
      <div class="card-scenarios">${spot.checkupQuestion}</div>
    </div>
  `).join('');

  // 绑定卡片点击事件
  container.querySelectorAll('.checkup-card').forEach(card => {
    card.addEventListener('click', () => {
      const spotId = card.dataset.spotId;
      if (card.classList.contains('selected')) {
        card.classList.remove('selected');
        AppState.selectedSpots = AppState.selectedSpots.filter(id => id !== spotId);
      } else {
        card.classList.add('selected');
        AppState.selectedSpots.push(spotId);
      }
      updateCheckupButton();
    });
  });
}

function updateCheckupButton() {
  const btn = document.getElementById('btn-checkup-next');
  const hint = document.querySelector('.hint-text');
  if (AppState.selectedSpots.length > 0) {
    btn.disabled = false;
    hint.textContent = `已选择 ${AppState.selectedSpots.length} 个雷区`;
    hint.style.color = 'var(--primary)';
  } else {
    btn.disabled = true;
    hint.textContent = '至少选择 1 个你关注的身体软肋';
    hint.style.color = 'var(--text-light)';
  }
}

// ========== 第二步：雷区档案生成 ==========

function generateMineProfile() {
  AppState.mineProfile = AppState.selectedSpots.map(spotId => {
    const spot = SOFT_SPOTS.find(s => s.id === spotId);
    return {
      ...spot,
      level: spot.levelRule,
    };
  });
  renderProfileCards();
  renderBodyMapMarkers();
}

function renderProfileCards() {
  const container = document.getElementById('profile-container');
  container.innerHTML = AppState.mineProfile.map(mine => {
    const levelText = mine.level === 'high' ? '高风险' : mine.level === 'mid' ? '中风险' : '低风险';
    return `
      <div class="profile-card level-${mine.level}">
        <span class="profile-name">${mine.icon} ${mine.name}</span>
        <span class="profile-level">${levelText}</span>
        <div class="profile-detail">${mine.detail}</div>
        <div class="profile-categories">影响品类：${mine.categories.join(' / ')}</div>
      </div>
    `;
  }).join('');
}

function renderBodyMapMarkers() {
  const svg = document.getElementById('body-svg');
  // 先移除旧的标注点
  svg.querySelectorAll('.mine-marker, .mine-marker-label').forEach(el => el.remove());

  const svgViewBoxWidth = 200;

  AppState.mineProfile.forEach(mine => {
    const pos = mine.bodyMapPos;

    // 创建标注圆点
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', pos.x);
    circle.setAttribute('cy', pos.y);
    circle.setAttribute('r', 8);
    circle.classList.add('mine-marker');
    svg.appendChild(circle);

    // 创建标注文字 —— 根据标注点位置决定文字方向
    // 如果标注点在人体右侧（x > 100），文字向右放；如果超过右边界，文字向左放
    const labelX = pos.x + 12;
    const estimatedTextWidth = pos.label.length * 7; // 每个汉字约 7px（font-size:10）
    // 如果 labelX + estimatedTextWidth > viewBox宽度，文字改为左侧显示
    const shouldPlaceLeft = (labelX + estimatedTextWidth) > svgViewBoxWidth;

    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('y', pos.y + 4);
    if (shouldPlaceLeft) {
      // 文字放在标注点的左侧
      text.setAttribute('x', pos.x - 12 - estimatedTextWidth);
      text.setAttribute('text-anchor', 'end');
    } else {
      // 文字放在标注点的右侧
      text.setAttribute('x', pos.x + 12);
      text.setAttribute('text-anchor', 'start');
    }
    text.classList.add('mine-marker-label');
    text.textContent = pos.label;
    svg.appendChild(text);
  });
}

// ========== 第三步：30秒劝退短视频 ==========

function renderProductOptions() {
  // 只显示与用户雷区相关的商品
  const relevantProducts = PRODUCTS.filter(product =>
    product.triggerSpots.some(spotId => AppState.selectedSpots.includes(spotId))
  );

  // 如果没有匹配的商品（极端情况），显示全部
  const displayProducts = relevantProducts.length > 0 ? relevantProducts : PRODUCTS;

  const container = document.getElementById('product-options');
  container.innerHTML = displayProducts.map(product => `
    <div class="product-option" data-product-id="${product.id}">
      <span class="product-icon">${product.icon}</span>
      <div class="product-name">${product.name}</div>
      <div class="product-price">${product.price}</div>
    </div>
  `).join('');

  // 默认选中第一个
  const firstOption = container.querySelector('.product-option');
  if (firstOption) {
    firstOption.classList.add('active');
    selectProduct(firstOption.dataset.productId);
  }

  // 绑定点击事件
  container.querySelectorAll('.product-option').forEach(option => {
    option.addEventListener('click', () => {
      container.querySelectorAll('.product-option').forEach(o => o.classList.remove('active'));
      option.classList.add('active');
      selectProduct(option.dataset.productId);
    });
  });
}

function selectProduct(productId) {
  // 停止之前的视频计时器
  if (AppState.videoTimer) {
    clearInterval(AppState.videoTimer);
  }

  const product = PRODUCTS.find(p => p.id === productId);
  AppState.currentProduct = product;
  AppState.videoElapsed = 0;

  // 设置衣服颜色
  const clothingLayer = document.getElementById('clothing-layer');
  clothingLayer.style.background = product.clothingColor;

  // 设置雷区高亮位置
  const problemHighlight = document.getElementById('problem-highlight');
  problemHighlight.style.top = product.problemZone.top;
  problemHighlight.style.height = product.problemZone.height;
  problemHighlight.style.left = product.problemZone.left;
  problemHighlight.style.width = product.problemZone.width;
  problemHighlight.classList.remove('visible');

  // 清空理由
  document.querySelectorAll('.reason-item').forEach(item => {
    item.classList.remove('visible');
    item.innerHTML = '';
  });

  // 清空替代品预览
  document.getElementById('alt-items-preview').innerHTML = '';

  // 重置视频进度条
  const videoProgressFill = document.getElementById('video-progress-fill');
  const existingInner = videoProgressFill.querySelector('.inner-fill');
  if (existingInner) {
    existingInner.style.width = '0%';
  }

  // 重置按钮
  document.getElementById('btn-video-next').disabled = true;

  // 重置播放按钮为可点击
  const btnPlay = document.getElementById('btn-play-video');
  if (btnPlay) {
    btnPlay.disabled = false;
    btnPlay.textContent = '▶ 播放 30 秒劝退视频';
  }

  // 重置场景覆盖层
  const sceneOverlay = document.getElementById('video-scene-overlay');
  if (sceneOverlay) {
    sceneOverlay.classList.add('hidden');
  }

  // 重置闪购 CTA
  const flashCta = document.getElementById('flash-cta');
  if (flashCta) {
    flashCta.classList.add('hidden');
  }

  // 重置时序进度指示
  document.querySelectorAll('.timeline-segment').forEach(seg => {
    seg.classList.remove('active', 'completed');
  });

  // 重置计时器显示
  document.getElementById('video-timer').textContent = '0s / 30s';

  // 不自动播放，等待用户点击播放按钮
}

function startVideoSimulation(product) {
  AppState.videoElapsed = 0;
  const timerDisplay = document.getElementById('video-timer');
  const progressFill = document.getElementById('video-progress-fill');
  const timelineSegments = document.querySelectorAll('.timeline-segment');

  // 初始化进度条内层
  if (!progressFill.querySelector('.inner-fill')) {
    const inner = document.createElement('div');
    inner.classList.add('inner-fill');
    inner.style.cssText = 'height:100%;background:var(--primary);border-radius:3px;transition:width 0.1s linear;';
    progressFill.appendChild(inner);
  }

  // 时序安排：
  // 0-3s: 分屏开始，左半屏显示穿着效果
  // 3s: 雷区高亮 + 场景警告覆盖层
  // 8s: 第1条理由淡入
  // 15s: 第2条理由淡入
  // 20s: 第3条理由淡入 + 替代品预览 + 隐藏警告覆盖层
  // 25s: 闪购 CTA 出现
  // 30s: 视频结束

  AppState.videoTimer = setInterval(() => {
    AppState.videoElapsed += 0.1;
    const elapsed = Math.round(AppState.videoElapsed * 10) / 10;
    const progressPercent = (AppState.videoElapsed / AppState.videoDuration) * 100;

    // 更新进度条
    progressFill.querySelector('.inner-fill').style.width = `${progressPercent}%`;
    timerDisplay.textContent = `${Math.ceil(AppState.videoElapsed)}s / 30s`;

    // 更新时序进度指示
    timelineSegments.forEach(segment => {
      const segmentTime = parseInt(segment.dataset.time);
      segment.classList.remove('active', 'completed');
      if (elapsed >= segmentTime && elapsed < segmentTime + 7) {
        segment.classList.add('active');
      } else if (elapsed >= segmentTime + 7) {
        segment.classList.add('completed');
      }
    });

    // 时序触发
    if (elapsed >= 3) {
      // 雷区高亮出现
      document.getElementById('problem-highlight').classList.add('visible');
      // 显示场景警告覆盖层
      const overlay = document.getElementById('video-scene-overlay');
      const warningText = document.getElementById('scene-warning');
      if (overlay && overlay.classList.contains('hidden')) {
        overlay.classList.remove('hidden');
        const conflictCount = product.triggerSpots.filter(s => AppState.selectedSpots.includes(s)).length;
        warningText.textContent = `⚠ 与你 ${AppState.mineProfile.length} 个雷区中的 ${conflictCount} 个冲突`;
      }
    }

    if (elapsed >= 8) {
      const reason1 = document.getElementById('reason-1');
      if (!reason1.classList.contains('visible')) {
        reason1.innerHTML = `<span class="reason-number">1</span> ${product.reasons[0]}`;
        reason1.classList.add('visible');
      }
    }

    if (elapsed >= 15) {
      const reason2 = document.getElementById('reason-2');
      if (!reason2.classList.contains('visible')) {
        reason2.innerHTML = `<span class="reason-number">2</span> ${product.reasons[1]}`;
        reason2.classList.add('visible');
      }
    }

    if (elapsed >= 20) {
      const reason3 = document.getElementById('reason-3');
      if (!reason3.classList.contains('visible')) {
        reason3.innerHTML = `<span class="reason-number">3</span> ${product.reasons[2]}`;
        reason3.classList.add('visible');
      }
      // 隐藏警告覆盖层，替代品出场
      const overlay = document.getElementById('video-scene-overlay');
      if (overlay) {
        overlay.classList.add('hidden');
      }
      renderAltPreview(product);
    }

    if (elapsed >= 25) {
      // 闪购 CTA 出现
      const flashCta = document.getElementById('flash-cta');
      if (flashCta && flashCta.classList.contains('hidden')) {
        flashCta.classList.remove('hidden');
      }
    }

    if (elapsed >= 30) {
      clearInterval(AppState.videoTimer);
      document.getElementById('btn-video-next').disabled = false;
      // 重置播放按钮
      const btnPlay = document.getElementById('btn-play-video');
      if (btnPlay) {
        btnPlay.disabled = false;
        btnPlay.textContent = '▶ 重新播放';
      }
    }
  }, 100);
}

function renderAltPreview(product) {
  const container = document.getElementById('alt-items-preview');
  if (container.children.length > 0) return; // 已渲染

  container.innerHTML = product.alternatives.map((alt, index) => `
    <div class="alt-thumb" data-alt-index="${index}">
      <span class="alt-icon">${alt.icon}</span>
      <div class="alt-name">${alt.name}</div>
      <div class="alt-reason">${alt.avoidReason}</div>
    </div>
  `).join('');

  // 逐个显示替代品（每个延迟 0.5s）
  const thumbs = container.querySelectorAll('.alt-thumb');
  thumbs.forEach((thumb, i) => {
    setTimeout(() => {
      thumb.classList.add('visible');
    }, i * 500);
  });
}

// ========== 第四步：替代品推荐 ==========

function renderRecommendCards() {
  const product = AppState.currentProduct;
  if (!product) return;

  const container = document.getElementById('recommend-container');
  container.innerHTML = product.alternatives.map(alt => `
    <div class="recommend-card">
      <span class="rec-icon">${alt.icon}</span>
      <div class="rec-info">
        <div class="rec-name">${alt.name}</div>
        <div class="rec-avoid">✓ ${alt.avoidReason}</div>
        <div class="rec-detail">${alt.detail}</div>
        <div class="rec-price">${alt.price}</div>
        <span class="rec-btn">闪购 30分钟送达</span>
      </div>
    </div>
  `).join('');

  // 闪购按钮点击效果（模拟）
  container.querySelectorAll('.rec-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.textContent = '已下单 ✓';
      btn.style.background = 'var(--accent)';
      btn.style.cursor = 'default';
    });
  });

  renderSummaryStats();
}

function renderSummaryStats() {
  const container = document.getElementById('summary-stats');
  container.innerHTML = `
    <div class="stat-item">
      <div class="stat-value">${AppState.mineProfile.length}</div>
      <div class="stat-label">雷区已识别</div>
    </div>
    <div class="stat-item">
      <div class="stat-value">3</div>
      <div class="stat-label">不合适理由</div>
    </div>
    <div class="stat-item">
      <div class="stat-value">30s</div>
      <div class="stat-label">劝退视频时长</div>
    </div>
  `;
}

// ========== 60 秒回归专区视频模拟 ==========

function start60sVideoSimulation() {
  const scenes = ['scene-doorway', 'scene-office', 'scene-mirror'];
  const progressFill = document.getElementById('mockup-progress-60s');
  const timeDisplay = document.getElementById('mockup-time-60s');

  // 创建进度条内层
  if (!progressFill.querySelector('.inner-fill-60s')) {
    const inner = document.createElement('div');
    inner.classList.add('inner-fill-60s');
    inner.style.cssText = 'height:100%;background:var(--accent);border-radius:2px;transition:width 0.1s linear;';
    progressFill.appendChild(inner);
  }

  // 初始化：显示第一个场景，隐藏其他
  scenes.forEach(id => {
    document.getElementById(id).classList.add('hidden');
  });
  document.getElementById(scenes[0]).classList.remove('hidden');

  AppState.video60sElapsed = 0;
  AppState.video60sTimer = setInterval(() => {
    AppState.video60sElapsed += 0.1;
    const elapsed = Math.round(AppState.video60sElapsed * 10) / 10;
    const progressPercent = (AppState.video60sElapsed / 60) * 100;

    // 更新进度条
    progressFill.querySelector('.inner-fill-60s').style.width = `${progressPercent}%`;
    timeDisplay.textContent = `${Math.ceil(AppState.video60sElapsed)}s / 60s`;

    // 场景切换：
    // 0-20s: 家门口深呼吸
    // 20-45s: 走进办公室
    // 45-60s: 镜子前 "我还能"
    if (elapsed >= 20 && elapsed < 45) {
      document.getElementById(scenes[0]).classList.add('hidden');
      document.getElementById(scenes[1]).classList.remove('hidden');
    } else if (elapsed >= 45) {
      document.getElementById(scenes[1]).classList.add('hidden');
      document.getElementById(scenes[2]).classList.remove('hidden');
    }

    if (elapsed >= 60) {
      clearInterval(AppState.video60sTimer);
      const btnPlay60s = document.getElementById('btn-play-60s');
      btnPlay60s.textContent = '✓ 已播放';
      btnPlay60s.disabled = true;
    }
  }, 100);
}

// ========== 页面切换与进度控制 ==========

function goToStep(stepNumber) {
  // 隐藏所有步骤
  document.querySelectorAll('.step-section').forEach(section => {
    section.classList.remove('active');
  });

  // 显示目标步骤
  const targetSection = document.getElementById(`step-${getStepId(stepNumber)}`);
  targetSection.classList.add('active');

  AppState.currentStep = stepNumber;
  updateProgressBar();

  // 步骤进入时的特殊逻辑
  if (stepNumber === 2) {
    generateMineProfile();
  } else if (stepNumber === 3) {
    renderProductOptions();
  } else if (stepNumber === 4) {
    renderRecommendCards();
  }
}

function getStepId(stepNumber) {
  const ids = { 1: 'checkup', 2: 'profile', 3: 'video', 4: 'recommend' };
  return ids[stepNumber];
}

function updateProgressBar() {
  const labels = document.querySelectorAll('.step-label');
  labels.forEach(label => {
    const step = parseInt(label.dataset.step);
    label.classList.remove('active', 'completed');
    if (step === AppState.currentStep) {
      label.classList.add('active');
    } else if (step < AppState.currentStep) {
      label.classList.add('completed');
    }
  });

  // 更新进度条填充宽度
  const progressFill = document.getElementById('progress-fill');
  const percent = (AppState.currentStep / 4) * 100;
  progressFill.style.setProperty('--progress', `${percent}%`);
  // 使用内联方式更新进度条宽度（避免 cssText 覆盖 overflow 等关键样式）
  if (!progressFill.querySelector('.fill-bar')) {
    const bar = document.createElement('div');
    bar.classList.add('fill-bar');
    bar.style.cssText = 'height:100%;background:var(--primary);border-radius:2px;transition:width 0.5s ease;';
    progressFill.appendChild(bar);
  }
  progressFill.querySelector('.fill-bar').style.width = `${percent}%`;
}

// ========== 事件绑定 ==========

function bindEvents() {
  // 第一步 → 第二步
  document.getElementById('btn-checkup-next').addEventListener('click', () => {
    goToStep(2);
  });

  // 第二步 → 第三步
  document.getElementById('btn-profile-next').addEventListener('click', () => {
    goToStep(3);
  });

  // 播放30秒劝退视频按钮
  const btnPlayVideo = document.getElementById('btn-play-video');
  if (btnPlayVideo) {
    btnPlayVideo.addEventListener('click', () => {
      if (AppState.currentProduct) {
        btnPlayVideo.disabled = true;
        btnPlayVideo.textContent = '▶ 播放中...';
        startVideoSimulation(AppState.currentProduct);
      }
    });
  }

  // 播放60秒回归专区视频按钮
  const btnPlay60s = document.getElementById('btn-play-60s');
  if (btnPlay60s) {
    btnPlay60s.addEventListener('click', () => {
      btnPlay60s.disabled = true;
      btnPlay60s.textContent = '▶ 播放中...';
      start60sVideoSimulation();
    });
  }

  // 第三步 → 第四步
  document.getElementById('btn-video-next').addEventListener('click', () => {
    if (AppState.videoTimer) {
      clearInterval(AppState.videoTimer);
    }
    goToStep(4);
  });

  // 第四步 → 重新开始
  document.getElementById('btn-restart').addEventListener('click', () => {
    AppState.selectedSpots = [];
    AppState.mineProfile = [];
    AppState.currentProduct = null;
    AppState.videoElapsed = 0;
    if (AppState.videoTimer) {
      clearInterval(AppState.videoTimer);
    }
    if (AppState.video60sTimer) {
      clearInterval(AppState.video60sTimer);
    }
    // 重置问卷卡片
    document.querySelectorAll('.checkup-card').forEach(card => {
      card.classList.remove('selected');
    });
    updateCheckupButton();
    goToStep(1);
  });
}

// ========== 启动 ==========

document.addEventListener('DOMContentLoaded', init);
