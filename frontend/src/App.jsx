import { useEffect, useState } from 'react';
import {
  Link2,
  CheckCircle2,
  XCircle,
  RefreshCw,
  LogOut,
  Plus,
  Trash2,
  ExternalLink,
  Copy,
  Check,
  Search,
  FolderPlus,
  BarChart3,
  ShieldAlert,
  Flag,
  LayoutDashboard,
  Sun,
  Moon,
  Sparkles,
  Radar,
  Lock,
  Layers,
  X,
  ArrowRight,
  ArrowLeft,
  Languages
} from 'lucide-react';

const API_URL = 'http://localhost:5000';

const TRANSLATIONS = {
  en: {
    tagline: 'Link Lab',
    online: 'Online',
    offline: 'Offline',
    checking: 'Checking',
    signIn: 'Sign in',
    register: 'Create account',
    getStarted: 'Get started',
    signOut: 'Sign out',
    toggleTheme: 'Toggle theme',
    badge: 'Precision URL telemetry & curation',
    heroTitlePrefix: 'Make every link you ship',
    heroTitleAccent: 'readable & verified.',
    heroDesc:
      'Store references, generate short routes, monitor uptime, and inspect real click volume inside one clean purple-toned workspace.',
    previewPlaceholder: 'Paste a URL to queue in your workspace...',
    inspectSave: 'Inspect & save',
    liveFeed: 'workspace / live-feed',
    autoProbe: 'Auto-probe',
    metrics: [
      { label: 'Tracked URLs', value: '0', badge: 'Ready' },
      { label: 'Total Hits', value: '0', badge: 'Live' },
      { label: 'Uptime', value: '—', badge: 'SLA' }
    ],
    sampleItems: [
      { name: 'No links saved yet', tag: 'EMPTY', count: '0 hits' }
    ],
    pillars: [
      {
        icon: Radar,
        title: 'Live uptime radar',
        desc: 'Automated status checks and redirect tracing with instant alerts for dead endpoints.'
      },
      {
        icon: Sparkles,
        title: 'Smart page briefing',
        desc: 'Pulls titles, summaries, and preview visuals before a URL ever lands in your vault.'
      },
      {
        icon: Lock,
        title: 'SSRF-safe inspection',
        desc: 'Blocks loopback and private network targets during metadata and health probes.'
      },
      {
        icon: Layers,
        title: 'Structured shelves',
        desc: 'Group research, sprints, and docs into color-coded collections with instant filtering.'
      }
    ],
    tabLinks: 'Links & Shelves',
    tabAnalytics: 'Analytics',
    tabAdmin: 'Admin',
    newCollectionPlaceholder: 'New collection name...',
    addCollection: 'Add collection',
    welcomeAdd: (name) => `Welcome, ${name} — add a URL`,
    urlPlaceholder: 'https://example.com',
    notePlaceholder: 'Short note (optional)',
    noCollection: 'No collection',
    allCollections: 'All collections',
    probing: 'Probing...',
    save: 'Save',
    searchPlaceholder: 'Search links or notes...',
    filter: 'Filter',
    noLinks: 'No links saved yet.',
    clicksLabel: 'Clicks',
    codeLabel: 'Code',
    httpLabel: 'HTTP',
    copyShort: 'Copy short URL',
    openShort: 'Open short redirect',
    recheck: 'Re-check health',
    report: 'Report link',
    reportPrompt: 'Reason for reporting this link:',
    reportSent: 'Report submitted.',
    deleteLink: 'Delete link',
    invalidUrl: 'Invalid URL',
    loadingAnalytics: 'Loading analytics...',
    totalLinks: 'Total links',
    totalClicks: 'Total clicks',
    topLinks: 'Top performing links',
    noClicks: 'No click telemetry yet.',
    users: 'Users',
    allLinks: 'All links',
    reports: 'Reports',
    fullName: 'Full name',
    namePlaceholder: 'Your name',
    email: 'Email',
    emailPlaceholder: 'name@example.com',
    password: 'Password',
    working: 'Working...',
    authFailed: 'Authentication failed. Please try again.',
    apiUnreachable: 'Unable to reach the API on port 5000.',
    footerStack: 'Node.js · PostgreSQL · React + Vite',
    footerNote: 'LinkScope — Smart URL intelligence workspace.'
  },
  ar: {
    tagline: 'مختبر الروابط',
    online: 'متصل',
    offline: 'مفصول',
    checking: 'فحص',
    signIn: 'تسجيل الدخول',
    register: 'حساب جديد',
    getStarted: 'ابدأ الآن',
    signOut: 'تسجيل الخروج',
    toggleTheme: 'تبديل النمط',
    badge: 'إدارة روابط ذكية بتصميم عصري',
    heroTitlePrefix: 'اجعل كل رابط تشاركه',
    heroTitleAccent: 'مقروءاً وموثوقاً.',
    heroDesc:
      'احفظ مصادرك، اختصرها، راقب حالتها، واطلع على عدد النقرات الفعلية من مكان واحد دون تتبع مزعج.',
    previewPlaceholder: 'الصق رابطاً لتجربة حفظه في حسابك...',
    inspectSave: 'فحص وحفظ',
    liveFeed: 'workspace / live-feed',
    autoProbe: 'فحص آلي',
    metrics: [
      { label: 'روابط مراقَبة', value: '0', badge: 'جاهز' },
      { label: 'إجمالي الزيارات', value: '0', badge: 'مباشر' },
      { label: 'نسبة التوافر', value: '—', badge: 'SLA' }
    ],
    sampleItems: [
      { name: 'لا توجد روابط محفوظة بعد', tag: 'فارغ', count: '0 نقرة' }
    ],
    pillars: [
      {
        icon: Radar,
        title: 'رادار صحة فوري',
        desc: 'فحص تلقائي لحالة الخادم وإعادة التوجيه مع تنبيه فوري للروابط المعطلة.'
      },
      {
        icon: Sparkles,
        title: 'قراءة ذكية للمحتوى',
        desc: 'استخراج العنوان والوصف وصورة المعاينة قبل حفظ الرابط في مساحتك.'
      },
      {
        icon: Lock,
        title: 'حماية ضد SSRF',
        desc: 'منع محاولات الوصول للشبكات الداخلية أو العناوين الخاصة أثناء الفحص.'
      },
      {
        icon: Layers,
        title: 'رفوف ومجموعات مرنة',
        desc: 'نظّم روابط الدراسة والمشاريع والمصادر في مجموعات مع بحث فوري.'
      }
    ],
    tabLinks: 'الروابط والمجموعات',
    tabAnalytics: 'التحليلات',
    tabAdmin: 'الإدارة',
    newCollectionPlaceholder: 'اسم مجموعة جديدة...',
    addCollection: 'إضافة مجموعة',
    welcomeAdd: (name) => `مرحباً ${name} — أضف رابطاً جديداً`,
    urlPlaceholder: 'https://example.com',
    notePlaceholder: 'ملاحظة مختصرة (اختياري)',
    noCollection: 'بدون مجموعة',
    allCollections: 'كل المجموعات',
    probing: 'جاري الفحص...',
    save: 'إضافة',
    searchPlaceholder: 'ابحث في الروابط أو الملاحظات...',
    filter: 'بحث',
    noLinks: 'لا توجد روابط محفوظة بعد.',
    clicksLabel: 'النقرات',
    codeLabel: 'الكود',
    httpLabel: 'HTTP',
    copyShort: 'نسخ الرابط المختصر',
    openShort: 'فتح عبر الرابط المختصر',
    recheck: 'إعادة فحص الرابط',
    report: 'إبلاغ عن الرابط',
    reportPrompt: 'اكتب سبب الإبلاغ عن الرابط:',
    reportSent: 'تم إرسال البلاغ بنجاح.',
    deleteLink: 'حذف الرابط',
    invalidUrl: 'الرابط غير صالح',
    loadingAnalytics: 'جاري تحميل التحليلات...',
    totalLinks: 'إجمالي الروابط',
    totalClicks: 'إجمالي النقرات',
    topLinks: 'الأكثر زيارة',
    noClicks: 'لا توجد نقرات بعد.',
    users: 'المستخدمون',
    allLinks: 'كل الروابط',
    reports: 'البلاغات',
    fullName: 'الاسم الكامل',
    namePlaceholder: 'اكتب الاسم',
    email: 'البريد الإلكتروني',
    emailPlaceholder: 'name@example.com',
    password: 'كلمة المرور',
    working: 'جاري التنفيذ...',
    authFailed: 'تعذر تسجيل الدخول، يرجى المحاولة مرة أخرى.',
    apiUnreachable: 'تعذر الاتصال بالخادم على المنفذ 5000.',
    footerStack: 'Node.js · PostgreSQL · React + Vite',
    footerNote: 'LinkScope — منصة ذكية لإدارة وفحص الروابط.'
  }
};

export default function App() {
  const [lang, setLang] = useState(localStorage.getItem('ls_lang') || 'en');
  const [theme, setTheme] = useState(localStorage.getItem('ls_theme') || 'dark');
  const [token, setToken] = useState(localStorage.getItem('ls_token') || '');
  const [user, setUser] = useState(null);
  const [health, setHealth] = useState('checking');
  const [activeTab, setActiveTab] = useState('links');

  const [previewUrl, setPreviewUrl] = useState('');

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [links, setLinks] = useState([]);
  const [collections, setCollections] = useState([]);
  const [selectedCollection, setSelectedCollection] = useState('');
  const [search, setSearch] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newNotes, setNewNotes] = useState('');
  const [newCollectionId, setNewCollectionId] = useState('');
  const [newCollectionName, setNewCollectionName] = useState('');
  const [adding, setAdding] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const [analytics, setAnalytics] = useState(null);
  const [adminData, setAdminData] = useState(null);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const isRtl = lang === 'ar';
  const isDark = theme === 'dark';

  useEffect(() => {
    localStorage.setItem('ls_lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [lang, isRtl]);

  useEffect(() => {
    localStorage.setItem('ls_theme', theme);
    document.documentElement.classList.toggle('dark', isDark);
  }, [theme, isDark]);

  const authHeaders = (activeToken = token) => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${activeToken}`
  });

  const checkHealth = async () => {
    setHealth('checking');
    try {
      const res = await fetch(`${API_URL}/api/health`);
      setHealth(res.ok ? 'connected' : 'error');
    } catch {
      setHealth('error');
    }
  };

  const fetchCollections = async (activeToken = token) => {
    const res = await fetch(`${API_URL}/api/collections`, { headers: authHeaders(activeToken) });
    if (res.ok) {
      const data = await res.json();
      setCollections(data.collections || []);
    }
  };

  const fetchLinks = async (activeToken = token, q = search, colId = selectedCollection) => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (colId) params.set('collectionId', colId);
    const res = await fetch(`${API_URL}/api/links?${params.toString()}`, {
      headers: authHeaders(activeToken)
    });
    if (res.ok) {
      const data = await res.json();
      setLinks(data.links || []);
    }
  };

  const fetchAnalytics = async (activeToken = token) => {
    const res = await fetch(`${API_URL}/api/analytics`, { headers: authHeaders(activeToken) });
    if (res.ok) setAnalytics(await res.json());
  };

  const fetchAdmin = async (activeToken = token) => {
    const res = await fetch(`${API_URL}/api/admin/overview`, { headers: authHeaders(activeToken) });
    if (res.ok) setAdminData(await res.json());
  };

  const loadUserSession = async (activeToken) => {
    try {
      const meRes = await fetch(`${API_URL}/api/auth/me`, { headers: authHeaders(activeToken) });
      if (!meRes.ok) {
        handleLogout();
        return;
      }
      const meData = await meRes.json();
      setUser(meData.user);
      await Promise.all([fetchCollections(activeToken), fetchLinks(activeToken, '', '')]);
    } catch {
      setHealth('error');
    }
  };

  useEffect(() => {
    checkHealth();
    if (token) loadUserSession(token);
  }, []);

  useEffect(() => {
    if (!user) return;
    if (activeTab === 'analytics') fetchAnalytics();
    if (activeTab === 'admin' && user.role === 'ADMIN') fetchAdmin();
  }, [activeTab]);

  const openAuth = (mode, prefillUrl = '') => {
    if (prefillUrl) setNewUrl(prefillUrl);
    setAuthMode(mode);
    setAuthError('');
    setAuthModalOpen(true);
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const endpoint = authMode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const body = authMode === 'login' ? { email, password } : { name, email, password };
      const res = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || t.authFailed);
      } else {
        localStorage.setItem('ls_token', data.token);
        setToken(data.token);
        setUser(data.user);
        setHealth('connected');
        setAuthModalOpen(false);
        await Promise.all([fetchCollections(data.token), fetchLinks(data.token, '', '')]);
      }
    } catch {
      setAuthError(t.apiUnreachable);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('ls_token');
    setToken('');
    setUser(null);
    setLinks([]);
    setCollections([]);
    setAnalytics(null);
    setAdminData(null);
    setActiveTab('links');
  };

  const handleAddCollection = async (e) => {
    e.preventDefault();
    if (!newCollectionName.trim()) return;
    const res = await fetch(`${API_URL}/api/collections`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ name: newCollectionName.trim(), color: '#7c3aed' })
    });
    if (res.ok) {
      setNewCollectionName('');
      await fetchCollections();
    }
  };

  const handleAddLink = async (e) => {
    e.preventDefault();
    if (!newUrl.trim()) return;
    setAdding(true);
    try {
      const res = await fetch(`${API_URL}/api/links`, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({
          originalUrl: newUrl.trim(),
          notes: newNotes.trim() || null,
          collectionId: newCollectionId ? Number(newCollectionId) : null
        })
      });
      if (res.ok) {
        setNewUrl('');
        setNewNotes('');
        await fetchLinks();
      } else {
        const err = await res.json();
        alert(err.error || t.invalidUrl);
      }
    } finally {
      setAdding(false);
    }
  };

  const handleDelete = async (id) => {
    await fetch(`${API_URL}/api/links/${id}`, { method: 'DELETE', headers: authHeaders() });
    setLinks((prev) => prev.filter((l) => l.id !== id));
  };

  const handleRecheck = async (id) => {
    const res = await fetch(`${API_URL}/api/links/${id}/check`, {
      method: 'POST',
      headers: authHeaders()
    });
    if (res.ok) {
      const data = await res.json();
      setLinks((prev) => prev.map((l) => (l.id === id ? { ...l, ...data.link } : l)));
    }
  };

  const handleReport = async (id) => {
    const reason = window.prompt(t.reportPrompt);
    if (!reason || !reason.trim()) return;
    const res = await fetch(`${API_URL}/api/links/${id}/report`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ reason: reason.trim() })
    });
    if (res.ok) alert(t.reportSent);
  };

  const handleCopyShort = (link) => {
    navigator.clipboard.writeText(`${API_URL}/r/${link.short_code}`);
    setCopiedId(link.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const pageBg = isDark ? 'bg-[#0b0714] text-slate-100' : 'bg-[#f4efff] text-slate-900';

  const surface = isDark
    ? 'bg-[#140e24]/85 border-purple-400/15'
    : 'bg-white border-purple-300/70 shadow-sm';

  const mutedText = isDark ? 'text-slate-400' : 'text-slate-600';
  const bodyText = isDark ? 'text-slate-300' : 'text-slate-700';

  const field = isDark
    ? 'bg-[#0b0714] border-purple-400/20 text-slate-100 placeholder:text-slate-500'
    : 'bg-purple-50/90 border-purple-300/80 text-slate-900 placeholder:text-slate-500';

  const DirectionArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className={`min-h-screen flex flex-col transition-colors duration-300 ${pageBg}`}>
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div
          className={`absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full blur-3xl ${
            isDark ? 'bg-purple-700/20' : 'bg-purple-300/35'
          }`}
        />
        <div
          className={`absolute bottom-0 -right-24 w-[420px] h-[420px] rounded-full blur-3xl ${
            isDark ? 'bg-fuchsia-700/15' : 'bg-violet-200/40'
          }`}
        />
      </div>

      <header
        className={`sticky top-0 z-30 backdrop-blur-xl border-b ${
          isDark ? 'bg-[#0b0714]/80 border-purple-400/15' : 'bg-white/90 border-purple-200/80'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white flex items-center justify-center shadow-md shadow-violet-600/30">
              <Link2 className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight">LinkScope</span>
              <span className={`hidden sm:inline-block mx-2 text-[11px] font-medium ${isDark ? 'text-violet-400' : 'text-violet-700'}`}>
                {t.tagline}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={checkHealth}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
                isDark ? 'bg-purple-950/50 border-purple-400/20' : 'bg-purple-50 border-purple-200 text-slate-800'
              }`}
            >
              {health === 'connected' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
              {health === 'error' && <XCircle className="w-3.5 h-3.5 text-rose-500" />}
              {health === 'checking' && <RefreshCw className="w-3.5 h-3.5 text-violet-500 animate-spin" />}
              <span>{health === 'connected' ? t.online : health === 'error' ? t.offline : t.checking}</span>
            </button>

            <button
              onClick={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
              className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                isDark
                  ? 'bg-purple-950/50 border-purple-400/20 text-violet-200 hover:bg-purple-900/50'
                  : 'bg-purple-50 border-purple-200 text-violet-900 hover:bg-purple-100'
              }`}
              title="Switch language"
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'AR' : 'EN'}</span>
            </button>

            <button
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              className={`p-2 rounded-xl border transition cursor-pointer ${
                isDark
                  ? 'bg-purple-950/50 border-purple-400/20 text-violet-300 hover:bg-purple-900/50'
                  : 'bg-purple-50 border-purple-200 text-violet-800 hover:bg-purple-100'
              }`}
              aria-label={t.toggleTheme}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {!user ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => openAuth('login')}
                  className="px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium hover:bg-violet-500/10 transition cursor-pointer"
                >
                  {t.signIn}
                </button>
                <button
                  onClick={() => openAuth('register')}
                  className="px-4 py-1.5 rounded-xl text-xs sm:text-sm font-semibold bg-violet-600 hover:bg-violet-500 text-white shadow-sm cursor-pointer"
                >
                  {t.getStarted}
                </button>
              </div>
            ) : (
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-rose-500/10 text-rose-500 border border-rose-500/20 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                {t.signOut}
              </button>
            )}
          </div>
        </div>
      </header>

      {!user ? (
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 md:px-6 py-12 md:py-16 space-y-16">
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border ${
                  isDark
                    ? 'bg-violet-500/15 text-violet-300 border-violet-400/25'
                    : 'bg-violet-100 text-violet-900 border-violet-300'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                {t.badge}
              </div>
              <h1 className="text-4xl sm:text-5xl font-black leading-[1.15] tracking-tight">
                {t.heroTitlePrefix}{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-fuchsia-500">
                  {t.heroTitleAccent}
                </span>
              </h1>
              <p className={`text-base max-w-xl leading-relaxed ${bodyText}`}>{t.heroDesc}</p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  openAuth('register', previewUrl.trim());
                }}
                className={`flex flex-col sm:flex-row gap-2 p-2 rounded-2xl border max-w-xl ${surface}`}
              >
                <input
                  type="url"
                  value={previewUrl}
                  onChange={(e) => setPreviewUrl(e.target.value)}
                  placeholder={t.previewPlaceholder}
                  className={`flex-1 px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-violet-500 ${field}`}
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold cursor-pointer shrink-0"
                >
                  {t.inspectSave}
                  <DirectionArrow className="w-4 h-4" />
                </button>
              </form>
            </div>

            <div className={`lg:col-span-5 rounded-3xl border p-5 space-y-4 ${surface}`}>
              <div className="flex items-center justify-between text-xs">
                <span className={`font-mono ${isDark ? 'text-violet-400' : 'text-violet-700'}`}>
                  {t.liveFeed}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-medium">
                  {t.autoProbe}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {t.metrics.map((m) => (
                  <div
                    key={m.label}
                    className={`rounded-2xl p-3 border ${
                      isDark ? 'bg-[#0b0714]/80 border-purple-400/10' : 'bg-purple-50 border-purple-200/70'
                    }`}
                  >
                    <p className={`text-[11px] ${mutedText}`}>{m.label}</p>
                    <p className="text-lg font-extrabold mt-0.5">{m.value}</p>
                    <span className={`text-[10px] font-semibold ${isDark ? 'text-violet-400' : 'text-violet-700'}`}>
                      {m.badge}
                    </span>
                  </div>
                ))}
              </div>
              <div className="space-y-2 pt-1">
                {t.sampleItems.map((item) => (
                  <div
                    key={item.name}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs border ${
                      isDark ? 'bg-[#0b0714]/60 border-purple-400/10' : 'bg-purple-50 border-purple-200/70'
                    }`}
                  >
                    <span className="font-medium">{item.name}</span>
                    <div className="flex items-center gap-2">
                      <span className={mutedText}>{item.count}</span>
                      <span className="px-1.5 py-0.5 rounded bg-violet-600/15 text-violet-700 dark:text-violet-300 font-semibold">
                        {item.tag}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {t.pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className={`rounded-2xl border p-5 space-y-2.5 ${surface}`}>
                  <div className="w-9 h-9 rounded-xl bg-violet-600/15 text-violet-700 dark:text-violet-400 flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-sm">{p.title}</h3>
                  <p className={`text-xs leading-relaxed ${mutedText}`}>{p.desc}</p>
                </div>
              );
            })}
          </section>
        </main>
      ) : (
        <main className="flex-1 max-w-5xl w-full mx-auto px-4 md:px-6 py-8 space-y-6">
          <nav className={`flex flex-wrap gap-2 p-1.5 rounded-2xl border ${surface}`}>
            <button
              onClick={() => setActiveTab('links')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm transition cursor-pointer ${
                activeTab === 'links'
                  ? 'bg-violet-600 text-white font-medium'
                  : `${mutedText} hover:text-violet-500`
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              {t.tabLinks}
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm transition cursor-pointer ${
                activeTab === 'analytics'
                  ? 'bg-violet-600 text-white font-medium'
                  : `${mutedText} hover:text-violet-500`
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              {t.tabAnalytics}
            </button>
            {user.role === 'ADMIN' && (
              <button
                onClick={() => setActiveTab('admin')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm transition cursor-pointer ${
                  activeTab === 'admin'
                    ? 'bg-violet-600 text-white font-medium'
                    : `${mutedText} hover:text-violet-500`
                }`}
              >
                <ShieldAlert className="w-4 h-4" />
                {t.tabAdmin}
              </button>
            )}
          </nav>

          {activeTab === 'links' && (
            <div className="space-y-5">
              <form
                onSubmit={handleAddCollection}
                className={`flex flex-wrap items-center gap-2 rounded-2xl border p-3 ${surface}`}
              >
                <FolderPlus className="w-4 h-4 text-violet-500 mx-1" />
                <input
                  type="text"
                  value={newCollectionName}
                  onChange={(e) => setNewCollectionName(e.target.value)}
                  placeholder={t.newCollectionPlaceholder}
                  className={`flex-1 min-w-[180px] px-3 py-1.5 rounded-lg border text-xs focus:outline-none focus:border-violet-500 ${field}`}
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-medium cursor-pointer"
                >
                  {t.addCollection}
                </button>
              </form>

              <form onSubmit={handleAddLink} className={`rounded-2xl border p-5 space-y-3 ${surface}`}>
                <h2 className="text-sm font-semibold">{t.welcomeAdd(user.name)}</h2>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                  <input
                    type="url"
                    required
                    value={newUrl}
                    onChange={(e) => setNewUrl(e.target.value)}
                    placeholder={t.urlPlaceholder}
                    className={`md:col-span-5 px-3 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-violet-500 ${field}`}
                  />
                  <input
                    type="text"
                    value={newNotes}
                    onChange={(e) => setNewNotes(e.target.value)}
                    placeholder={t.notePlaceholder}
                    className={`md:col-span-3 px-3 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-violet-500 ${field}`}
                  />
                  <select
                    value={newCollectionId}
                    onChange={(e) => setNewCollectionId(e.target.value)}
                    className={`md:col-span-2 px-3 py-2.5 rounded-xl border text-sm ${field}`}
                  >
                    <option value="">{t.noCollection}</option>
                    {collections.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    disabled={adding}
                    className="md:col-span-2 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium disabled:opacity-50 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    {adding ? t.probing : t.save}
                  </button>
                </div>
              </form>

              <div className="flex flex-wrap gap-2">
                <div className="relative flex-1 min-w-[200px]">
                  <Search
                    className={`w-4 h-4 text-slate-500 absolute top-3 ${isRtl ? 'right-3' : 'left-3'}`}
                  />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && fetchLinks(token, search, selectedCollection)}
                    placeholder={t.searchPlaceholder}
                    className={`w-full py-2.5 rounded-xl border text-sm focus:outline-none focus:border-violet-500 ${
                      isRtl ? 'pr-10 pl-3' : 'pl-10 pr-3'
                    } ${field}`}
                  />
                </div>
                <select
                  value={selectedCollection}
                  onChange={(e) => {
                    setSelectedCollection(e.target.value);
                    fetchLinks(token, search, e.target.value);
                  }}
                  className={`px-3 py-2.5 rounded-xl border text-sm ${field}`}
                >
                  <option value="">{t.allCollections}</option>
                  {collections.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => fetchLinks(token, search, selectedCollection)}
                  className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm cursor-pointer"
                >
                  {t.filter}
                </button>
              </div>

              <div className="space-y-3">
                {links.length === 0 ? (
                  <div className={`text-center py-12 rounded-2xl border border-dashed text-sm ${mutedText} ${surface}`}>
                    {t.noLinks}
                  </div>
                ) : (
                  links.map((link) => (
                    <div
                      key={link.id}
                      className={`rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${surface}`}
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                              link.status === 'ACTIVE'
                                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                                : 'bg-rose-500/15 text-rose-700 dark:text-rose-400'
                            }`}
                          >
                            {link.status}
                          </span>
                          {link.http_status && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-violet-600/15 text-violet-700 dark:text-violet-300">
                              {t.httpLabel} {link.http_status}
                            </span>
                          )}
                          <h3 className="text-sm font-semibold truncate">{link.title || link.original_url}</h3>
                        </div>
                        <p className={`text-xs truncate ${mutedText}`}>{link.original_url}</p>
                        {link.notes && (
                          <p className={`text-xs ${isDark ? 'text-violet-300' : 'text-violet-700'}`}>{link.notes}</p>
                        )}
                        <p className={`text-[11px] ${mutedText}`}>
                          {t.clicksLabel}: {link.clicks_count || 0} • {t.codeLabel}: {link.short_code}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => handleCopyShort(link)}
                          title={t.copyShort}
                          className="p-2 rounded-lg bg-violet-600/15 hover:bg-violet-600/25 text-violet-700 dark:text-violet-300 cursor-pointer"
                        >
                          {copiedId === link.id ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                        </button>
                        <a
                          href={`${API_URL}/r/${link.short_code}`}
                          target="_blank"
                          rel="noreferrer"
                          title={t.openShort}
                          className="p-2 rounded-lg bg-violet-600/15 hover:bg-violet-600/25 text-violet-700 dark:text-violet-300"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                        <button
                          onClick={() => handleRecheck(link.id)}
                          title={t.recheck}
                          className="p-2 rounded-lg bg-violet-600/15 hover:bg-violet-600/25 text-violet-700 dark:text-violet-300 cursor-pointer"
                        >
                          <RefreshCw className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleReport(link.id)}
                          title={t.report}
                          className="p-2 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-700 dark:text-amber-400 cursor-pointer"
                        >
                          <Flag className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(link.id)}
                          title={t.deleteLink}
                          className="p-2 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-700 dark:text-rose-400 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-4">
              {!analytics ? (
                <p className={`text-sm ${mutedText}`}>{t.loadingAnalytics}</p>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className={`rounded-2xl border p-5 ${surface}`}>
                      <p className={`text-xs ${mutedText}`}>{t.totalLinks}</p>
                      <p className="text-3xl font-bold mt-1">{analytics.totalLinks}</p>
                    </div>
                    <div className={`rounded-2xl border p-5 ${surface}`}>
                      <p className={`text-xs ${mutedText}`}>{t.totalClicks}</p>
                      <p className="text-3xl font-bold mt-1 text-violet-600 dark:text-violet-400">
                        {analytics.totalClicks}
                      </p>
                    </div>
                  </div>
                  <div className={`rounded-2xl border p-5 space-y-3 ${surface}`}>
                    <h3 className="text-sm font-semibold">{t.topLinks}</h3>
                    {analytics.topLinks.length === 0 ? (
                      <p className={`text-xs ${mutedText}`}>{t.noClicks}</p>
                    ) : (
                      <div className="space-y-2">
                        {analytics.topLinks.map((l) => (
                          <div key={l.id} className="flex items-center justify-between text-sm rounded-xl p-3 border border-purple-400/20">
                            <span className="truncate">{l.title || l.original_url}</span>
                            <span className="px-2.5 py-1 rounded-lg bg-violet-600/15 text-violet-700 dark:text-violet-300 text-xs font-semibold">
                              {l.clicks}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          )}

          {activeTab === 'admin' && user.role === 'ADMIN' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className={`rounded-2xl border p-5 ${surface}`}>
                <p className={`text-xs ${mutedText}`}>{t.users}</p>
                <p className="text-2xl font-bold mt-1">{adminData?.users?.length ?? 0}</p>
              </div>
              <div className={`rounded-2xl border p-5 ${surface}`}>
                <p className={`text-xs ${mutedText}`}>{t.allLinks}</p>
                <p className="text-2xl font-bold mt-1">{adminData?.links?.length ?? 0}</p>
              </div>
              <div className={`rounded-2xl border p-5 ${surface}`}>
                <p className={`text-xs ${mutedText}`}>{t.reports}</p>
                <p className="text-2xl font-bold mt-1 text-violet-600 dark:text-violet-400">
                  {adminData?.reports?.length ?? 0}
                </p>
              </div>
            </div>
          )}
        </main>
      )}

      <footer
        className={`border-t ${
          isDark ? 'bg-[#0b0714]/80 border-purple-400/15' : 'bg-white/90 border-purple-200/80'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="space-y-0.5 text-center sm:text-start">
            <p className="font-semibold">LinkScope</p>
            <p className={mutedText}>{t.footerNote}</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span className={`font-mono ${mutedText}`}>{t.footerStack}</span>
            {!user && (
              <>
                <button
                  onClick={() => openAuth('login')}
                  className="text-violet-600 dark:text-violet-400 hover:underline cursor-pointer"
                >
                  {t.signIn}
                </button>
                <button
                  onClick={() => openAuth('register')}
                  className="text-violet-600 dark:text-violet-400 hover:underline cursor-pointer"
                >
                  {t.register}
                </button>
              </>
            )}
          </div>
        </div>
      </footer>

      {authModalOpen && !user && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-md rounded-2xl border p-6 space-y-5 relative ${surface}`}>
            <button
              onClick={() => setAuthModalOpen(false)}
              className={`absolute top-4 p-1.5 rounded-lg ${mutedText} hover:text-violet-500 cursor-pointer ${
                isRtl ? 'left-4' : 'right-4'
              }`}
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex p-1 rounded-xl border border-purple-400/20 bg-purple-950/10">
              <button
                onClick={() => setAuthMode('login')}
                className={`flex-1 py-2 text-sm rounded-lg cursor-pointer ${
                  authMode === 'login' ? 'bg-violet-600 text-white font-medium' : mutedText
                }`}
              >
                {t.signIn}
              </button>
              <button
                onClick={() => setAuthMode('register')}
                className={`flex-1 py-2 text-sm rounded-lg cursor-pointer ${
                  authMode === 'register' ? 'bg-violet-600 text-white font-medium' : mutedText
                }`}
              >
                {t.register}
              </button>
            </div>

            <form onSubmit={handleAuth} className="space-y-4">
              {authMode === 'register' && (
                <div>
                  <label className={`block text-xs mb-1 ${mutedText}`}>{t.fullName}</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className={`w-full px-3 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-violet-500 ${field}`}
                  />
                </div>
              )}
              <div>
                <label className={`block text-xs mb-1 ${mutedText}`}>{t.email}</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.emailPlaceholder}
                  className={`w-full px-3 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-violet-500 ${field}`}
                />
              </div>
              <div>
                <label className={`block text-xs mb-1 ${mutedText}`}>{t.password}</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full px-3 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-violet-500 ${field}`}
                />
              </div>
              {authError && (
                <p className="text-xs text-rose-600 dark:text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-lg p-2.5">
                  {authError}
                </p>
              )}
              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium disabled:opacity-50 cursor-pointer"
              >
                {authLoading ? t.working : authMode === 'login' ? t.signIn : t.register}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}