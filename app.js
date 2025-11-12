// Application data
const newsData = {
  "news": [
    {
      "id": 1,
      "title": "Україна отримає додаткові 5 мільярдів євро допомоги від ЄС",
      "summary": "Європейський Союз схвалив новий пакет фінансової допомоги для України в рамках програми макрофінансової підтримки. Кошти будуть спрямовані на підтримку економіки та соціальної сфери.",
      "source": "pravda.com.ua",
      "source_name": "Українська правда",
      "category": "Економіка",
      "subcategory": "міжнародні фінанси",
      "tags": ["ЄС", "допомога", "фінанси", "економіка"],
      "negativity_score": 3,
      "sentiment": "позитивна",
      "emotional_triggers": [],
      "high_arousal": false,
      "relevance_score": 9,
      "timestamp": "2025-09-24T15:30:00Z",
      "tier": 1,
      "read_time": 3,
      "image": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=200&fit=crop"
    },
    {
      "id": 2,
      "title": "ЗСУ звільнили ще одне селище на Донеччині",
      "summary": "Українські захисники успішно провели операцію зі звільнення стратегічно важливого населеного пункту. Противник відступив, залишивши позиції.",
      "source": "tsn.ua",
      "source_name": "ТСН",
      "category": "Війна та оборона",
      "subcategory": "бойові дії",
      "tags": ["ЗСУ", "звільнення", "Донеччина"],
      "negativity_score": 4,
      "sentiment": "позитивна",
      "emotional_triggers": [],
      "high_arousal": false,
      "relevance_score": 9,
      "timestamp": "2025-09-24T14:15:00Z",
      "tier": 1,
      "read_time": 4,
      "image": "https://images.unsplash.com/photo-1586861203927-800a5acdcc4d?w=400&h=200&fit=crop"
    },
    {
      "id": 3,
      "title": "У Києві відкрили новий технопарк для ІТ-стартапів",
      "summary": "Столичні влади презентували сучасний технологічний парк площею 15 тисяч квадратних метрів. Він стане домом для понад 50 інноваційних компаній.",
      "source": "rbc.ua",
      "source_name": "РБК-Україна",
      "category": "Технології та інновації",
      "subcategory": "стартапи",
      "tags": ["технопарк", "стартапи", "Київ", "інновації"],
      "negativity_score": 2,
      "sentiment": "позитивна",
      "emotional_triggers": [],
      "high_arousal": false,
      "relevance_score": 7,
      "timestamp": "2025-09-24T13:45:00Z",
      "tier": 2,
      "read_time": 2,
      "image": "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=200&fit=crop"
    },
    {
      "id": 4,
      "title": "Через аварію на енергомережі знеструмлено частину Харкова",
      "summary": "Унаслідок технічної аварії на підстанції без електроенергії залишилися кілька районів міста. Енергетики працюють над усуненням пошкоджень.",
      "source": "obozrevatel.com",
      "source_name": "Обозреватель",
      "category": "Надзвичайні ситуації",
      "subcategory": "техногенні аварії",
      "tags": ["аварія", "електроенергія", "Харків"],
      "negativity_score": 7,
      "sentiment": "негативна",
      "emotional_triggers": [],
      "high_arousal": false,
      "relevance_score": 8,
      "timestamp": "2025-09-24T12:20:00Z",
      "tier": 1,
      "read_time": 3,
      "image": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=200&fit=crop"
    },
    {
      "id": 5,
      "title": "Збірна України вийшла до півфіналу Євро-2024",
      "summary": "Національна команда здобула впевнену перемогу у чвертьфіналі та продовжує боротьбу за титул. Матч завершився з рахунком 2:0.",
      "source": "24tv.ua",
      "source_name": "24 канал",
      "category": "Спорт",
      "subcategory": "футбол",
      "tags": ["збірна", "футбол", "Євро-2024", "півфінал"],
      "negativity_score": 1,
      "sentiment": "позитивна",
      "emotional_triggers": [],
      "high_arousal": true,
      "relevance_score": 9,
      "timestamp": "2025-09-24T21:30:00Z",
      "tier": 2,
      "read_time": 5,
      "image": "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=200&fit=crop"
    },
    {
      "id": 6,
      "title": "Трагічна ДТП на трасі Київ-Одеса: загинуло 3 людини",
      "summary": "Внаслідок зіткнення двох легкових автомобілів загинули три особи, ще двоє госпіталізовані у важкому стані. Поліція з'ясовує обставини.",
      "source": "censor.net.ua",
      "source_name": "Цензор.НЕТ",
      "category": "Надзвичайні ситуації",
      "subcategory": "дорожні пригоди",
      "tags": ["ДТП", "смертельна аварія", "трагедія"],
      "negativity_score": 10,
      "sentiment": "негативна",
      "emotional_triggers": ["трагічна", "загинуло"],
      "high_arousal": true,
      "relevance_score": 7,
      "timestamp": "2025-09-24T11:10:00Z",
      "tier": 1,
      "read_time": 4,
      "image": "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=200&fit=crop"
    },
    {
      "id": 7,
      "title": "Мінфін планує знизити податки для малого бізнесу",
      "summary": "Міністерство фінансів розробляє законопроект про зниження податкового навантаження на малі та середні підприємства з нового року.",
      "source": "nv.ua",
      "source_name": "НВ",
      "category": "Економіка",
      "subcategory": "податки",
      "tags": ["податки", "малий бізнес", "Мінфін"],
      "negativity_score": 3,
      "sentiment": "позитивна",
      "emotional_triggers": [],
      "high_arousal": false,
      "relevance_score": 8,
      "timestamp": "2025-09-24T10:45:00Z",
      "tier": 2,
      "read_time": 3,
      "image": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=200&fit=crop"
    },
    {
      "id": 8,
      "title": "У Львові відкрився новий культурний центр",
      "summary": "Мистецький простір включає галереї, концертну залу та освітні класи. Центр стане платформою для молодих митців.",
      "source": "zaxid.net",
      "source_name": "Zaxid.net",
      "category": "Культура та суспільство",
      "subcategory": "мистецтво",
      "tags": ["культура", "мистецтво", "Львів", "центр"],
      "negativity_score": 2,
      "sentiment": "позитивна",
      "emotional_triggers": [],
      "high_arousal": false,
      "relevance_score": 6,
      "timestamp": "2025-09-24T09:30:00Z",
      "tier": "regional",
      "read_time": 2,
      "image": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=200&fit=crop"
    }
  ],
  "categories": [
    "Політика", "Економіка", "Війна та оборона", "Надзвичайні ситуації",
    "Спорт", "Технології та інновації", "Культура та суспільство",
    "Здоров'я", "Соціальні питання"
  ],
  "sources": {
    "tier_1": ["pravda.com.ua", "obozrevatel.com", "censor.net.ua", "tsn.ua", "korrespondent.net", "unian.ua"],
    "tier_2": ["rbc.ua", "24tv.ua", "nv.ua", "focus.ua", "gordonua.com", "espreso.tv"],
    "regional": ["zaxid.net", "informator.ua", "gazeta.ua", "lb.ua", "hromadske.ua"]
  },
  "stats": {
    "negativity_index": 4.2,
    "negativity_trend": "down",
    "negativity_interpretation": "Помірний рівень негативності",
    "total_analyzed": 1247,
    "last_updated": "2025-09-24T19:20:00Z"
  }
};

// Application state
let currentFilters = {
  maxNegativity: 10,
  categories: new Set(newsData.categories),
  tiers: new Set(['1', '2', 'regional']),
  sentiment: 'all',
  searchQuery: ''
};

let currentSort = 'timestamp';
let filteredNews = [...newsData.news];
let currentTheme = 'dark';

// DOM elements
const mainPage = document.getElementById('main-page');
const newsPage = document.getElementById('news-page');
const goToNewsBtn = document.getElementById('go-to-news');
const backToMainBtn = document.getElementById('back-to-main');
const themeToggleBtn = document.getElementById('theme-toggle');
const searchInput = document.getElementById('search-input');
const sortSelect = document.getElementById('sort-select');
const negativitySlider = document.getElementById('negativity-slider');
const negativityValue = document.getElementById('negativity-value');
const newsGrid = document.getElementById('news-grid');
const filteredCount = document.getElementById('filtered-count');
const resetFiltersBtn = document.getElementById('reset-filters');
const saveSettingsBtn = document.getElementById('save-settings');
const exportNewsBtn = document.getElementById('export-news');

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
  setupEventListeners();
  updateStatistics();
  loadSavedSettings();
});

function initializeApp() {
  // Show main page by default
  showMainPage();
  
  // Initialize negativity index display
  initializeNegativityIndex();
  
  // Apply initial filters
  applyFilters();
  renderNews();
  
  // Force dark theme
  document.documentElement.setAttribute('data-color-scheme', 'dark');
  themeToggleBtn.textContent = '☀️';
}

function initializeNegativityIndex() {
  const stats = newsData.stats;
  const negativityNumber = document.getElementById('negativity-number');
  const negativityProgress = document.getElementById('negativity-progress');
  const negativityInterpretation = document.getElementById('negativity-interpretation');
  const negativityTrend = document.getElementById('negativity-trend');
  
  // Animate the counter
  animateCounter(negativityNumber, 0, stats.negativity_index, 1500);
  
  // Set progress bar with animation
  setTimeout(() => {
    negativityProgress.style.width = `${(stats.negativity_index / 10) * 100}%`;
    
    // Update progress bar color based on value
    if (stats.negativity_index <= 4) {
      negativityProgress.style.background = 'linear-gradient(90deg, var(--color-negativity-1-4), var(--color-negativity-1-4))';
    } else if (stats.negativity_index <= 6) {
      negativityProgress.style.background = 'linear-gradient(90deg, var(--color-negativity-1-4), var(--color-negativity-5-6))';
    } else if (stats.negativity_index <= 8) {
      negativityProgress.style.background = 'linear-gradient(90deg, var(--color-negativity-5-6), var(--color-negativity-7-8))';
    } else {
      negativityProgress.style.background = 'linear-gradient(90deg, var(--color-negativity-7-8), var(--color-negativity-9-10))';
    }
  }, 500);
  
  // Set interpretation
  negativityInterpretation.textContent = stats.negativity_interpretation;
  
  // Set trend
  const trendArrow = negativityTrend.querySelector('.trend-arrow');
  const trendText = negativityTrend.querySelector('.trend-text');
  
  if (stats.negativity_trend === 'down') {
    trendArrow.textContent = '↓';
    trendArrow.className = 'trend-arrow trend-down';
    trendText.textContent = 'Тенденція до зниження';
  } else if (stats.negativity_trend === 'up') {
    trendArrow.textContent = '↑';
    trendArrow.className = 'trend-arrow trend-up';
    trendText.textContent = 'Тенденція до зростання';
  } else {
    trendArrow.textContent = '→';
    trendArrow.className = 'trend-arrow';
    trendText.textContent = 'Стабільний рівень';
  }
}

function animateCounter(element, start, end, duration) {
  const startTime = performance.now();
  const range = end - start;
  
  function updateCounter(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing function for smooth animation
    const easeOutQuart = 1 - Math.pow(1 - progress, 4);
    const currentValue = start + (range * easeOutQuart);
    
    element.textContent = currentValue.toFixed(1);
    
    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = end.toFixed(1);
    }
  }
  
  requestAnimationFrame(updateCounter);
}

function setupEventListeners() {
  // Navigation
  goToNewsBtn.addEventListener('click', showNewsPage);
  backToMainBtn.addEventListener('click', showMainPage);
  
  // Theme toggle
  themeToggleBtn.addEventListener('click', toggleTheme);
  
  // Search and sort
  searchInput.addEventListener('input', debounce(handleSearch, 300));
  sortSelect.addEventListener('change', handleSort);
  
  // Filters
  negativitySlider.addEventListener('input', handleNegativitySlider);
  
  // Category checkboxes
  const categoryCheckboxes = document.querySelectorAll('#categories-filter input[type="checkbox"]');
  categoryCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', handleCategoryFilter);
  });
  
  // Tier checkboxes
  const tierCheckboxes = document.querySelectorAll('#tiers-filter input[type="checkbox"]');
  tierCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', handleTierFilter);
  });
  
  // Sentiment radio buttons
  const sentimentRadios = document.querySelectorAll('#sentiment-filter input[type="radio"]');
  sentimentRadios.forEach(radio => {
    radio.addEventListener('change', handleSentimentFilter);
  });
  
  // Utility buttons
  resetFiltersBtn.addEventListener('click', resetFilters);
  saveSettingsBtn.addEventListener('click', saveSettings);
  exportNewsBtn.addEventListener('click', exportNews);
}

function showMainPage() {
  mainPage.classList.add('active');
  newsPage.classList.remove('active');
}

function showNewsPage() {
  mainPage.classList.remove('active');
  newsPage.classList.add('active');
  
  // Initialize charts when showing news page
  setTimeout(() => {
    initializeCharts();
  }, 100);
}

function toggleTheme() {
  // Force dark theme only
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  if (currentTheme === 'light') {
    currentTheme = 'dark'; // Force back to dark
  }
  
  document.documentElement.setAttribute('data-color-scheme', currentTheme);
  themeToggleBtn.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
  
  // Re-initialize charts with new theme
  if (newsPage.classList.contains('active')) {
    setTimeout(() => {
      initializeCharts();
    }, 100);
  }
}

function handleSearch() {
  currentFilters.searchQuery = searchInput.value.toLowerCase();
  applyFilters();
  renderNews();
}

function handleSort() {
  currentSort = sortSelect.value;
  sortNews();
  renderNews();
}

function handleNegativitySlider() {
  currentFilters.maxNegativity = parseInt(negativitySlider.value);
  negativityValue.textContent = currentFilters.maxNegativity;
  applyFilters();
  renderNews();
}

function handleCategoryFilter() {
  const categoryCheckboxes = document.querySelectorAll('#categories-filter input[type="checkbox"]');
  currentFilters.categories = new Set();
  
  categoryCheckboxes.forEach(checkbox => {
    if (checkbox.checked) {
      currentFilters.categories.add(checkbox.value);
    }
  });
  
  applyFilters();
  renderNews();
}

function handleTierFilter() {
  const tierCheckboxes = document.querySelectorAll('#tiers-filter input[type="checkbox"]');
  currentFilters.tiers = new Set();
  
  tierCheckboxes.forEach(checkbox => {
    if (checkbox.checked) {
      currentFilters.tiers.add(checkbox.value);
    }
  });
  
  applyFilters();
  renderNews();
}

function handleSentimentFilter() {
  const selectedSentiment = document.querySelector('#sentiment-filter input[type="radio"]:checked');
  currentFilters.sentiment = selectedSentiment.value;
  applyFilters();
  renderNews();
}

function applyFilters() {
  filteredNews = newsData.news.filter(article => {
    // Negativity filter
    if (article.negativity_score > currentFilters.maxNegativity) {
      return false;
    }
    
    // Category filter
    if (!currentFilters.categories.has(article.category)) {
      return false;
    }
    
    // Tier filter
    if (!currentFilters.tiers.has(article.tier.toString())) {
      return false;
    }
    
    // Sentiment filter
    if (currentFilters.sentiment !== 'all' && article.sentiment !== currentFilters.sentiment) {
      return false;
    }
    
    // Search filter
    if (currentFilters.searchQuery && 
        !article.title.toLowerCase().includes(currentFilters.searchQuery) &&
        !article.summary.toLowerCase().includes(currentFilters.searchQuery)) {
      return false;
    }
    
    return true;
  });
  
  sortNews();
  updateFilteredCount();
}

function sortNews() {
  filteredNews.sort((a, b) => {
    switch (currentSort) {
      case 'timestamp':
        return new Date(b.timestamp) - new Date(a.timestamp);
      case 'relevance':
        return b.relevance_score - a.relevance_score;
      case 'negativity':
        return a.negativity_score - b.negativity_score;
      default:
        return 0;
    }
  });
}

function renderNews() {
  if (filteredNews.length === 0) {
    newsGrid.innerHTML = `
      <div class="empty-state">
        <h3>Новин не знайдено</h3>
        <p>Спробуйте змінити фільтри або пошуковий запит</p>
      </div>
    `;
    return;
  }
  
  newsGrid.innerHTML = filteredNews.map(article => `
    <div class="news-card" data-id="${article.id}">
      <div class="news-card-header">
        <h2 class="news-title">${article.title}</h2>
        <div class="negativity-score level-${getNegativityLevel(article.negativity_score)}">
          ${article.negativity_score}
        </div>
      </div>
      
      <p class="news-summary">${article.summary}</p>
      
      <div class="news-meta">
        <span class="news-source">${article.source_name}</span>
        <span class="news-time">${formatTime(article.timestamp)}</span>
      </div>
      
      <div class="news-tags">
        ${article.tags.map(tag => `<span class="news-tag">${tag}</span>`).join('')}
      </div>
      
      <div class="news-footer">
        <span class="category-badge">${article.category}</span>
        <span class="sentiment-badge ${getSentimentClass(article.sentiment)}">${article.sentiment}</span>
      </div>
    </div>
  `).join('');
}

function getNegativityLevel(score) {
  if (score <= 4) return '1-4';
  if (score <= 6) return '5-6';
  if (score <= 8) return '7-8';
  return '9-10';
}

function getSentimentClass(sentiment) {
  switch (sentiment) {
    case 'позитивна': return 'positive';
    case 'негативна': return 'negative';
    default: return 'neutral';
  }
}

function formatTime(timestamp) {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now - date;
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  
  if (diffHours < 1) {
    return 'щойно';
  } else if (diffHours < 24) {
    return `${diffHours} год тому`;
  } else {
    return date.toLocaleDateString('uk-UA', { 
      day: 'numeric', 
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}

function updateFilteredCount() {
  filteredCount.textContent = `${filteredNews.length} новин знайдено`;
}

function resetFilters() {
  currentFilters = {
    maxNegativity: 10,
    categories: new Set(newsData.categories),
    tiers: new Set(['1', '2', 'regional']),
    sentiment: 'all',
    searchQuery: ''
  };
  
  // Reset UI
  negativitySlider.value = 10;
  negativityValue.textContent = '10';
  searchInput.value = '';
  
  // Reset checkboxes
  document.querySelectorAll('#categories-filter input[type="checkbox"]').forEach(cb => cb.checked = true);
  document.querySelectorAll('#tiers-filter input[type="checkbox"]').forEach(cb => cb.checked = true);
  document.querySelector('#sentiment-filter input[value="all"]').checked = true;
  
  applyFilters();
  renderNews();
  updateStatistics();
}

function saveSettings() {
  const settings = {
    maxNegativity: currentFilters.maxNegativity,
    categories: Array.from(currentFilters.categories),
    tiers: Array.from(currentFilters.tiers),
    sentiment: currentFilters.sentiment,
    theme: currentTheme,
    sort: currentSort
  };
  
  // Simulate saving to localStorage (not available in sandbox)
  console.log('Settings saved:', settings);
  
  // Show success message
  const originalText = saveSettingsBtn.textContent;
  saveSettingsBtn.textContent = 'Збережено!';
  saveSettingsBtn.style.background = 'var(--color-success)';
  
  setTimeout(() => {
    saveSettingsBtn.textContent = originalText;
    saveSettingsBtn.style.background = '';
  }, 2000);
}

function loadSavedSettings() {
  // Force dark theme on load
  document.documentElement.setAttribute('data-color-scheme', 'dark');
  themeToggleBtn.textContent = '☀️';
}

function exportNews() {
  const exportData = {
    exported_at: new Date().toISOString(),
    filters_applied: currentFilters,
    news_count: filteredNews.length,
    negativity_stats: newsData.stats,
    news: filteredNews
  };
  
  const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ukrainian_news_export_${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function initializeCharts() {
  initializeCategoriesChart();
  initializeNegativityChart();
  updateTopSources();
}

function initializeCategoriesChart() {
  const ctx = document.getElementById('categories-chart');
  if (!ctx) return;
  
  // Destroy existing chart if it exists
  if (ctx.chart) {
    ctx.chart.destroy();
  }
  
  const categoryData = {};
  filteredNews.forEach(article => {
    categoryData[article.category] = (categoryData[article.category] || 0) + 1;
  });
  
  const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454'];
  
  ctx.chart = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: Object.keys(categoryData),
      datasets: [{
        data: Object.values(categoryData),
        backgroundColor: colors,
        borderWidth: 2,
        borderColor: '#1E293B'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            font: {
              size: 10
            },
            color: '#F8FAFC'
          }
        }
      }
    }
  });
}

function initializeNegativityChart() {
  const ctx = document.getElementById('negativity-chart');
  if (!ctx) return;
  
  // Destroy existing chart if it exists
  if (ctx.chart) {
    ctx.chart.destroy();
  }
  
  const negativityData = {
    '1-4': 0,
    '5-6': 0,
    '7-8': 0,
    '9-10': 0
  };
  
  filteredNews.forEach(article => {
    const level = getNegativityLevel(article.negativity_score);
    negativityData[level]++;
  });
  
  ctx.chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['1-4 (низька)', '5-6 (помірна)', '7-8 (висока)', '9-10 (критична)'],
      datasets: [{
        label: 'Кількість новин',
        data: Object.values(negativityData),
        backgroundColor: [
          '#22C55E',
          '#F59E0B', 
          '#F97316',
          '#EF4444'
        ],
        borderWidth: 2,
        borderColor: '#1E293B'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            stepSize: 1,
            color: '#CBD5E1'
          },
          grid: {
            color: 'rgba(148, 163, 184, 0.2)'
          }
        },
        x: {
          ticks: {
            color: '#CBD5E1',
            font: {
              size: 10
            }
          },
          grid: {
            color: 'rgba(148, 163, 184, 0.2)'
          }
        }
      }
    }
  });
}

function updateTopSources() {
  const sourceCounts = {};
  filteredNews.forEach(article => {
    sourceCounts[article.source_name] = (sourceCounts[article.source_name] || 0) + 1;
  });
  
  const sortedSources = Object.entries(sourceCounts)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5);
  
  const topSourcesList = document.getElementById('top-sources-list');
  if (topSourcesList) {
    topSourcesList.innerHTML = sortedSources.map(([source, count]) => `
      <div class="source-item">
        <span class="source-name">${source}</span>
        <span class="source-count">${count}</span>
      </div>
    `).join('');
  }
}

function updateStatistics() {
  if (newsPage.classList.contains('active')) {
    setTimeout(() => {
      initializeCharts();
    }, 100);
  }
}

// Utility function for debouncing
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Update statistics when filters change
function updateStatsOnFilterChange() {
  updateStatistics();
}

// Override existing filter functions to update stats
const originalApplyFilters = applyFilters;
applyFilters = function() {
  originalApplyFilters();
  updateStatsOnFilterChange();
};