/* =========================================================
   1. إعدادات الصلاحيات والمكاتب وقاعدة بيانات Supabase
========================================================= */
const SUPABASE_URL = "https://dggskeubvzbnpqmhsgxb.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_hzCCrE2cKEA4Uv8uAYTXfg_VD7f5fx0";
const REST_BASE = `${SUPABASE_URL}/rest/v1`;
const TIKTOK_CONTACT_URL = "https://www.tiktok.com/@itfsu2021?_r=1&_t=ZS-9Bwbl1bxAkZ";

const UNION_ROLES_CONFIG = {
  president: {
    code: "PRESITFSU",
    label: "رئيس الاتحاد",
    desc: "صلاحية كاملة لنشر الأخبار والأنشطة والشفافية والإنجاز وتحديث الشكاوى وإدارة المنشورات والواردات.",
    permissions: ["news", "events", "transparency", "complaints", "manage", "complaints_inbox", "projects_inbox", "initiatives_inbox"]
  },
  students: {
    code: "STUDSITFSU",
    label: "مكتب شؤون الطلبة",
    desc: "صلاحية متابعة شكاوى الطلبة والطالبات وتحديث إحصائيات الشكاوى والمنجزة.",
    permissions: ["complaints", "complaints_inbox"]
  },
  tech: {
    code: "TECHITFSU",
    label: "مكتب التقنية والابتكار",
    desc: "صلاحية الاطلاع على مشاريع الطلبة التقنية الواردة ومتابعتها.",
    permissions: ["projects_inbox"]
  },
  activities: {
    code: "ACTITFSU",
    label: "مكتب النشاط",
    desc: "صلاحية نشر الأنشطة والفعاليات والاطلاع على رسائل المبادرات الطلابية.",
    permissions: ["events", "initiatives_inbox"]
  },
  programs: {
    code: "PROGITFSU",
    label: "مكتب البرامج والمشاريع",
    desc: "صلاحية نشر الأنشطة والفعاليات والبرامج الطلابية.",
    permissions: ["events"]
  },
  media: {
    code: "MEDITFSU",
    label: "مكتب الإعلام",
    desc: "صلاحية نشر الأخبار والإعلانات الرسمية والأنشطة.",
    permissions: ["news", "events"]
  },
  membership: {
    code: "MEMITFSU",
    label: "مكتب العضوية",
    desc: "صلاحية نشر الإعلانات والأنشطة الخاصة بالعضوية الطلابية.",
    permissions: ["news", "events"]
  },
  pr: {
    code: "PRITFSU",
    label: "مكتب العلاقات العامة",
    desc: "صلاحية نشر الأخبار والإعلانات والأنشطة الخارجية والفعاليات.",
    permissions: ["news", "events"]
  },
  admin: {
    code: "ADMITFSU",
    label: "مكتب الشؤون الإدارية",
    desc: "صلاحية نشر الإعلانات الإدارية والتنظيمية والفعاليات.",
    permissions: ["news", "events"]
  }
};

const FEMALE_AFFAIRS_LEADER = "رغد عبد السلام الصكلول";

const OFFICES_DATA = [
  {
    id: "students",
    title: "مكتب شؤون الطلبة",
    en: "STUDENT AFFAIRS OFFICE",
    icon: "fa-solid fa-user-graduate",
    shortDesc: "متابعة شؤون الطلبة واستقبال الشكاوى والمقترحات والعمل على معالجتها وتسهيل الإجراءات.",
    fullDesc: "يعنى مكتب شؤون الطلبة بمتابعة قضايا الطلبة واحتياجاتهم داخل الكلية، واستقبال شكاواهم ومقترحاتهم، والعمل على إيصالها للجهات المعنية ومتابعتها بجدية واهتمام.",
    leaderName: "محمد امحمد ابوغالية",
    leaderRole: "مدير شؤون الطلبة",
    femaleLeaderName: FEMALE_AFFAIRS_LEADER,
    femaleLeaderRole: "مديرة شؤون الطالبات",
    members: ["محمد معتوق الديغة"],
    extraSection: "students-contact",
    tasks: [
      { title: "استقبال شكاوى الطلبة ومقترحاتهم ومتابعتها مع الجهات المختصة." },
      { title: "رصد المشكلات التي تواجه الطلبة داخل الكلية والعمل على إيجاد حلول مناسبة لها." },
      { title: "تسهيل التواصل بين الطلبة وإدارة الكلية والأقسام العلمية." },
      { title: "تقديم الدعم والإرشاد للطلبة وتوضيح الإجراءات واللوائح الطلابية." },
      { title: "متابعة احتياجات الطلبة بما يسهم في تحسين بيئتهم الدراسية والجامعية." }
    ]
  },
  {
    id: "tech",
    title: "مكتب التقنية والابتكار",
    en: "TECH & INNOVATION OFFICE",
    icon: "fa-solid fa-microchip",
    shortDesc: "دعم المبادرات والمشاريع التقنية والرقمية للطلبة وتشجيع الابتكار وحل المشكلات التقنية.",
    fullDesc: "يهدف مكتب التقنية والابتكار إلى نشر الثقافة التقنية وتشجيع الطلبة على الإبداع والابتكار، ودعم المشاريع والأفكار التقنية والرقمية التي تسهم في تطوير الكلية وخدمة المجتمع.",
    leaderName: "سالم خالد فتح الله",
    leaderRole: "مدير مكتب التقنية والابتكار",
    members: ["غفران عمر محمد", "فرح سالم الحُسين"],
    extraSection: "tech-projects",
    tasks: [
      { title: "استقبال الأفكار والمشاريع التقنية للطلبة ودعم تطويرها." },
      { title: "تشجيع الابتكار والعمل الجماعي في المجالات البرمجية والتقنية." },
      { title: "المساهمة في تنظيم الورش والمسابقات والأنشطة التقنية داخل الكلية." },
      { title: "تقديم الدعم الفني والتقني للأنشطة والمبادرات الطلابية." },
      { title: "تعزيز استخدام الحلول الرقمية الحديثة لخدمة الطلبة والعمل الطلابي." }
    ]
  },
  {
    id: "activities",
    title: "مكتب النشاط",
    en: "ACTIVITIES OFFICE",
    icon: "fa-solid fa-medal",
    shortDesc: "تنظيم الأنشطة والفعاليات والمسابقات الطلابية لتعزيز التفاعل وبناء شخصية الطالب.",
    fullDesc: "يتولى مكتب النشاط تخطيط وتنظيم الأنشطة والفعاليات المتنوعة التي تثري الحياة الجامعية وتنمي مهارات الطلبة وتدعم روح التعاون والمنافسة الإيجابية.",
    leaderName: "محمد سليمان خليفة",
    leaderRole: "مدير مكتب النشاط",
    members: ["هناء بشير القماطي", "هند اذياب عمران", "علي احمد محمد", "سليمان حسن محمد", "منصور ابوخطوة منصور"],
    extraSection: "activities-initiative",
    tasks: [
      { title: "تنظيم الفعاليات والأنشطة الثقافية والاجتماعية والرياضية والترفيهية." },
      { title: "إقامة المسابقات والأنشطة التفاعلية التي تشجع مشاركة الطلبة." },
      { title: "اكتشاف مواهب الطلبة وقدراتهم والعمل على صقلها وتنميتها." },
      { title: "التنسيق مع بقية المكاتب والجهات المعنية لإنجاح الأنشطة والفعاليات." },
      { title: "إعداد التقارير الخاصة بالأنشطة المنفذة وتقييم مدى نجاحها." }
    ]
  },
  {
    id: "programs",
    title: "مكتب البرامج والمشاريع",
    en: "PROGRAMS & PROJECTS OFFICE",
    icon: "fa-solid fa-diagram-project",
    shortDesc: "إعداد البرامج والمشاريع الطلابية وتخطيطها ومتابعة تنفيذها وتحقيق أهدافها.",
    fullDesc: "يعمل مكتب البرامج والمشاريع على تحويل الأفكار والمبادرات إلى برامج ومشاريع عملية منظمة، ومتابعة مراحل تنفيذها لضمان تحقيق الفائدة المرجوة للطلبة والكلية.",
    leaderName: "محمد نجيب عبد المطلب",
    leaderRole: "مدير مكتب البرامج والمشاريع",
    members: ["فرج جمال جبريل"],
    tasks: [
      { title: "إعداد وتصميم البرامج والمشاريع الطلابية وفق احتياجات الطلبة." },
      { title: "وضع الخطط الزمنية وآليات التنفيذ لكل برنامج أو مشروع." },
      { title: "متابعة سير العمل وتذليل الصعوبات أثناء التنفيذ." },
      { title: "التنسيق مع المكاتب الأخرى والجهات الداعمة لتنفيذ المشاريع." },
      { title: "تقييم مخرجات البرامج والمشاريع ورفع تقارير الإنجاز." }
    ]
  },
  {
    id: "media",
    title: "مكتب الإعلام",
    en: "MEDIA OFFICE",
    icon: "fa-solid fa-bullhorn",
    shortDesc: "التغطية الإعلامية ونشر الأخبار والإعلانات وإبراز أنشطة الاتحاد وإنجازاته.",
    fullDesc: "يمثل مكتب الإعلام الواجهة الإعلامية للاتحاد، ويعمل على إيصال أخبار الاتحاد وإعلاناته وأنشطته إلى الطلبة بوضوح ومصداقية عبر مختلف الوسائل والمنصات.",
    leaderName: "احميد محمد سعيد",
    leaderRole: "مدير مكتب الإعلام",
    members: ["محمد عمر ضو", "تقوى بوشناف عمر", "سالم عبد الجواد محمد"],
    tasks: [
      { title: "صياغة ونشر الأخبار والبيانات والإعلانات الرسمية الخاصة بالاتحاد." },
      { title: "تغطية الفعاليات والأنشطة واللقاءات التي ينظمها أو يشارك فيها الاتحاد." },
      { title: "إدارة الصفحات والمنصات الإعلامية للاتحاد وتحديث محتواها باستمرار." },
      { title: "إعداد المواد المرئية والتصميمات الإعلامية الداعمة لأنشطة الاتحاد." },
      { title: "توثيق أنشطة الاتحاد وإبراز دورها في خدمة الطلبة والكلية." }
    ]
  },
  {
    id: "membership",
    title: "مكتب العضوية",
    en: "MEMBERSHIP OFFICE",
    icon: "fa-solid fa-id-card",
    shortDesc: "تنظيم شؤون العضوية وتحديث بيانات الأعضاء ومتابعة انخراط الطلبة في العمل الطلابي.",
    fullDesc: "يختص مكتب العضوية بتنظيم ملفات العضوية وتحديث سجلات الأعضاء، وتشجيع الطلبة على الانخراط في اللجان والأنشطة والمبادرات الطلابية.",
    leaderName: "غزل محفوظ عبد الجبار",
    leaderRole: "مديرة مكتب العضوية",
    members: [],
    tasks: [
      { title: "تنظيم تسجيل الأعضاء وتحديث بياناتهم وسجلاتهم." },
      { title: "متابعة التزام الأعضاء ومشاركتهم في أعمال الاتحاد وأنشطته." },
      { title: "استقطاب الطلبة وتشجيعهم على الانضمام والمشاركة الفاعلة." },
      { title: "إصدار الكشوفات والإحصاءات الخاصة بالعضوية عند الحاجة." },
      { title: "التنسيق مع المكاتب الأخرى لتوزيع الأعضاء وتنظيم مشاركتهم." }
    ]
  },
  {
    id: "pr",
    title: "مكتب العلاقات العامة",
    en: "PUBLIC RELATIONS OFFICE",
    icon: "fa-solid fa-handshake",
    shortDesc: "تعزيز التواصل وبناء الشراكات والتنسيق مع الجهات داخل الكلية وخارجها.",
    fullDesc: "يتولى مكتب العلاقات العامة بناء جسور التواصل والتعاون بين الاتحاد ومختلف الجهات داخل الكلية والجامعة والمجتمع المحلي، بما يدعم أنشطة الاتحاد ويخدم الطلبة.",
    leaderName: "",
    leaderRole: "مدير مكتب العلاقات العامة",
    members: ["طارق الفيتوري اطبيقه"],
    tasks: [
      { title: "تمثيل الاتحاد في اللقاءات والمناسبات والتواصل مع الجهات ذات العلاقة." },
      { title: "التنسيق مع إدارة الكلية والأقسام والجهات الداعمة لتسهيل أنشطة الاتحاد." },
      { title: "المساهمة في بناء علاقات تعاون وشراكات تخدم الطلبة والكلية." },
      { title: "استقبال الضيوف والوفود وتنظيم الجوانب الاستقبالية للفعاليات." },
      { title: "تعزيز الصورة الإيجابية للاتحاد وترسيخ روح التعاون والانفتاح." }
    ]
  },
  {
    id: "admin",
    title: "مكتب الشؤون الإدارية",
    en: "ADMINISTRATIVE AFFAIRS OFFICE",
    icon: "fa-solid fa-folder-tree",
    shortDesc: "تنظيم الأعمال الإدارية وحفظ الملفات والوثائق وتنسيق الاجتماعات والمراسلات.",
    fullDesc: "يعمل مكتب الشؤون الإدارية على تنظيم العمل الإداري داخل الاتحاد، وضبط الوثائق والمراسلات والاجتماعات بما يضمن انتظام العمل وسلاسته.",
    leaderName: "غيث فتحي زغمور",
    leaderRole: "مدير مكتب الشؤون الإدارية",
    members: [],
    tasks: [
      { title: "تنظيم المراسلات والخطابات والملفات والوثائق الإدارية للاتحاد." },
      { title: "ترتيب الاجتماعات وإعداد جداول الأعمال وتوثيق المحاضر والتوصيات." },
      { title: "متابعة تنفيذ القرارات والتكليفات الإدارية بالتنسيق مع القيادة." },
      { title: "أرشفة التقارير والسجلات والرجوع إليها بسهولة عند الحاجة." },
      { title: "تقديم الدعم الإداري والتنظيمي لكافة مكاتب الاتحاد." }
    ]
  }
];

const STORAGE_KEYS = {
  posts: "itfsu_posts_cache_v1",
  submissions: "itfsu_submissions_cache_v1",
  complaintsStats: "itfsu_complaints_stats_v1"
};

let currentFilterType = "all";
let selectedTransparencyIndex = 0;
let editingPostState = { postId: null, existingImages: [] };
const stagedMultiImages = {
  "news-images": [],
  "event-images": [],
  "edit-post-images": []
};

/* =========================================================
   وضع الشارتين بجانب الشعار في واجهة الهاتف
========================================================= */
function positionMobileHeroBadges() {
  const homePage = document.getElementById("page-home") || document.body;
  const heroCard =
    Array.from(homePage.querySelectorAll(".glass-card, .hero-card, section, div")).find(card => {
      const hasLogo = card.querySelector("img");
      const txt = card.textContent || "";
      return hasLogo && txt.includes("8") && txt.includes("مكاتب متخصصة") && txt.includes("100%");
    });

  if (!heroCard) return;

  const logoImg = heroCard.querySelector("img");
  const logoAnchor = logoImg?.closest(".logo-ring, .hero-logo, .avatar-box, div") || logoImg;
  if (!logoAnchor || !logoAnchor.parentElement) return;

  const badgeNodes = Array.from(heroCard.querySelectorAll("div, a, span, button")).filter(el => {
    if (el.children.length > 3) return false;
    const t = (el.textContent || "").replace(/\s+/g, " ").trim();
    const isOfficesBadge = t === "8 مكاتب متخصصة" || t === "مكاتب متخصصة 8";
    const isServiceBadge = t === "100% شفافية وخدمة" || t === "شفافية وخدمة 100%";
    if (!isOfficesBadge && !isServiceBadge) return false;
    const hasNestedMatchingChild = Array.from(el.children).some(ch => {
      const ct = (ch.textContent || "").replace(/\s+/g, " ").trim();
      return ct === "8 مكاتب متخصصة" || ct === "100% شفافية وخدمة";
    });
    return !hasNestedMatchingChild;
  });

  const isMobile = window.matchMedia("(max-width: 768px)").matches;
  let rowWrap = heroCard.querySelector(".mobile-hero-badges-row");

  if (!isMobile) {
    if (rowWrap) {
      Array.from(rowWrap.children).forEach(badge => {
        if (badge.dataset.origParentId) {
          const origParent = document.getElementById(badge.dataset.origParentId);
          if (origParent) origParent.appendChild(badge);
        }
        badge.style.cssText = "";
      });
      rowWrap.remove();
    }
    return;
  }

  if (!badgeNodes.length) return;

  if (!rowWrap) {
    rowWrap = document.createElement("div");
    rowWrap.className = "mobile-hero-badges-row";
    rowWrap.style.cssText = [
      "display:flex",
      "align-items:center",
      "justify-content:center",
      "gap:10px",
      "margin:14px auto",
      "flex-wrap:nowrap",
      "width:100%"
    ].join(";");
    logoAnchor.parentElement.insertBefore(rowWrap, logoAnchor);
  }

  badgeNodes.forEach((badge, idx) => {
    if (!badge.parentElement.id) {
      badge.parentElement.id = `hero-badge-orig-parent-${idx}-${Date.now()}`;
    }
    badge.dataset.origParentId = badge.parentElement.id;
    badge.style.margin = "0";
    badge.style.flex = "0 0 auto";
    rowWrap.appendChild(badge);
  });

  if (logoAnchor.parentElement !== rowWrap) {
    logoAnchor.style.margin = "0";
    logoAnchor.style.flex = "0 0 auto";
    if (rowWrap.children.length >= 1) {
      rowWrap.insertBefore(logoAnchor, rowWrap.children[1]);
    } else {
      rowWrap.appendChild(logoAnchor);
    }
  }
}

/* =========================================================
   إضافة رابط تيك توك بنفس تنسيق بطاقات حسابات الاتحاد
========================================================= */
function injectTikTokInContactSection() {
  const existingLink = document.getElementById("contact-tiktok-link");
  if (existingLink) return;

  const headings = Array.from(document.querySelectorAll("h1, h2, h3, h4"));
  const accountsHeading = headings.find(h => h.textContent.includes("حسابات الاتحاد"));
  const accountsCard = accountsHeading?.closest(".glass-card, .card, section, div");
  if (!accountsCard) return;

  const templateItem = accountsCard.querySelector(
    "a.social-item, a.contact-item, a.social-card, a[href*='facebook'], a[href*='t.me'], a[href*='telegram']"
  );

  if (templateItem) {
    const clone = templateItem.cloneNode(true);
    clone.id = "contact-tiktok-link";
    clone.href = TIKTOK_CONTACT_URL;
    clone.target = "_blank";
    clone.rel = "noopener noreferrer";

    const iconEl = clone.querySelector("i");
    if (iconEl) iconEl.className = "fa-brands fa-tiktok";

    const strongEl = clone.querySelector("strong, h4, h3, .title");
    const subEl = clone.querySelector("span:not(:has(i)), small, .handle, .sub, p");

    if (strongEl && subEl && strongEl !== subEl) {
      strongEl.textContent = "تيك توك";
      subEl.textContent = "@itfsu2021";
    } else {
      clone.innerHTML = `
        <div>
          <strong>تيك توك</strong>
          <span>@itfsu2021</span>
        </div>
        <i class="fa-brands fa-tiktok"></i>
      `;
    }

    templateItem.parentElement.appendChild(clone);
    return;
  }

  const linkEl = document.createElement("a");
  linkEl.id = "contact-tiktok-link";
  linkEl.href = TIKTOK_CONTACT_URL;
  linkEl.target = "_blank";
  linkEl.rel = "noopener noreferrer";
  linkEl.className = "contact-link-item tiktok-contact-link";
  linkEl.innerHTML = `
    <div>
      <strong>تيك توك</strong>
      <span>@itfsu2021</span>
    </div>
    <i class="fa-brands fa-tiktok"></i>
  `;
  accountsCard.appendChild(linkEl);
}

/* =========================================================
   طبقة الاتصال السحابي بقاعدة بيانات Supabase (REST API)
========================================================= */
function isCloudConfigured() {
  return Boolean(
    SUPABASE_URL &&
    SUPABASE_URL.trim().startsWith("https://") &&
    SUPABASE_ANON_KEY &&
    SUPABASE_ANON_KEY.trim().length > 0
  );
}

function getSupabaseHeaders(extra = {}) {
  return {
    apikey: SUPABASE_ANON_KEY.trim(),
    Authorization: `Bearer ${SUPABASE_ANON_KEY.trim()}`,
    "Content-Type": "application/json",
    ...extra
  };
}

function normalizePostFromDb(row) {
  let parsedImages = [];
  if (Array.isArray(row.images)) {
    parsedImages = row.images;
  } else if (typeof row.images === "string" && row.images.trim()) {
    try {
      const tmp = JSON.parse(row.images);
      parsedImages = Array.isArray(tmp) ? tmp : [];
    } catch (_) {
      parsedImages = [];
    }
  }

  return {
    id: String(row.id),
    timestamp: Number(row.timestamp || 0),
    section: row.section || "news",
    title: row.title || "",
    eventDate: row.event_date || "",
    eventPlace: row.event_place || "",
    status: row.status || "",
    content: row.content || "",
    images: parsedImages,
    beforeImage: row.before_image || null,
    afterImage: row.after_image || null,
    createdAt: row.created_at || "",
    updatedAt: row.updated_at || ""
  };
}

function postToDbRow(post) {
  return {
    id: String(post.id),
    timestamp: Number(post.timestamp || Date.now()),
    section: post.section || "news",
    title: post.title || "",
    event_date: post.eventDate || "",
    event_place: post.eventPlace || "",
    status: post.status || "",
    content: post.content || "",
    images: Array.isArray(post.images) ? post.images : [],
    before_image: post.beforeImage || "",
    after_image: post.afterImage || "",
    created_at: post.createdAt || new Date().toLocaleDateString("ar-LY"),
    updated_at: post.updatedAt || ""
  };
}

function normalizeSubmissionFromDb(row) {
  return {
    id: String(row.id),
    timestamp: Number(row.timestamp || 0),
    type: row.type || "شكوى",
    title: row.title || "",
    studentName: row.student_name || "",
    regNumber: row.reg_number || "",
    dept: row.dept || "",
    contact: row.contact || "",
    meta: row.meta || "",
    details: row.details || "",
    createdAt: row.created_at || ""
  };
}

function submissionToDbRow(sub) {
  return {
    id: String(sub.id),
    timestamp: Number(sub.timestamp || Date.now()),
    type: sub.type || "شكوى",
    title: sub.title || "",
    student_name: sub.studentName || "",
    reg_number: sub.regNumber || "",
    dept: sub.dept || "",
    contact: sub.contact || "",
    meta: sub.meta || "",
    details: sub.details || "",
    created_at: sub.createdAt || new Date().toLocaleDateString("ar-LY")
  };
}

async function sbSelect(table, query = "") {
  const url = `${REST_BASE}/${table}${query ? `?${query}` : ""}`;
  const res = await fetch(url, {
    method: "GET",
    headers: getSupabaseHeaders(),
    cache: "no-store"
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Supabase GET [${table}]: ${res.status} - ${errText}`);
  }
  return await res.json();
}

async function sbUpsert(table, payload, onConflict = "id") {
  const url = `${REST_BASE}/${table}?on_conflict=${encodeURIComponent(onConflict)}`;
  const res = await fetch(url, {
    method: "POST",
    headers: getSupabaseHeaders({
      Prefer: "resolution=merge-duplicates,return=representation"
    }),
    body: JSON.stringify(Array.isArray(payload) ? payload : [payload])
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Supabase UPSERT [${table}]: ${res.status} - ${errText}`);
  }
  return await res.json();
}

async function sbDeleteById(table, id) {
  const url = `${REST_BASE}/${table}?id=eq.${encodeURIComponent(id)}`;
  const res = await fetch(url, {
    method: "DELETE",
    headers: getSupabaseHeaders({
      Prefer: "return=representation"
    })
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Supabase DELETE [${table}]: ${res.status} - ${errText}`);
  }
  return await res.json();
}

async function cloudPut(path, data) {
  if (!isCloudConfigured()) return false;
  try {
    if (path.startsWith("posts/")) {
      await sbUpsert("posts", postToDbRow(data), "id");
      return true;
    }
    if (path.startsWith("submissions/")) {
      await sbUpsert("submissions", submissionToDbRow(data), "id");
      return true;
    }
    if (path === "complaintsStats" || path === "complaints_stats") {
      await sbUpsert("complaints_stats", {
        id: 1,
        total: Math.max(Number(data.total || 0), 0),
        resolved: Math.max(Number(data.resolved || 0), 0),
        updated_at: Number(data.updatedAt || data.updated_at || Date.now())
      }, "id");
      return true;
    }
    return false;
  } catch (err) {
    console.error("Supabase PUT error:", err);
    return false;
  }
}

async function cloudDelete(path) {
  if (!isCloudConfigured()) return false;
  try {
    if (path.startsWith("posts/")) {
      const id = path.replace(/^posts\//, "");
      await sbDeleteById("posts", id);
      return true;
    }
    if (path.startsWith("submissions/")) {
      const id = path.replace(/^submissions\//, "");
      await sbDeleteById("submissions", id);
      return true;
    }
    return false;
  } catch (err) {
    console.error("Supabase DELETE error:", err);
    return false;
  }
}

async function cloudGet(path) {
  if (!isCloudConfigured()) return null;
  try {
    if (path === "posts") {
      const rows = await sbSelect("posts", "order=timestamp.desc");
      return Array.isArray(rows) ? rows.map(normalizePostFromDb) : [];
    }
    if (path === "submissions") {
      const rows = await sbSelect("submissions", "order=timestamp.desc");
      return Array.isArray(rows) ? rows.map(normalizeSubmissionFromDb) : [];
    }
    if (path === "complaintsStats" || path === "complaints_stats") {
      const rows = await sbSelect("complaints_stats", "id=eq.1");
      if (Array.isArray(rows) && rows.length > 0) {
        return {
          total: Number(rows[0].total || 0),
          resolved: Number(rows[0].resolved || 0),
          updatedAt: Number(rows[0].updated_at || 0)
        };
      }
      return null;
    }
    return null;
  } catch (err) {
    console.error("Supabase GET error:", err);
    return null;
  }
}

function getActiveUnionSession() {
  try {
    const raw = localStorage.getItem("itfsu_union_session");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function hasPermission(perm) {
  const session = getActiveUnionSession();
  if (!session) return false;
  const cfg = UNION_ROLES_CONFIG[session.roleId];
  if (!cfg) return false;
  return cfg.permissions.includes(perm);
}

function getPublishedPosts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.posts);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function setPublishedPostsCache(list) {
  localStorage.setItem(STORAGE_KEYS.posts, JSON.stringify(list));
}

function getStudentSubmissions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.submissions);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function setStudentSubmissionsCache(list) {
  localStorage.setItem(STORAGE_KEYS.submissions, JSON.stringify(list));
}

function getComplaintsStats() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.complaintsStats);
    const parsed = raw ? JSON.parse(raw) : null;
    if (parsed && typeof parsed.total === "number" && typeof parsed.resolved === "number") {
      return parsed;
    }
  } catch {}
  return { total: 0, resolved: 0 };
}

async function saveComplaintsStats(total, resolved) {
  const safeTotal = Math.max(Number(total || 0), 0);
  const safeResolved = Math.max(Number(resolved || 0), 0);
  const payload = { total: safeTotal, resolved: safeResolved, updatedAt: Date.now() };
  localStorage.setItem(STORAGE_KEYS.complaintsStats, JSON.stringify(payload));
  await cloudPut("complaintsStats", payload);
}

function updateComplaintsKpiUI() {
  const stats = getComplaintsStats();
  const totalEl = document.getElementById("kpi-total-complaints");
  const rateEl = document.getElementById("kpi-resolved-rate");
  if (!totalEl || !rateEl) return;

  if (!stats.total && !stats.resolved) {
    totalEl.textContent = "—";
    rateEl.textContent = "—";
    return;
  }

  totalEl.textContent = String(stats.total);
  const pct = stats.total > 0 ? Math.min(100, Math.round((stats.resolved / stats.total) * 100)) : 0;
  rateEl.textContent = `${pct}%`;
}

function getTransparencyItems() {
  const posts = getPublishedPosts().filter(p => p.section === "transparency");
  const statusMap = {
    "جديد": { step: 1, badgeClass: "blue" },
    "قيد المراجعة": { step: 2, badgeClass: "gray" },
    "قيد التنفيذ": { step: 3, badgeClass: "gold" },
    "منجز": { step: 4, badgeClass: "green" }
  };

  return posts.map(p => {
    const info = statusMap[p.status] || { step: 3, badgeClass: "gold" };
    return {
      id: p.id,
      title: p.title,
      status: p.status || "قيد التنفيذ",
      badgeClass: info.badgeClass,
      step: info.step,
      desc: p.content,
      beforeImage: p.beforeImage || null,
      afterImage: p.afterImage || null
    };
  });
}

async function syncAllFromCloud() {
  if (!isCloudConfigured()) return;

  try {
    const [cloudPosts, cloudSubs, cloudStats] = await Promise.all([
      cloudGet("posts"),
      cloudGet("submissions"),
      cloudGet("complaintsStats")
    ]);

    if (Array.isArray(cloudPosts)) {
      const list = [...cloudPosts].sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
      setPublishedPostsCache(list);
    }

    if (Array.isArray(cloudSubs)) {
      const subsList = [...cloudSubs].sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
      setStudentSubmissionsCache(subsList);
    }

    if (cloudStats && typeof cloudStats === "object") {
      const safeTotal = Math.max(Number(cloudStats.total || 0), 0);
      const safeResolved = Math.max(Number(cloudStats.resolved || 0), 0);
      localStorage.setItem(
        STORAGE_KEYS.complaintsStats,
        JSON.stringify({ total: safeTotal, resolved: safeResolved, updatedAt: cloudStats.updatedAt || Date.now() })
      );
    }

    renderNewsAndEvents();
    updateComplaintsKpiUI();
    renderTransparencyList(selectedTransparencyIndex);
    if (hasPermission("manage")) renderUnionManagerList();
    renderStudentSubmissionsFeed();
  } catch (err) {
    console.warn("Supabase sync skipped:", err);
  }
}

/* =========================================================
   2. الحقول التلقائية، قراءة الصور، ومعاينة الصور المتعددة
========================================================= */
function ensureNewsDateField() {
  const typeSelect = document.getElementById("news-sub-type");
  const titleGroup = document.getElementById("news-title")?.closest(".input-group");
  if (!typeSelect || !titleGroup || document.getElementById("news-date-group")) return;

  const dateGroup = document.createElement("div");
  dateGroup.className = "input-group";
  dateGroup.id = "news-date-group";
  dateGroup.innerHTML = `
    <label for="news-date">تاريخ الخبر</label>
    <div class="input-box">
      <i class="fa-regular fa-calendar-days"></i>
      <input type="date" id="news-date" />
    </div>
  `;
  titleGroup.parentNode.insertBefore(dateGroup, titleGroup);
}

function syncNewsDateVisibility() {
  ensureNewsDateField();
  const typeSelect = document.getElementById("news-sub-type");
  const dateGroup = document.getElementById("news-date-group");
  if (!typeSelect || !dateGroup) return;
  dateGroup.classList.toggle("hidden", typeSelect.value !== "news");
}

function formatSelectedDateOrToday(isoDateStr) {
  if (!isoDateStr) return new Date().toLocaleDateString("ar-LY");
  const parts = isoDateStr.split("-");
  if (parts.length === 3) {
    const dt = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (!Number.isNaN(dt.getTime())) {
      return dt.toLocaleDateString("ar-LY");
    }
  }
  return isoDateStr;
}

function parseDateToIsoInput(dateStr) {
  if (!dateStr) return new Date().toISOString().slice(0, 10);
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr.trim())) return dateStr.trim();
  const parsed = new Date(dateStr);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toISOString().slice(0, 10);
  }
  return new Date().toISOString().slice(0, 10);
}

function autoResizeTextarea(el) {
  if (!el) return;
  el.style.height = "auto";
  const minH = Number(el.dataset.minHeight) || 76;
  el.style.height = `${Math.max(el.scrollHeight, minH)}px`;
}

function initAutoExpandTextareas() {
  document.querySelectorAll("textarea.auto-expand-textarea").forEach(ta => {
    if (!ta.dataset.minHeight) {
      const computedMin = parseInt(window.getComputedStyle(ta).minHeight, 10);
      ta.dataset.minHeight = String(Number.isFinite(computedMin) && computedMin > 0 ? computedMin : 76);
    }
    if (!ta.dataset.autoResizeBound) {
      ta.dataset.autoResizeBound = "1";
      ta.addEventListener("input", () => autoResizeTextarea(ta));
    }
    autoResizeTextarea(ta);
  });
}

function readSingleFileAsDataUrl(file) {
  return new Promise(resolve => {
    if (!file) return resolve(null);
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      const probe = new Image();
      probe.onload = () => {
        resolve({
          src: dataUrl,
          width: probe.naturalWidth || 0,
          height: probe.naturalHeight || 0
        });
      };
      probe.onerror = () => resolve({ src: dataUrl, width: 0, height: 0 });
      probe.src = dataUrl;
    };
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  });
}

function normalizeImageEntry(entry) {
  if (!entry) return null;
  if (typeof entry === "string") {
    return { src: entry, width: 0, height: 0 };
  }
  if (entry.src) {
    return {
      src: entry.src,
      width: Number(entry.width) || 0,
      height: Number(entry.height) || 0
    };
  }
  return null;
}

function arrangeImagesFirstLeadRestBySize(images) {
  const normalized = (images || []).map(normalizeImageEntry).filter(Boolean);
  if (normalized.length <= 1) return normalized;

  const [firstImage, ...restImages] = normalized;
  const restSortedBySize = [...restImages].sort((a, b) => {
    const areaA = a.width && a.height ? a.width * a.height : 0;
    const areaB = b.width && b.height ? b.width * b.height : 0;
    return areaB - areaA;
  });

  return [firstImage, ...restSortedBySize];
}

function ensureMultiImagePreviewContainer(inputId) {
  const inputEl = document.getElementById(inputId);
  if (!inputEl) return null;
  inputEl.setAttribute('multiple', 'multiple');
  inputEl.setAttribute('accept', 'image/*');

  const groupEl = inputEl.closest('.input-group') || inputEl.parentElement;
  let strip = groupEl.querySelector(`.multi-preview-strip[data-for="${inputId}"]`);
  if (!strip) {
    strip = document.createElement('div');
    strip.className = 'multi-preview-strip';
    strip.setAttribute('data-for', inputId);
    groupEl.appendChild(strip);
  }
  return strip;
}

function renderMultiImagePreview(inputId) {
  const strip = ensureMultiImagePreviewContainer(inputId);
  if (!strip) return;
  const list = stagedMultiImages[inputId] || [];
  if (!list.length) {
    strip.innerHTML = '';
    return;
  }

  strip.innerHTML = list.map((item, idx) => {
    const imgSrc = typeof item === 'string' ? item : (item && item.src ? item.src : '');
    return `
    <div class="multi-preview-item">
      <img src="${imgSrc}" alt="صورة ${idx + 1}" />
      <button
        type="button"
        class="multi-preview-remove"
        title="حذف الصورة"
        onclick="removeStagedMultiImage('${inputId}', ${idx})"
      >
        <i class="fa-solid fa-xmark"></i>
      </button>
    </div>
  `;
  }).join('');
}

function removeStagedMultiImage(inputId, idx) {
  if (!Array.isArray(stagedMultiImages[inputId])) return;
  stagedMultiImages[inputId].splice(idx, 1);
  renderMultiImagePreview(inputId);
}

function clearStagedMultiImages(inputId) {
  stagedMultiImages[inputId] = [];
  renderMultiImagePreview(inputId);
}

function initMultiImageInputs() {
  ['news-images', 'event-images', 'edit-post-images'].forEach(inputId => {
    const inputEl = document.getElementById(inputId);
    if (!inputEl) return;
    ensureMultiImagePreviewContainer(inputId);

    inputEl.addEventListener('change', async () => {
      const files = inputEl.files ? Array.from(inputEl.files) : [];
      if (!files.length) return;
      const newDataUrls = (await Promise.all(files.map(readSingleFileAsDataUrl))).filter(Boolean);
      stagedMultiImages[inputId] = [...(stagedMultiImages[inputId] || []), ...newDataUrls];
      inputEl.value = '';
      renderMultiImagePreview(inputId);
      showToast(`تم تجهيز ${newDataUrls.length} صورة`);
    });
  });

  ['trans-image-before', 'trans-image-after'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('accept', 'image/*');
  });
}

window.addEventListener('DOMContentLoaded', () => {
  runOpeningSplash();

  const safeInit = (fn) => {
    try {
      fn();
    } catch (err) {
      console.warn("Init helper error:", err);
    }
  };

  safeInit(ensureNewsDateField);
  safeInit(syncNewsDateVisibility);
  safeInit(positionMobileHeroBadges);
  safeInit(injectTikTokInContactSection);
  safeInit(init3DBackground);
  safeInit(initAutoExpandTextareas);
  safeInit(initMultiImageInputs);
  safeInit(renderOfficesGrid);
  safeInit(renderNewsAndEvents);
  safeInit(updateComplaintsKpiUI);
  safeInit(() => renderTransparencyList(0));
  safeInit(renderUnionManagerList);
  safeInit(renderStudentSubmissionsFeed);
  safeInit(applyUnionPermissionsUI);
  safeInit(init3DTiltCards);
  safeInit(initMobileAndDesktop3DPress);

  window.addEventListener('resize', positionMobileHeroBadges);

  if (window.location.protocol !== "file:") {
    syncAllFromCloud();
    setInterval(syncAllFromCloud, 25000);
  }
});

function runOpeningSplash() {
  const splash = document.getElementById('splash-transition');
  const splashBox = document.getElementById('splash-logo-box');
  const appShell = document.getElementById('app-shell');

  if (appShell) appShell.classList.remove('hidden');

  setTimeout(() => {
    if (splashBox) splashBox.classList.add('climb-up');
  }, 600);

  setTimeout(() => {
    if (splash) splash.classList.add('fade-out');
  }, 900);

  setTimeout(() => {
    if (splash) splash.classList.add('hidden');
    if (appShell) appShell.classList.remove('hidden');
    initAutoExpandTextareas();
    positionMobileHeroBadges();
  }, 1350);
}

/* =========================================================
   3. الإعدادات ودخول أعضاء الاتحاد حسب المكتب والصلاحيات
========================================================= */
function selectUnionMembership(isMember) {
  const loginCard = document.getElementById('union-office-login-card');
  const yesBtn = document.getElementById('btn-is-union-yes');
  const noBtn = document.getElementById('btn-is-union-no');

  if (isMember) {
    loginCard.classList.remove('hidden');
    yesBtn.classList.replace('btn-outline-3d', 'btn-gold-3d');
    noBtn.classList.replace('btn-gold-3d', 'btn-outline-3d');
    loginCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } else {
    loginCard.classList.add('hidden');
    yesBtn.classList.replace('btn-gold-3d', 'btn-outline-3d');
    noBtn.classList.replace('btn-outline-3d', 'btn-gold-3d');
  }
}

function togglePassword(inputId, iconId) {
  const pwd = document.getElementById(inputId);
  const icon = document.getElementById(iconId);
  if (pwd.type === 'password') {
    pwd.type = 'text';
    icon.className = 'fa-regular fa-eye-slash';
  } else {
    pwd.type = 'password';
    icon.className = 'fa-regular fa-eye';
  }
}

function handleUnionLogin(e) {
  e.preventDefault();
  const memberName = document.getElementById('union-member-name').value.trim();
  const regNumber = document.getElementById('union-reg-number').value.trim();
  const roleId = document.getElementById('union-office-select').value;
  const code = document.getElementById('union-secret-code').value.trim().toUpperCase();

  const roleCfg = UNION_ROLES_CONFIG[roleId];
  if (!roleCfg) {
    showToast('يرجى اختيار المكتب أو الدور');
    return;
  }

  if (code !== roleCfg.code) {
    showToast(`الكود المدخل غير صحيح لصلاحية: ${roleCfg.label}`);
    return;
  }

  const session = {
    memberName,
    regNumber,
    roleId,
    roleLabel: roleCfg.label
  };

  localStorage.setItem('itfsu_union_session', JSON.stringify(session));
  document.getElementById('union-login-form').reset();
  document.getElementById('union-office-login-card').classList.add('hidden');
  applyUnionPermissionsUI();
  showToast(`تم تفعيل صلاحيات ${roleCfg.label}`);
  navigateTo('union-dashboard');
}

function logoutUnionRole() {
  localStorage.removeItem('itfsu_union_session');
  applyUnionPermissionsUI();
  showToast('تم إلغاء صلاحية المكتب والعودة للوضع العام');
  navigateTo('settings');
}

function applyUnionPermissionsUI() {
  const session = getActiveUnionSession();
  const isUnion = Boolean(session && UNION_ROLES_CONFIG[session.roleId]);
  const roleCfg = isUnion ? UNION_ROLES_CONFIG[session.roleId] : null;

  document.getElementById('union-panel-nav-link').classList.toggle('hidden', !isUnion);
  const homeBtn = document.getElementById('home-union-studio-btn');
  if (homeBtn) homeBtn.classList.toggle('hidden', !isUnion);

  const rolePill = document.getElementById('role-pill-label');
  if (rolePill) {
    rolePill.textContent = isUnion
      ? `${roleCfg.label} · ${session.memberName}`
      : 'حضور يُحدث الفرق.. وعمل يصنع الأثر';
  }

  const badgeBox = document.getElementById('active-union-badge-box');
  const badgeText = document.getElementById('active-union-role-text');
  if (badgeBox && badgeText) {
    badgeBox.classList.toggle('hidden', !isUnion);
    if (isUnion) {
      badgeText.textContent = `${roleCfg.label} (${session.memberName})`;
    }
  }

  const dashPill = document.getElementById('dashboard-role-pill');
  const dashDesc = document.getElementById('dashboard-role-desc');
  if (dashPill && dashDesc && roleCfg) {
    dashPill.textContent = `الصلاحية النشطة: ${roleCfg.label}`;
    dashDesc.textContent = roleCfg.desc;
  }

  const toggleCard = (id, perm) => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('hidden', !hasPermission(perm));
  };

  toggleCard('studio-card-news', 'news');
  toggleCard('studio-card-events', 'events');
  toggleCard('studio-card-transparency', 'transparency');
  toggleCard('studio-card-complaints', 'complaints');
  toggleCard('studio-manager-section', 'manage');

  const canSeeComplaintsInbox = hasPermission('complaints_inbox');
  const canSeeProjectsInbox = hasPermission('projects_inbox');
  const canSeeInitiativesInbox = hasPermission('initiatives_inbox');
  const submissionsCard = document.getElementById('studio-card-submissions');
  const submissionsTitle = document.getElementById('submissions-box-title');

  const hasAnyInbox = canSeeComplaintsInbox || canSeeProjectsInbox || canSeeInitiativesInbox;
  if (submissionsCard) {
    submissionsCard.classList.toggle('hidden', !hasAnyInbox);
    if (submissionsTitle) {
      if (canSeeComplaintsInbox && canSeeProjectsInbox && canSeeInitiativesInbox) {
        submissionsTitle.textContent = 'جميع الواردات (الشكاوى والمشاريع والمبادرات)';
      } else if (canSeeComplaintsInbox) {
        submissionsTitle.textContent = 'الشكاوى الواردة لمكتب شؤون الطلبة';
      } else if (canSeeProjectsInbox) {
        submissionsTitle.textContent = 'المشاريع الواردة لمكتب التقنية والابتكار';
      } else if (canSeeInitiativesInbox) {
        submissionsTitle.textContent = 'رسائل المبادرات الواردة لمكتب النشاط';
      }
    }
    if (hasAnyInbox) {
      renderStudentSubmissionsFeed();
    }
  }

  if (hasPermission('manage')) {
    renderUnionManagerList();
  }

  syncNewsDateVisibility();
}

/* =========================================================
   4. نشر وتعديل وحفظ وإدارة المحتوى سحابياً للجميع
========================================================= */
async function handleSectionPublish(e, studioType) {
  e.preventDefault();
  const requiredPerm =
    studioType === 'news-studio' ? 'news' :
    studioType === 'events-studio' ? 'events' : 'transparency';

  if (!hasPermission(requiredPerm)) {
    showToast(
      studioType === 'transparency-studio'
        ? 'نشر الشفافية والإنجاز متاح لصلاحية رئيس الاتحاد فقط'
        : 'ليس لديك صلاحية النشر في هذا القسم'
    );
    return;
  }

  const submitBtn = e.target.querySelector('button[type="submit"]');
  if (submitBtn) submitBtn.disabled = true;
  showToast('جاري النشر للرابط العام...');

  try {
    let section = 'news';
    let title = '';
    let eventDate = '';
    let eventPlace = '';
    let status = 'قيد التنفيذ';
    let content = '';
    let images = [];
    let beforeImage = null;
    let afterImage = null;
    let createdAt = new Date().toLocaleDateString('ar-LY');
    let toastMsg = 'تم النشر في الرابط العام بنجاح!';

    if (studioType === 'news-studio') {
      syncNewsDateVisibility();
      section = document.getElementById('news-sub-type').value;
      title = document.getElementById('news-title').value.trim();
      const rawNewsDate = section === 'announcement'
        ? ''
        : (document.getElementById('news-date')?.value || '');
      createdAt = section === 'announcement'
        ? new Date().toLocaleDateString('ar-LY')
        : formatSelectedDateOrToday(rawNewsDate);
      content = document.getElementById('news-content').value.trim();
      images = [...(stagedMultiImages['news-images'] || [])];
      clearStagedMultiImages('news-images');
      toastMsg = 'تم نشر الخبر/الإعلان في الرابط العام للجميع!';
    } else if (studioType === 'events-studio') {
      section = 'events';
      title = document.getElementById('event-title').value.trim();
      eventDate = document.getElementById('event-date').value.trim();
      eventPlace = document.getElementById('event-place').value.trim();
      content = document.getElementById('event-content').value.trim();
      images = [...(stagedMultiImages['event-images'] || [])];
      clearStagedMultiImages('event-images');
      toastMsg = 'تم نشر النشاط/الفعالية في الرابط العام للجميع!';
    } else if (studioType === 'transparency-studio') {
      section = 'transparency';
      title = document.getElementById('trans-title').value.trim();
      status = document.getElementById('trans-status').value;
      content = document.getElementById('trans-content').value.trim();
      const beforeFile = document.getElementById('trans-image-before').files[0];
      const afterFile = document.getElementById('trans-image-after').files[0];
      const beforeObj = await readSingleFileAsDataUrl(beforeFile);
      const afterObj = await readSingleFileAsDataUrl(afterFile);
      beforeImage = beforeObj ? beforeObj.src : null;
      afterImage = afterObj ? afterObj.src : null;
      images = [beforeImage, afterImage].filter(Boolean);
      toastMsg = 'تم نشر العنصر في الشفافية والإنجاز للجميع!';
    }

    const postId = 'post_' + Date.now();
    const newPost = {
      id: postId,
      timestamp: Date.now(),
      section,
      title,
      eventDate,
      eventPlace,
      status,
      content,
      images,
      beforeImage,
      afterImage,
      createdAt
    };

    const savedToCloud = await cloudPut(`posts/${postId}`, newPost);

    const updatedPosts = [newPost, ...getPublishedPosts().filter(p => p.id !== postId)];
    setPublishedPostsCache(updatedPosts);

    e.target.reset();
    syncNewsDateVisibility();
    initAutoExpandTextareas();
    renderNewsAndEvents();
    renderTransparencyList(0);
    if (hasPermission('manage')) renderUnionManagerList();

    if (!isCloudConfigured()) {
      showToast('تم الحفظ محلياً فقط');
    } else if (savedToCloud) {
      showToast(toastMsg);
    } else {
      showToast('تعذر الاتصال بالسحابة حالياً، تحقق من إعدادات Supabase');
    }
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

/* =========================================================
   نافذة التعديل بعد النشر للمنشورات
========================================================= */
function ensureEditPostModal() {
  let modal = document.getElementById('edit-post-modal');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'edit-post-modal';
  modal.className = 'edit-post-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'تعديل المنشور');

  modal.innerHTML = `
    <div class="glass-card edit-post-dialog" onclick="event.stopPropagation()">
      <div class="edit-modal-header">
        <div>
          <span class="pill-gold">تعديل بعد النشر</span>
          <h3>تعديل بيانات المنشور</h3>
        </div>
        <button type="button" class="btn-icon-3d btn-3d-press" onclick="closeEditPostModal()" title="إغلاق">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <form id="edit-post-form" onsubmit="handleSavePostEdit(event)">
        <div class="two-col-grid">
          <div class="input-group" id="edit-post-type-group">
            <label for="edit-post-section">النوع</label>
            <div class="input-box">
              <i class="fa-solid fa-tag"></i>
              <select id="edit-post-section">
                <option value="news">خبر</option>
                <option value="announcement">إعلان رسمي</option>
              </select>
            </div>
          </div>

          <div class="input-group">
            <label for="edit-post-date">التاريخ</label>
            <div class="input-box">
              <i class="fa-regular fa-calendar-days"></i>
              <input type="date" id="edit-post-date" required />
            </div>
          </div>
        </div>

        <div class="input-group">
          <label for="edit-post-title">العنوان</label>
          <div class="input-box">
            <i class="fa-solid fa-heading"></i>
            <input type="text" id="edit-post-title" required />
          </div>
        </div>

        <div class="input-group">
          <label for="edit-post-content">النص / التفاصيل</label>
          <div class="input-box textarea-box">
            <textarea id="edit-post-content" class="auto-expand-textarea" rows="4" required></textarea>
          </div>
        </div>

        <div class="input-group" id="edit-existing-images-group">
          <label>الصور الحالية للمنشور</label>
          <div id="edit-existing-images-list" class="multi-preview-strip"></div>
        </div>

        <div class="input-group" id="edit-add-images-group">
          <label for="edit-post-images">إضافة صور جديدة (اختياري)</label>
          <div class="input-box file-box">
            <i class="fa-regular fa-image"></i>
            <input type="file" id="edit-post-images" accept="image/*" multiple />
          </div>
        </div>

        <div class="edit-modal-actions">
          <button type="submit" class="btn-gold-3d btn-3d-press">
            <i class="fa-solid fa-floppy-disk"></i>
            <span>حفظ التعديلات</span>
          </button>
          <button type="button" class="btn-outline-3d btn-3d-press" onclick="closeEditPostModal()">
            <span>إلغاء</span>
          </button>
        </div>
      </form>
    </div>
  `;

  modal.addEventListener('click', closeEditPostModal);
  document.body.appendChild(modal);
  initMultiImageInputs();
  return modal;
}

function renderEditExistingImages() {
  const container = document.getElementById('edit-existing-images-list');
  if (!container) return;

  const imgs = editingPostState.existingImages || [];
  if (!imgs.length) {
    container.innerHTML = `<span class="muted-text" style="font-size:0.84rem;">لا توجد صور حالية محفوظة.</span>`;
    return;
  }

  container.innerHTML = imgs.map((item, idx) => {
    const src = typeof item === 'string' ? item : (item && item.src ? item.src : '');
    return `
      <div class="multi-preview-item">
        <img src="${src}" alt="صورة حالية ${idx + 1}" />
        <button
          type="button"
          class="multi-preview-remove"
          title="إزالة الصورة"
          onclick="removeExistingEditImage(${idx})"
        >
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
    `;
  }).join('');
}

function removeExistingEditImage(idx) {
  editingPostState.existingImages.splice(idx, 1);
  renderEditExistingImages();
}

function openEditPostModal(postId) {
  if (!hasPermission('manage')) {
    showToast('تعديل المنشورات متاح لصلاحية رئيس الاتحاد فقط');
    return;
  }

  const post = getPublishedPosts().find(p => p.id === postId);
  if (!post) {
    showToast('لم يتم العثور على المنشور');
    return;
  }

  const modal = ensureEditPostModal();
  clearStagedMultiImages('edit-post-images');

  editingPostState = {
    postId: post.id,
    existingImages: Array.isArray(post.images) ? [...post.images] : []
  };

  const typeGroup = document.getElementById('edit-post-type-group');
  const sectionSelect = document.getElementById('edit-post-section');
  const isNewsOrAnnouncement = post.section === 'news' || post.section === 'announcement';

  if (typeGroup && sectionSelect) {
    typeGroup.classList.toggle('hidden', !isNewsOrAnnouncement);
    if (isNewsOrAnnouncement) {
      sectionSelect.value = post.section;
    }
  }

  document.getElementById('edit-post-title').value = post.title || '';
  document.getElementById('edit-post-date').value = parseDateToIsoInput(post.createdAt || post.eventDate);
  document.getElementById('edit-post-content').value = post.content || '';

  const existingImgsGroup = document.getElementById('edit-existing-images-group');
  const addImgsGroup = document.getElementById('edit-add-images-group');
  const isTransparency = post.section === 'transparency';
  if (existingImgsGroup) existingImgsGroup.classList.toggle('hidden', isTransparency);
  if (addImgsGroup) addImgsGroup.classList.toggle('hidden', isTransparency);

  renderEditExistingImages();
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  initAutoExpandTextareas();
}

function closeEditPostModal() {
  const modal = document.getElementById('edit-post-modal');
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
  clearStagedMultiImages('edit-post-images');
  editingPostState = { postId: null, existingImages: [] };
}

async function handleSavePostEdit(e) {
  e.preventDefault();
  if (!hasPermission('manage') || !editingPostState.postId) return;

  const existingPosts = getPublishedPosts();
  const targetPost = existingPosts.find(p => p.id === editingPostState.postId);
  if (!targetPost) return;

  const newTitle = document.getElementById('edit-post-title').value.trim();
  const rawDate = document.getElementById('edit-post-date').value;
  const formattedDate = formatSelectedDateOrToday(rawDate);
  const newContent = document.getElementById('edit-post-content').value.trim();

  let updatedSection = targetPost.section;
  if (targetPost.section === 'news' || targetPost.section === 'announcement') {
    updatedSection = document.getElementById('edit-post-section').value;
  }

  const addedImages = stagedMultiImages['edit-post-images'] || [];
  const mergedImages = [...(editingPostState.existingImages || []), ...addedImages];

  const updatedPost = {
    ...targetPost,
    section: updatedSection,
    title: newTitle,
    createdAt: formattedDate,
    eventDate: targetPost.section === 'events' ? formattedDate : targetPost.eventDate,
    content: newContent,
    images: mergedImages,
    updatedAt: new Date().toLocaleDateString('ar-LY')
  };

  await cloudPut(`posts/${updatedPost.id}`, updatedPost);

  const nextList = existingPosts.map(p => (p.id === updatedPost.id ? updatedPost : p));
  setPublishedPostsCache(nextList);

  closeEditPostModal();
  renderNewsAndEvents();
  renderTransparencyList(selectedTransparencyIndex);
  renderUnionManagerList();
  showToast('تم حفظ تعديلات المنشور ونشرها للجميع!');
}

async function handleComplaintsStatsSubmit(e) {
  e.preventDefault();
  if (!hasPermission('complaints')) {
    showToast('هذا القسم متاح لصلاحيات الشكاوى ورئيس الاتحاد');
    return;
  }

  const totalRaw = document.getElementById('complaints-total-input').value;
  const resolvedRaw = document.getElementById('complaints-resolved-input').value;
  const totalVal = Math.max(Number(totalRaw || 0), 0);
  const resolvedVal = Math.max(Number(resolvedRaw || 0), 0);

  await saveComplaintsStats(totalVal, resolvedVal);
  updateComplaintsKpiUI();
  e.target.reset();
  showToast('تم تحديث عدد الشكاوى ونسبة المنجزة للجميع!');
}

async function deleteUnionPost(postId) {
  if (!hasPermission('manage')) {
    showToast('حذف المنشورات متاح لصلاحية رئيس الاتحاد فقط');
    return;
  }
  await cloudDelete(`posts/${postId}`);
  const posts = getPublishedPosts().filter(p => p.id !== postId);
  setPublishedPostsCache(posts);
  renderNewsAndEvents();
  renderTransparencyList(0);
  renderUnionManagerList();
  showToast('تم حذف المنشور من الرابط العام');
}

function renderUnionManagerList() {
  const container = document.getElementById('union-posts-manager-list');
  if (!container || !hasPermission('manage')) return;
  const posts = getPublishedPosts();

  const sectionLabels = {
    news: 'الأخبار والإعلانات (خبر)',
    announcement: 'الأخبار والإعلانات (إعلان)',
    events: 'الأنشطة والفعاليات',
    transparency: 'الشفافية والإنجاز'
  };

  if (!posts.length) {
    container.innerHTML = `<p class="muted-text">لا توجد عناصر منشورة حالياً.</p>`;
    return;
  }

  container.innerHTML = posts.map(p => {
    const firstImgObj = normalizeImageEntry((Array.isArray(p.images) && p.images[0]) || p.beforeImage || p.afterImage || null);
    const firstImg = firstImgObj ? firstImgObj.src : null;
    const imgCount = Array.isArray(p.images) ? p.images.length : 0;
    return `
      <div class="task-row">
        <div class="task-row-main">
          ${firstImg
            ? `<img src="${firstImg}" alt="${p.title}" class="manager-thumb" />`
            : `<div class="task-num"><i class="fa-regular fa-file-lines"></i></div>`
          }
          <div>
            <strong>${p.title}</strong>
            <div class="published-meta">
              ${sectionLabels[p.section] || p.section} · ${p.createdAt}${imgCount > 1 ? ` · ${imgCount} صور` : ''}
            </div>
            <p class="muted-text" style="margin-top: 4px;">${p.content}</p>
          </div>
        </div>
        <div class="manager-row-actions">
          <button type="button" class="btn-outline-3d btn-sm btn-3d-press" onclick="openEditPostModal('${p.id}')" title="تعديل المنشور">
            <i class="fa-regular fa-pen-to-square"></i>
            <span>تعديل</span>
          </button>
          <button type="button" class="btn-icon-3d btn-3d-press" onclick="deleteUnionPost('${p.id}')" title="حذف المنشور">
            <i class="fa-regular fa-trash-can"></i>
          </button>
        </div>
      </div>
    `;
  }).join('');
}

async function addStudentSubmission(entry) {
  const subId = 'sub_' + Date.now();
  const payload = {
    id: subId,
    timestamp: Date.now(),
    createdAt: new Date().toLocaleDateString('ar-LY'),
    ...entry
  };
  await cloudPut(`submissions/${subId}`, payload);
  const updated = [payload, ...getStudentSubmissions()];
  setStudentSubmissionsCache(updated);
  renderStudentSubmissionsFeed();
}

async function completeStudentSubmission(subId) {
  await cloudDelete(`submissions/${subId}`);
  const updated = getStudentSubmissions().filter(item => item.id !== subId);
  setStudentSubmissionsCache(updated);
  renderStudentSubmissionsFeed();
  showToast('تم تسجيل الإنجاز وإزالة العنصر من الواردات');
}

function renderStudentSubmissionsFeed() {
  const feed = document.getElementById('student-submissions-feed');
  if (!feed) return;

  const canSeeComplaints = hasPermission('complaints_inbox');
  const canSeeProjects = hasPermission('projects_inbox');
  const canSeeInitiatives = hasPermission('initiatives_inbox');
  if (!canSeeComplaints && !canSeeProjects && !canSeeInitiatives) return;

  const all = getStudentSubmissions();
  const filtered = all.filter(item => {
    if (canSeeComplaints && item.type === 'شكوى') return true;
    if (canSeeProjects && item.type === 'مشروع تقني') return true;
    if (canSeeInitiatives && item.type === 'مبادرة') return true;
    return false;
  });

  if (!filtered.length) {
    feed.innerHTML = `<p class="muted-text">لا توجد رسائل أو طلبات واردة لهذا المكتب حالياً.</p>`;
    return;
  }

  feed.innerHTML = filtered.map(item => `
    <div class="task-row submission-item-card">
      <div class="task-row-main" style="width:100%;">
        <div class="task-num"><i class="fa-regular fa-folder-open"></i></div>
        <div style="flex:1;">
          <div class="submission-item-header">
            <span class="status-badge gold">${item.type}</span>
            <span class="published-meta">تاريخ الإرسال: ${item.createdAt || ''}</span>
          </div>
          <strong style="display:block; font-size:1.02rem; margin-bottom:6px;">${item.title}</strong>
          <div class="submission-details-grid">
            ${item.studentName ? `<div class="submission-meta-pill"><i class="fa-regular fa-user"></i><span>الاسم: <strong>${item.studentName}</strong></span></div>` : ''}
            ${item.regNumber ? `<div class="submission-meta-pill"><i class="fa-solid fa-hashtag"></i><span>رقم القيد: <strong>${item.regNumber}</strong></span></div>` : ''}
            ${item.dept ? `<div class="submission-meta-pill"><i class="fa-solid fa-building-columns"></i><span>القسم: <strong>${item.dept}</strong></span></div>` : ''}
            ${item.contact ? `<div class="submission-meta-pill"><i class="fa-solid fa-phone"></i><span>التواصل: <strong>${item.contact}</strong></span></div>` : ''}
            ${!item.studentName && !item.regNumber && item.meta ? `<div class="submission-meta-pill"><span>${item.meta}</span></div>` : ''}
          </div>
          <p class="body-text post-multiline-body" style="margin-top: 8px;">${formatMultilineText(item.details)}</p>
        </div>
      </div>
      <div class="submission-actions">
        <button type="button" class="btn-outline-3d btn-sm btn-3d-press complete-btn" onclick="completeStudentSubmission('${item.id}')">
          <i class="fa-solid fa-circle-check"></i>
          <span>اكتمل / تم الإنجاز</span>
        </button>
      </div>
    </div>
  `).join('');
}

function renderGalleryHtml(images) {
  if (!Array.isArray(images) || !images.length) return '';
  const arranged = arrangeImagesFirstLeadRestBySize(images);
  if (!arranged.length) return '';

  const countClass =
    arranged.length === 1
      ? ' single-image'
      : arranged.length === 2
      ? ' two-images'
      : ' multi-grid';

  const hasOddExtra = arranged.length > 2 && arranged.length % 2 === 1;

  return `
    <div class="published-gallery${countClass}">
      ${arranged.map((imgObj, idx) => {
        const isLead = hasOddExtra && idx === arranged.length - 1;
        const leadClass = isLead ? ' is-lead-card' : '';
        const sizeTitle = imgObj.width && imgObj.height
          ? `صورة ${idx + 1} (${imgObj.width}×${imgObj.height}) — اضغط للتكبير`
          : `صورة ${idx + 1} — اضغط لعرضها بحجم كبير`;

        return `
          <div class="published-gallery-card${leadClass}">
            ${arranged.length > 1 ? `<span class="gallery-photo-badge">${idx + 1} / ${arranged.length}</span>` : ''}
            <img
              src="${imgObj.src}"
              alt="${isLead ? 'الصورة الكاملة' : `صورة ${idx + 1}`}"
              title="${sizeTitle}"
              class="published-post-image"
              onclick="openLightboxFromImg(this)"
            />
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function formatMultilineText(text) {
  if (!text) return '';
  const escaped = String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
  const lines = escaped.split(/\r?\n/);
  const expandedLines = [];
  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    const hasInlineBullets = /(?:\s+[•●▪▸*-]\s+|\s+\d+[.)]\s+)/.test(trimmed);
    if (hasInlineBullets && !/^([•●▪▸*-]|\d+[.)])\s+/.test(trimmed)) {
      const splitParts = trimmed
        .replace(/\s+([•●▪▸*-])\s+/g, '\n$1 ')
        .replace(/\s+(\d+[.)])\s+/g, '\n$1 ')
        .split('\n');
      expandedLines.push(...splitParts);
    } else {
      expandedLines.push(rawLine);
    }
  }
  return expandedLines.join('<br>');
}

function renderNewsAndEvents() {
  const posts = getPublishedPosts();
  const homeNewsBox = document.getElementById('home-news-container');
  const newsBox = document.getElementById('news-container');
  const eventsBox = document.getElementById('events-container');

  const allNewsAndAnnouncements = posts.filter(
    p => p.section === 'news' || p.section === 'announcement'
  );

  if (homeNewsBox) {
    if (!allNewsAndAnnouncements.length) {
      homeNewsBox.innerHTML = `
        <div class="empty-state-box">
          <h3>لا توجد أخبار أو إعلانات منشورة حالياً</h3>
          <p class="muted-text">أي خبر أو إعلان يُنشر سيظهر هنا مباشرة في الواجهة الأولى.</p>
        </div>
      `;
    } else {
      const latestHomeItems = allNewsAndAnnouncements.slice(0, 4);
      homeNewsBox.innerHTML = `<div class="published-cards-stack">${latestHomeItems.map(item => `
        <div class="glass-card tilt-card">
          <div class="published-card-top">
            <span class="status-badge ${item.section === 'announcement' ? 'gold' : 'blue'}">
              ${item.section === 'announcement' ? 'إعلان رسمي' : 'خبر'}
            </span>
            <span class="published-meta">${item.createdAt}</span>
          </div>
          <h3>${item.title}</h3>
          <p class="body-text post-multiline-body" style="margin-top:10px;">${formatMultilineText(item.content)}</p>
          ${renderGalleryHtml(item.images)}
        </div>
      `).join('')}</div>`;
    }
  }

  const newsItems = posts.filter(p => {
    if (currentFilterType === 'all') return p.section === 'news' || p.section === 'announcement';
    return p.section === currentFilterType;
  });

  if (newsBox) {
    if (!newsItems.length) {
      newsBox.innerHTML = `
        <div class="empty-state-box">
          <h3>لا توجد عناصر لعرضها حالياً</h3>
          <p class="muted-text">سيتم نشر الأخبار والإعلانات هنا عند إضافتها.</p>
        </div>
      `;
    } else {
      newsBox.innerHTML = `<div class="published-cards-stack">${newsItems.map(item => `
        <div class="glass-card tilt-card">
          <div class="published-card-top">
            <span class="status-badge ${item.section === 'announcement' ? 'gold' : 'blue'}">
              ${item.section === 'announcement' ? 'إعلان رسمي' : 'خبر'}
            </span>
            <span class="published-meta">${item.createdAt}</span>
          </div>
          <h3>${item.title}</h3>
          <p class="body-text post-multiline-body" style="margin-top:10px;">${formatMultilineText(item.content)}</p>
          ${renderGalleryHtml(item.images)}
        </div>
      `).join('')}</div>`;
    }
  }

  const eventItems = posts.filter(p => p.section === 'events');
  if (eventsBox) {
    if (!eventItems.length) {
      eventsBox.innerHTML = `
        <div class="empty-state-box">
          <h3>لا توجد أنشطة أو فعاليات حالياً</h3>
          <p class="muted-text">ستُنشر الأنشطة والفعاليات القادمة هنا عند إضافتها.</p>
        </div>
      `;
    } else {
      eventsBox.innerHTML = `<div class="published-cards-stack">${eventItems.map(item => {
        const dateText = item.eventDate ? `التاريخ: ${item.eventDate}` : '';
        const placeText = item.eventPlace ? `المكان: ${item.eventPlace}` : '';
        const metaParts = [dateText, placeText].filter(Boolean).join(' · ') || item.createdAt;
        return `
          <div class="glass-card tilt-card">
            <div class="published-card-top">
              <span class="status-badge gold">نشاط / فعالية</span>
              <span class="published-meta">${metaParts}</span>
            </div>
            <h3>${item.title}</h3>
            <p class="body-text post-multiline-body" style="margin-top:10px;">${formatMultilineText(item.content)}</p>
            ${renderGalleryHtml(item.images)}
          </div>
        `;
      }).join('')}</div>`;
    }
  }

  init3DTiltCards();
}

function filterNews(type, btn) {
  currentFilterType = type;
  document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  renderNewsAndEvents();
}

/* =========================================================
   5. التنقل الموحد بين جميع الصفحات والروابط
========================================================= */
function navigateTo(pageId) {
  document.querySelectorAll('.page-view').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-item').forEach(link => {
    link.classList.remove('active');
    const linkPage = link.getAttribute('data-page');
    const insideDepartments = [
      'departments', 'offices', 'office-detail', 'office-members',
      'complaint-form', 'news', 'events', 'transparency'
    ].includes(pageId);

    if (linkPage === pageId || (linkPage === 'departments' && insideDepartments)) {
      link.classList.add('active');
    }
  });

  if (pageId === 'home') {
    positionMobileHeroBadges();
  }

  if (pageId === 'contact') {
    injectTikTokInContactSection();
  }

  if (
    window.location.protocol !== "file:" &&
    ['home', 'news', 'events', 'transparency', 'union-dashboard'].includes(pageId)
  ) {
    syncAllFromCloud();
  }

  initAutoExpandTextareas();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleTheme() {
  const html = document.documentElement;
  const icon = document.getElementById('theme-icon');
  const current = html.getAttribute('data-theme');
  if (current === 'dark') {
    html.setAttribute('data-theme', 'light');
    icon.className = 'fa-solid fa-moon';
  } else {
    html.setAttribute('data-theme', 'dark');
    icon.className = 'fa-solid fa-sun';
  }
}

/* =========================================================
   6. توليد بطاقات المكاتب، التفاصيل، والأعضاء
========================================================= */
function renderOfficesGrid() {
  const grid = document.getElementById('offices-grid');
  grid.innerHTML = OFFICES_DATA.map(office => `
    <div class="glass-card office-card tilt-card clickable" onclick="openOfficeDetail('${office.id}')">
      <div>
        <div class="office-card-top">
          <div class="icon-box-gold"><i class="${office.icon}"></i></div>
          <span class="en-sub">${office.en}</span>
        </div>
        <h3>${office.title}</h3>
        <p class="muted-text" style="margin-top: 8px;">${office.shortDesc}</p>
      </div>
      <div class="discover-link">
        <span>اكتشف المكتب</span>
        <i class="fa-solid fa-arrow-left"></i>
      </div>
    </div>
  `).join('');
}

function openOfficeDetail(officeId) {
  const office = OFFICES_DATA.find(o => o.id === officeId);
  if (!office) return;

  const tasksHtml = office.tasks.map((task, idx) => `
    <div class="task-row">
      <div class="task-row-main">
        <div class="task-num">${idx + 1}</div>
        <div>
          <strong>${task.title}</strong>
          ${task.sub ? `<p class="muted-text" style="margin-top: 4px;">${task.sub}</p>` : ''}
        </div>
      </div>
    </div>
  `).join('');

  const extraOfficeNotesHtml = (office.mainGoal || office.note) ? `
    <div class="office-goal-note">
      ${office.mainGoal ? `<p class="body-text"><strong>الهدف الأساسي للمكتب:</strong> ${office.mainGoal}</p>` : ''}
      ${office.note ? `<p class="muted-text" style="margin-top:8px;"><strong>ملاحظة:</strong> ${office.note}</p>` : ''}
    </div>
  ` : '';

  let extraHtml = '';

  if (office.extraSection === 'students-contact') {
    extraHtml = `
      <div style="margin-top: 24px;">
        <h3 class="mb-16">التواصل مع مكتب شؤون الطلبة</h3>
        <div class="two-col-grid">
          <div class="glass-card tilt-card">
            <h4>شؤون الطالبات</h4>
            <p class="muted-text mb-16">مساحة مخصصة للطالبات لإرسال الشكاوى والاستفسارات ومتابعة الموضوعات المتعلقة بهن.</p>
            <button type="button" class="btn-outline-3d btn-3d-press full-width" onclick="openComplaintForm('female')">
              <i class="fa-regular fa-comment-dots"></i>
              <span>التواصل مع شؤون الطالبات</span>
            </button>
          </div>
          <div class="glass-card tilt-card">
            <h4>شؤون الطلاب</h4>
            <p class="muted-text mb-16">مساحة مخصصة للطلاب لإرسال الشكاوى والاستفسارات ومتابعة الموضوعات المتعلقة بهم.</p>
            <button type="button" class="btn-outline-3d btn-3d-press full-width" onclick="openComplaintForm('male')">
              <i class="fa-regular fa-comment-dots"></i>
              <span>التواصل مع شؤون الطلاب</span>
            </button>
          </div>
        </div>
      </div>
    `;
  } else if (office.extraSection === 'tech-projects') {
    extraHtml = `
      <div class="glass-card tilt-card" style="margin-top: 22px;">
        <h3>مشاريع الطلبة</h3>
        <p class="muted-text mb-16">هل لديك مشروع تقني أو فكرة مبتكرة؟ شارك مشروعك مع مكتب التقنية والابتكار، وسيتولى المكتب مراجعة طلبك ومتابعة حالته.</p>
        <form onsubmit="handleTechProjectSubmit(event)">
          <div class="two-col-grid">
            <div class="input-group">
              <label>الاسم الكامل</label>
              <div class="input-box">
                <i class="fa-regular fa-user"></i>
                <input type="text" id="tech-proj-student-name" placeholder="أدخل الاسم الكامل" required />
              </div>
            </div>
            <div class="input-group">
              <label>رقم القيد</label>
              <div class="input-box">
                <i class="fa-solid fa-hashtag"></i>
                <input type="text" id="tech-proj-reg-number" placeholder="أدخل رقم القيد" required />
              </div>
            </div>
          </div>
          <div class="input-group">
            <label>اسم المشروع</label>
            <div class="input-box"><input type="text" id="tech-proj-name" placeholder="أدخل اسم المشروع" required /></div>
          </div>
          <div class="input-group">
            <label>فكرة المشروع</label>
            <div class="input-box textarea-box"><textarea id="tech-proj-idea" class="auto-expand-textarea" rows="3" placeholder="أدخل فكرة المشروع" required></textarea></div>
          </div>
          <div class="input-group">
            <label>رقم الهاتف أو اسم المستخدم على تيليجرام</label>
            <div class="input-box"><input type="text" id="tech-proj-contact" placeholder="أدخل رقم الهاتف أو حساب تيليجرام" required /></div>
          </div>
          <button type="submit" class="btn-outline-3d btn-3d-press">
            <i class="fa-solid fa-paper-plane"></i>
            <span>إرسال المشروع</span>
          </button>
        </form>
        <div class="privacy-note-bar">
          بيانات المشروع خاصة، ولا تظهر للزوار أو الطلبة الآخرين. يتم الاطلاع عليها من قبل مكتب التقنية والابتكار فقط.
        </div>
      </div>
    `;
  } else if (office.extraSection === 'activities-initiative') {
    extraHtml = `
      <div class="glass-card tilt-card" style="margin-top: 22px;">
        <h3>عندك مبادرة أو نشاط يفيد الكلية والجامعة؟</h3>
        <p class="muted-text mb-16">أرسل رسالة بمبادرتك أو فكرتك النشاطية مباشرة إلى مكتب النشاط لمراجعتها وتنفيذها.</p>
        <form onsubmit="handleInitiativeSubmit(event)">
          <div class="two-col-grid">
            <div class="input-group">
              <label>الاسم الكامل</label>
              <div class="input-box">
                <i class="fa-regular fa-user"></i>
                <input type="text" id="act-init-student-name" placeholder="أدخل الاسم الكامل" required />
              </div>
            </div>
            <div class="input-group">
              <label>رقم القيد</label>
              <div class="input-box">
                <i class="fa-solid fa-hashtag"></i>
                <input type="text" id="act-init-reg-number" placeholder="أدخل رقم القيد" required />
              </div>
            </div>
          </div>
          <div class="input-group">
            <label>عنوان المبادرة أو النشاط</label>
            <div class="input-box"><input type="text" id="act-init-title" placeholder="أدخل عنوان المبادرة أو النشاط" required /></div>
          </div>
          <div class="input-group">
            <label>تفاصيل المبادرة أو النشاط</label>
            <div class="input-box textarea-box"><textarea id="act-init-details" class="auto-expand-textarea" rows="3" placeholder="أدخل تفاصيل المبادرة أو النشاط" required></textarea></div>
          </div>
          <div class="input-group">
            <label>رقم الهاتف أو اسم المستخدم على تيليجرام</label>
            <div class="input-box"><input type="text" id="act-init-contact" placeholder="أدخل رقم الهاتف أو حساب تيليجرام" required /></div>
          </div>
          <button type="submit" class="btn-outline-3d btn-3d-press">
            <i class="fa-solid fa-paper-plane"></i>
            <span>إرسال رسالة المبادرة إلى مكتب النشاط</span>
          </button>
        </form>
      </div>
    `;
  }

  document.getElementById('office-detail-container').innerHTML = `
    <div class="glass-card tilt-card mb-24">
      <div class="office-hero-box">
        <div class="icon-box-gold"><i class="${office.icon}"></i></div>
        <div>
          <h1>${office.title}</h1>
          <span class="en-sub">${office.en}</span>
          <div class="gold-underline"></div>
          <p class="body-text">${office.fullDesc}</p>
        </div>
      </div>
    </div>

    <div class="glass-card tilt-card">
      <h2>اختصاصات ومهام المكتب</h2>
      <p class="muted-text">المهام والمسؤوليات التي يتولاها ${office.title}</p>
      <div class="tasks-list">${tasksHtml}</div>
      ${extraOfficeNotesHtml}
    </div>

    ${extraHtml}

    <div class="bottom-nav-buttons">
      <button type="button" class="btn-outline-3d btn-3d-press" onclick="openOfficeMembers('${office.id}')">
        <i class="fa-solid fa-users"></i>
        <span>أعضاء هذا المكتب</span>
      </button>
      <button type="button" class="btn-outline-3d btn-3d-press" onclick="navigateTo('offices')">
        <i class="fa-solid fa-layer-group"></i>
        <span>العودة إلى المكاتب والخدمات</span>
      </button>
    </div>
  `;

  navigateTo('office-detail');
  init3DTiltCards();
}

function openOfficeMembers(officeId) {
  const office = OFFICES_DATA.find(o => o.id === officeId);
  if (!office) return;

  document.getElementById('members-office-title').textContent = `أعضاء ${office.title}`;

  const leaderCards = [];
  if (office.leaderName) {
    leaderCards.push(`
      <div class="member-slot-card director filled">
        <div class="avatar-placeholder"><i class="fa-solid fa-user-tie"></i></div>
        <div>
          <h4>${office.leaderName}</h4>
          <span class="gold-text" style="font-size: 0.85rem; font-weight: 700;">${office.leaderRole}</span>
        </div>
      </div>
    `);
  }
  if (office.femaleLeaderName) {
    leaderCards.push(`
      <div class="member-slot-card director filled">
        <div class="avatar-placeholder"><i class="fa-solid fa-user-tie"></i></div>
        <div>
          <h4>${office.femaleLeaderName}</h4>
          <span class="gold-text" style="font-size: 0.85rem; font-weight: 700;">${office.femaleLeaderRole}</span>
        </div>
      </div>
    `);
  }

  const filledMembersHtml = office.members.length
    ? `
      <div class="glass-card tilt-card">
        <h3 class="mb-16">أعضاء المكتب</h3>
        <div class="three-col-grid">
          ${office.members.map(name => `
            <div class="member-slot-card filled">
              <div class="avatar-placeholder"><i class="fa-solid fa-user-check"></i></div>
              <div>
                <h4>${name}</h4>
                <span class="gold-text" style="font-size: 0.82rem; font-weight: 700;">عضو مكتب</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `
    : '';

  const managementHtml = leaderCards.length
    ? `
      <div class="glass-card tilt-card mb-24">
        <span class="pill-gold">إدارة المكتب</span>
        <h3 class="mb-16">إدارة المكتب</h3>
        <div class="${leaderCards.length > 1 ? 'two-col-grid' : ''}">
          ${leaderCards.join('')}
        </div>
      </div>
    `
    : '';

  document.getElementById('members-content-area').innerHTML = `${managementHtml}${filledMembersHtml}`;

  document.getElementById('back-to-office-link').onclick = () => openOfficeDetail(officeId);
  document.getElementById('members-back-office-btn').onclick = () => openOfficeDetail(officeId);

  navigateTo('office-members');
  init3DTiltCards();
}

function openComplaintForm(gender) {
  const isFemale = gender === 'female';
  document.getElementById('complaint-page-title').textContent = isFemale ? 'شؤون الطالبات' : 'شؤون الطلاب';
  document.getElementById('complaint-page-desc').textContent = isFemale
    ? 'مساحة مخصصة لاستقبال شكاوى الطالبات واستفساراتهن، ومتابعة المطالب والقضايا الطلابية بسرية واهتمام.'
    : 'مساحة مخصصة لاستقبال شكاوى الطلاب واستفساراتهم، ومتابعة الموضوعات المتعلقة بهم.';

  document.getElementById('complaint-lead-box').innerHTML = isFemale
    ? `
      <span class="pill-gold">شؤون الطالبات</span>
      <div class="member-slot-card director filled">
        <div class="avatar-placeholder"><i class="fa-solid fa-user-tie"></i></div>
        <div>
          <h4>${FEMALE_AFFAIRS_LEADER}</h4>
          <span class="gold-text" style="font-size: 0.85rem; font-weight: 700;">مديرة شؤون الطالبات</span>
        </div>
      </div>
    `
    : `
      <span class="pill-gold">شؤون الطلاب</span>
      <div class="member-slot-card director filled">
        <div class="avatar-placeholder"><i class="fa-solid fa-user-tie"></i></div>
        <div>
          <h4>محمد امحمد ابوغالية</h4>
          <span class="gold-text" style="font-size: 0.85rem; font-weight: 700;">مدير شؤون الطلبة</span>
        </div>
      </div>
    `;

  navigateTo('complaint-form');
  init3DTiltCards();
}

async function handleComplaintSubmit(e) {
  e.preventDefault();
  const studentName = document.getElementById('complaint-student-name').value.trim();
  const regNumber = document.getElementById('complaint-student-reg').value.trim();
  const dept = document.getElementById('complaint-dept').value;
  const subject = document.getElementById('complaint-subject').value.trim();
  const details = document.getElementById('complaint-details').value.trim();

  const stats = getComplaintsStats();
  const nextTotal = Number(stats.total || 0) + 1;
  const nextResolved = Number(stats.resolved || 0);
  await saveComplaintsStats(nextTotal, nextResolved);
  updateComplaintsKpiUI();

  await addStudentSubmission({
    type: 'شكوى',
    title: subject,
    studentName,
    regNumber,
    dept,
    meta: `${studentName} · رقم القيد: ${regNumber} · ${dept}`,
    details
  });

  e.target.reset();
  initAutoExpandTextareas();
  showToast('تم إرسال الشكوى إلى مكتب شؤون الطلبة.');
}

async function handleTechProjectSubmit(e) {
  e.preventDefault();
  const studentName = document.getElementById('tech-proj-student-name').value.trim();
  const regNumber = document.getElementById('tech-proj-reg-number').value.trim();
  const name = document.getElementById('tech-proj-name').value.trim();
  const idea = document.getElementById('tech-proj-idea').value.trim();
  const contact = document.getElementById('tech-proj-contact').value.trim();

  await addStudentSubmission({
    type: 'مشروع تقني',
    title: name,
    studentName,
    regNumber,
    contact,
    meta: `${studentName} · رقم القيد: ${regNumber} · تواصل: ${contact}`,
    details: idea
  });

  e.target.reset();
  initAutoExpandTextareas();
  showToast('تم إرسال المشروع إلى مكتب التقنية والابتكار.');
}

async function handleInitiativeSubmit(e) {
  e.preventDefault();
  const studentName = document.getElementById('act-init-student-name').value.trim();
  const regNumber = document.getElementById('act-init-reg-number').value.trim();
  const title = document.getElementById('act-init-title').value.trim();
  const details = document.getElementById('act-init-details').value.trim();
  const contact = document.getElementById('act-init-contact').value.trim();

  await addStudentSubmission({
    type: 'مبادرة',
    title,
    studentName,
    regNumber,
    contact,
    meta: `${studentName} · رقم القيد: ${regNumber} · تواصل: ${contact}`,
    details
  });

  e.target.reset();
  initAutoExpandTextareas();
  showToast('تم إرسال رسالة المبادرة إلى مكتب النشاط.');
}

/* =========================================================
   7. واجهة الشفافية والإنجاز (فارغة افتراضياً + صورتان قبل وبعد)
========================================================= */
function renderTransparencyList(activeIndex = 0) {
  updateComplaintsKpiUI();
  const items = getTransparencyItems();
  const listEl = document.getElementById('transparency-list');
  const detailCard = document.getElementById('transparency-detail-card');

  if (!items.length) {
    listEl.innerHTML = '';
    if (detailCard) {
      detailCard.innerHTML = `
        <div class="empty-state-box" style="border:none; padding:28px 12px;">
          <h3>الشفافية والإنجاز</h3>
          <p class="muted-text">لا توجد عناصر مضافة حالياً.</p>
        </div>
      `;
    }
    return;
  }

  const safeIndex = Math.min(Math.max(activeIndex, 0), items.length - 1);
  selectedTransparencyIndex = safeIndex;

  listEl.innerHTML = items.map((item, idx) => `
    <div class="trans-item-card ${idx === safeIndex ? 'active' : ''}" onclick="selectTransparencyItem(${idx})">
      <strong>${item.title}</strong>
      <span class="status-badge ${item.badgeClass}">${item.status}</span>
    </div>
  `).join('');

  selectTransparencyItem(safeIndex, false);
}

function selectTransparencyItem(idx, rerenderList = true) {
  const items = getTransparencyItems();
  const item = items[idx];
  const detailCard = document.getElementById('transparency-detail-card');
  if (!item || !detailCard) return;

  selectedTransparencyIndex = idx;

  if (rerenderList) {
    document.querySelectorAll('.trans-item-card').forEach((card, i) => {
      card.classList.toggle('active', i === idx);
    });
  }

  const steps = ['الاستلام', 'المراجعة', 'قيد التنفيذ', 'الإنجاز'];
  const stepperHtml = steps.map((label, sIdx) => {
    const stepNum = sIdx + 1;
    const isDone = stepNum <= item.step;
    return `
      <div class="step-node ${isDone ? 'done' : ''}">
        <div class="step-circle">${isDone ? '<i class="fa-solid fa-check"></i>' : stepNum}</div>
        <span>${label}</span>
      </div>
    `;
  }).join('');

  const beforeAfterHtml = (item.beforeImage || item.afterImage)
    ? `
      <div class="before-after-grid">
        ${item.beforeImage ? `
          <div class="before-after-box">
            <span class="before-after-label">قبل</span>
            <div class="published-gallery-card">
              <img src="${item.beforeImage}" alt="قبل" class="published-post-image" onclick="openLightboxFromImg(this)" />
            </div>
          </div>
        ` : ''}
        ${item.afterImage ? `
          <div class="before-after-box">
            <span class="before-after-label">بعد</span>
            <div class="published-gallery-card">
              <img src="${item.afterImage}" alt="بعد" class="published-post-image" onclick="openLightboxFromImg(this)" />
            </div>
          </div>
        ` : ''}
      </div>
    `
    : '';

  detailCard.innerHTML = `
    <div class="trans-detail-head">
      <h2>${item.title}</h2>
      <span class="status-badge ${item.badgeClass}">${item.status}</span>
    </div>
    <div class="stepper-4">${stepperHtml}</div>
    ${beforeAfterHtml}
    <div class="card-divider"></div>
    <p class="body-text post-multiline-body">${formatMultilineText(item.desc)}</p>
  `;
}

/* =========================================================
   8. خلفية النجوم والغبار الذهبي 3D + تحريك البطاقات والأزرار
========================================================= */
function init3DBackground() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = Array.from({ length: 65 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    z: Math.random() * 2 + 0.5,
    size: Math.random() * 2.1 + 0.8,
    speedY: -(Math.random() * 0.35 + 0.1),
    speedX: (Math.random() - 0.5) * 0.25,
    isStar: Math.random() > 0.72,
    alpha: Math.random() * 0.65 + 0.2
  }));

  function drawStar(cx, cy, spikes, outerR, innerR, color) {
    let rot = (Math.PI / 2) * 3;
    let step = Math.PI / spikes;
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerR);
    for (let i = 0; i < spikes; i++) {
      ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
      rot += step;
      ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
      rot += step;
    }
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';

    particles.forEach(p => {
      p.y += p.speedY * p.z;
      p.x += p.speedX;
      if (p.y < -10) p.y = height + 10;
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      const color = isLight
        ? `rgba(22, 48, 92, ${p.alpha})`
        : `rgba(226, 184, 92, ${p.alpha})`;

      if (p.isStar) {
        drawStar(p.x, p.y, 4, p.size * 2.2, p.size * 0.8, color);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }
    });

    requestAnimationFrame(animate);
  }
  animate();
}

function init3DTiltCards() {
  if (window.matchMedia('(hover: none)').matches) return;
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.onmousemove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y - rect.height / 2) / rect.height) * -5;
      const rotateY = ((x - rect.width / 2) / rect.width) * 5;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
    };
    card.onmouseleave = () => {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
    };
  });
}

function initMobileAndDesktop3DPress() {
  document.addEventListener('pointerdown', (e) => {
    const btn = e.target.closest('.btn-3d-press, .btn-gold-3d, .btn-outline-3d, .btn-icon-3d, .filter-pill');
    if (!btn) return;
    btn.classList.add('is-pressed');
    const rect = btn.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) - 0.5;
    const y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) - 0.5;
    btn.style.transform = `perspective(500px) rotateX(${(-y * 12).toFixed(1)}deg) rotateY(${(x * 12).toFixed(1)}deg) translateY(2px) scale(0.975)`;
  });

  const releasePress = () => {
    document.querySelectorAll('.is-pressed').forEach(btn => {
      btn.classList.remove('is-pressed');
      btn.style.transform = '';
    });
  };

  document.addEventListener('pointerup', releasePress);
  document.addEventListener('pointercancel', releasePress);
}

function showToast(message) {
  const toast = document.getElementById('toast-box');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
}

let lightboxImages = [];
let lightboxCurrentIndex = 0;

function ensureLightboxModal() {
  let modal = document.getElementById('image-lightbox');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'image-lightbox';
  modal.className = 'image-lightbox';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'عرض الصورة بحجم كبير');
  modal.innerHTML = `
    <button type="button" class="lightbox-close-btn" onclick="closeImageLightbox()" title="إغلاق (Esc)" aria-label="إغلاق">
      <i class="fa-solid fa-xmark"></i>
    </button>
    <div class="lightbox-stage" onclick="event.stopPropagation()">
      <img id="lightbox-active-img" class="lightbox-img" src="" alt="عرض مكبر" />
      <div class="lightbox-nav-row" id="lightbox-nav-row">
        <button type="button" class="btn-outline-3d btn-sm btn-3d-press" id="lightbox-prev-btn" onclick="stepLightboxImage(-1)">
          <i class="fa-solid fa-chevron-right"></i>
          <span>السابقة</span>
        </button>
        <span class="lightbox-counter" id="lightbox-counter">1 / 1</span>
        <button type="button" class="btn-outline-3d btn-sm btn-3d-press" id="lightbox-next-btn" onclick="stepLightboxImage(1)">
          <span>التالية</span>
          <i class="fa-solid fa-chevron-left"></i>
        </button>
      </div>
    </div>
  `;

  modal.addEventListener('click', closeImageLightbox);
  document.body.appendChild(modal);

  document.addEventListener('keydown', (e) => {
    const activeModal = document.getElementById('image-lightbox');
    if (!activeModal || !activeModal.classList.contains('open')) return;
    if (e.key === 'Escape') closeImageLightbox();
    if (e.key === 'ArrowLeft') stepLightboxImage(1);
    if (e.key === 'ArrowRight') stepLightboxImage(-1);
  });

  return modal;
}

function updateLightboxView() {
  const imgEl = document.getElementById('lightbox-active-img');
  const counterEl = document.getElementById('lightbox-counter');
  const navRow = document.getElementById('lightbox-nav-row');
  const prevBtn = document.getElementById('lightbox-prev-btn');
  const nextBtn = document.getElementById('lightbox-next-btn');
  if (!imgEl || !lightboxImages.length) return;

  const safeIdx = ((lightboxCurrentIndex % lightboxImages.length) + lightboxImages.length) % lightboxImages.length;
  lightboxCurrentIndex = safeIdx;
  imgEl.src = lightboxImages[safeIdx];

  if (lightboxImages.length > 1) {
    navRow.style.display = 'flex';
    counterEl.textContent = `${safeIdx + 1} / ${lightboxImages.length}`;
    prevBtn.disabled = false;
    nextBtn.disabled = false;
  } else {
    navRow.style.display = 'none';
  }
}

function openLightboxWithList(imagesList, startIndex = 0) {
  const cleanList = (imagesList || [])
    .map(item => (typeof item === 'string' ? item : (item && item.src ? item.src : '')))
    .filter(Boolean);
  if (!cleanList.length) return;
  const modal = ensureLightboxModal();
  lightboxImages = cleanList;
  lightboxCurrentIndex = startIndex;
  updateLightboxView();
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function openLightboxFromImg(imgElement) {
  if (!imgElement) return;
  const container = imgElement.closest('.published-gallery, .before-after-grid');
  if (container) {
    const imgs = Array.from(container.querySelectorAll('img')).map(i => i.src).filter(Boolean);
    const clickedIndex = Math.max(0, imgs.indexOf(imgElement.src));
    openLightboxWithList(imgs, clickedIndex);
  } else {
    openLightboxWithList([imgElement.src], 0);
  }
}

function stepLightboxImage(delta) {
  if (!lightboxImages.length) return;
  lightboxCurrentIndex += delta;
  updateLightboxView();
}

function closeImageLightbox() {
  const modal = document.getElementById('image-lightbox');
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
}