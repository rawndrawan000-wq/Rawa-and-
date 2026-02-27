
import React, { useState, useEffect, useRef } from 'react';
import { 
  Mail, Lock, Eye, EyeOff, Globe, ArrowRight, ShieldCheck, 
  RefreshCw, Check, CheckCircle2, AlertCircle, Home, 
  Briefcase, Users, Headphones, User, Bell, Info, ExternalLink,
  ChevronLeft, Award, TrendingUp, DollarSign, Wallet, Megaphone, 
  Copy, ChevronDown, ShoppingCart, Phone, Building2, Gift, Download,
  Volume2, ChevronRight, LogOut, CreditCard, Search, Folder,
  QrCode, Camera, Upload, Image as ImageIcon, Timer, X, Info as InfoIcon,
  Coins, Banknote
} from 'lucide-react';
import { COUNTRIES } from './constants/countries';
import { LoginMethod, Country } from './types';

// تعيين اسم مستعار للأيقونة لتفادي خطأ التكرار السابق
const ChevronRightIcon = ChevronRight;

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'tv-ticker-tape': any;
    }
  }
}

type Step = 'LOGIN' | 'SUCCESS' | 'DASHBOARD' | 'ADMIN_LOGIN' | 'ADMIN_DASHBOARD';
type Tab = 'HOME' | 'PROJECT' | 'SUPPORT' | 'ME';
type Language = 'AR' | 'EN';

interface PurchasedProject {
  id: number;
  vipId: number;
  label: string;
  purchaseDate: number; // timestamp
  cycleDays: number;
  dailyProfit: number;
  price: number;
  status: 'ACTIVE' | 'COMPLETED';
  accumulatedProfit: number;
  lastProfitUpdate: number; // timestamp
  lastReleaseDate: number; // timestamp
}

const translations = {
  AR: {
    welcome: "مرحباً بك",
    loginSub: "سجل دخولك للوصول إلى عالم Quantum Grow",
    email: "إيميل",
    password: "كلمة المرور",
    login: "دخول",
    googleLogin: "تسجيل بحساب Google",
    successTitle: "تم بنجاح!",
    goToHome: "الانتقال للرئيسية",
    companyProfile: "من نحن",
    projectHall: "قاعة المشروع",
    dailyProfit: "الربح اليومي",
    price: "سعر",
    buyNow: "اشتري الآن",
    home: "بيت",
    project: "مشروع",
    team: "الفريق",
    service: "خدمة",
    me: "أنا",
    support: "الدعم",
    contactSupport: "تواصل مع الدعم",
    supportDesc: "فريق الدعم الفني متاح لمساعدتك على مدار الساعة عبر التيليجرام.",
    totalBalance: "الرصيد الإجمالي",
    rechargeAmount: "مبلغ إعادة الشحن",
    basicAccount: "الحساب الأساسي",
    withdrawAccount: "حساب السحب",
    recharge: "تعبئة رصيد",
    withdraw: "ينسحب",
    logout: "خروج",
    langName: "عربي",
    langToggle: "English",
    companyDesc1: `من نحن: حيث يلتقي الذكاء الاصطناعي بالثروة
رؤيتنا العالمية
في Quantum grow، نحن لا نتنبأ بالمستقبل، بل نصنعه. مهمتنا هي إعادة صياغة مفهوم الاستثمار عبر إلغاء الحدود الجغرافية والتعقيدات التقنية. نحن نؤمن بأن القوة المالية يجب أن تكون متاحة لكل شخص يمتلك طموحاً، وذلك عبر دمج التكنولوجيا المتطورة في صلب العمليات المالية اليومية.
قوة التداول الخوارزمي
في عالم مالي يتحرك بسرعة الضوء، لم تعد القرارات البشرية كافية لمواكبة تقلبات السوق. لذا، قمنا بتطوير روبوتات تداول (AI Bots) فائقة الذكاء، صممها نخبة من خبراء الرياضيات ومحللي البيانات. هذه الخوارزميات تعمل على مدار الساعة لتحليل الأسواق العالمية واقتناص الفرص في:
المعادن الثمينة: الذهب والفضة.
الطاقة والسلع: النفط الخام والغاز الطبيعي.
الأسهم العالمية: كبرى الشركات التكنولوجية والصناعية.
الأصول الرقمية: العملات المشفرة الأكثر استقراراً.`,
    companyDesc2: `لماذا يستثمر معنا العالم؟
دقة التنفيذ: نظامنا مبرمج على استراتيجيات حسابية صارمة، مما يلغي تماماً عنصر الخوف أو الطمع البشري، ويضمن تنفيذ صفقات مبنية على البيانات فقط.
عوائد يومية مستدامة: بفضل تقنية "التداول عالي التردد"، تستطيع خوارزمياتنا تحقيق عوائد يومية تبدأ من 10%، مع التركيز الكامل على نمو رأس المال واستقراره.
حرية مالية بلا حدود (USDT): نعتمد بشكل حصري على عملة USDT لضمان سرعة الإيداع والسحب الفوري من أي مكان في العالم، مع الحفاظ على أعلى مستويات الخصوصية والأمان.
أمان من الدرجة المؤسساتية: نستخدم أحدث بروتوكولات التشفير لحماية الأصول الرقمية، مع نظام إدارة مخاطر يضمن الحفاظ على توازن المحفظة الاستثمارية.
قيمنا الجوهرية
الابتكار: تحديث مستمر للشبكات العصبية الخاصة بالروبوتات لمواكبة تغيرات السوق.
الشفافية: إمكانية متابعة الأداء والنتائج اليومية بكل وضوح وسهولة.
الدعم العالمي: فريق دعم متخصص متاح على مدار الساعة لخدمة المستثمرين بكافة اللغات وتسهيل عمليات الإيداع والسحب عبر الـ USDT.
ابدأ رحلتك اليوم
المستقبل لمن يمتلك الأدوات الصحيحة. سواء كنت تبدأ بمبلغ 50$ أو تطمح لاستثمار 100000$، فإن ذكاءنا الاصطناعي جاهز ليعمل لأجلك. انضم إلى آلاف المستثمرين العالميين الذين اختاروا الدخل السلبي الذكي.`,
    availableProjects: "المشاريع المتاحة",
    purchaseHistory: "تاريخ شراء",
    investmentCycle: "دورة الاستثمار",
    dailyLimit: "عدد الاستثمارات المتاحة يوميا",
    cycleUnit: "يوم",
    unlimited: "غير محدود",
    withdrawSub: "سحب 24 ساعة",
    withdrawMethod: "طريقة السحب",
    quota: "الحصة (المبلغ)",
    withdrawAddress: "عنوان السحب",
    fees: "مصاريف",
    received: "تلقى فعلاً",
    confirm: "يتأكد",
    premiumMember: "عضو Quantum Grow المميز",
    emailPlaceholder: "البريد الإلكتروني",
    copyAddress: "نسخ العنوان",
    rechargeNetwork: "اختر شبكة الإيداع",
    minRecharge: "الحد الأدنى للإيداع هو 1 USDT",
    copied: "تم النسخ",
    enterTransferredAmount: "أدخل المبلغ الذي تم تحويله",
    amountPlaceholder: "أدخل القيمة هنا",
    rechargePending: "تم إرسال طلبك بنجاح. سيقوم المسؤول بمراجعة الطلب وإضافة الرصيد لحسابك خلال دقائق.",
    withdrawPending: "تم إرسال طلب السحب بنجاح. عادة ما تستغرق العملية 24 ساعة للمراجعة والتحويل إلى محفظتك.",
    errorSending: "حدث خطأ أثناء الاتصال. يرجى المحاولة مرة أخرى.",
    insufficientBalance: "ليس لديك رصيد كاف و ينتقل إلى خانة الإيداع قم بشحن حسابك ثم أعد المحاولة",
    insufficientWithdraw: "رصيدك المتاح غير كافٍ لإتمام عملية السحب. الأرباح الحالية مقفلة حتى انتهاء الدورة.",
    purchaseSuccess: "تم شراء المشروع بنجاح! بدأت دورة الاستثمار.",
    activeInvestments: "الاستثمارات النشطة",
    remainingTime: "الوقت المتبقي",
    completed: "مكتمل",
    productDetails: "تفاصيل المنتج",
    purchaseRange: "نطاق مبلغ الشراء",
    benefitType: "نوع المنفعة",
    benefitDesc: "يتم إرجاع الفائدة على أساس يومي ويتم سداد أصل المبلغ عند الاستحقاق",
    totalProfit: "إجمالي الربح",
    fixedIncome: "دخل ثابت",
    availableBalance: "الرصيد المتوفر",
    enterAmount: "أدخل المبلغ",
    startNow: "ابدأ الآن",
    balanceDetails: "تفاصيل الرصيد",
    lockedProfits: "الأرباح المقفلة",
    lockedBalance: "الرصيد المقفل",
    availableForUse: "الرصيد المتاح للاستخدام",
    lockedNote: "ملاحظة: تضاف الأرباح يومياً إلى الرصيد الإجمالي وتصبح متاحة للسحب أو للاستخدام يومياً، بينما يتم استرداد أصل المبلغ بعد انتهاء دورة الاستثمار (77 يوم).",
    close: "إغلاق",
    rechargeAndEarn: "اشحن واكسب المال",
    rank: "درجة",
    dailyReturnRate: "العائد اليومي",
    investmentTable: "جدول الاستثمارات",
    addressPlaceholder: "أدخل عنوان المحفظة USDT",
    phone: "رقم الهاتف",
    phonePlaceholder: "+رمز البلد الرقم",
    loginWithEmail: "تسجيل بالبريد",
    loginWithPhone: "تسجيل بالهاتف",
    userId: "معرف المستخدم",
    adminPanel: "لوحة التحكم",
    adminPassword: "كلمة سر المسؤول",
    usersList: "قائمة المستخدمين",
    updateBalance: "تعديل الرصيد",
    save: "حفظ",
    back: "رجوع"
  },
  EN: {
    welcome: "Welcome",
    loginSub: "Log in to access the world of Quantum Grow",
    email: "Email",
    password: "Password",
    login: "Login",
    googleLogin: "Sign in with Google",
    successTitle: "Success!",
    goToHome: "Go to Home",
    companyProfile: "About Us",
    projectHall: "Project Hall",
    dailyProfit: "Daily Profit",
    price: "Price",
    buyNow: "Buy Now",
    home: "Home",
    project: "Project",
    team: "Team",
    service: "Service",
    me: "Me",
    support: "Support",
    contactSupport: "Contact Support",
    supportDesc: "Our technical support team is available 24/7 to assist you via Telegram.",
    totalBalance: "Total Balance",
    rechargeAmount: "Recharge Amount",
    basicAccount: "Basic Account",
    withdrawAccount: "Withdraw Account",
    recharge: "Recharge",
    withdraw: "Withdraw",
    logout: "Logout",
    langName: "English",
    langToggle: "عربي",
    companyDesc1: `About Us: Where AI Meets Wealth
Our Global Vision
At Quantum grow, we don't predict the future, we create it. Our mission is to redefine the concept of investment by eliminating geographical boundaries and technical complexities. We believe that financial power should be accessible to everyone with ambition, by integrating cutting-edge technology into the core of daily financial operations.
The Power of Algorithmic Trading
In a financial world moving at the speed of light, human decisions are no longer enough to keep up with market fluctuations. Therefore, we have developed super-intelligent trading robots (AI Bots), designed by an elite group of mathematicians and data analysts. These algorithms work around the clock to analyze global markets and seize opportunities in:
Precious Metals: Gold and Silver.
Energy and Commodities: Crude Oil and Natural Gas.
Global Stocks: Major technological and industrial companies.
Digital Assets: The most stable cryptocurrencies.`,
    companyDesc2: `Why Does the World Invest with Us?
Execution Precision: Our system is programmed on strict mathematical strategies, completely eliminating the human element of fear or greed, and ensuring the execution of deals based on data only.
Sustainable Daily Returns: Thanks to 'High-Frequency Trading' technology, our algorithms can achieve daily returns starting from 10%, with full focus on capital growth and stability.
Financial Freedom Without Borders (USDT): We rely exclusively on USDT to ensure speed of deposit and instant withdrawal from anywhere in the world, while maintaining the highest levels of privacy and security.
Institutional-Grade Security: We use the latest encryption protocols to protect digital assets, with a risk management system that ensures the balance of the investment portfolio is maintained.
Our Core Values
Innovation: Continuous updating of the robots' neural networks to keep pace with market changes.
Transparency: The ability to follow daily performance and results with complete clarity and ease.
Global Support: A dedicated support team available around the clock to serve investors in all languages and facilitate deposit and withdrawal operations via USDT.
Start Your Journey Today
The future belongs to those who possess the right tools. Whether you are starting with $50 or aiming to invest $100,000, our artificial intelligence is ready to work for you. Join thousands of global investors who have chosen smart passive income.`,
    availableProjects: "Available Projects",
    purchaseHistory: "Purchase History",
    investmentCycle: "Investment Cycle",
    dailyLimit: "Daily Investment Limit",
    cycleUnit: "Days",
    unlimited: "Unlimited",
    withdrawSub: "24-Hour Withdrawal",
    withdrawMethod: "Withdrawal Method",
    quota: "Quota (Amount)",
    withdrawAddress: "Withdrawal Address",
    fees: "Fees",
    received: "Actually Received",
    confirm: "Confirm",
    premiumMember: "Quantum Grow Premium Member",
    emailPlaceholder: "Email Address",
    copyAddress: "Copy Address",
    rechargeNetwork: "Select Recharge Network",
    minRecharge: "Minimum recharge is 1 USDT",
    copied: "Copied",
    enterTransferredAmount: "Enter the amount transferred",
    amountPlaceholder: "Enter value here",
    rechargePending: "Your request has been submitted. Admin will review the request and add balance to your account soon.",
    withdrawPending: "Withdrawal request submitted successfully. The process usually takes 24 hours for review and transfer to your wallet.",
    errorSending: "Error connecting. Please try again.",
    insufficientBalance: "Insufficient balance, moving to deposit section. Please recharge your account and try again.",
    insufficientWithdraw: "Your available balance is insufficient for withdrawal. Current profits are locked until the cycle ends.",
    purchaseSuccess: "Project purchased successfully! Investment cycle started.",
    activeInvestments: "Active Investments",
    remainingTime: "Remaining Time",
    completed: "Completed",
    productDetails: "Product Details",
    purchaseRange: "Purchase Range",
    benefitType: "Benefit Type",
    benefitDesc: "Interest is returned daily and principal is repaid at maturity",
    totalProfit: "Total Profit",
    fixedIncome: "Fixed Income",
    availableBalance: "Available Balance",
    enterAmount: "Enter Amount",
    startNow: "Start Now",
    balanceDetails: "Balance Details",
    lockedProfits: "Locked Profits",
    lockedBalance: "Locked Balance",
    availableForUse: "Available Balance",
    lockedNote: "Note: Profits are added daily to your total balance and become available for withdrawal or use daily, while the principal is returned after the investment cycle (77 days) ends.",
    close: "Close",
    rechargeAndEarn: "Recharge and Earn Money",
    rank: "Rank",
    dailyReturnRate: "Daily Return",
    investmentTable: "Investment Table",
    addressPlaceholder: "Enter USDT wallet address",
    phone: "Phone Number",
    phonePlaceholder: "+Country Code Number",
    loginWithEmail: "Login with Email",
    loginWithPhone: "Login with Phone",
    userId: "User ID",
    adminPanel: "Admin Panel",
    adminPassword: "Admin Password",
    usersList: "Users List",
    updateBalance: "Update Balance",
    save: "Save",
    back: "Back"
  }
};

const TradingViewTicker: React.FC = () => {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (container.current && !container.current.querySelector('script')) {
      const script = document.createElement("script");
      script.src = "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js";
      script.type = "text/javascript";
      script.async = true;
      script.innerHTML = JSON.stringify({
        "symbols": [
          { "proName": "FX:EURUSD", "title": "EUR/USD" },
          { "proName": "BINANCE:BTCUSDT", "title": "BTC/USD" },
          { "proName": "BINANCE:ETHUSDT", "title": "ETH/USD" },
          { "proName": "OANDA:SPX500USD", "title": "S&P 500" },
          { "proName": "OANDA:NAS100USD", "title": "Nasdaq 100" }
        ],
        "showSymbolLogo": true,
        "colorTheme": "light",
        "isTransparent": false,
        "displayMode": "adaptive",
        "locale": "en"
      });
      container.current.appendChild(script);
    }
  }, []);

  return (
    <div className="tradingview-widget-container" ref={container}>
      <div className="tradingview-widget-container__widget"></div>
    </div>
  );
};

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('AR');
  const [step, setStep] = useState<Step>('LOGIN');
  const [activeTab, setActiveTab] = useState<Tab>('HOME');
  const [showPassword, setShowPassword] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [showRecharge, setShowRecharge] = useState(false);
  const [showBalanceModal, setShowBalanceModal] = useState(false);
  const [selectedVipDetails, setSelectedVipDetails] = useState<any>(null);
  const [purchaseAmount, setPurchaseAmount] = useState<string>('');
  
  const [selectedNetwork, setSelectedNetwork] = useState<'TRC20' | 'BEP20'>('TRC20');
  const [isCopied, setIsCopied] = useState(false);
  const [isSubmittingRecharge, setIsSubmittingRecharge] = useState(false);
  const [rechargeSuccess, setRechargeSuccess] = useState(false);

  const [isSubmittingWithdraw, setIsSubmittingWithdraw] = useState(false);
  const [withdrawSuccess, setWithdrawSuccess] = useState(false);
  const [withdrawAmountInput, setWithdrawAmountInput] = useState<string>('');
  const [withdrawAddressInput, setWithdrawAddressInput] = useState<string>('');
  
  const [rechargeAmountInput, setRechargeAmountInput] = useState<string>('');

  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [loginMethod, setLoginMethod] = useState<LoginMethod>(LoginMethod.PHONE);
  const [userId, setUserId] = useState<string | null>(null);
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [adminUsers, setAdminUsers] = useState<any[]>([]);
  const [adminDeposits, setAdminDeposits] = useState<any[]>([]);
  const [adminWithdrawals, setAdminWithdrawals] = useState<any[]>([]);
  const [adminTab, setAdminTab] = useState<'USERS' | 'DEPOSITS' | 'WITHDRAWALS' | 'LOGS'>('USERS');
  const [adminSearchQuery, setAdminSearchQuery] = useState('');
  const [logoClicks, setLogoClicks] = useState(0);

  useEffect(() => {
    const handleResizeError = (e: ErrorEvent) => {
      if (e.message === 'ResizeObserver loop completed with undelivered notifications.' || 
          e.message === 'ResizeObserver loop limit exceeded') {
        const resizeObserverErrDiv = document.getElementById('webpack-dev-server-client-overlay-div');
        const resizeObserverErr = document.getElementById('webpack-dev-server-client-overlay');
        if (resizeObserverErr) resizeObserverErr.setAttribute('style', 'display: none');
        if (resizeObserverErrDiv) resizeObserverErrDiv.setAttribute('style', 'display: none');
        e.stopImmediatePropagation();
      }
    };
    window.addEventListener('error', handleResizeError);
    return () => window.removeEventListener('error', handleResizeError);
  }, []);

  const handleLogoClick = () => {
    const newClicks = logoClicks + 1;
    setLogoClicks(newClicks);
    if (newClicks >= 5) {
      setStep('ADMIN_LOGIN');
      setLogoClicks(0);
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await fetch('/api/admin/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: adminPassword })
      });
      const data = await response.json();
      if (data.success) {
        setAdminUsers(data.users);
        setAdminDeposits(data.depositRequests);
        setAdminWithdrawals(data.withdrawRequests);
        setStep('ADMIN_DASHBOARD');
      } else {
        alert("كلمة السر خاطئة");
      }
    } catch (err) {
      alert("خطأ في الاتصال");
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateUserBalance = async (identifier: string, amount: string) => {
    try {
      const response = await fetch('/api/admin/update-balance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: adminPassword, identifier, amount })
      });
      const data = await response.json();
      if (data.success) {
        alert("تم تحديث الرصيد بنجاح");
        // Refresh admin data
        const res = await fetch('/api/admin/data', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password: adminPassword })
        });
        const d = await res.json();
        setAdminUsers(d.users);
        setAdminDeposits(d.depositRequests);
        setAdminWithdrawals(d.withdrawRequests);
      }
    } catch (err) {
      alert("خطأ في التحديث");
    }
  };

  const AdminDashboard = () => {
    const renderUserBalanceEditor = (identifier: string) => {
      const user = adminUsers.find(u => u.identifier === identifier);
      if (!user) return null;

      return (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex justify-between items-center mb-3">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-gray-400 uppercase">{language === 'AR' ? 'ايدي المستخدم' : 'User ID'}</span>
              <span className="text-xs font-bold text-gray-600">{user.id}</span>
            </div>
            <div className="text-right flex flex-col">
              <span className="text-[10px] font-bold text-gray-400 uppercase">{language === 'AR' ? 'الرصيد الحالي' : 'Current Balance'}</span>
              <span className="text-sm font-black text-[#39D353]">{user.availableBalance.toFixed(2)} USDT</span>
            </div>
          </div>
          <div className="flex gap-2">
            <input 
              type="number" 
              placeholder={t.updateBalance}
              className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-green-200"
              id={`balance-${identifier}`}
            />
            <button 
              onClick={() => {
                const input = document.getElementById(`balance-${identifier}`) as HTMLInputElement;
                handleUpdateUserBalance(identifier, input.value);
              }}
              className="bg-[#39D353] text-white px-6 py-2 rounded-xl font-bold text-sm shadow-md active:scale-95 transition-all"
            >
              {t.save}
            </button>
          </div>
        </div>
      );
    };

    return (
      <div className="min-h-screen bg-gray-50 p-4 pb-20 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-black text-gray-800">{t.adminPanel}</h1>
            <button onClick={() => setStep('LOGIN')} className="text-gray-500 font-bold">{t.back}</button>
          </div>

          <div className="flex bg-white p-1 rounded-2xl mb-6 shadow-sm border border-gray-100 overflow-x-auto">
            <button 
              onClick={() => setAdminTab('USERS')}
              className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${adminTab === 'USERS' ? 'bg-[#39D353] text-white shadow-md' : 'text-gray-400'}`}
            >
              {language === 'AR' ? 'المستخدمين' : 'Users'}
            </button>
            <button 
              onClick={() => setAdminTab('LOGS')}
              className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${adminTab === 'LOGS' ? 'bg-[#39D353] text-white shadow-md' : 'text-gray-400'}`}
            >
              {language === 'AR' ? 'سجلات النشاط' : 'User Logs'}
            </button>
            <button 
              onClick={() => setAdminTab('DEPOSITS')}
              className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${adminTab === 'DEPOSITS' ? 'bg-[#39D353] text-white shadow-md' : 'text-gray-400'}`}
            >
              {language === 'AR' ? 'الإيداعات' : 'Deposits'}
            </button>
            <button 
              onClick={() => setAdminTab('WITHDRAWALS')}
              className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${adminTab === 'WITHDRAWALS' ? 'bg-[#39D353] text-white shadow-md' : 'text-gray-400'}`}
            >
              {language === 'AR' ? 'السحوبات' : 'Withdrawals'}
            </button>
          </div>

          <div className="relative mb-8">
            <div className={`absolute ${language === 'AR' ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-gray-400`}>
              <Search size={20} />
            </div>
            <input 
              type="text"
              placeholder={language === 'AR' ? 'البحث عن طريق ID أو البريد الإلكتروني...' : 'Search by ID or Email...'}
              value={adminSearchQuery}
              onChange={(e) => setAdminSearchQuery(e.target.value)}
              className={`w-full bg-white border border-gray-200 rounded-2xl py-4 ${language === 'AR' ? 'pr-12 pl-4' : 'pl-12 pr-4'} outline-none focus:ring-2 focus:ring-green-200 shadow-sm font-bold text-sm`}
            />
          </div>
          
          <div className="space-y-4">
            {adminTab === 'USERS' && adminUsers
              .filter(u => u.id.toLowerCase().includes(adminSearchQuery.toLowerCase()) || u.identifier.toLowerCase().includes(adminSearchQuery.toLowerCase()))
              .map((user) => (
              <div key={user.identifier} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-black text-gray-800">{user.identifier}</h3>
                  </div>
                </div>
                {renderUserBalanceEditor(user.identifier)}
              </div>
            ))}

            {adminTab === 'LOGS' && adminUsers
              .filter(u => u.id.toLowerCase().includes(adminSearchQuery.toLowerCase()) || u.identifier.toLowerCase().includes(adminSearchQuery.toLowerCase()))
              .map((user) => {
                const userDeposits = adminDeposits.filter(d => d.identifier === user.identifier);
                const userWithdrawals = adminWithdrawals.filter(w => w.identifier === user.identifier);
                const userProjects = user.purchasedProjects || [];

                return (
                  <div key={user.identifier} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 bg-gray-50/50 border-b border-gray-100 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center">
                          <Folder size={20} />
                        </div>
                        <div>
                          <h3 className="font-black text-gray-800 text-sm">{user.identifier}</h3>
                          <p className="text-[10px] font-bold text-gray-400">ID: {user.id}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-black text-[#39D353]">${user.availableBalance.toFixed(2)}</p>
                        <p className="text-[10px] font-bold text-gray-400">{language === 'AR' ? 'الرصيد' : 'Balance'}</p>
                      </div>
                    </div>
                    
                    <div className="p-6 space-y-6">
                      {/* Projects Activity */}
                      <div>
                        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                          <Briefcase size={12} /> {language === 'AR' ? 'المشاريع المشغلة' : 'Active Projects'}
                        </h4>
                        <div className="space-y-2">
                          {userProjects.length > 0 ? userProjects.map((p: any, idx: number) => (
                            <div key={idx} className="flex items-center justify-between p-3 bg-green-50/30 rounded-xl border border-green-100/50">
                              <span className="text-xs font-bold text-gray-700">{p.label}</span>
                              <span className="text-[10px] font-black text-green-600">${p.price}</span>
                            </div>
                          )) : (
                            <p className="text-[10px] text-gray-300 font-bold italic">{language === 'AR' ? 'لا توجد مشاريع' : 'No projects'}</p>
                          )}
                        </div>
                      </div>

                      {/* Financial Activity */}
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                            <ArrowRight size={12} className="text-blue-500" /> {language === 'AR' ? 'الإيداعات' : 'Deposits'}
                          </h4>
                          <div className="space-y-2">
                            {userDeposits.length > 0 ? userDeposits.map((d, idx) => (
                              <div key={idx} className="p-2 bg-blue-50/30 rounded-lg border border-blue-100/50">
                                <p className="text-[10px] font-black text-blue-600">+${d.amount}</p>
                                <p className="text-[8px] font-bold text-gray-400">{new Date(d.timestamp).toLocaleDateString()}</p>
                              </div>
                            )) : (
                              <p className="text-[10px] text-gray-300 font-bold italic">{language === 'AR' ? 'لا يوجد' : 'None'}</p>
                            )}
                          </div>
                        </div>
                        <div>
                          <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                            <ArrowRight size={12} className="text-red-500 rotate-180" /> {language === 'AR' ? 'السحوبات' : 'Withdrawals'}
                          </h4>
                          <div className="space-y-2">
                            {userWithdrawals.length > 0 ? userWithdrawals.map((w, idx) => (
                              <div key={idx} className="p-2 bg-red-50/30 rounded-lg border border-red-100/50">
                                <p className="text-[10px] font-black text-red-500">-${w.amount}</p>
                                <p className="text-[8px] font-bold text-gray-400">{new Date(w.timestamp).toLocaleDateString()}</p>
                              </div>
                            )) : (
                              <p className="text-[10px] text-gray-300 font-bold italic">{language === 'AR' ? 'لا يوجد' : 'None'}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

            {adminTab === 'DEPOSITS' && adminDeposits
              .filter(d => d.identifier.toLowerCase().includes(adminSearchQuery.toLowerCase()))
              .map((req, idx) => (
              <div key={idx} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="font-black text-gray-800">{req.identifier}</h3>
                    <p className="text-xs text-gray-400 font-bold">{new Date(req.timestamp).toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-black text-blue-600">+{req.amount} USDT</p>
                    <p className="text-[10px] font-bold text-gray-400 uppercase">{req.network}</p>
                  </div>
                </div>
                {renderUserBalanceEditor(req.identifier)}
              </div>
            ))}

            {adminTab === 'WITHDRAWALS' && adminWithdrawals
              .filter(w => w.identifier.toLowerCase().includes(adminSearchQuery.toLowerCase()))
              .map((req, idx) => (
              <div key={idx} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-black text-gray-800">{req.identifier}</h3>
                    <p className="text-xs text-gray-400 font-bold">{new Date(req.timestamp).toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-black text-red-500">-{req.amount} USDT</p>
                    <p className="text-[10px] font-bold text-gray-400 uppercase">{req.network}</p>
                  </div>
                </div>
                <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 mb-4">
                  <p className="text-[10px] text-gray-400 font-bold mb-1">{t.withdrawAddress}</p>
                  <p className="text-xs font-mono break-all text-gray-600">{req.address}</p>
                </div>
                {renderUserBalanceEditor(req.identifier)}
              </div>
            ))}

            {((adminTab === 'USERS' && adminUsers.length === 0) || 
              (adminTab === 'LOGS' && adminUsers.length === 0) ||
              (adminTab === 'DEPOSITS' && adminDeposits.length === 0) || 
              (adminTab === 'WITHDRAWALS' && adminWithdrawals.length === 0)) && (
              <div className="text-center py-12">
                <p className="text-gray-400 font-bold">{language === 'AR' ? 'لا توجد بيانات حالياً' : 'No data available'}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // App Logic States
  const [account, setAccount] = useState({
    balance: 0,
    projects: [] as PurchasedProject[]
  });
  
  const t = translations[language];
  const ADMIN_EMAIL = "rabeeradwaa97@gmail.com";
  const NETWORK_ADDRESSES = {
    TRC20: "TGVvbr47a7xomuPSuhUkPotmxdMAUD4WPN",
    BEP20: "0x76b7AcDF675611c9E36780608Fb93A51A8b78b5B"
  };

  const lockedBalance = account.projects
    .filter(p => p.status === 'ACTIVE')
    .reduce((sum, p) => sum + p.accumulatedProfit, 0);

  const totalDailyProfit = account.projects
    .filter(p => p.status === 'ACTIVE')
    .reduce((sum, p) => sum + p.dailyProfit, 0);
  const totalBalance = account.balance;

  useEffect(() => {
    document.documentElement.dir = language === 'AR' ? 'rtl' : 'ltr';
    document.documentElement.lang = language === 'AR' ? 'ar' : 'en';
  }, [language]);

  const syncWithServer = async (balance: number, projects: any[]) => {
    const identifier = loginMethod === LoginMethod.EMAIL ? email : phone;
    if (!identifier) return;

    try {
      await fetch('/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          identifier, 
          availableBalance: balance, 
          purchasedProjects: projects 
        })
      });
    } catch (err) {
      console.error('Sync failed:', err);
    }
  };

  // Sync state with server whenever it changes
  useEffect(() => {
    if (step === 'DASHBOARD' && userId) {
      syncWithServer(account.balance, account.projects);
    }
  }, [account, step, userId]);

  useEffect(() => {
    if (step === 'DASHBOARD') {
      const updateProfits = () => {
        const now = Date.now();
        const DAY_MS = 24 * 60 * 60 * 1000;

        setAccount(prev => {
          let addedBalance = 0;
          let changed = false;

          const nextProjects = prev.projects.map(p => {
            if (p.status !== 'ACTIVE') return p;

            const elapsed = now - p.lastProfitUpdate;
            if (elapsed >= DAY_MS) {
              const days = Math.floor(elapsed / DAY_MS);
              if (days > 0) {
                addedBalance += p.dailyProfit * days;
                changed = true;
                const updatedP = { 
                  ...p, 
                  accumulatedProfit: p.accumulatedProfit + (p.dailyProfit * days),
                  lastProfitUpdate: p.lastProfitUpdate + (days * DAY_MS) 
                };

                // Check for completion
                const totalDaysProcessed = Math.round((updatedP.lastProfitUpdate - p.purchaseDate) / DAY_MS);
                if (totalDaysProcessed >= p.cycleDays) {
                  addedBalance += p.price;
                  return { ...updatedP, status: 'COMPLETED' as const };
                }
                return updatedP;
              }
            }
            return p;
          });

          if (!changed) return prev;
          return {
            balance: prev.balance + addedBalance,
            projects: nextProjects
          };
        });
      };

      const interval = setInterval(updateProfits, 60000); // Check every 1 minute
      return () => clearInterval(interval);
    }
  }, [step]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'AR' ? 'EN' : 'AR');
  };

  const vipLevels = [
    { id: 1, price: 11.00, maxPrice: 110.00, daily: 1.10, rate: "10.00%", label: 'VIP1', cycleDays: 77, limit: t.unlimited },
    { id: 2, price: 111.00, maxPrice: 1110.00, daily: 11.10, rate: "10.00%", label: 'VIP2', cycleDays: 77, limit: t.unlimited },
    { id: 3, price: 333.00, maxPrice: 3330.00, daily: 36.63, rate: "11.00%", label: 'VIP3', cycleDays: 77, limit: t.unlimited },
    { id: 4, price: 777.00, maxPrice: 7770.00, daily: 93.24, rate: "12.00%", label: 'VIP4', cycleDays: 77, limit: t.unlimited },
    { id: 5, price: 1777.00, maxPrice: 17770.00, daily: 231.01, rate: "13.00%", label: 'VIP5', cycleDays: 77, limit: t.unlimited },
    { id: 6, price: 3777.00, maxPrice: 37770.00, daily: 528.78, rate: "14.00%", label: 'VIP6', cycleDays: 77, limit: t.unlimited },
    { id: 7, price: 7777.00, maxPrice: 77770.00, daily: 1166.55, rate: "15.00%", label: 'VIP7', cycleDays: 77, limit: t.unlimited },
    { id: 8, price: 17777.00, maxPrice: 177770.00, daily: 3022.09, rate: "17.00%", label: 'VIP8', cycleDays: 77, limit: t.unlimited },
    { id: 9, price: 37777.00, maxPrice: 377770.00, daily: 7555.40, rate: "20.00%", label: 'VIP9', cycleDays: 77, limit: t.unlimited },
    { id: 10, price: 77777.00, maxPrice: 777770.00, daily: 19444.25, rate: "25.00%", label: 'VIP10', cycleDays: 77, limit: t.unlimited },
  ];

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    const identifier = loginMethod === LoginMethod.EMAIL ? email : phone;

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, password })
      });

      const data = await response.json();

      if (data.success) {
        setUserId(data.user.id);
        setAccount({
          balance: data.user.availableBalance,
          projects: data.user.purchasedProjects
        });
        setStep('SUCCESS');
      } else {
        alert(data.message || (language === 'AR' ? "فشل تسجيل الدخول" : "Login failed"));
      }
    } catch (err) {
      console.error(err);
      alert(language === 'AR' ? "خطأ في الاتصال بالخادم" : "Server connection error");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy!', err);
    }
  };

  const handleRechargeConfirm = async () => {
    if (!rechargeAmountInput || parseFloat(rechargeAmountInput) <= 0) {
      alert(language === 'AR' ? "يرجى إدخال مبلغ صحيح" : "Please enter a valid amount");
      return;
    }
    setIsSubmittingRecharge(true);
    try {
      const formData = new FormData();
      formData.append('User_Account', email);
      formData.append('Network_Type', selectedNetwork);
      formData.append('Transferred_Amount', rechargeAmountInput);
      formData.append('_subject', `طلب إيداع جديد بقيمة ${rechargeAmountInput} USDT من: ${email}`);
      formData.append('_captcha', 'false');
      const response = await fetch(`https://formsubmit.co/ajax/${ADMIN_EMAIL}`, {
        method: 'POST',
        body: formData,
      });

      // Also send to internal API for admin panel
      await fetch('/api/deposit-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          identifier: email || phone,
          amount: rechargeAmountInput,
          network: selectedNetwork
        })
      });

      if (response.ok) {
        setRechargeSuccess(true);
        setRechargeAmountInput('');
      } else {
        throw new Error('Email delivery failed');
      }
    } catch (error) {
      console.error(error);
      alert(t.errorSending);
    } finally {
      setIsSubmittingRecharge(false);
    }
  };

  const handleWithdrawConfirm = async () => {
    const amount = parseFloat(withdrawAmountInput);
    if (!withdrawAmountInput || isNaN(amount) || amount <= 0) {
      alert(language === 'AR' ? "يرجى إدخال مبلغ سحب صحيح" : "Please enter a valid withdrawal amount");
      return;
    }

    if (!withdrawAddressInput || withdrawAddressInput.length < 10) {
      alert(language === 'AR' ? "يرجى إدخال عنوان محفظة صحيح" : "Please enter a valid wallet address");
      return;
    }

    if (account.balance < amount) {
      alert(t.insufficientWithdraw);
      return;
    }

    setIsSubmittingWithdraw(true);
    try {
      const formData = new FormData();
      formData.append('User_Account', email);
      formData.append('Network_Type', selectedNetwork);
      formData.append('Withdraw_Amount', withdrawAmountInput);
      formData.append('Wallet_Address', withdrawAddressInput);
      formData.append('_subject', `طلب سحب جديد بقيمة ${withdrawAmountInput} USDT من: ${email}`);
      formData.append('_captcha', 'false');

      const response = await fetch(`https://formsubmit.co/ajax/${ADMIN_EMAIL}`, {
        method: 'POST',
        body: formData,
      });

      // Also send to internal API for admin panel
      await fetch('/api/withdraw-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          identifier: email || phone,
          amount: withdrawAmountInput,
          address: withdrawAddressInput,
          network: selectedNetwork
        })
      });

      if (response.ok) {
        // Immediate deduction
        const newBalance = account.balance - amount;
        setAccount(prev => ({ ...prev, balance: newBalance }));
        syncWithServer(newBalance, account.projects);
        setWithdrawSuccess(true);
        setWithdrawAmountInput('');
        setWithdrawAddressInput('');
      } else {
        throw new Error('Withdrawal email failed');
      }
    } catch (error) {
      console.error(error);
      alert(t.errorSending);
    } finally {
      setIsSubmittingWithdraw(false);
    }
  };

  const confirmPurchase = () => {
    const amount = parseFloat(purchaseAmount);
    if (isNaN(amount) || amount < selectedVipDetails.price) {
      alert(language === 'AR' ? `الحد الأدنى للمبلغ هو ${selectedVipDetails.price}` : `Minimum amount is ${selectedVipDetails.price}`);
      return;
    }

    if (account.balance < amount) {
      alert(t.insufficientBalance);
      setSelectedVipDetails(null);
      setShowRecharge(true);
      return;
    }

    const newProject: PurchasedProject = {
      id: Date.now(),
      vipId: selectedVipDetails.id,
      label: selectedVipDetails.label,
      purchaseDate: Date.now(),
      cycleDays: selectedVipDetails.cycleDays,
      dailyProfit: selectedVipDetails.daily,
      price: amount,
      status: 'ACTIVE',
      accumulatedProfit: 0,
      lastProfitUpdate: Date.now(),
      lastReleaseDate: Date.now()
    };

    const newBalance = account.balance - amount;
    const newProjects = [...account.projects, newProject];
    
    setAccount({
      balance: newBalance,
      projects: newProjects
    });
    syncWithServer(newBalance, newProjects);
    
    alert(t.purchaseSuccess);
    setSelectedVipDetails(null);
    setPurchaseAmount('');
  };

  const BalanceDetailsModal = () => (
    <div className="fixed inset-0 z-[500] bg-black/60 backdrop-blur-sm flex items-center justify-center p-6 animate-in fade-in duration-300">
      <div className="bg-white rounded-[32px] w-full max-w-md overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
        <div className="bg-[#39D353] p-6 text-white flex justify-between items-center">
          <h3 className="text-xl font-black">{t.balanceDetails}</h3>
          <button onClick={() => setShowBalanceModal(false)} className="p-1 hover:bg-white/10 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>
        <div className="p-8 space-y-6">
          <div className="flex items-center justify-between p-4 bg-green-50/50 rounded-2xl border border-green-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center"><Lock size={20} /></div>
              <span className="font-bold text-gray-600">{t.lockedProfits}</span>
            </div>
            <span className="text-xl font-black text-[#39D353]">${lockedBalance.toFixed(2)}</span>
          </div>

          <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl flex gap-3">
            <InfoIcon className="text-amber-500 shrink-0" size={20} />
            <p className="text-amber-700 text-xs font-bold leading-relaxed">{t.lockedNote}</p>
          </div>

          <button onClick={() => setShowBalanceModal(false)} className="w-full bg-[#39D353] text-white py-4 rounded-full font-black shadow-lg">
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );

  const ProjectDetailsView = () => {
    const vip = selectedVipDetails;
    if (!vip) return null;

    return (
      <div className="fixed inset-0 z-[250] bg-gray-50 flex flex-col animate-in slide-in-from-bottom-8 duration-300">
        <header className="bg-[#39D353] text-white px-4 py-4 flex items-center justify-between sticky top-0 z-10">
          <button onClick={() => setSelectedVipDetails(null)} className="p-1">
            {language === 'AR' ? <ChevronRightIcon size={28} /> : <ChevronLeft size={28} />}
          </button>
          <h2 className="text-xl font-bold">{t.productDetails}</h2>
          <div className="w-10 h-10 bg-white rounded-full border border-green-400 shadow-sm overflow-hidden">
            <img src="https://i.ibb.co/9kBxDjh7/IMG-20260225-213436-707.jpg" className="w-full h-full object-cover" alt="Quantum Grow" referrerPolicy="no-referrer" />
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 relative overflow-hidden">
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-2xl font-black text-[#39D353]">{vip.label}</h3>
              <div className="w-24 h-24 bg-green-50 rounded-2xl overflow-hidden shadow-sm">
                <img src="https://i.ibb.co/9kBxDjh7/IMG-20260225-213436-707.jpg" className="w-full h-full object-cover" alt="Product" referrerPolicy="no-referrer" />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#39D353]"></div>
                  <span className="text-gray-500 font-bold">{t.purchaseRange}</span>
                </div>
                <span className="text-gray-800 font-black">${vip.price.toFixed(2)} ~ ${vip.maxPrice.toFixed(2)}</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#39D353]"></div>
                  <span className="text-gray-500 font-bold">{t.investmentCycle}</span>
                </div>
                <span className="text-gray-800 font-black">{vip.cycleDays} {t.cycleUnit}</span>
              </div>

              <div className="flex items-start justify-between text-sm border-t border-gray-50 pt-4">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#39D353] mt-1"></div>
                  <span className="text-gray-500 font-bold">{t.benefitType}</span>
                </div>
                <p className={`text-gray-600 font-medium text-xs max-w-[180px] ${language === 'AR' ? 'text-right' : 'text-left'}`}>
                  {t.benefitDesc}
                </p>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#39D353]"></div>
                  <span className="text-gray-500 font-bold">{t.dailyProfit}</span>
                </div>
                <span className="text-green-600 font-black">${vip.daily.toFixed(2)}</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#39D353]"></div>
                  <span className="text-gray-500 font-bold">{t.totalProfit}</span>
                </div>
                <span className="text-red-500 font-black">${(vip.daily * vip.cycleDays).toFixed(2)}</span>
              </div>

              <div className="flex items-center justify-between text-sm border-t border-gray-50 pt-4">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#39D353]"></div>
                  <span className="text-gray-500 font-bold">{t.fixedIncome}</span>
                </div>
                <span className="text-[#39D353] font-black">${vip.price.toFixed(2)} + ${(vip.daily * vip.cycleDays).toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-6">
            <div className="flex items-center gap-2">
              <span className="text-gray-500 font-bold text-sm">{t.availableBalance}:</span>
              <span className="text-[#39D353] font-black text-lg">${account.balance.toFixed(2)}</span>
            </div>

            <div className="relative">
              <input 
                type="number" 
                value={purchaseAmount}
                onChange={(e) => setPurchaseAmount(e.target.value)}
                placeholder={t.enterAmount}
                className={`w-full bg-gray-50 border border-gray-200 rounded-2xl py-5 px-6 outline-none focus:border-[#39D353] font-bold text-gray-800 text-center text-xl transition-all shadow-inner`}
              />
            </div>

            <button 
              onClick={confirmPurchase}
              className="w-full bg-[#39D353] hover:bg-[#2ebc47] text-white py-5 rounded-full font-black text-2xl shadow-xl shadow-green-100 transition-all active:scale-[0.98] mt-4"
            >
              {t.startNow}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const SectionHeader = ({ title, icon: Icon }: { title: string, icon?: any }) => (
    <div className={`flex ${language === 'AR' ? 'justify-end' : 'justify-start'} mb-4 px-4`}>
      <div className={`bg-gradient-to-r from-[#39D353] to-[#1a8a34] text-white py-2 flex items-center gap-2 shadow-md relative ${
        language === 'AR' ? 'pr-6 pl-12 rounded-l-full' : 'pl-6 pr-12 rounded-r-full'
      }`}>
        <span className="font-bold text-lg">{title}</span>
        {Icon && <Icon size={20} />}
      </div>
    </div>
  );

  const NetworkOption = ({ name, type, selected, onClick }: { name: string, type: 'TRC20' | 'BEP20', selected: boolean, onClick: () => void }) => (
    <button onClick={onClick} className={`w-full py-4 px-2 flex items-center gap-4 transition-colors ${selected ? 'bg-green-50/50' : 'bg-transparent'}`}>
      <div className="relative">
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm border border-gray-100">
          <img src="https://raw.githubusercontent.com/spothq/cryptocurrency-icons/master/128/color/usdt.png" className="w-6 h-6" alt="USDT" referrerPolicy="no-referrer" />
        </div>
        <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white flex items-center justify-center ${type === 'TRC20' ? 'bg-[#FF0013]' : 'bg-[#F3BA2F]'}`}>
          {type === 'TRC20' ? (
            <img src="https://raw.githubusercontent.com/spothq/cryptocurrency-icons/master/128/color/trx.png" className="w-3 h-3" alt="TRX" referrerPolicy="no-referrer" />
          ) : (
            <img src="https://raw.githubusercontent.com/spothq/cryptocurrency-icons/master/128/color/bnb.png" className="w-3 h-3" alt="BNB" referrerPolicy="no-referrer" />
          )}
        </div>
      </div>
      <span className={`text-lg font-bold ${selected ? 'text-[#39D353]' : 'text-gray-700'}`}>{name}</span>
      {selected && <Check size={20} className="mr-auto text-[#39D353]" />}
    </button>
  );

  const RechargeView = () => (
    <div className={`fixed inset-0 z-[200] bg-[#F8F9FA] flex flex-col animate-in duration-300 ${language === 'AR' ? 'slide-in-from-left' : 'slide-in-from-right'}`}>
      <div className="bg-[#39D353] px-4 py-4 flex items-center justify-between text-white">
        <button onClick={() => { setShowRecharge(false); setRechargeSuccess(false); }} className="p-1">
          {language === 'AR' ? <ChevronRightIcon size={28} /> : <ChevronLeft size={28} />}
        </button>
        <h2 className="text-xl font-bold">{t.recharge}</h2>
        <div className="w-10 h-10 bg-white rounded-full overflow-hidden shadow-sm">
          <img src="https://i.ibb.co/9kBxDjh7/IMG-20260225-213436-707.jpg" className="w-full h-full object-cover" alt="Quantum Grow" referrerPolicy="no-referrer" />
        </div>
      </div>
      <div className="p-4 space-y-6 overflow-y-auto pb-10">
        {rechargeSuccess ? (
          <div className="flex flex-col items-center justify-center py-10 px-6 text-center animate-in zoom-in-95 duration-500">
             <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6 shadow-sm">
                <CheckCircle2 size={48} />
             </div>
             <h3 className="text-xl font-black text-gray-800 mb-4">{t.successTitle}</h3>
             <p className="text-gray-600 font-bold leading-relaxed">{t.rechargePending}</p>
             <button onClick={() => { setShowRecharge(false); setRechargeSuccess(false); }} className="mt-10 w-full bg-[#39D353] text-white py-4 rounded-full font-black shadow-lg">
                {t.confirm}
             </button>
          </div>
        ) : (
          <>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col items-center">
              <div className="w-48 h-48 bg-white p-3 rounded-2xl shadow-inner border border-gray-50 mb-4 flex items-center justify-center">
                 <QrCode size={140} className="text-[#39D353]" />
              </div>
              <p className="text-xs text-gray-400 font-bold mb-6 text-center">{t.minRecharge}</p>
              <div className="w-full bg-gray-50 rounded-2xl p-4 flex items-center justify-between border border-dashed border-gray-200">
                 <div className="flex-1 overflow-hidden">
                   <span className="text-gray-400 text-[10px] block font-bold mb-1">{t.withdrawAddress} ({selectedNetwork})</span>
                   <p className="text-xs font-black text-gray-800 break-all">{NETWORK_ADDRESSES[selectedNetwork]}</p>
                 </div>
                 <button onClick={() => copyToClipboard(NETWORK_ADDRESSES[selectedNetwork])} className={`text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1 transition-colors ${isCopied ? 'bg-green-500' : 'bg-[#39D353]'}`}>
                   {isCopied ? <Check size={14} /> : <Copy size={14} />}
                   {isCopied ? t.copied : t.copyAddress}
                 </button>
              </div>
            </div>
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              <div className="p-4 border-b border-gray-50 bg-gray-50/30">
                <h3 className="text-sm font-bold text-gray-600">{t.rechargeNetwork}</h3>
              </div>
              <NetworkOption name="TRC20-USDT" type="TRC20" selected={selectedNetwork === 'TRC20'} onClick={() => { setSelectedNetwork('TRC20'); setIsCopied(false); }} />
              <div className="h-[1px] w-full border-t border-dashed border-gray-200"></div>
              <NetworkOption name="BEP20-USDT" type="BEP20" selected={selectedNetwork === 'BEP20'} onClick={() => { setSelectedNetwork('BEP20'); setIsCopied(false); }} />
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-sm font-bold text-gray-600 mb-4">{t.enterTransferredAmount}</h3>
              <div className="relative group">
                <div className={`absolute ${language === 'AR' ? 'right-5' : 'left-5'} top-1/2 -translate-y-1/2 text-[#39D353]`}>
                  <Banknote size={24} />
                </div>
                <input 
                  type="number" 
                  value={rechargeAmountInput}
                  onChange={(e) => setRechargeAmountInput(e.target.value)}
                  placeholder={t.amountPlaceholder}
                  className={`w-full bg-green-50/30 border border-gray-200 rounded-2xl py-5 ${language === 'AR' ? 'pr-14 pl-6' : 'pl-14 pr-6'} outline-none focus:border-[#39D353] focus:ring-4 focus:ring-green-50 font-black text-xl text-gray-800 transition-all shadow-inner`}
                />
              </div>
              <p className="mt-3 text-[10px] text-gray-400 font-bold px-2">
                {language === 'AR' ? "* يرجى التأكد من مطابقة المبلغ للمبلغ المحول فعلياً" : "* Please ensure the amount matches the actual transferred value"}
              </p>
            </div>

            <button onClick={handleRechargeConfirm} disabled={isSubmittingRecharge} className="w-full bg-[#39D353] text-white py-5 rounded-full font-black text-xl shadow-xl active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-70">
              {isSubmittingRecharge ? <RefreshCw className="animate-spin" size={24} /> : <span>{t.confirm}</span>}
            </button>
          </>
        )}
      </div>
    </div>
  );

  const WithdrawView = () => (
    <div className={`fixed inset-0 z-[200] bg-[#F8F9FA] flex flex-col animate-in duration-300 ${language === 'AR' ? 'slide-in-from-left' : 'slide-in-from-right'}`}>
      <div className="bg-[#39D353] px-4 py-4 flex items-center justify-between text-white">
        <button onClick={() => { setShowWithdraw(false); setWithdrawSuccess(false); }} className="p-1">
          {language === 'AR' ? <ChevronRightIcon size={28} /> : <ChevronLeft size={28} />}
        </button>
        <h2 className="text-xl font-bold">{t.withdraw}</h2>
        <div className="w-10 h-10 bg-white rounded-full overflow-hidden shadow-sm">
          <img src="https://i.ibb.co/9kBxDjh7/IMG-20260225-213436-707.jpg" className="w-full h-full object-cover" alt="Quantum Grow" referrerPolicy="no-referrer" />
        </div>
      </div>
      <div className="p-4 space-y-6 overflow-y-auto pb-10">
        {withdrawSuccess ? (
          <div className="flex flex-col items-center justify-center py-10 px-6 text-center animate-in zoom-in-95 duration-500">
             <div className="w-20 h-20 bg-green-100 text-[#39D353] rounded-full flex items-center justify-center mb-6 shadow-sm">
                <CheckCircle2 size={48} />
             </div>
             <h3 className="text-xl font-black text-gray-800 mb-4">{t.successTitle}</h3>
             <p className="text-gray-600 font-bold leading-relaxed">{t.withdrawPending}</p>
             <button onClick={() => { setShowWithdraw(false); setWithdrawSuccess(false); }} className="mt-10 w-full bg-[#39D353] text-white py-4 rounded-full font-black shadow-lg">
                {t.confirm}
             </button>
          </div>
        ) : (
          <>
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative">
              <div className="flex justify-between items-start">
                 <div>
                   <h3 className="text-lg font-bold text-gray-800">{t.withdrawAccount}</h3>
                   <p className="text-[#39D353] text-xs font-bold mt-1">{t.withdrawSub}</p>
                 </div>
                 <div className="w-10 h-10 rounded-full border border-gray-100 overflow-hidden bg-white shadow-sm">
                   <img src="https://i.ibb.co/9kBxDjh7/IMG-20260225-213436-707.jpg" className="w-full h-full object-cover" alt="Quantum Grow" referrerPolicy="no-referrer" />
                 </div>
              </div>
              <div className="mt-6 bg-[#EFEFEF] rounded-2xl p-6 flex flex-col">
                <span className="text-gray-500 text-sm font-bold mb-1">{t.totalBalance}</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-gray-800">{account.balance.toFixed(2)}</span>
                  <span className="text-sm font-bold text-gray-500">USDT</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              <div className="p-4 border-b border-gray-50 bg-gray-50/30">
                <h3 className="text-sm font-bold text-gray-600">{t.withdrawMethod}</h3>
              </div>
              <NetworkOption name="TRC20-USDT" type="TRC20" selected={selectedNetwork === 'TRC20'} onClick={() => setSelectedNetwork('TRC20')} />
              <div className="h-[1px] w-full border-t border-dashed border-gray-200"></div>
              <NetworkOption name="BEP20-USDT" type="BEP20" selected={selectedNetwork === 'BEP20'} onClick={() => setSelectedNetwork('BEP20')} />
            </div>

            <div className="space-y-4">
              <div className="relative">
                <div className={`absolute ${language === 'AR' ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-[#39D353]`}><DollarSign size={20} /></div>
                <input 
                  type="number" 
                  value={withdrawAmountInput}
                  onChange={(e) => setWithdrawAmountInput(e.target.value)}
                  placeholder={`${t.quota} 1.000 - 100000.000`} 
                  className={`w-full bg-white border border-gray-200 rounded-full py-5 ${language === 'AR' ? 'pr-12 pl-6' : 'pl-12 pr-6'} outline-none focus:border-[#39D353] font-bold text-gray-700 shadow-sm`} 
                />
              </div>
              <div className="relative">
                <div className={`absolute ${language === 'AR' ? 'right-4' : 'left-4'} top-[22px] text-[#39D353]`}><Wallet size={20} /></div>
                <textarea 
                  value={withdrawAddressInput}
                  onChange={(e) => setWithdrawAddressInput(e.target.value)}
                  placeholder={t.addressPlaceholder} 
                  className={`w-full bg-white border border-gray-200 rounded-[32px] py-5 ${language === 'AR' ? 'pr-12 pl-6' : 'pl-12 pr-6'} outline-none focus:border-[#39D353] font-bold text-gray-700 shadow-sm min-h-[100px] resize-none`}
                />
              </div>
            </div>

            <div className="pt-6">
              <button 
                onClick={handleWithdrawConfirm}
                disabled={isSubmittingWithdraw}
                className="w-full bg-[#39D353] text-white py-5 rounded-full font-black text-xl shadow-xl active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-70"
              >
                {isSubmittingWithdraw ? <RefreshCw className="animate-spin" size={24} /> : <span>{t.confirm}</span>}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );

  const QuantumDashboard = () => {
    const [statusIndex, setStatusIndex] = useState(0);
    const [tradesCount, setTradesCount] = useState(3842);
    const [accuracy, setAccuracy] = useState(98.4);
    const [statusOpacity, setStatusOpacity] = useState(1);

    const statuses = [
      "جاري تحليل تقلبات الذهب (XAU/USD)...",
      "تم رصد نقطة دخول قوية في الأسهم العالمية",
      "الروبوت في حالة انتظار الإشارة (Standby)...",
      "جاري فحص سيولة الـ USDT على الشبكة",
      "تم إغلاق صفقة ناجحة بنسبة 1.4% ربح",
      "تحديث البيانات من بورصة نيويورك...",
      "حساب الاحتمالات لصفقة النفط القادمة"
    ];

    useEffect(() => {
      const statusInterval = setInterval(() => {
        setStatusOpacity(0);
        setTimeout(() => {
          setStatusIndex((prev) => (prev + 1) % statuses.length);
          setStatusOpacity(1);
        }, 500);
      }, 6000);

      const tradesInterval = setInterval(() => {
        setTradesCount((prev) => prev + Math.floor(Math.random() * 2));
      }, 8000);

      const accuracyInterval = setInterval(() => {
        const flux = parseFloat((Math.random() * 0.5).toFixed(1));
        setAccuracy(98.4 + flux);
      }, 12000);

      return () => {
        clearInterval(statusInterval);
        clearInterval(tradesInterval);
        clearInterval(accuracyInterval);
      };
    }, []);

    return (
      <div className="mx-4 my-6 bg-[#0a170e] text-white p-6 rounded-3xl border border-[#1e3a24] text-center shadow-[0_0_20px_rgba(57,211,83,0.15)] animate-in fade-in zoom-in duration-700">
        <div className="mb-4">
          <span className="text-[10px] text-[#39D353] uppercase tracking-[2px] font-black">AI Status</span>
          <div 
            className="text-sm font-bold mt-2 text-[#e0e0e0] transition-opacity duration-500 min-h-[40px] flex items-center justify-center"
            style={{ opacity: statusOpacity }}
          >
            {statuses[statusIndex]}
          </div>
        </div>

        <div className="h-[1px] bg-[#1e3a24] my-4 w-full"></div>

        <div className="flex justify-around items-center">
          <div>
            <div className="text-[10px] text-gray-500 font-bold mb-1">العمليات الناجحة</div>
            <div className="text-2xl font-black text-[#39D353] tabular-nums">{tradesCount}</div>
          </div>
          <div className="w-[1px] h-8 bg-[#1e3a24]"></div>
          <div>
            <div className="text-[10px] text-gray-500 font-bold mb-1">دقة التوقعات</div>
            <div className="text-2xl font-black text-[#00ff88] tabular-nums">{accuracy.toFixed(1)}%</div>
          </div>
        </div>
      </div>
    );
  };

  const HomeView = () => (
    <div className="animate-in fade-in duration-500 pb-20 bg-[#F2F2F2]">
      <div className="relative w-full aspect-video overflow-hidden">
        <img src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover" alt="Quantum Grow Campaign" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
      </div>
      
      <div className="w-full bg-white border-b border-gray-200 h-[46px] overflow-hidden">
        <TradingViewTicker />
      </div>

      <QuantumDashboard />

      <div className="mt-8">
        <SectionHeader title={t.companyProfile} icon={Info} />
        <div className={`mx-4 mb-10 bg-white rounded-3xl shadow-sm p-8 leading-loose border border-gray-100 whitespace-pre-line ${language === 'AR' ? 'text-right' : 'text-left'}`}>
          <p className="text-gray-600 font-medium text-[15px] mb-4">{t.companyDesc1}</p>
          <p className="text-gray-600 font-medium text-[15px]">{t.companyDesc2}</p>
        </div>
      </div>
      <SectionHeader title={t.projectHall} />
      <div className="grid grid-cols-2 gap-4 px-4 mb-10">
        {vipLevels.map((vip) => (
          <div 
            key={vip.id} 
            onClick={() => setActiveTab('PROJECT')}
            className="bg-white rounded-xl overflow-hidden shadow-md flex flex-col transition-transform active:scale-95 border border-gray-100 cursor-pointer"
          >
            <div className="aspect-square bg-[#F9F9F9] overflow-hidden">
              <img src="https://i.ibb.co/9kBxDjh7/IMG-20260225-213436-707.jpg" className="w-full h-full object-cover" alt="Quantum Grow" referrerPolicy="no-referrer" />
            </div>
            <div className="bg-[#39D353] p-3 text-white flex flex-col items-center">
              <span className="text-[10px] opacity-80 font-bold">{t.dailyProfit}</span>
              <span className="text-lg font-black">${vip.daily.toFixed(2)}</span>
              <div className="w-full h-[1px] bg-white/20 my-1"></div>
              <span className="text-[10px] opacity-80 font-bold">{t.price}</span>
              <span className="text-sm font-bold">${vip.price.toFixed(2)}</span>
              <span className="text-[10px] font-black mt-1">{vip.label}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 px-4 mb-10">
        <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100">
          <div className="bg-gradient-to-r from-[#39D353] to-[#1a8a34] p-5 flex flex-col items-center justify-center gap-2">
            <div className="bg-white/20 p-2 rounded-2xl backdrop-blur-md">
               <Coins size={32} className="text-white" />
            </div>
            <h3 className="text-white text-xl font-black">{t.rechargeAndEarn}</h3>
          </div>
          <div className="w-full overflow-x-auto">
            <table className="w-full text-center border-collapse">
              <thead>
                <tr className="bg-[#f8faff] text-[10px] sm:text-xs font-black text-gray-500 uppercase tracking-tighter">
                  <th className="py-4 px-2 border-b border-gray-50">{t.rank}</th>
                  <th className="py-4 px-2 border-b border-gray-50">{t.price}</th>
                  <th className="py-4 px-2 border-b border-gray-50">{t.dailyReturnRate}</th>
                  <th className="py-4 px-2 border-b border-gray-50">{t.investmentCycle}</th>
                </tr>
              </thead>
              <tbody>
                {vipLevels.map((vip, idx) => (
                  <tr 
                    key={vip.id} 
                    className={`${idx % 2 === 0 ? 'bg-white' : 'bg-green-50/20'} transition-colors hover:bg-green-50/50`}
                  >
                    <td className="py-4 px-2 font-black text-[#39D353] text-xs sm:text-sm">{vip.label}</td>
                    <td className="py-4 px-2 font-bold text-gray-800 text-xs sm:text-sm">{vip.price.toFixed(2)}</td>
                    <td className="py-4 px-2 font-bold text-green-600 text-xs sm:text-sm">{vip.rate}</td>
                    <td className={`py-4 px-2 font-bold text-gray-500 text-xs sm:text-sm`}>{language === 'AR' ? `يوم${vip.cycleDays}` : `${vip.cycleDays} Day`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );

  const ProjectView = () => (
    <div className="animate-in fade-in slide-in-from-bottom-8 duration-500 px-4 py-6">
       <div className="flex items-center justify-between mb-8">
        <button className="bg-[#39D353] text-white px-6 py-2 rounded-full font-bold text-sm shadow-md">{t.purchaseHistory}</button>
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-black text-[#39D353]">{t.availableProjects}</h2>
          <Briefcase className="text-[#39D353]" size={28} />
        </div>
      </div>

      {account.projects.length > 0 && (
        <div className="mb-10">
          <SectionHeader title={t.activeInvestments} icon={Timer} />
          <div className="space-y-4 px-2">
            {account.projects.filter(p => p.status === 'ACTIVE').map(p => {
              const DAY_MS = 24 * 60 * 60 * 1000;
              const remainingMs = (p.purchaseDate + (p.cycleDays * DAY_MS)) - Date.now();
              const remainingDays = Math.max(0, Math.ceil(remainingMs / DAY_MS));
              return (
                <div key={p.id} className="bg-green-50 border border-green-100 rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <span className="text-[#39D353] font-black">{p.label}</span>
                    <p className="text-xs text-gray-500 font-bold">{t.remainingTime}: {remainingDays} {t.cycleUnit}</p>
                    <div className="mt-1 flex items-center gap-1">
                       <div className="w-2 h-2 rounded-full bg-green-500"></div>
                       <span className="text-[10px] font-black text-green-700">{t.activeInvestments}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="block text-xs font-bold text-gray-400">{t.dailyProfit}</span>
                    <span className="text-sm font-black text-green-600">+${p.dailyProfit.toFixed(2)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="space-y-6">
        {vipLevels.map((vip) => (
          <div key={vip.id} className="bg-white rounded-[32px] shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-gray-100 p-5 relative overflow-hidden">
            <div className="flex justify-between items-center mb-6">
               <div className="bg-[#FFF9EA] px-4 py-1.5 rounded-lg border border-[#F5E6CC] flex items-center gap-1.5">
                <span className="text-sm font-bold text-gray-700">{t.price}: ${vip.price.toFixed(2)}</span>
              </div>
              <h3 className="text-2xl font-black text-[#1F2937] tracking-tighter">{vip.label}</h3>
            </div>
            <div className="flex items-center justify-between mb-6">
              <div className={`flex-1 space-y-4 ${language === 'AR' ? 'pr-4' : 'pl-4'}`}>
                <div className="flex items-center justify-between">
                  <span className="text-[#39D353] font-black text-lg">{vip.daily.toFixed(2)} USDT</span>
                  <div className="flex items-center gap-2"><span className="text-gray-500 text-sm font-bold">{t.dailyProfit}</span><div className="w-1.5 h-1.5 rounded-full bg-[#39D353]"></div></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-800 font-bold">{vip.cycleDays} {t.cycleUnit}</span>
                  <div className="flex items-center gap-2"><span className="text-gray-500 text-sm font-bold">{t.investmentCycle}</span><div className="w-1.5 h-1.5 rounded-full bg-[#39D353]"></div></div>
                </div>
              </div>
              <div className="w-24 h-24 bg-green-50/50 rounded-3xl overflow-hidden shadow-sm">
                <img src="https://i.ibb.co/9kBxDjh7/IMG-20260225-213436-707.jpg" className="w-full h-full object-cover" alt="Quantum Grow" referrerPolicy="no-referrer" />
              </div>
            </div>
            <button 
              onClick={() => {
                setSelectedVipDetails(vip);
                setPurchaseAmount(vip.price.toString());
              }}
              className="w-full bg-[#39D353] hover:bg-[#2ebc47] text-white py-4 rounded-3xl font-black text-xl shadow-lg flex items-center justify-center gap-3 transition-transform active:scale-95"
            >
              <ShoppingCart size={22} /><span>{t.buyNow}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const SupportView = () => (
    <div className="animate-in fade-in slide-in-from-bottom-8 duration-500 px-4 py-12 flex flex-col items-center text-center">
      <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center text-[#39D353] mb-8 shadow-inner">
        <Headphones size={48} />
      </div>
      <h2 className="text-3xl font-black text-gray-800 mb-4">{t.support}</h2>
      <p className="text-gray-500 font-bold mb-12 max-w-[280px] leading-relaxed">
        {t.supportDesc}
      </p>
      
      <a 
        href="https://t.me/+963934600217" 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-full max-w-sm bg-[#0088cc] hover:bg-[#0077b5] text-white py-5 rounded-full font-black text-xl shadow-xl shadow-green-100 flex items-center justify-center gap-3 transition-all active:scale-95"
      >
        <ExternalLink size={24} />
        <span>{t.contactSupport}</span>
      </a>

      <div className="mt-16 p-6 bg-white rounded-3xl border border-gray-100 shadow-sm w-full max-w-sm">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-500">
            <CheckCircle2 size={24} />
          </div>
          <div className="text-right">
            <h4 className="font-black text-gray-800 text-sm">{language === 'AR' ? 'استجابة سريعة' : 'Fast Response'}</h4>
            <p className="text-gray-400 text-[10px] font-bold">{language === 'AR' ? 'عادة في أقل من 5 دقائق' : 'Usually under 5 mins'}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-500">
            <Timer size={24} />
          </div>
          <div className="text-right">
            <h4 className="font-black text-gray-800 text-sm">{language === 'AR' ? 'متاح 24/7' : '24/7 Available'}</h4>
            <p className="text-gray-400 text-[10px] font-bold">{language === 'AR' ? 'طوال أيام الأسبوع' : 'Every day of the week'}</p>
          </div>
        </div>
      </div>
    </div>
  );

  const MeView = () => (
    <div className="animate-in fade-in duration-500 pb-20 bg-[#F8F9FA]">
      <div className="relative w-full h-56 bg-[#39D353] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1551028150-64b9f398f678?q=80&w=1974&auto=format&fit=crop" className="w-full h-full object-cover opacity-40 mix-blend-overlay" alt="Profile Background" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 p-8 flex flex-col justify-end">
          <div className="flex items-center justify-between">
            <div className="text-white">
              <h2 className="text-2xl font-black tracking-tight">{loginMethod === LoginMethod.EMAIL ? email : phone}</h2>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-green-100 text-xs opacity-80">{t.premiumMember}</p>
                <span className="w-1 h-1 bg-white/40 rounded-full"></span>
                <p className="text-green-100 text-xs font-bold">ID: {userId}</p>
              </div>
            </div>
            <div className="w-16 h-16 bg-white rounded-full shadow-2xl border-2 border-green-400 overflow-hidden">
               <img src="https://i.ibb.co/9kBxDjh7/IMG-20260225-213436-707.jpg" className="w-full h-full object-cover" alt="Quantum Grow" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </div>
      <div className="mx-4 -mt-6 relative z-10 bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
        <div className="p-8 flex flex-col items-center">
          <span className="text-sm text-gray-400 font-bold mb-2">(USDT) {t.totalBalance}</span>
          <span className="text-4xl font-black text-gray-800">{totalBalance.toFixed(2)}</span>
        </div>
      </div>
      <div className="mt-6 mx-4 space-y-3">
        <button onClick={() => setShowRecharge(true)} className="w-full bg-white rounded-xl p-4 flex items-center justify-between shadow-sm border border-gray-50 active:bg-gray-50 transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-[#39D353]"><Wallet size={20} /></div>
            <span className="font-bold text-gray-700">{t.recharge}</span>
          </div>
          {language === 'AR' ? <ChevronLeft size={18} className="text-gray-300" /> : <ChevronRightIcon size={18} className="text-gray-300" />}
        </button>
        <button onClick={() => setShowWithdraw(true)} className="w-full bg-white rounded-xl p-4 flex items-center justify-between shadow-sm border border-gray-50 active:bg-gray-50 transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-500"><CreditCard size={20} /></div>
            <span className="font-bold text-gray-700">{t.withdraw}</span>
          </div>
          {language === 'AR' ? <ChevronLeft size={18} className="text-gray-300" /> : <ChevronRightIcon size={18} className="text-gray-300" />}
        </button>
      </div>
      <div className="mt-12 px-4">
        <button onClick={() => setStep('LOGIN')} className="w-full bg-[#CC1D24] text-white py-4 rounded-xl font-black text-lg shadow-lg active:scale-95 transition-all flex items-center justify-center gap-3">
          <LogOut size={20} /><span>{t.logout}</span>
        </button>
      </div>
    </div>
  );

  if (step === 'DASHBOARD') {
    return (
      <div className="min-h-screen bg-[#F2F2F2] pb-28">
        {showWithdraw && <WithdrawView />}
        {showRecharge && <RechargeView />}
        {selectedVipDetails && <ProjectDetailsView />}
        {showBalanceModal && <BalanceDetailsModal />}
        
        <header className="bg-white px-4 py-4 flex items-center justify-between sticky top-0 z-50 shadow-sm border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#39D353] rounded-full shadow-lg border-2 border-white overflow-hidden">
              <img src="https://i.ibb.co/9kBxDjh7/IMG-20260225-213436-707.jpg" className="w-full h-full object-cover" alt="Quantum Grow" referrerPolicy="no-referrer" />
            </div>
            <span className="font-black text-xl text-gray-800 tracking-tight">Quantum Grow</span>
          </div>
          <div className="flex items-center gap-2">
             <button onClick={toggleLanguage} className="flex items-center gap-1.5 bg-gray-100 text-gray-600 px-3 py-2 rounded-xl text-xs font-bold border border-gray-200">
              <Globe size={16} /><span>{t.langToggle}</span>
            </button>
          </div>
        </header>
        <main>
          {activeTab === 'HOME' && <HomeView />}
          {activeTab === 'PROJECT' && <ProjectView />}
          {activeTab === 'SUPPORT' && <SupportView />}
          {activeTab === 'ME' && <MeView />}
        </main>
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-3 flex justify-between items-center z-[100] shadow-sm">
          <button onClick={() => setActiveTab('HOME')} className={`flex flex-col items-center gap-1 flex-1 transition-all ${activeTab === 'HOME' ? 'text-[#39D353]' : 'text-gray-300'}`}>
            <Home size={24} fill={activeTab === 'HOME' ? 'currentColor' : 'none'} /><span className="text-[10px] font-black">{t.home}</span>
          </button>
          <button onClick={() => setActiveTab('PROJECT')} className={`flex flex-col items-center gap-1 flex-1 transition-all ${activeTab === 'PROJECT' ? 'text-[#39D353]' : 'text-gray-300'}`}>
            <Briefcase size={24} fill={activeTab === 'PROJECT' ? 'currentColor' : 'none'} /><span className="text-[10px] font-bold">{t.project}</span>
          </button>
          <button onClick={() => setActiveTab('SUPPORT')} className={`flex flex-col items-center gap-1 flex-1 transition-all ${activeTab === 'SUPPORT' ? 'text-[#39D353]' : 'text-gray-300'}`}>
            <Headphones size={24} fill={activeTab === 'SUPPORT' ? 'currentColor' : 'none'} /><span className="text-[10px] font-bold">{t.support}</span>
          </button>
          <button onClick={() => setActiveTab('ME')} className={`flex flex-col items-center gap-1 flex-1 transition-all ${activeTab === 'ME' ? 'text-[#39D353]' : 'text-gray-300'}`}>
            <User size={24} fill={activeTab === 'ME' ? 'currentColor' : 'none'} /><span className="text-[10px] font-bold">{t.me}</span>
          </button>
        </nav>
      </div>
    );
  }

  return (
    <div className="min-h-screen quantum-bg flex flex-col items-center justify-start py-12 px-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-50 bg-[radial-gradient(circle_at_20%_20%,rgba(57,211,83,0.3),transparent)]" />
      <div className="absolute top-4 right-4 z-50">
        <button onClick={toggleLanguage} className="flex items-center gap-1.5 bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-bold border border-white/30">
          <Globe size={18} /><span>{t.langToggle}</span>
        </button>
      </div>
      <div className="flex flex-col items-center mb-8 relative z-10">
        <div 
          onClick={handleLogoClick}
          className="w-28 h-28 bg-white rounded-full shadow-2xl border-4 border-[#39D353] transform hover:scale-105 transition-transform duration-500 cursor-pointer overflow-hidden"
        >
          <img src="https://i.ibb.co/9kBxDjh7/IMG-20260225-213436-707.jpg" alt="Quantum Grow" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <h1 className="text-white text-4xl font-black mt-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] tracking-widest italic uppercase font-sans">Quantum Grow</h1>
      </div>
      <div className="w-full max-w-[440px] glass-card rounded-[40px] p-8 shadow-2xl relative z-10 border border-white/60 min-h-[520px] flex flex-col overflow-hidden">
        {step === 'ADMIN_DASHBOARD' && <AdminDashboard />}
        
        {step === 'ADMIN_LOGIN' && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-500">
            <h2 className="text-[#39D353] text-2xl font-bold text-center mb-8 mt-4">{t.adminPanel}</h2>
            <form onSubmit={handleAdminLogin} className="space-y-6">
              <div className="relative group">
                <div className={`absolute ${language === 'AR' ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-gray-400`}><Lock size={20} /></div>
                <input 
                  type="password" 
                  placeholder={t.adminPassword} 
                  value={adminPassword} 
                  onChange={(e) => setAdminPassword(e.target.value)} 
                  className={`w-full bg-green-50/50 border border-gray-200 rounded-2xl py-4 ${language === 'AR' ? 'pr-12 pl-4' : 'pl-12 pr-4'} outline-none focus:ring-2 focus:ring-green-200 text-inherit`} 
                  required 
                />
              </div>
              <button type="submit" className="w-full bg-[#39D353] text-white py-4 rounded-full font-bold text-lg shadow-xl flex items-center justify-center gap-2 active:scale-95 transition-transform">
                {isLoading ? <RefreshCw className="animate-spin" size={20} /> : <span className="w-full">{t.login}</span>}
              </button>
              <button type="button" onClick={() => setStep('LOGIN')} className="w-full text-gray-400 font-bold text-sm text-center mt-4">
                {t.back}
              </button>
            </form>
          </div>
        )}

        {step === 'LOGIN' && (
          <div className="animate-in fade-in slide-in-from-right-8 duration-500">
            <h2 className="text-[#39D353] text-2xl font-bold text-center mb-2 mt-4">{t.welcome}</h2>
            <p className="text-gray-500 text-center mb-6 text-sm">{t.loginSub}</p>
            
            <div className="flex bg-gray-100 p-1 rounded-2xl mb-6">
              <button 
                onClick={() => setLoginMethod(LoginMethod.PHONE)}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${loginMethod === LoginMethod.PHONE ? 'bg-white text-[#39D353] shadow-sm' : 'text-gray-400'}`}
              >
                {t.loginWithPhone}
              </button>
              <button 
                onClick={() => setLoginMethod(LoginMethod.EMAIL)}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${loginMethod === LoginMethod.EMAIL ? 'bg-white text-[#39D353] shadow-sm' : 'text-gray-400'}`}
              >
                {t.loginWithEmail}
              </button>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-6">
              {loginMethod === LoginMethod.EMAIL ? (
                <div className="relative group">
                  <div className={`absolute ${language === 'AR' ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-gray-400`}><Mail size={20} /></div>
                  <input type="email" placeholder={t.emailPlaceholder} value={email} onChange={(e) => setEmail(e.target.value)} className={`w-full bg-green-50/50 border border-gray-200 rounded-2xl py-4 ${language === 'AR' ? 'pr-12 pl-4' : 'pl-12 pr-4'} outline-none focus:ring-2 focus:ring-green-200 text-inherit`} required />
                </div>
              ) : (
                <div className="relative group">
                  <div className={`absolute ${language === 'AR' ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-gray-400`}><Phone size={20} /></div>
                  <input type="tel" placeholder={t.phonePlaceholder} value={phone} onChange={(e) => setPhone(e.target.value)} className={`w-full bg-green-50/50 border border-gray-200 rounded-2xl py-4 ${language === 'AR' ? 'pr-12 pl-4' : 'pl-12 pr-4'} outline-none focus:ring-2 focus:ring-green-200 text-inherit`} required />
                </div>
              )}
              <div className="relative group">
                <div className={`absolute ${language === 'AR' ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-gray-400`}><Lock size={20} /></div>
                <input type={showPassword ? 'text' : 'password'} placeholder={t.password} value={password} onChange={(e) => setPassword(e.target.value)} className={`w-full bg-green-50/50 border border-gray-200 rounded-2xl py-4 ${language === 'AR' ? 'pr-12 pl-12' : 'pl-12 pr-12'} outline-none focus:ring-2 focus:ring-green-200 text-inherit`} required />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className={`absolute ${language === 'AR' ? 'left-4' : 'right-4'} top-1/2 -translate-y-1/2 text-gray-400`}>{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}</button>
              </div>
              <div className="space-y-4">
                <button type="submit" className="w-full bg-[#39D353] text-white py-4 rounded-full font-bold text-lg shadow-xl flex items-center justify-center gap-2 active:scale-95 transition-transform">
                  {isLoading ? <RefreshCw className="animate-spin" size={20} /> : <span className="w-full">{t.login}</span>}
                </button>
              </div>
            </form>
          </div>
        )}
        {step === 'SUCCESS' && (
           <div className="flex-1 flex flex-col items-center justify-center animate-in zoom-in-95 fade-in">
             <CheckCircle2 size={64} className="text-green-500 mb-6" />
             <h2 className="text-[#005CB4] text-3xl font-black mb-10">{t.successTitle}</h2>
             <button onClick={() => setStep('DASHBOARD')} className="w-full bg-[#005CB4] text-white py-4 rounded-full font-bold text-lg">
               {t.goToHome}
             </button>
           </div>
        )}
      </div>
    </div>
  );
};

export default App;
