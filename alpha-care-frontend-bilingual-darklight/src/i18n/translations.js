export const translations = {
  en: {
    common: {
      home: 'Home', about: 'About', stories: 'Stories', contact: 'Contact', admin: 'Admin', dashboard: 'Dashboard', messages: 'Messages', analytics: 'Analytics', logout: 'Logout', loading: 'Loading...',
      lightMode: 'Light mode', darkMode: 'Dark mode', arabic: 'العربية', english: 'English', save: 'Save', delete: 'Delete', cancel: 'Cancel', active: 'Active', hidden: 'Hidden', show: 'Show', hide: 'Hide'
    },
    brand: {
      name: 'Alpha Care', tagline: 'Integrated care with a modern digital presence.'
    },
    navbar: {
      adminConsole: 'Admin', switchLanguage: 'Switch language', switchTheme: 'Switch theme'
    },
    hero: {
      eyebrow: 'Alpha Care',
      title: 'Medical brand presence with modern motion, bilingual content, and a polished light & dark experience.',
      desc: 'A premium corporate website designed around the Alpha Care identity, with story-driven video content, strong contact flow, and a smart admin dashboard.',
      primaryBtn: 'Start a conversation', secondaryBtn: 'Watch stories', badge1: 'Premium medical identity', badge2: 'Stories, analytics, and control', cardTitle: 'Elegant. Reliable. Human.'
    },
    features: {
      eyebrow: 'Why this experience',
      title: 'Built around the Alpha Care identity from the PDF brand guide',
      desc: 'The interface uses the approved blue, cyan, and soft background system, with calm medical motion and refined readability.',
      items: [
        { title: 'Brand-first experience', text: 'Light and dark themes both stay aligned with the Alpha Care palette and medical tone.' },
        { title: 'Bilingual website', text: 'Arabic and English are available across public pages and admin dashboard with RTL support.' },
        { title: 'Stories video showcase', text: 'Short videos are uploaded by admin and displayed in a polished story-style section.' },
        { title: 'Actionable analytics', text: 'Track visits, top pages, and top sections from one clear dashboard.' }
      ]
    },
    stats: { visits: 'Tracked visits', stories: 'Published stories', bilingual: 'Languages', modes: 'Display modes' },
    stories: {
      eyebrow: 'Stories',
      title: 'Fresh story videos managed from the dashboard',
      desc: 'Video content appears in a modern horizontal rail and can be opened with elegant motion.',
      empty: 'No stories available right now.',
      watch: 'Watch story',
      pageTitle: 'Story showcase',
      pageDesc: 'A visual feed for short medical or brand videos updated from the admin dashboard.'
    },
    about: {
      eyebrow: 'About Alpha Care',
      title: 'A calm medical identity translated into a refined website system',
      desc: 'The brand guide inspired the color system, typography direction, pattern language, and motion rhythm used across the website.',
      paragraph1: 'The PDF identity presents Alpha Care as a trustworthy and human-centered medical brand, blending heart, care, and life pulse into one integrated symbol.',
      paragraph2: 'That direction is reflected here through soft gradients, premium spacing, rounded surfaces, bilingual content, and theme-aware colors that remain elegant in both light and dark modes.',
      values: [
        { title: 'Human-centered care', text: 'Visual direction focused on reassurance, empathy, and clarity.' },
        { title: 'Trust and credibility', text: 'Structured layouts and careful contrast support confidence.' },
        { title: 'Modern presentation', text: 'Smooth motion and glow accents elevate the experience without noise.' },
        { title: 'Consistent identity', text: 'Approved brand colors and pattern-inspired details unify every page.' }
      ]
    },
    contact: {
      eyebrow: 'Contact Alpha Care', title: 'Let your visitors reach you with confidence', desc: 'A clean bilingual contact page connected to the backend inbox.',
      cardTitle: 'Send a message', cardDesc: 'Your message is delivered directly to the admin dashboard.',
      name: 'Full name', email: 'Email address', phone: 'Phone number', message: 'Message', submit: 'Send message', sending: 'Sending...',
      success: 'Your message has been sent successfully.', fail: 'Failed to send message.', contactInfo: 'Contact information', location: 'Cairo, Egypt', office: 'Office hours', officeValue: 'Sunday to Thursday · 9:00 AM to 5:00 PM'
    },
    cta: {
      eyebrow: 'Let’s build trust digitally', title: 'Ready to turn your brand into a polished digital experience?', desc: 'Use the contact page to capture inquiries and keep everything organized inside the admin dashboard.', btn: 'Contact Alpha Care'
    },
    footer: {
      desc: 'Modern medical presentation website with strong identity, stories, contact funnel, bilingual support, and analytics-focused admin dashboard.', quickLinks: 'Quick links', adminDesc: 'Upload stories, read messages, and review the most visited pages and sections from one place.'
    },
    adminLogin: {
      title: 'Admin login', desc: 'Sign in to manage Alpha Care website content and dashboard data.', email: 'Email', password: 'Password', submit: 'Login', submitting: 'Signing in...', success: 'Welcome back.', fail: 'Login failed.', panelTitle: 'Control stories, messages, and analytics from one elegant dashboard.', panelDesc: 'This frontend now includes bilingual support and light/dark mode.', features: ['Story video upload and publishing', 'Inbox-style messages management', 'Visits, top pages, and top sections charts']
    },
    admin: {
      console: 'Admin Console', consoleDesc: 'Manage stories, messages, analytics, language, and visual mode in one place.', loggedInAs: 'Logged in as', overview: 'Overview',
      totalVisits: 'Total visits', totalMessages: 'Messages', totalStories: 'Stories', publishedStories: 'Published stories',
      recentMessages: 'Recent messages', recentStories: 'Recent stories', noMessages: 'No messages yet.', noStories: 'No stories yet.',
      storiesTitle: 'Stories management', storiesDesc: 'Upload short videos, publish or hide them, and monitor views.', uploadStory: 'Upload new story', storyTitle: 'Story title', storyDescription: 'Short description', videoFile: 'Video file', upload: 'Upload', uploading: 'Uploading...',
      messagesTitle: 'Contact messages', messagesDesc: 'Messages coming from the public contact page are managed here.',
      analyticsTitle: 'Traffic and engagement', analyticsDesc: 'Review where visitors land and which sections attract the most attention.', pagesChart: 'Most visited pages', sectionsChart: 'Top sections', pagesTable: 'Pages table', sectionsTable: 'Sections table',
      filters: { all: 'All', new: 'New', read: 'Read', replied: 'Replied' },
      markRead: 'Mark read', markReplied: 'Mark replied', noPhone: 'No phone provided', noData: 'No data available.',
      deleteConfirmStory: 'Delete this story?', deleteConfirmMessage: 'Delete this message?',
      statusUpdated: 'Status updated successfully.', deletedStory: 'Story deleted successfully.', deletedMessage: 'Message deleted successfully.', storyUpdated: 'Story status updated successfully.', storyCreated: 'Story uploaded successfully.'
    }
  },
  ar: {
    common: {
      home: 'الرئيسية', about: 'عن الشركة', stories: 'الستوري', contact: 'تواصل', admin: 'الإدارة', dashboard: 'الداشبورد', messages: 'الرسائل', analytics: 'التحليلات', logout: 'تسجيل الخروج', loading: 'جاري التحميل...',
      lightMode: 'الوضع الفاتح', darkMode: 'الوضع الداكن', arabic: 'العربية', english: 'English', save: 'حفظ', delete: 'حذف', cancel: 'إلغاء', active: 'نشط', hidden: 'مخفي', show: 'إظهار', hide: 'إخفاء'
    },
    brand: {
      name: 'الفا كير', tagline: 'رعاية متكاملة بحضور رقمي عصري.'
    },
    navbar: {
      adminConsole: 'لوحة الإدارة', switchLanguage: 'تغيير اللغة', switchTheme: 'تغيير النمط'
    },
    hero: {
      eyebrow: 'الفا كير',
      title: 'حضور طبي رقمي احترافي بموشن مودرن، ودعم عربي وإنجليزي، ولايت مود ودارك مود بشكل شيك.',
      desc: 'موقع تعريفي بريميوم مبني على هوية Alpha Care، مع سكشن ستوري فيديو، وصفحة تواصل قوية، وداشبورد ذكية للإدارة.',
      primaryBtn: 'ابدأ التواصل', secondaryBtn: 'شاهد الستوري', badge1: 'هوية طبية احترافية', badge2: 'ستوري وتحليلات وتحكم كامل', cardTitle: 'أناقة. ثقة. إنسانية.'
    },
    features: {
      eyebrow: 'ليه التجربة دي مميزة',
      title: 'مبنية على هوية Alpha Care اللي موجودة في ملف الـ PDF',
      desc: 'الواجهة بتستخدم درجات الأزرق والفيروزي والخلفيات الهادية المعتمدة، مع موشن طبي هادي وقراءة واضحة.',
      items: [
        { title: 'تجربة مبنية على البراند', text: 'اللايت مود والدارك مود محافظين على روح الهوية والطابع الطبي الهادي.' },
        { title: 'موقع بلغتين', text: 'العربي والإنجليزي متاحين في الموقع ولوحة الإدارة بالكامل مع دعم RTL.' },
        { title: 'سكشن ستوري فيديو', text: 'الأدمن يرفع فيديوهات قصيرة وتظهر بشكل شيك في واجهة الموقع.' },
        { title: 'تحليلات مفيدة', text: 'تتابع الزيارات وأعلى الصفحات والسكاشن من داشبورد واحدة.' }
      ]
    },
    stats: { visits: 'زيارات متتبعة', stories: 'ستوري منشورة', bilingual: 'اللغات', modes: 'أنماط العرض' },
    stories: {
      eyebrow: 'الستوري',
      title: 'فيديوهات متجددة بتتدار من لوحة الإدارة',
      desc: 'المحتوى الفيديو يظهر في سلايدر أفقي مودرن ويتفتح بشكل أنيق.',
      empty: 'لا توجد فيديوهات متاحة حاليًا.',
      watch: 'شاهد الستوري',
      pageTitle: 'عرض الستوري',
      pageDesc: 'واجهة مرئية لعرض فيديوهات قصيرة طبية أو تعريفية يتم تحديثها من لوحة الإدارة.'
    },
    about: {
      eyebrow: 'عن Alpha Care',
      title: 'هوية طبية هادية مترجمة إلى نظام موقع أنيق ومتكامل',
      desc: 'ملف الهوية كان أساس اختيار الألوان والخطوط والباترن وطابع الحركة المستخدم في الموقع.',
      paragraph1: 'ملف الهوية بيعرض Alpha Care كعلامة طبية إنسانية وموثوقة، بدمج بين القلب والرعاية ونبض الحياة في رمز واحد متكامل.',
      paragraph2: 'وده مترجم هنا في شكل تدرجات ناعمة، ومساحات مريحة، وبطاقات rounded، ومحتوى بلغتين، وألوان متوافقة مع اللايت والدارك مود.',
      values: [
        { title: 'رعاية إنسانية', text: 'توجيه بصري قائم على الطمأنينة والوضوح والاهتمام.' },
        { title: 'ثقة ومصداقية', text: 'تقسيمات منظمة وتباين مريح يدعم الثقة في البراند.' },
        { title: 'عرض عصري', text: 'حركة ناعمة ولمسات Glow ترفع القيمة البصرية بدون إزعاج.' },
        { title: 'هوية ثابتة', text: 'الألوان المعتمدة وتفاصيل مستوحاة من الباترن توحد كل الصفحات.' }
      ]
    },
    contact: {
      eyebrow: 'تواصل مع Alpha Care', title: 'خلّي الزائر يوصلك بسهولة وثقة', desc: 'صفحة تواصل نظيفة بلغتين ومتصلة مباشرة بصندوق الرسائل في الباك إند.',
      cardTitle: 'ابعت رسالة', cardDesc: 'رسالتك بتوصل مباشرة للوحة الإدارة.',
      name: 'الاسم بالكامل', email: 'البريد الإلكتروني', phone: 'رقم الموبايل', message: 'الرسالة', submit: 'إرسال الرسالة', sending: 'جاري الإرسال...',
      success: 'تم إرسال رسالتك بنجاح.', fail: 'فشل إرسال الرسالة.', contactInfo: 'بيانات التواصل', location: 'القاهرة، مصر', office: 'مواعيد العمل', officeValue: 'من الأحد إلى الخميس · 9:00 ص إلى 5:00 م'
    },
    cta: {
      eyebrow: 'يلا نخلي حضورك الرقمي أقوى', title: 'جاهز تحوّل البراند لتجربة رقمية شيك ومحترفة؟', desc: 'استخدم صفحة التواصل لتجميع الاستفسارات وتنظيمها داخل لوحة الإدارة.', btn: 'تواصل مع Alpha Care'
    },
    footer: {
      desc: 'موقع طبي تعريفي بهوية قوية، وسكشن ستوري، وصفحة تواصل، ودعم لغتين، وداشبورد تحليلات ذكية.', quickLinks: 'روابط سريعة', adminDesc: 'ارفع الستوري، تابع الرسائل، وراجع الصفحات والسكاشن الأعلى زيارة من مكان واحد.'
    },
    adminLogin: {
      title: 'تسجيل دخول الإدارة', desc: 'سجّل دخولك لإدارة محتوى الموقع وبيانات الداشبورد.', email: 'البريد الإلكتروني', password: 'كلمة المرور', submit: 'دخول', submitting: 'جاري تسجيل الدخول...', success: 'أهلًا بيك من جديد.', fail: 'فشل تسجيل الدخول.', panelTitle: 'تحكم في الستوري والرسائل والتحليلات من داشبورد واحدة بشكل شيك.', panelDesc: 'الفرونت دلوقتي بيدعم لغتين وكمان لايت مود ودارك مود.', features: ['رفع ونشر فيديوهات الستوري', 'إدارة الرسائل بشكل منظم', 'رسوم بيانية للزيارات والصفحات والسكاشن']
    },
    admin: {
      console: 'لوحة الإدارة', consoleDesc: 'إدارة الستوري والرسائل والتحليلات واللغة ونمط العرض من مكان واحد.', loggedInAs: 'مسجل الدخول باسم', overview: 'نظرة عامة',
      totalVisits: 'إجمالي الزيارات', totalMessages: 'الرسائل', totalStories: 'الستوري', publishedStories: 'الستوري المنشورة',
      recentMessages: 'آخر الرسائل', recentStories: 'آخر الستوري', noMessages: 'لا توجد رسائل حتى الآن.', noStories: 'لا توجد ستوري حتى الآن.',
      storiesTitle: 'إدارة الستوري', storiesDesc: 'ارفع فيديوهات قصيرة، وانشرها أو أخفها، وتابع عدد المشاهدات.', uploadStory: 'رفع ستوري جديدة', storyTitle: 'عنوان الستوري', storyDescription: 'وصف مختصر', videoFile: 'ملف الفيديو', upload: 'رفع', uploading: 'جاري الرفع...',
      messagesTitle: 'رسائل التواصل', messagesDesc: 'الرسائل القادمة من صفحة التواصل تظهر هنا للإدارة.',
      analyticsTitle: 'الزيارات والتفاعل', analyticsDesc: 'راجع أماكن دخول الزوار والسكاشن الأكثر جذبًا للاهتمام.', pagesChart: 'أكثر الصفحات زيارة', sectionsChart: 'أعلى السكاشن', pagesTable: 'جدول الصفحات', sectionsTable: 'جدول السكاشن',
      filters: { all: 'الكل', new: 'جديد', read: 'مقروء', replied: 'تم الرد', },
      markRead: 'تحديد كمقروء', markReplied: 'تحديد كتم الرد', noPhone: 'لا يوجد رقم موبايل', noData: 'لا توجد بيانات حاليًا.',
      deleteConfirmStory: 'هل تريد حذف الستوري؟', deleteConfirmMessage: 'هل تريد حذف الرسالة؟',
      statusUpdated: 'تم تحديث الحالة بنجاح.', deletedStory: 'تم حذف الستوري بنجاح.', deletedMessage: 'تم حذف الرسالة بنجاح.', storyUpdated: 'تم تحديث حالة الستوري بنجاح.', storyCreated: 'تم رفع الستوري بنجاح.'
    }
  }
};
