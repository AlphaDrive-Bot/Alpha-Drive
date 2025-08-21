/*
  קובץ זה מאפשר לך לערוך טקסטים, כותרות ותמונות באתר בקלות.
  פשוט ערוך את האובייקט exports.siteContent והחלף את השדות בטקסט או בשם קובץ תמונה משלך.
*/
export const siteContent = {
  hero: {
    title: "כל מה שצריך לניהול שיעורי נהיגה במערכת אחת",
    subtitle: "AlphaDrive מציעה פתרונות מבוססי בינה מלאכותית לניהול שיעורי נהיגה, מורים ובתי ספר.",
    images: [
      "images/hero1.jpg",
      "images/hero2.jpg",
      "images/hero3.jpg",
    ],
  },
  products: [
    {
      id: "teacher",
      title: "מורה פרטי",
      description: "ניהול מלא של שיעורי נהיגה למורה פרטי – קביעת שיעורים, מעקב תלמידים והפקת דוחות.",
      image: "images/product_teacher.jpg",
      link: "teacher.html"
    },
    {
      id: "schools",
      title: "בתי ספר",
      description: "פתרון שלם לניהול בתי ספר לנהיגה – ניהול צי רכבים, תלמידים, מורים ותשלומים.",
      image: "images/product_schools.jpg",
      link: "schools.html"
    },
    {
      id: "office",
      title: "משרד בית ספר",
      description: "משרד דיגיטלי מתקדם לארגון מסמכים, אוטומציה ותיאום בין צוותים.",
      image: "images/product_office.jpg",
      link: "office.html"
    },
    {
      id: "motorcycles",
      title: "אופנועים",
      description: "מערכת לניהול שיעורים וצי אופנועים, תיאומים ומבחנים.",
      image: "images/product_motorcycles.jpg",
      link: "motorcycles.html"
    },
    {
      id: "student",
      title: "אפליקציה לתלמיד",
      description: "אפליקציה חכמה לניהול שיעורים, מעקב והודעות אישיות.",
      image: "images/product_student.jpg",
      link: "student.html",
      ai: true
    },
    {
      id: "demonstration",
      title: "אמצעי המחשה",
      description: "סימולטורים ואמצעים מתקדמים ללימוד תיאוריה והדמיות.",
      image: "images/product_demonstration.jpg",
      link: "demonstration.html"
    },
    {
      id: "manager",
      title: "מנהל מקצועי",
      description: "מערכת לניהול מקצועי של מורים, נהגים ותלמידים.",
      image: "images/product_manager_app.jpg",
      link: "manager.html"
    },
    {
      id: "theory",
      title: "אפליקציית תיאוריה",
      description: "אפליקציה ללימוד וחזרה על חומר התאוריה – תמרורים ושאלות.",
      image: "images/product_theory.jpg",
      link: "theory.html"
    }
  ],
  smallProducts: [
    {
      id: "credit",
      title: "סליקת אשראי",
      description: "פתרון סליקה מהיר ובטוח לכל העסקאות.",
      image: "images/product_credit.jpg",
      link: "credit.html"
    },
    {
      id: "accounting",
      title: "הנהלת חשבונות",
      description: "כלי לניהול כספים, דוחות ומאזנים בצורה פשוטה.",
      image: "images/product_accounting.jpg",
      link: "accounting.html"
    },
    {
      id: "fees",
      title: "אגרות דיגיטליות",
      description: "תשלום אגרות ורישיונות באופן דיגיטלי ומאובטח.",
      image: "images/product_fees.jpg",
      link: "fees.html"
    },
    {
      id: "managerSmall",
      title: "מנהל מקצועי",
      description: "התנסות מהירה במערכת הניהול המקצועית.",
      image: "images/product_manager_small.jpg",
      link: "manager.html"
    }
  ]
};