(function(){
  function showDiag(msg){
    var d = document.getElementById('__diag');
    if (!d) {
      d = document.createElement('div');
      d.id = '__diag';
      d.style.cssText = 'display:block;position:fixed;inset:0;background:#fff;color:#b00020;font-family:monospace,sans-serif;padding:16px;overflow:auto;z-index:999999;font-size:13px;white-space:pre-wrap;line-height:1.6;';
      (document.body || document.documentElement).appendChild(d);
    }
    d.style.display = 'block';
    d.textContent += msg + "\n\n";
  }
  window.addEventListener('error', function(e){
    if (e.target && (e.target.tagName === 'SCRIPT' || e.target.tagName === 'LINK')) {
      showDiag('❌ এই স্ক্রিপ্ট/রিসোর্স লোড হয়নি (ইন্টারনেট/নেটওয়ার্ক সমস্যা হতে পারে):\n' + (e.target.src || e.target.href));
    } else {
      showDiag('❌ JS এরর: ' + e.message + (e.filename ? ('\n' + e.filename + ':' + e.lineno + ':' + e.colno) : ''));
    }
  }, true);
  window.addEventListener('unhandledrejection', function(e){
    showDiag('❌ Unhandled Promise Rejection: ' + (e.reason && e.reason.message ? e.reason.message : e.reason));
  });
  window.addEventListener('DOMContentLoaded', function(){
    setTimeout(function(){
      var root = document.getElementById('root');
      if (root && root.children.length === 0 && !document.getElementById('__diag')) {
        showDiag('⚠️ পেজ কয়েক সেকেন্ড পরও খালি রয়েছে এবং কোনো এরর ধরা পড়েনি — সম্ভবত CDN স্ক্রিপ্ট (tailwind/react/babel) লোড হতে দেরি হচ্ছে বা ব্লক হয়েছে।');
      }
    }, 4000);
  });
})();

// Standalone Mode: Firebase & Login removed (Free Unlimited Access)
const MM_TEST_MODE = true;

function mmIsAdminUser(user) {
  return false;
}
function mmIsPremiumActive(profile) {
  return true;
}
async function mmEnsureUserProfile(user) {
  return { isSubscribed: true, subscriptionPlan: "unlimited", subscriptionExpiry: null, downloadCount: 0 };
}
async function mmConsumeDownload() {
  return { premium: true, remaining: null };
}

const {useState,useRef,useLayoutEffect,useCallback,useEffect,useMemo,memo,createContext,useContext} = React;
function makeLucideIcon(iconName, fallback) {
  return function Icon(props) {
    const icon = window.lucide && window.lucide.icons ? window.lucide.icons[iconName] : null;
    if (!icon) return React.createElement("span",{...props,style:{display:"inline-block",width:"1em",height:"1em"}},fallback||"");
    const attrs = Object.assign({viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"}, icon.attrs||{}, props);
    delete attrs.className;
    delete attrs.size;
    const size = props.size || props.width || props.height || "1em";
    attrs.width = props.width || size; attrs.height = props.height || size;
    const children = (icon.contents||[]).map((c,i)=>React.createElement(c.tag,{key:i,...c.attrs}));
    return React.createElement("svg",attrs,children);
  };
}
const Printer=makeLucideIcon("Printer","🖨"), Download=makeLucideIcon("Download","↓"),
Plus=makeLucideIcon("Plus","+"), Trash2=makeLucideIcon("Trash2","×"),
FileImage=makeLucideIcon("FileImage","▧"), ChevronUp=makeLucideIcon("ChevronUp","↑"),
ChevronDown=makeLucideIcon("ChevronDown","↓"), Columns2=makeLucideIcon("Columns2","▥"),
AlignLeft=makeLucideIcon("AlignLeft","≡"), Undo2=makeLucideIcon("Undo2","↶"),
Redo2=makeLucideIcon("Redo2","↷"), Save=makeLucideIcon("Save","✓"),
FolderOpen=makeLucideIcon("FolderOpen","□"), Cloud=makeLucideIcon("Cloud","☁"),
CloudOff=makeLucideIcon("CloudOff","☁"), Pencil=makeLucideIcon("Pencil","✎"),
Check=makeLucideIcon("Check","✓"), XIcon=makeLucideIcon("X","×"),
PencilLine=makeLucideIcon("PencilLine","✎"), ClipboardCheck=makeLucideIcon("ClipboardCheck","✓"),
AlertTriangle=makeLucideIcon("AlertTriangle","!"), ImageIcon=makeLucideIcon("Image","▧"),
Layers=makeLucideIcon("Layers","▱"), Copy=makeLucideIcon("Copy","⧉"),
Edit2=makeLucideIcon("Edit2","✎"), History=makeLucideIcon("History","↺"),
Search=makeLucideIcon("Search","🔍"), Grid3X3=makeLucideIcon("Grid3X3","▦"), X=makeLucideIcon("X","×");


// Mobile IME/focus safety: never force a blur while React is updating state.
// If the browser transiently drops focus during a render, restore the same field
// on the next frame and preserve the selection. This is a fallback; the primary
// fix is that text inputs are uncontrolled during typing.
(function installMobileFocusGuard(){
  let active = null;
  let composing = false;
  document.addEventListener("compositionstart", e => { composing = true; }, true);
  document.addEventListener("compositionend", e => {
    composing = false;
    active = { el:e.target, start:e.target.selectionStart, end:e.target.selectionEnd };
  }, true);
  document.addEventListener("focusin", e => {
    const t=e.target;
    if (t && (t.tagName==="TEXTAREA" || t.tagName==="INPUT")) {
      active={el:t,start:t.selectionStart,end:t.selectionEnd};
    }
  }, true);
  document.addEventListener("input", e => {
    const t=e.target;
    if (t && (t.tagName==="TEXTAREA" || t.tagName==="INPUT")) {
      active={el:t,start:t.selectionStart,end:t.selectionEnd};
      if (composing) return;
      requestAnimationFrame(()=>{
        if (active && active.el===t && document.activeElement!==t && t.isConnected) {
          try {
            t.focus({preventScroll:true});
            if (typeof active.start==="number" && t.setSelectionRange) {
              t.setSelectionRange(active.start,active.end);
            }
          } catch(_){}
        }
      });
    }
  }, true);
})();

"use strict";
const EMPTY_INFO = {
    institution: "", exam: "", className: "", subject: "", time: "", fullMarks: "",
};

// ─── Header Template Library / Smart Header Customization ──────────────────────
const DEFAULT_HEADER_CONFIG = {
    template: "classic",
    showInstitution: true, showExam: true, showClass: true, showSubject: true,
    showTime: true, showFullMarks: true, showStudent: false, showRoll: false, showSet: false,
    showDivider: true, backgroundEnabled: false, backgroundColor: "#ffffff", accentColor: "#111111",
    showFooter: false, footerText: "", studentName: "", roll: "", setCode: "",
    // Institution address line (shown right under the institution name). Empty text renders nothing.
    showAddress: true, address: "", addressColor: "#111111",
};
const HEADER_TEMPLATES = {
    classic: { label: "ক্লাসিক স্কুল", desc: "কেন্দ্রীয়, পরিষ্কার স্কুল Header", accent: "#111111" },
    boxed: { label: "বক্সড স্কুল", desc: "Reference-এর মতো Border Header", accent: "#111111" },
    banner: { label: "ব্যানার স্টাইল", desc: "উপরে রঙিন Banner", accent: "#d71920" },
    compact: { label: "কমপ্যাক্ট", desc: "কম জায়গায় বেশি তথ্য", accent: "#111111" },
    split: { label: "Split Header", desc: "বাম-ডান ভাগে তথ্য", accent: "#111111" },
    board: { label: "বোর্ড স্টাইল", desc: "বোর্ড পরীক্ষার মতো Header", accent: "#111111" },
    madrasa: { label: "মাদ্রাসা স্ট্যান্ডার্ড", desc: "বক্স + সেট + সময়/পূর্ণমান", accent: "#111111" },
    student: { label: "শিক্ষার্থী তথ্য", desc: "নাম/রোল তথ্য Box", accent: "#111111" },
    minimal: { label: "মিনিমাল", desc: "সিম্পল ও পরিষ্কার", accent: "#111111" },
    doubleline: { label: "ডাবল লাইন", desc: "Bold title + double divider", accent: "#111111" },
};
function normalizeHeaderConfig(cfg) { return Object.assign(Object.assign({}, DEFAULT_HEADER_CONFIG), cfg || {}); }
const toBn = (n) => {
    const M = {
        "0": "০", "1": "১", "2": "২", "3": "৩", "4": "৪", "5": "৫", "6": "৬", "7": "৭", "8": "৮", "9": "৯",
    };
    return String(n).split("").map(c => { var _b; return (_b = M[c]) !== null && _b !== void 0 ? _b : c; }).join("");
};
const BN_LETTERS = ["ক", "খ", "গ", "ঘ", "ঙ", "চ", "ছ", "জ", "ঝ", "ঞ"];
const toAr = (n) => {
    const M = {"0":"٠","1":"١","2":"٢","3":"٣","4":"٤","5":"٥","6":"٦","7":"٧","8":"٨","9":"٩"};
    return String(n).split("").map(c => M[c] ?? c).join("");
};
const HEADER_LABEL_DEFAULTS = {
    classLabel: "শ্রেণী",
    subjectLabel: "বিষয়",
    timeLabel: "সময়",
    fullMarksLabel: "পূর্ণমান",
};
function normalizeHeaderLabels(v){
    return Object.assign({}, HEADER_LABEL_DEFAULTS, v || {});
}

const BN_NUMS = ["১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯", "১০"];
const ARABIC_SUB_LETTERS = ["أ", "ب", "ت", "ث", "ج", "ح", "خ", "د", "ذ", "ر", "ز", "س", "ش", "ص", "ض", "ط", "ظ", "ع", "غ", "ف", "ق", "ك", "ل", "م", "ن", "ه", "و", "ي"];
function uid() { return Math.random().toString(36).slice(2, 9); }
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const TYPE_LABELS = {
    normal: "সাধারণ প্রশ্ন",
    sub: "উপ-প্রশ্ন (ক, খ, গ…)",
    fill: "শূন্যস্থান পূরণ",
    truefalse: "সত্য / মিথ্যা",
    matching: "মিলকরণ",
    box: "বর্ণ বাক্স (শিশু/KG)",
    mathbox: "গণিত বাক্স (এক সারি)",
    arabic: "আরবি প্রশ্ন (RTL)",
    cellgrid: "কোষ তালিকা (লেখার গ্রিড)",
    writelines: "লেখার রেখা",
    numboxes: "সংখ্যা লেখার বাক্স",
    mathgrid: "বর্গ গ্রিড (খাতার পাতা)",
    vertmath: "লম্বা অঙ্ক (যোগ/বিয়োগ/গুণ/ভাগ)",
    math: "গণিত",
    wordmeaning: "শব্দার্থ লেখো",
    fillbank: "শূন্যস্থান পূরণ (শব্দ ব্যাংকসহ)",
    imageq: "ছবি প্রশ্ন (Image Q)",
    qheader: "প্রশ্ন শিরোনাম (স্বয়ংক্রিয় নম্বর)",
    section: "বিভাগ শিরোনাম (ক/খ/গ/ঘ বিভাগ)",
    subq: "উপ-প্রশ্ন (ক) খ) A) B)...)",
    mcq: "বহুনির্বাচনী প্রশ্ন (MCQ)",
    mathworkshop: "প্রাথমিক গণিতের ওয়ার্কশপ",
};
const DEFAULT_MCQ_OPTIONS = () => [
    { id: uid(), text: "" },
    { id: uid(), text: "" },
    { id: uid(), text: "" },
    { id: uid(), text: "" },
];
function blankQ(type = "normal") {
    const arabicSubs = type === "arabic" ? Array.from({ length: 5 }, () => ({ id: uid(), text: "" })) : undefined;
    return {
        id: uid(), type, text: type === "wordmeaning" ? "শব্দার্থ লেখো: (যে কোনো ৫ টি)" : type === "fillbank" ? "খালিঘরে সঠিক শব্দ লেখ:" : "", marks: "",
        subParts: [{ id: uid(), text: "", marks: "" }, { id: uid(), text: "", marks: "" }],
        matchPairs: [{ id: uid(), left: "", right: "" }, { id: uid(), left: "", right: "" }],
        boxCount: 0, boxRows: 1, gridRows: 0, gridCols: 0,
        lineCount: 0, mathOp: "+", mathNumbers: ["", "", ""],
        mathTokens: type === "math" ? [{ id: uid(), t: "text", v: "" }] : undefined,
        wordsRaw: type === "wordmeaning" ? "" : undefined,
        answerLines: false,
        arabicSubStyle: type === "arabic" ? "letter" : undefined,
        arabicSubs,
        fillWords: type === "fillbank" ? [{ id: uid(), word: "আম", img: "" }, { id: uid(), word: "কলা", img: "" }, { id: uid(), word: "ফুল", img: "" }, { id: uid(), word: "পাখি", img: "" }] : undefined,
        fillSubs: type === "fillbank" ? [{ id: uid(), text: "" }, { id: uid(), text: "" }] : undefined,
        fillNumStyle: type === "fillbank" ? "bn-alpha" : undefined,
        images: [],
        mcqOptions: type === "mcq" ? DEFAULT_MCQ_OPTIONS() : undefined,
        mcqAnswer: type === "mcq" ? 0 : undefined,
        mcqAnswers: type === "mcq" ? [] : undefined,
        mcqLayout: type === "mcq" ? "2col" : undefined,
        mcqNumStyle: type === "mcq" ? "bn" : undefined,
        mcqOptStyle: type === "mcq" ? "bn-alpha" : undefined,
        mcqCircleStyle: type === "mcq" ? false : undefined,
        mcqCircleBold: type === "mcq" ? false : undefined,
        mcqStarsEnabled: type === "mcq" ? false : undefined,
        mcqStarCount: type === "mcq" ? 3 : undefined,
        mcqStarColor: type === "mcq" ? "#16835b" : undefined,
        mcqCorrectAnswerEnabled: type === "mcq" ? false : undefined,
        mcqMultiAnswer: type === "mcq" ? false : undefined,
        // ── Second (nested) Main Question block — same q, no new question number ──
        mcqSecondEnabled: type === "mcq" ? false : undefined,
        mcqSecondText: type === "mcq" ? "" : undefined,
        mcqSecondOptStyle: type === "mcq" ? "bn-alpha" : undefined,
        mcqSecondCircleStyle: type === "mcq" ? false : undefined,
        mcqSecondCircleBold: type === "mcq" ? false : undefined,
        mcqSecondOptions: type === "mcq" ? [] : undefined,
        mcqSecondStimulusEnabled: type === "mcq" ? false : undefined,
        mcqSecondStimulusText: type === "mcq" ? "" : undefined,
        // First block's own stimulus (independent of the second block's), and the
        // second block's own column layout (independent of the first block's).
        mcqStimulusEnabled: type === "mcq" ? false : undefined,
        mcqStimulusText: type === "mcq" ? "" : undefined,
        mcqSecondLayout: type === "mcq" ? "2col" : undefined,
        workshopSubs: type === "mathworkshop" ? [
            { id: uid(), text: "৮২ + [[BLANK]] =" },
            { id: uid(), text: "[[BLANK]] − ৫ =" },
            { id: uid(), text: "৮ × [[BLANK]] =" },
            { id: uid(), text: "১৮ ÷ [[BLANK]] =" },
            { id: uid(), text: "[[BLANK]] + ৭ =" },
        ] : undefined,
        workshopNumStyle: type === "mathworkshop" ? "bn-num" : undefined,
    };
}
function fmtDate(ts) {
    const diff = Date.now() - ts;
    if (diff < 60000)
        return "এইমাত্র";
    if (diff < 3600000)
        return `${Math.floor(diff / 60000)} মিনিট আগে`;
    if (diff < 86400000)
        return `${Math.floor(diff / 3600000)} ঘণ্টা আগে`;
    return new Date(ts).toLocaleDateString("bn-BD");
}
const DOCS_KEY = "mm-docs";
const CRASH_KEY = "mm-crash";
const CURRENT_KEY = "mm-current-id";
const NAME_KEY = "mm-current-name";
// ── Document CRUD ──────────────────────────────────────────────────────────────
function getDocs() {
    try {
        return JSON.parse(localStorage.getItem(DOCS_KEY) || "[]");
    }
    catch (_b) {
        return [];
    }
}
function safeSet(key, value) {
    try {
        localStorage.setItem(key, value);
        return true;
    }
    catch (_b) {
        console.warn(`[storage] localStorage quota exceeded for key "${key}". Some data could not be saved.`);
        return false;
    }
}
function writeDocs(docs) {
    safeSet(DOCS_KEY, JSON.stringify(docs));
}
function saveDoc(doc) {
    const docs = getDocs();
    const i = docs.findIndex(d => d.id === doc.id);
    if (i >= 0)
        docs[i] = doc;
    else
        docs.push(doc);
    writeDocs(docs);
}
function deleteDoc(id) {
    writeDocs(getDocs().filter(d => d.id !== id));
}
function getDoc(id) {
    return getDocs().find(d => d.id === id);
}
function getCrashDraft() {
    try {
        return JSON.parse(localStorage.getItem(CRASH_KEY) || "null");
    }
    catch (_b) {
        return null;
    }
}
function setCrashDraft(v) {
    if (v === null)
        localStorage.removeItem(CRASH_KEY);
    else
        safeSet(CRASH_KEY, JSON.stringify(v));
}
// ── Session persistence ────────────────────────────────────────────────────────
function getCurrentDocId() {
    return localStorage.getItem(CURRENT_KEY);
}
function setCurrentDocId(id) {
    if (id === null)
        localStorage.removeItem(CURRENT_KEY);
    else
        localStorage.setItem(CURRENT_KEY, id);
}
function getCurrentDocName() {
    return localStorage.getItem(NAME_KEY) || "নতুন প্রশ্নপত্র";
}
function setCurrentDocName(name) {
    localStorage.setItem(NAME_KEY, name);
}
const MAX = 50;
function useUndoRedo(initial) {
    const [state, setState] = useState({
        past: [], current: initial, future: [],
    });
    const lastPushAt = React.useRef(0);
    const push = useCallback((snap) => {
        const now = Date.now();
        setState(s => {
            // Coalesce rapid keystrokes/typing into one undo transaction.
            // This prevents an undo entry for every single Bengali character.
            if (now - lastPushAt.current < 700) {
                return Object.assign(Object.assign({}, s), { current: snap, future: [] });
            }
            lastPushAt.current = now;
            return {
                past: [...s.past.slice(-(MAX - 1)), s.current],
                current: snap,
                future: [],
            };
        });
    }, []);
    const undo = useCallback(() => {
        setState(s => {
            if (s.past.length === 0)
                return s;
            return {
                past: s.past.slice(0, -1),
                current: s.past[s.past.length - 1],
                future: [s.current, ...s.future.slice(0, MAX - 1)],
            };
        });
    }, []);
    const redo = useCallback(() => {
        setState(s => {
            if (s.future.length === 0)
                return s;
            return {
                past: [...s.past.slice(-(MAX - 1)), s.current],
                current: s.future[0],
                future: s.future.slice(1),
            };
        });
    }, []);
    const reset = useCallback((snap) => {
        setState({ past: [], current: snap, future: [] });
    }, []);
    return {
        snapshot: state.current,
        push, undo, redo, reset,
        canUndo: state.past.length > 0,
        canRedo: state.future.length > 0,
    };
}
/**
 * Compress a File (from <input type="file">) to a JPEG data URL.
 * Resizes to maxWidth (maintains aspect ratio) and encodes at the given quality.
 * Typical output: < 60 KB per image, safe for localStorage.
 */
function compressImage(file, maxWidth = 700, quality = 0.65) {
    return new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
            URL.revokeObjectURL(url);
            const scale = Math.min(1, maxWidth / img.width);
            const w = Math.round(img.width * scale);
            const h = Math.round(img.height * scale);
            const canvas = document.createElement("canvas");
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext("2d");
            if (!ctx) {
                reject(new Error("Canvas 2D not available"));
                return;
            }
            ctx.drawImage(img, 0, 0, w, h);
            resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("Image load failed")); };
        img.src = url;
    });
}
/**
 * Compress multiple Files concurrently.
 */
function compressImages(files, maxWidth = 700, quality = 0.65) {
    return Promise.all(files.map(f => compressImage(f, maxWidth, quality)));
}
// My Documents action-button icons. Self-contained inline SVGs (lucide paths) so the
// buttons are always visible even when the global lucide icon lookup returns empty
// glyphs. Used only by MyDocsModal; makeLucideIcon / other toolbars are untouched.
function DocActionSvg({ children }) {
    return React.createElement("svg", { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", style: { display: "block", flexShrink: 0 } }, children);
}
const DocActIcons = {
    open: () => React.createElement(DocActionSvg, null, React.createElement("path", { d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" })),
    edit: () => React.createElement(DocActionSvg, null, React.createElement("path", { d: "M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" }), React.createElement("path", { d: "m15 5 4 4" })),
    copy: () => React.createElement(DocActionSvg, null, React.createElement("rect", { x: 8, y: 8, width: 14, height: 14, rx: 2, ry: 2 }), React.createElement("path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" })),
    history: () => React.createElement(DocActionSvg, null, React.createElement("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }), React.createElement("path", { d: "M3 3v5h5" }), React.createElement("path", { d: "M12 7v5l4 2" })),
    trash: () => React.createElement(DocActionSvg, null, React.createElement("path", { d: "M3 6h18" }), React.createElement("path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" }), React.createElement("path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" }), React.createElement("line", { x1: 10, x2: 10, y1: 11, y2: 17 }), React.createElement("line", { x1: 14, x2: 14, y1: 11, y2: 17 })),
};
function MyDocsModal({ currentDocId, onOpen, onClose }) {
    const [docs, setDocsState] = useState(() => getDocs().sort((a, b) => b.updatedAt - a.updatedAt));
    const [search, setSearch] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [editName, setEditName] = useState("");
    const [delConfirm, setDelConfirm] = useState(null);
    const [expanded, setExpanded] = useState(null);
    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        return q ? docs.filter(d => d.name.toLowerCase().includes(q)) : docs;
    }, [docs, search]);
    const refresh = () => setDocsState(getDocs().sort((a, b) => b.updatedAt - a.updatedAt));
    const handleDelete = (id) => {
        if (delConfirm !== id) {
            setDelConfirm(id);
            return;
        }
        deleteDoc(id);
        setDelConfirm(null);
        refresh();
    };
    const handleDuplicate = (doc) => {
        saveDoc(Object.assign(Object.assign({}, doc), { id: uid(), name: doc.name + " (কপি)", createdAt: Date.now(), updatedAt: Date.now(), versions: [] }));
        refresh();
    };
    const handleRename = (id) => {
        const name = editName.trim();
        if (!name)
            return;
        const all = getDocs();
        const d = all.find(x => x.id === id);
        if (!d)
            return;
        saveDoc(Object.assign(Object.assign({}, d), { name, updatedAt: Date.now() }));
        setEditingId(null);
        refresh();
    };
    const handleRestoreVersion = (doc, v) => {
        const restoredHeader = normalizeHeaderConfig(v.headerConfig || doc.headerConfig);
        saveDoc(Object.assign(Object.assign({}, doc), { info: v.info, headerConfig: restoredHeader, headerLabels: normalizeHeaderLabels(v.headerLabels || doc.headerLabels), questions: v.questions, twoCol: v.twoCol, mcqTwoCol: v.mcqTwoCol, pageSetup: v.pageSetup || {}, floatingTables: v.floatingTables || doc.floatingTables || [], textStyle: mergeTextStyle(loadTextStyleDefaults(), v.textStyle || doc.textStyle || {}), updatedAt: Date.now() }));
        onOpen({ info: v.info, headerConfig: restoredHeader, headerLabels: normalizeHeaderLabels(v.headerLabels || doc.headerLabels), questions: v.questions, twoCol: v.twoCol, mcqTwoCol: v.mcqTwoCol, pageSetup: v.pageSetup || {}, floatingTables: v.floatingTables || doc.floatingTables || [], textStyle: mergeTextStyle(loadTextStyleDefaults(), v.textStyle || doc.textStyle || {}) }, doc.id, doc.name);
    };
    const hasCrash = !!getCrashDraft();
    const row = "flex items-center gap-1 shrink-0";
    const icon = "w-8 h-8 sm:w-9 sm:h-9 inline-flex items-center justify-center shrink-0 rounded-lg border transition-colors";
    return (React.createElement("div", { className: "fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-3", onClick: onClose },
        React.createElement("div", { className: "bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[88vh] flex flex-col", onClick: e => e.stopPropagation() },
            React.createElement("div", { className: "flex items-center justify-between px-5 py-4 border-b border-gray-100" },
                React.createElement("h2", { className: "text-base font-bold text-gray-800" }, "\uD83D\uDCC2 \u0986\u09AE\u09BE\u09B0 \u09A1\u0995\u09C1\u09AE\u09C7\u09A8\u09CD\u099F"),
                React.createElement("button", { onClick: onClose, className: "p-1.5 rounded-lg hover:bg-gray-100 text-gray-500" },
                    React.createElement(X, { className: "h-5 w-5" }))),
            hasCrash && (React.createElement("div", { className: "mx-4 mt-3 px-3 py-2 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-800" }, "\u26A0\uFE0F \u098F\u0995\u099F\u09BF \u0985\u09B8\u0982\u09B0\u0995\u09CD\u09B7\u09BF\u09A4 \u0996\u09B8\u09A1\u09BC\u09BE \u09B0\u09AF\u09BC\u09C7\u099B\u09C7 \u2014 \u09AE\u09C2\u09B2 \u09AA\u09C3\u09B7\u09CD\u09A0\u09BE\u09AF\u09BC \u09AA\u09C1\u09A8\u09B0\u09C1\u09A6\u09CD\u09A7\u09BE\u09B0 \u09AC\u09BF\u0995\u09B2\u09CD\u09AA \u09A6\u09C7\u0996\u09C1\u09A8\u0964")),
            React.createElement("div", { className: "px-4 pt-3 pb-2" },
                React.createElement("div", { className: "relative" },
                    React.createElement(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" }),
                    React.createElement("input", { value: search, onChange: e => setSearch(e.target.value), placeholder: "\u09A1\u0995\u09C1\u09AE\u09C7\u09A8\u09CD\u099F \u0996\u09C1\u0981\u099C\u09C1\u09A8...", className: "w-full pl-9 pr-4 py-2 rounded-lg border border-gray-200 text-sm\n                focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50" }))),
            React.createElement("div", { className: "flex-1 overflow-y-auto px-4 pb-4 space-y-2 mt-1" },
                filtered.length === 0 && (React.createElement("div", { className: "text-center py-14 text-gray-400" },
                    React.createElement("p", { className: "text-4xl mb-3" }, "\uD83D\uDCC4"),
                    React.createElement("p", { className: "text-sm" }, search ? "কোন ডকুমেন্ট পাওয়া যায়নি" : "এখনো কোন সংরক্ষিত ডকুমেন্ট নেই"))),
                filtered.map(doc => (React.createElement("div", { key: doc.id, className: `rounded-xl border p-3 transition-colors
                ${doc.id === currentDocId
                        ? "border-blue-300 bg-blue-50"
                        : "border-gray-200 bg-gray-50 hover:bg-gray-100"}` },
                    React.createElement("div", { className: "flex items-start gap-2" },
                        React.createElement("div", { className: "flex-1 min-w-0" },
                            editingId === doc.id ? (React.createElement("div", { className: "flex items-center gap-1.5" },
                                React.createElement("input", { value: editName, onChange: e => setEditName(e.target.value), onKeyDown: e => {
                                        if (e.key === "Enter")
                                            handleRename(doc.id);
                                        if (e.key === "Escape")
                                            setEditingId(null);
                                    }, autoFocus: true, className: "flex-1 px-2 py-1 rounded border border-blue-400 text-sm\n                          focus:outline-none focus:ring-2 focus:ring-blue-500" }),
                                React.createElement("button", { onClick: () => handleRename(doc.id), className: "p-1 rounded bg-blue-600 text-white hover:bg-blue-700" },
                                    React.createElement(Check, { className: "h-3.5 w-3.5" })),
                                React.createElement("button", { onClick: () => setEditingId(null), className: "p-1 rounded hover:bg-gray-200 text-gray-500" },
                                    React.createElement(X, { className: "h-3.5 w-3.5" })))) : (React.createElement("div", { className: "flex items-center gap-1.5 flex-wrap" },
                                React.createElement("span", { className: "font-semibold text-gray-800 text-sm truncate max-w-[200px]" }, doc.name),
                                doc.id === currentDocId && (React.createElement("span", { className: "text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full" }, "\u09B8\u0995\u09CD\u09B0\u09BF\u09AF\u09BC")))),
                            React.createElement("div", { className: "text-xs text-gray-400 mt-0.5" },
                                doc.questions.length,
                                "\u099F\u09BF \u09AA\u09CD\u09B0\u09B6\u09CD\u09A8 \u00B7 ",
                                fmtDate(doc.updatedAt),
                                doc.versions.length > 0 && ` · ${doc.versions.length}টি সংস্করণ`)),
                        React.createElement("div", { className: row },
                            React.createElement("button", { title: "\u0996\u09C1\u09B2\u09C1\u09A8", onClick: () => onOpen({ info: doc.info, questions: doc.questions, twoCol: doc.twoCol }, doc.id, doc.name), className: `${icon} bg-blue-50 border-blue-300 text-blue-600 hover:bg-blue-100 hover:border-blue-400` },
                                React.createElement(DocActIcons.open)),
                            React.createElement("button", { title: "\u09A8\u09BE\u09AE \u09AA\u09B0\u09BF\u09AC\u09B0\u09CD\u09A4\u09A8", onClick: () => { setEditingId(doc.id); setEditName(doc.name); }, className: `${icon} bg-amber-50 border-amber-300 text-amber-600 hover:bg-amber-100 hover:border-amber-400` },
                                React.createElement(DocActIcons.edit)),
                            React.createElement("button", { title: "\u0995\u09AA\u09BF \u0995\u09B0\u09C1\u09A8", onClick: () => handleDuplicate(doc), className: `${icon} bg-violet-50 border-violet-300 text-violet-600 hover:bg-violet-100 hover:border-violet-400` },
                                React.createElement(DocActIcons.copy)),
                            doc.versions.length > 0 && (React.createElement("button", { title: "\u09B8\u0982\u09B8\u09CD\u0995\u09B0\u09A3 \u0987\u09A4\u09BF\u09B9\u09BE\u09B8", onClick: () => setExpanded(expanded === doc.id ? null : doc.id), className: `${icon} ${expanded === doc.id
                                    ? "bg-purple-100 border-purple-400 text-purple-600"
                                    : "bg-purple-50 border-purple-300 text-purple-600 hover:bg-purple-100 hover:border-purple-400"}` },
                                React.createElement(DocActIcons.history))),
                            delConfirm === doc.id ? (React.createElement("div", { className: "flex items-center gap-1" },
                                React.createElement("button", { onClick: () => handleDelete(doc.id), className: "px-2 py-1 rounded text-xs bg-red-600 text-white hover:bg-red-700 font-medium" }, "\u09AE\u09C1\u099B\u09C1\u09A8"),
                                React.createElement("button", { onClick: () => setDelConfirm(null), className: "px-2 py-1 rounded text-xs bg-gray-200 text-gray-700 hover:bg-gray-300" }, "\u09AC\u09BE\u09A4\u09BF\u09B2"))) : (React.createElement("button", { title: "\u09AE\u09C1\u099B\u09C1\u09A8", onClick: () => handleDelete(doc.id), className: `${icon} bg-red-50 border-red-300 text-red-600 hover:bg-red-100 hover:border-red-400` },
                                React.createElement(DocActIcons.trash))))),
                    expanded === doc.id && doc.versions.length > 0 && (React.createElement("div", { className: "mt-2 pt-2 border-t border-gray-200 space-y-1" },
                        React.createElement("p", { className: "text-xs font-semibold text-gray-500 mb-1.5" }, "\u23F1 \u09B8\u0982\u09B8\u09CD\u0995\u09B0\u09A3 \u0987\u09A4\u09BF\u09B9\u09BE\u09B8"),
                        [...doc.versions].reverse().map((v, vi) => (React.createElement("div", { key: vi, className: "flex items-center justify-between text-xs py-1\n                        border-b border-gray-100 last:border-0" },
                            React.createElement("span", { className: "text-gray-600" },
                                fmtDate(v.savedAt),
                                " \u00B7 ",
                                v.questions.length,
                                "\u099F\u09BF \u09AA\u09CD\u09B0\u09B6\u09CD\u09A8"),
                            React.createElement("button", { onClick: () => handleRestoreVersion(doc, v), className: "px-2 py-0.5 rounded bg-purple-100 text-purple-700\n                          hover:bg-purple-200 font-medium transition-colors" }, "\u09AA\u09C1\u09A8\u09B0\u09C1\u09A6\u09CD\u09A7\u09BE\u09B0")))))))))))));
}
// ─── Context: qheader auto-numbering (question rank within the document) ───────
const QheaderRankContext = createContext(new Map());
const PreviewEditContext = createContext({ editMode: false, onUpdateQ: () => { } });
function EditableText({ defaultValue, placeholder, style, onChange, multiline=false }) {
    const { editMode } = useContext(PreviewEditContext);
    const html = richTextHtml(defaultValue || "");
    if (!editMode)
        return React.createElement("span", { className:"tm-editable-text", style: style, dangerouslySetInnerHTML:{__html:html || (placeholder||"")} });
    return React.createElement("span", { contentEditable:true, suppressContentEditableWarning:true, className:"tm-editable-text", dangerouslySetInnerHTML:{__html:html},
        style:Object.assign(Object.assign({},style),{background:"rgba(219,234,254,0.4)",outline:"1px dashed #93c5fd",borderRadius:"2px",cursor:"text",minWidth:"2em",display:"inline-block"}),
        onFocus:e=>{window.__tmLastEditable=e.currentTarget;}, onInput:e=>{window.__tmLastEditable=e.currentTarget;},
        onBlur:e=>{onChange(e.currentTarget.innerHTML||"");},
        // multiline=false (default, unchanged): Enter commits/exits the field —
        // every existing single-line usage (main question text, MCQ option
        // text, etc.) keeps its exact old behavior.
        // multiline=true (সাব-প্রশ্নের বক্স): Enter inserts a line break in
        // place instead of blurring, using the same document.execCommand
        // ("insertHTML") pattern already used elsewhere in this file for
        // inserting content into these contentEditable fields. <br> is
        // already a tag richTextHtml() recognizes/round-trips, so this needs
        // no change to how the text is stored or re-rendered.
        onKeyDown:e=>{
            if(e.key!=="Enter") return;
            if(multiline){
                e.preventDefault();
                try{ document.execCommand("insertHTML", false, "<br>"); }catch(_){ }
            } else if(!e.shiftKey){
                e.preventDefault();
                e.currentTarget.blur();
            }
        }
    },null);
}
function RichInlineField({ value, placeholder, multiline=false, className=B, style, onChange }) {
    const ref=useRef(null);
    const timerRef=useRef(null);
    const valueRef=useRef(value);
    valueRef.current=value;
    const sync=useCallback((v)=>{
        const el=ref.current;
        if(!el) return;
        if(document.activeElement===el) return;
        const html=richTextHtml(v||"");
        if(el.innerHTML!==html) el.innerHTML=html;
    },[]);
    useEffect(()=>{sync(String(value||""));},[value,sync]);
    useEffect(()=>{
        const forceSync=()=>{
            const el=ref.current;
            if(!el) return;
            const html=richTextHtml(valueRef.current||"");
            if(el.innerHTML!==html) el.innerHTML=html;
        };
        window.addEventListener("tm-force-sync",forceSync);
        return ()=>window.removeEventListener("tm-force-sync",forceSync);
    },[]);
    useEffect(()=>()=>{if(timerRef.current)clearTimeout(timerRef.current);},[]);
    const commit=el=>onChange(el.innerHTML||"");
    const schedule=el=>{
        if(timerRef.current)clearTimeout(timerRef.current);
        timerRef.current=setTimeout(()=>{timerRef.current=null;if(el&&el.isConnected)commit(el);},180);
    };
    return React.createElement("div",{
        ref,
        contentEditable:true,
        suppressContentEditableWarning:true,
        className:`tm-editable-text ${className||""}`,
        "data-placeholder":placeholder||"",
        style:Object.assign({
            minHeight:multiline?"58px":"34px",
            display:"block",
            whiteSpace:"pre-wrap",
            overflowWrap:"anywhere",
            outline:"none",
            cursor:"text"
        },style||{}),
        onFocus:e=>{window.__tmLastEditable=e.currentTarget;window.dispatchEvent(new Event("tm-editor-focus"));},
        onInput:e=>{window.__tmLastEditable=e.currentTarget;schedule(e.currentTarget);},
        onBlur:e=>{if(timerRef.current){clearTimeout(timerRef.current);timerRef.current=null;}commit(e.currentTarget);},
        onKeyDown:e=>{window.__tmLastEditable=e.currentTarget;if(!multiline&&e.key==="Enter"){e.preventDefault();e.currentTarget.blur();}}
    });
}

function RichQuestionField({ value, placeholder, rows=2, className=TA, style, onChange }) {
    const ref=useRef(null);
    const lastRef=useRef(String(value||""));
    const timerRef=useRef(null);
    const valueRef=useRef(value);
    valueRef.current=value;
    const syncFromState=useCallback((v)=>{
        const el=ref.current;
        if(!el) return;
        if(document.activeElement===el) return; // NEVER reset innerHTML while typing; this prevents caret jumping to the left.
        const html=richTextHtml(v||"");
        if(el.innerHTML!==html) el.innerHTML=html;
        lastRef.current=String(v||"");
    },[]);
    useEffect(()=>{ syncFromState(String(value||"")); },[value,syncFromState]);
    useEffect(()=>{
        const forceSync=()=>{
            const el=ref.current;
            if(!el) return;
            const html=richTextHtml(valueRef.current||"");
            if(el.innerHTML!==html) el.innerHTML=html;
            lastRef.current=String(valueRef.current||"");
        };
        window.addEventListener("tm-force-sync",forceSync);
        return ()=>window.removeEventListener("tm-force-sync",forceSync);
    },[]);
    useEffect(()=>()=>{ if(timerRef.current) clearTimeout(timerRef.current); },[]);
    const commit=(el)=>{
        const html=el.innerHTML||"";
        lastRef.current=html;
        onChange(html);
    };
    const scheduleCommit=(el)=>{
        if(timerRef.current) clearTimeout(timerRef.current);
        timerRef.current=setTimeout(()=>{
            timerRef.current=null;
            if(el&&el.isConnected) onChange(el.innerHTML||"");
        },180);
    };
    return React.createElement("div",{
        ref,
        contentEditable:true,
        suppressContentEditableWarning:true,
        className:`${className} tm-question-editor`,
        style:Object.assign({minHeight:`${Math.max(56,rows*28)}px`,overflowY:"auto",outline:"none"},style||{}),
        "data-placeholder":placeholder||"",
        onFocus:e=>{window.__tmLastEditable=e.currentTarget; window.dispatchEvent(new Event("tm-editor-focus"));},
        onInput:e=>{
            const el=e.currentTarget;
            window.__tmLastEditable=el;
            lastRef.current=el.innerHTML||"";
            scheduleCommit(el);
        },
        onBlur:e=>{
            if(timerRef.current){clearTimeout(timerRef.current);timerRef.current=null;}
            commit(e.currentTarget);
        },
        onKeyDown:e=>{ window.__tmLastEditable=e.currentTarget; }
    });
}
// ─── shared preview styles// ─── shared preview styles ─────────────────────────────────────────────────────
// Global "মার্ক ব্র্যাকেট" ON/OFF (added per request) — a plain module
// variable rather than threaded props, because marksSpan()/tmWrapMarks() are
// called from many separate Render* components. It is re-synced from
// textStyle.marksBrackets at the very top of EditorApp's render body, BEFORE
// any of those components render — see the "TM_SHOW_MARKS_BRACKETS =" line
// there — so it is always current for the render pass in progress.
let TM_SHOW_MARKS_BRACKETS = true;
function tmWrapMarks(text) {
    return TM_SHOW_MARKS_BRACKETS ? `[${text}]` : String(text);
}
const marksSpan = (m) => m !== undefined && m !== null && String(m).trim() !== "" ? React.createElement("span", { style: { whiteSpace: "nowrap", fontWeight: 500, fontSize: "10.5pt", color: "#000", opacity: 1 } },
    tmWrapMarks(String(m))) : null;
const ROW = {
    display: "flex", justifyContent: "space-between", alignItems: "baseline",
    marginBottom: "0.8mm", gap: "4mm", lineHeight: 1.5,
};
const NUM = { fontWeight: 700, whiteSpace: "nowrap", lineHeight: 1.5, display: "inline-block" };
// ─── Shared Sub-Question-Number anchor + spacing (single source of truth) ──────
// Every category that renders "ক)/A)/1)"-style sub-numbering (উপ-প্রশ্ন, গণিত,
// শূন্যস্থান পূরণ (শব্দ ব্যাংকসহ), MCQ, উপ-প্রশ্ন standalone type, ইত্যাদি) MUST use
// these two constants instead of its own hardcoded margin/gap. Previously each
// category hardcoded its own value (10mm in some, 8mm in others for the left
// anchor; a 2mm flex-gap in one, a literal " " text character in another, and
// an oversized 9mm min-width box in MCQ for the spacing) — that inconsistency
// was the root cause of the mismatched position/spacing across categories.
// Change ONLY the two values below to move every category's sub-numbering
// column together, project-wide.
//   NOTE: SUB_NUM_INDENT below is a best estimate of "under the ন of 'নং
//   প্রশ্ন'" for the default question-number style/font size — it could not be
//   pixel-verified in a real browser from this environment (no browser/network
//   here). If it still needs to shift left/right, this single line is the only
//   place to change — do not add per-category overrides.
const SUB_NUM_INDENT = "4mm"; // was 10mm (sub/math/fillbank) or 8mm (mcq/subq)
const SUB_NUM_GAP = "2mm"; // the "উপ-প্রশ্ন" reference category's spacing — now shared everywhere
// Shared "বিন্যাস" (column layout) helper for sub-question lists — same
// 1/2/4-column concept MCQ already uses (q.mcqLayout), now reused for
// উপ-প্রশ্ন / গণিত / আরবি RTL via each type's own "subLayout" field so the
// three don't collide with MCQ's existing saved data.
function subLayoutCols(v) { return v === "4col" ? 4 : v === "2col" ? 2 : 1; }
// Shared compact table geometry: the same content-width strategy used by Matching.
// Keeping the indent as one named token avoids category-specific magic widths.
const QUESTION_TABLE_INDENT = "8mm";
const compactQuestionTableStyle = () => ({ marginLeft: QUESTION_TABLE_INDENT, width: `calc(100% - ${QUESTION_TABLE_INDENT})`, maxWidth: `calc(100% - ${QUESTION_TABLE_INDENT})` });
function questionNumber(q, i) {
    const style = q && q.questionNumStyle ? q.questionNumStyle : "legacy-bn";
    // "custom" mode: pure DISPLAY override with the user's own text (per question). Empty text
    // falls through to the default "১ নং প্রশ্ন:" label below, so the number never goes blank.
    if (style === "custom") {
        const custom = q && typeof q.questionCustomNumber === "string" ? q.questionCustomNumber.trim() : "";
        if (custom) return custom;
    }
    if (q && q.type === "arabic" && /^ar-letter/.test(style)) return `${ARABIC_SUB_LETTERS[i] || String(i + 1)}.`;
    if (style === "bn-dot") return `${toBn(i + 1)}.`;
    if (style === "en-dot") return `${i + 1}.`;
    if (style === "ar-dot") return `${toAr(i + 1)}.`;
    if (style === "q-en") return `Q${i + 1}.`;
    return `${toBn(i + 1)} নং প্রশ্ন:`;
}
function QHead({ q, i }) {
    const { onUpdateQ } = useContext(PreviewEditContext);
    return (React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "4mm", marginBottom: "0.8mm" } },
        React.createElement("div", { style: { display: "flex", gap: "3mm", flex: 1, alignItems: "baseline" } },
            React.createElement("span", { className: "tm-question-number", style: NUM },
                questionNumber(q, i)),
            React.createElement(EditableText, { defaultValue: q.text || "", style: { flex: 1 }, onChange: text => onUpdateQ(Object.assign(Object.assign({}, q), { text })) })),
        marksSpan(q.marks)));
}
// ─── A4 question renderers ─────────────────────────────────────────────────────
function RenderNormal({ q, i }) {
    const { onUpdateQ } = useContext(PreviewEditContext);
    const hasInlineMath = /data-tm-math-atomic|data-tm-math=/.test(String(q.text || ""));
    return (React.createElement("li", { style: ROW },
        React.createElement("div", { style: { display: "flex", gap: "3mm", flex: 1, alignItems: "baseline" } },
            React.createElement("span", { className: "tm-question-number", style: NUM },
                questionNumber(q, i)),
            React.createElement(EditableText, { defaultValue: q.text || "", placeholder: "(\u09AA\u09CD\u09B0\u09B6\u09CD\u09A8 \u09B2\u09BF\u0996\u09C1\u09A8)", style: { flex: 1 }, onChange: text => onUpdateQ(Object.assign(Object.assign({}, q), { text })) })),
        marksSpan(q.marks)));
}
function RenderFill({ q, i }) {
    const { onUpdateQ } = useContext(PreviewEditContext);
    return (React.createElement("li", { style: ROW },
        React.createElement("div", { style: { display: "flex", gap: "3mm", flex: 1, alignItems: "baseline" } },
            React.createElement("span", { className: "tm-question-number", style: NUM },
                questionNumber(q, i)),
            React.createElement(EditableText, { defaultValue: q.text || "", placeholder: "(\u09B6\u09C2\u09A8\u09CD\u09AF\u09B8\u09CD\u09A5\u09BE\u09A8 \u09B8\u09B9 \u09AA\u09CD\u09B0\u09B6\u09CD\u09A8)", style: { flex: 1 }, onChange: text => onUpdateQ(Object.assign(Object.assign({}, q), { text })) })),
        marksSpan(q.marks)));
}
function RenderTrueFalse({ q, i }) {
    const { onUpdateQ } = useContext(PreviewEditContext);
    const chk = {
        display: "inline-block", width: "3.5mm", height: "3.5mm",
        border: "1px solid #333", marginRight: "1.5mm", verticalAlign: "middle", flexShrink: 0,
    };
    return (React.createElement("li", { style: Object.assign(Object.assign({}, ROW), { alignItems: "flex-start" }) },
        React.createElement("div", { style: { display: "flex", gap: "3mm", flex: 1, alignItems: "baseline" } },
            React.createElement("span", { className: "tm-question-number", style: NUM },
                questionNumber(q, i)),
            React.createElement("div", { style: { flex: 1 } },
                React.createElement("div", { style: { marginBottom: "0.8mm" } },
                    React.createElement(EditableText, { defaultValue: q.text || "", placeholder: "(\u09AC\u09BF\u09AC\u09C3\u09A4\u09BF \u09B2\u09BF\u0996\u09C1\u09A8)", onChange: text => onUpdateQ(Object.assign(Object.assign({}, q), { text })) })),
                React.createElement("div", { style: { fontSize: "10.5pt", display: "flex", gap: "8mm" } },
                    React.createElement("span", { style: { display: "flex", alignItems: "center", gap: "1mm" } },
                        React.createElement("span", { style: chk }),
                        "\u09B8\u09A4\u09CD\u09AF"),
                    React.createElement("span", { style: { display: "flex", alignItems: "center", gap: "1mm" } },
                        React.createElement("span", { style: chk }),
                        "\u09AE\u09BF\u09A5\u09CD\u09AF\u09BE")))),
        marksSpan(q.marks)));
}
function RenderSub({ q, i }) {
    const { onUpdateQ } = useContext(PreviewEditContext);
    const subPrefix = (si) => {
        var _b, _c, _d;
        const s = (_b = q.subStyle) !== null && _b !== void 0 ? _b : "bn-alpha";
        if (s === "en-alpha")
            return `${String.fromCharCode(65 + si)})`;
        if (s === "en-num")
            return `${si + 1})`;
        if (s === "bn-num")
            return `${(_c = BN_NUMS[si]) !== null && _c !== void 0 ? _c : String(si + 1)})`;
        return `${(_d = BN_LETTERS[si]) !== null && _d !== void 0 ? _d : String(si + 1)})`;
    };
    // display:table / table-row / table-cell (not flex) so the browser
    // auto-sizes the label column to the WIDEST label across ALL rows and
    // applies that SAME width to every row — this is the same technique
    // RenderMatching already relies on for reliable, uniform column
    // alignment (and for correct html2canvas/PNG capture, which does not
    // always honour flex alignment the same way it honours table layout).
    // A plain flex row instead sizes each row's label to only ITS OWN
    // glyph width, so rows with different-width letters (ক vs ঞ, i vs viii,
    // ১ vs ১০...) start their text at different X positions — the "wave"
    // misalignment reported.
    // "বিন্যাস" (layout) — same 1/2/4-column concept already used by MCQ.
    // cols===1 (default, and every document saved before this feature
    // existed) keeps the EXACT original table-based markup below, so
    // nothing changes unless the user explicitly picks 2/4 columns.
    const cols = subLayoutCols(q.subLayout);
    let subContainer;
    if (cols > 1) {
        const items = q.subParts.map((sp, si) => React.createElement("div", { key: sp.id, style: { display: "flex", alignItems: "baseline", gap: SUB_NUM_GAP, marginBottom: "0.6mm", lineHeight: 1.5 } },
            React.createElement("span", { className: "tm-sub-number-label", style: { whiteSpace: "nowrap" } }, subPrefix(si)),
            React.createElement(EditableText, { defaultValue: sp.text || "", placeholder: "(\u0989\u09AA-\u09AA\u09CD\u09B0\u09B6\u09CD\u09A8 \u09B2\u09BF\u0996\u09C1\u09A8)", style: { flex: 1 }, multiline: true, onChange: text => onUpdateQ(Object.assign(Object.assign({}, q), { subParts: q.subParts.map((s, idx) => idx === si ? Object.assign(Object.assign({}, s), { text }) : s) })) }),
            sp.marks ? React.createElement("span", { style: { whiteSpace: "nowrap", fontSize: "10pt" } }, tmWrapMarks(toBn(sp.marks))) : null));
        subContainer = React.createElement("div", { style: { display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, columnGap: "4mm", rowGap: "0.2mm", marginLeft: SUB_NUM_INDENT } }, items);
    } else {
        const subRows = q.subParts.map((sp, si) => {
            const cellNum = React.createElement("div", { key: "n", style: { display: "table-cell", verticalAlign: "baseline", whiteSpace: "nowrap", paddingRight: SUB_NUM_GAP, paddingBottom: "0.3mm", lineHeight: 1.5 } },
                React.createElement("span", { className: "tm-sub-number-label" }, subPrefix(si)));
            const cellText = React.createElement("div", { key: "t", style: { display: "table-cell", verticalAlign: "baseline", width: "100%", paddingBottom: "0.3mm", lineHeight: 1.5 } },
                React.createElement(EditableText, { defaultValue: sp.text || "", placeholder: "(\u0989\u09AA-\u09AA\u09CD\u09B0\u09B6\u09CD\u09A8 \u09B2\u09BF\u0996\u09C1\u09A8)", style: { flex: 1 }, multiline: true, onChange: text => onUpdateQ(Object.assign(Object.assign({}, q), { subParts: q.subParts.map((s, idx) => idx === si ? Object.assign(Object.assign({}, s), { text }) : s) })) }));
            const cellMarks = React.createElement("div", { key: "m", style: { display: "table-cell", verticalAlign: "baseline", whiteSpace: "nowrap", paddingLeft: "4mm", paddingBottom: "0.3mm", fontSize: "10pt", lineHeight: 1.5 } }, sp.marks ? tmWrapMarks(toBn(sp.marks)) : null);
            return React.createElement("div", { key: sp.id, style: { display: "table-row" } }, cellNum, cellText, cellMarks);
        });
        subContainer = React.createElement("div", { style: { display: "table", marginLeft: SUB_NUM_INDENT, borderCollapse: "collapse" } }, subRows);
    }
    return (React.createElement("li", { style: { marginBottom: "1.2mm", lineHeight: 1.5 } },
        React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "4mm" } },
            React.createElement("div", { style: { display: "flex", gap: "2mm", flex: 1, alignItems: "baseline" } },
                React.createElement("span", { className: "tm-question-number", style: NUM },
                    questionNumber(q, i)),
                React.createElement(EditableText, { defaultValue: q.text || "", style: { flex: 1 }, onChange: text => onUpdateQ(Object.assign(Object.assign({}, q), { text })) })),
            marksSpan(q.marks)),
        q.questionTableEnabled && q.questionTable && React.createElement(RenderQuestionTable, { table:q.questionTable, onUpdate:cells=>onUpdateQ(Object.assign(Object.assign({},q),{questionTable:Object.assign(Object.assign({},q.questionTable),{cells})})) }),
        subContainer));
}
function RenderMatching({ q, i }) {
    const { onUpdateQ } = useContext(PreviewEditContext);
    // CSS display:table-cell + verticalAlign:middle on divs (NOT HTML <table>).
    // html2canvas reads explicit inline CSS — display:table-cell+verticalAlign
    // is reliably honored, unlike display:flex+alignItems which html2canvas ignores.
    // No UA-stylesheet interference because these are plain divs.
    const BORDER = "1px solid #000";
    const CELL = {
        display: "table-cell", width: "50%",
        padding: "2mm 3mm", fontSize: "11pt", lineHeight: 1.4,
        verticalAlign: "middle", boxSizing: "border-box",
    };
    const HDR = Object.assign(Object.assign({}, CELL), { fontWeight: 700, textAlign: "center" });
    // Spacing note: the table's bottom border used to sit only 1.5mm (a margin) above the
    // next question. A bottom MARGIN collapses through the <div> wrapper used by both the
    // real page render and the hidden pagination-measurement copy, so it is not part of the
    // measured element height. paddingBottom is inside the <li> box, so getBoundingClientRect /
    // offsetHeight in the measurement copy include it and pagination stays identical to what is
    // rendered (preview, PDF/print and PNG all use this same component).
    return (React.createElement("li", { style: { marginBottom: "1.5mm", paddingBottom: "3.5mm", lineHeight: 1.4 } },
        React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "4mm", marginBottom: "3mm" } },
            React.createElement("div", { style: { display: "flex", gap: "3mm", flex: 1, alignItems: "baseline" } },
                React.createElement("span", { className: "tm-question-number", style: NUM },
                    questionNumber(q, i)),
                React.createElement(EditableText, { defaultValue: q.text || "", placeholder: "\u09AE\u09BF\u09B2\u0995\u09B0\u09A3 \u0995\u09B0:", onChange: text => onUpdateQ(Object.assign(Object.assign({}, q), { text })) })),
            marksSpan(q.marks)),
        React.createElement("div", { style: {
                ...compactQuestionTableStyle(),
                display: "table", tableLayout: "fixed",
                borderCollapse: "separate", borderSpacing: 0,
                border: BORDER, boxSizing: "border-box",
            } },
            React.createElement("div", { style: { display: "table-row" } },
                React.createElement("div", { className:"tm-question-preview-text", style: Object.assign(Object.assign({}, HDR), { borderRight: BORDER, borderBottom: BORDER }) }, "\u09AC\u09BE\u09AE\u09AA\u09BE\u09B6"),
                React.createElement("div", { className:"tm-question-preview-text", style: Object.assign(Object.assign({}, HDR), { borderBottom: BORDER }) }, "\u09A1\u09BE\u09A8\u09AA\u09BE\u09B6")),
            q.matchPairs.map((p, pi) => {
                const rowBorder = pi < q.matchPairs.length - 1 ? { borderBottom: BORDER } : {};
                return (React.createElement("div", { key: p.id, style: { display: "table-row" } },
                    React.createElement("div", { style: Object.assign(Object.assign(Object.assign({}, CELL), { borderRight: BORDER }), rowBorder) },
                        React.createElement("span", { className: "tm-sub-number-label" }, (BN_LETTERS[pi] || String(pi + 1)) + ") "),
                        React.createElement(EditableText, { defaultValue: p.left || "", placeholder: "\u2014", multiline: true, onChange: left => onUpdateQ(Object.assign(Object.assign({}, q), { matchPairs: q.matchPairs.map((mp, idx) => idx === pi ? Object.assign(Object.assign({}, mp), { left }) : mp) })) })),
                    React.createElement("div", { style: Object.assign(Object.assign({}, CELL), rowBorder) },
                        React.createElement("span", { className: "tm-sub-number-label" }, (BN_NUMS[pi] || String(pi + 1)) + ") "),
                        React.createElement(EditableText, { defaultValue: p.right || "", placeholder: "\u2014", multiline: true, onChange: right => onUpdateQ(Object.assign(Object.assign({}, q), { matchPairs: q.matchPairs.map((mp, idx) => idx === pi ? Object.assign(Object.assign({}, mp), { right }) : mp) })) }))));
            }))));
}
function RenderBox({ q, i }) {
    const count = clamp(q.boxCount, 1, 30);
    const cell = { display: "inline-block", width: "7mm", height: "7mm", border: "1.5px solid #333", marginRight: "1.5mm", marginBottom: "1mm" };
    return (React.createElement("li", { style: { marginBottom: "1.5mm", lineHeight: 1.4 } },
        React.createElement(QHead, { q: q, i: i }),
        React.createElement("div", { style: { marginLeft: "8mm" } }, Array.from({ length: count }).map((_, bi) => React.createElement("span", { key: bi, style: cell })))));
}
function RenderMathBox({ q, i }) {
    const cols = clamp(q.boxCount, 1, 20);
    const cell = { border: "1.5px solid #333", width: "9mm", height: "10mm", textAlign: "center", lineHeight: "10mm", fontSize: "10pt" };
    return (React.createElement("li", { style: { marginBottom: "1.5mm", lineHeight: 1.4 } },
        React.createElement(QHead, { q: q, i: i }),
        React.createElement("table", { style: { marginLeft: "8mm", borderCollapse: "collapse" } },
            React.createElement("tbody", null,
                React.createElement("tr", null, Array.from({ length: cols }).map((_, ci) => React.createElement("td", { key: ci, style: cell })))))));
}
function RenderArabic({ q, i }) {
    const { onUpdateQ } = useContext(PreviewEditContext);
    const subs = Array.isArray(q.arabicSubs) ? q.arabicSubs : [];
    const subLabel = si => q.arabicSubStyle === "number" ? `(${toAr(si + 1)})` : `(${ARABIC_SUB_LETTERS[si] || String(si + 1)})`;
    const arabicFont = { fontFamily: "'Noto Naskh Arabic','Noto Serif Bengali',serif", fontSize: "12pt", lineHeight: 1.55, direction: "rtl", textAlign: "right" };
    const main = React.createElement("div", { style: { display: "flex", gap: "3mm", width: "100%", alignItems: "flex-start", direction: "rtl", textAlign: "right" } },
        React.createElement("span", { style: Object.assign(Object.assign({}, NUM), { minWidth: "auto", fontFamily: "'Noto Naskh Arabic','Noto Serif Bengali',serif", fontSize: "12pt", lineHeight: 1.55 }) }, questionNumber(q, i)),
        React.createElement(EditableText, { defaultValue: q.text || "", placeholder: "(\u0627\u0643\u062a\u0628 \u0627\u0644\u0633\u0624\u0627\u0644 \u0647\u0646\u0627)", style: Object.assign({ flex: 1, minWidth: 0 }, arabicFont), onChange: text => onUpdateQ(Object.assign(Object.assign({}, q), { text })) }));
    // "টেবিল প্রশ্ন" — same feature/component উপ-প্রশ্ন already uses, placed
    // right under the main question title box, RTL-aware (rtl:true reverses
    // the table's column order and right-aligns cell text).
    const tableMode = !!q.questionTableEnabled && !!q.questionTable;
    const tableNode = tableMode ? React.createElement(RenderQuestionTable, { table: q.questionTable, rtl: true, onUpdate: cells => onUpdateQ(Object.assign(Object.assign({}, q), { questionTable: Object.assign(Object.assign({}, q.questionTable), { cells }) })) }) : null;
    // Each sub-question row is wrapped in its own direction:"ltr" flex box —
    // marksSpan(sp.marks) as the first child pins it to the visual LEFT of
    // the page, exactly like the main question's own marksSpan(q.marks)
    // below already does — while the actual Arabic label+text stays RTL
    // inside the second child. When sp.marks is empty, marksSpan returns
    // null, so a row with no marks looks pixel-identical to before.
    const subNodes = subs.map((sp, si) => {
        const nextSubs = text => subs.map((x, idx) => idx === si ? Object.assign(Object.assign({}, x), { text }) : x);
        const rtlRow = React.createElement("div", { style: { display: "flex", gap: "2mm", flex: 1, minWidth: 0, alignItems: "baseline", direction: "rtl", textAlign: "right" } },
            React.createElement("span", { style: Object.assign(Object.assign({}, arabicFont), { whiteSpace: "nowrap", fontWeight: 600 }) }, subLabel(si)),
            React.createElement(EditableText, { defaultValue: sp.text || "", placeholder: "", style: Object.assign({ flex: 1, minWidth: 0 }, arabicFont), multiline: true, onChange: text => onUpdateQ(Object.assign(Object.assign({}, q), { arabicSubs: nextSubs(text) })) }));
        return React.createElement("div", { key: sp.id, style: { display: "flex", alignItems: "flex-start", gap: "2mm", width: "100%", direction: "ltr", marginBottom: "0.6mm" } },
            marksSpan(sp.marks), rtlRow);
    });
    // "বিন্যাস" (column layout) — same 1/2/4-column concept as MCQ/উপ-প্রশ্ন/
    // গণিত. direction:"rtl" on the grid itself means column 1 sits on the
    // RIGHT (matching how this category already reads right-to-left) when
    // 2/4 columns are chosen; default (1 column) keeps the original stacked
    // block untouched.
    const arabicCols = subLayoutCols(q.subLayout);
    const subListStyle = arabicCols > 1
        ? { marginTop: "1mm", paddingRight: "10mm", width: "100%", direction: "rtl", display: "grid", gridTemplateColumns: `repeat(${arabicCols}, 1fr)`, columnGap: "4mm", rowGap: "0.2mm" }
        : { marginTop: "1mm", paddingRight: "10mm", width: "100%", direction: "rtl", textAlign: "right" };
    const subList = subs.length > 0 ? React.createElement("div", { style: subListStyle }, subNodes) : null;
    const content = React.createElement("div", { style: { flex: 1, minWidth: 0, direction: "rtl", textAlign: "right" } }, main, tableNode, subList);
    return React.createElement("li", { style: Object.assign(Object.assign({}, ROW), { direction: "ltr", textAlign: "left", display: "flex", alignItems: "flex-start" }) }, marksSpan(q.marks), content);
}
function RenderCellGrid({ q, i }) {
    const rows = clamp(q.gridRows, 1, 8), cols = clamp(q.gridCols, 2, 20);
    const cell = { border: "1px solid #555", height: "9mm", textAlign: "center", fontSize: "10pt" };
    return (React.createElement("li", { style: { marginBottom: "1.5mm", lineHeight: 1.4 } },
        React.createElement(QHead, { q: q, i: i }),
        React.createElement("table", { style: { borderCollapse: "collapse", width: "100%", tableLayout: "fixed" } },
            React.createElement("tbody", null, Array.from({ length: rows }).map((_, ri) => (React.createElement("tr", { key: ri }, Array.from({ length: cols }).map((_, ci) => React.createElement("td", { key: ci, style: cell })))))))));
}
function RenderWriteLines({ q, i }) {
    const count = clamp(q.lineCount, 1, 20);
    return (React.createElement("li", { style: { marginBottom: "1.5mm", lineHeight: 1.4 } },
        React.createElement(QHead, { q: q, i: i }),
        React.createElement("div", { style: { marginTop: "1.5mm" } }, Array.from({ length: count }).map((_, li) => (React.createElement("div", { key: li, style: { marginBottom: "5mm" } },
            React.createElement("div", { style: { borderTop: "1px dashed #bbb", marginBottom: "2.5mm" } }),
            React.createElement("div", { style: { borderTop: "1.5px solid #333" } })))))));
}
function RenderNumBoxes({ q, i }) {
    const cols = clamp(q.boxCount, 1, 15), rows = clamp(q.boxRows, 1, 5);
    const cell = { border: "2px solid #333", width: "10mm", height: "12mm", textAlign: "center", position: "relative" };
    const dotLine = { position: "absolute", top: "50%", left: 0, right: 0, borderTop: "1px dashed #aaa", transform: "translateY(-50%)" };
    return (React.createElement("li", { style: { marginBottom: "1.5mm", lineHeight: 1.4 } },
        React.createElement(QHead, { q: q, i: i }),
        Array.from({ length: rows }).map((_, ri) => (React.createElement("table", { key: ri, style: { borderCollapse: "collapse", marginBottom: "1.5mm" } },
            React.createElement("tbody", null,
                React.createElement("tr", null, Array.from({ length: cols }).map((_, ci) => (React.createElement("td", { key: ci, style: cell },
                    React.createElement("div", { style: dotLine })))))))))));
}
function RenderMathGrid({ q, i }) {
    const rows = clamp(q.gridRows, 2, 20), cols = clamp(q.gridCols, 2, 30);
    const cell = { border: "0.75px solid #ccc", width: "6mm", height: "6mm", padding: 0 };
    return (React.createElement("li", { style: { marginBottom: "1.5mm", lineHeight: 1.4 } },
        React.createElement(QHead, { q: q, i: i }),
        React.createElement("table", { style: { borderCollapse: "collapse", border: "1px solid #888" } },
            React.createElement("tbody", null, Array.from({ length: rows }).map((_, ri) => (React.createElement("tr", { key: ri }, Array.from({ length: cols }).map((_, ci) => React.createElement("td", { key: ci, style: cell })))))))));
}
function RenderVertMath({ q, i }) {
    const { onUpdateQ } = useContext(PreviewEditContext);
    const op = q.mathOp;
    if (op === "÷") {
        return (React.createElement("li", { style: { marginBottom: "1.5mm", lineHeight: 1.4 } },
            React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "4mm" } },
                React.createElement("div", { style: { display: "flex", gap: "3mm", flex: 1, alignItems: "baseline" } },
                    React.createElement("span", { className: "tm-question-number", style: NUM },
                        questionNumber(q, i)),
                    React.createElement("div", null,
                        q.text && React.createElement("div", { style: { marginBottom: "1mm" } },
                            React.createElement(EditableText, { defaultValue: q.text, onChange: text => onUpdateQ(Object.assign(Object.assign({}, q), { text })) })),
                        React.createElement("div", { style: { fontSize: "13pt", fontWeight: 600, letterSpacing: "0.5mm" } },
                            q.mathNumbers[0] || "____",
                            " \u00F7 ",
                            q.mathNumbers[1] || "____",
                            " =",
                            React.createElement("span", { style: { display: "inline-block", width: "22mm", marginLeft: "3mm", borderBottom: "1.5px solid #333" } })))),
                marksSpan(q.marks))));
    }
    const filled = q.mathNumbers.filter(n => n.trim() !== "");
    const maxLen = Math.max(...filled.map(n => n.length), 2);
    const colW = `${maxLen * 7 + 10}mm`;
    const numCell = { textAlign: "right", fontFamily: "'Noto Serif Bengali',serif", fontSize: "13pt", fontWeight: 600, letterSpacing: "0.5mm", paddingRight: "2mm", paddingLeft: "1mm", minWidth: colW };
    const opCell = { textAlign: "right", fontSize: "13pt", fontWeight: 700, paddingRight: "2mm", width: "8mm" };
    return (React.createElement("li", { style: { marginBottom: "1.5mm", lineHeight: 1.4 } },
        React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "4mm" } },
            React.createElement("div", { style: { display: "flex", gap: "3mm", flex: 1, alignItems: "baseline" } },
                React.createElement("span", { className: "tm-question-number", style: NUM },
                    questionNumber(q, i)),
                React.createElement("div", null,
                    q.text && React.createElement("div", { style: { marginBottom: "1mm" } }, React.createElement(EditableText, { defaultValue:q.text, onChange:text=>onUpdateQ(Object.assign(Object.assign({},q),{text})) })),
                    React.createElement("table", { style: { borderCollapse: "collapse" } },
                        React.createElement("tbody", null,
                            filled.map((n, ni) => (React.createElement("tr", { key: ni },
                                React.createElement("td", { style: opCell }, ni === filled.length - 1 && filled.length > 1 ? op : ""),
                                React.createElement("td", { style: numCell }, n)))),
                            React.createElement("tr", null,
                                React.createElement("td", { style: { borderTop: "2px solid #333" } }),
                                React.createElement("td", { style: { borderTop: "2px solid #333", minWidth: colW, height: "2mm" } })),
                            React.createElement("tr", null,
                                React.createElement("td", null),
                                React.createElement("td", { style: Object.assign(Object.assign({}, numCell), { height: "10mm" }) })))))),
            marksSpan(q.marks))));
}
// ─── Math expression tokens: shared render + editor (গণিত প্রশ্ন) ───────────────
const MATH_FONT = { fontFamily: "'Cambria Math','Latin Modern Math',Georgia,'Times New Roman',serif" };
function mathDefaultData(type) {
    if (type === "frac")
        return { whole: "", num: "", den: "", bigBracket: false, nested: false, nTopPre: "f", nTopNum: "", nTopDen: "", nTopSuf: "", nBotPre: "f", nBotNum: "", nBotDen: "", nBotSuf: "" };
    if (type === "pow")
        return { base: "x", sup: "", sub: "" };
    if (type === "sum")
        return { var: "i", start: "1", end: "n", expr: "f(i)" };
    if (type === "int")
        return { kind: "indef", func: "f(x)", variable: "x", from: "", to: "" };
    if (type === "sqrt")
        return { expr: "", index: "" };
    if (type === "vmath")
        return { op: "+", a: "", b: "", c: "", d: "" };
    if (type === "tri")
        return triDefaultData("equilateral");
    return {};
}
// ─── Triangle geometry helpers (anchors are computed from vertices, so labels
// always stay attached when the whole shape is scaled up/down) ─────────────────
function triAnchors(vertices) {
    const byY = [...vertices].sort((a, b) => a.y - b.y);
    const top = byY[0];
    const restByX = byY.slice(1).sort((a, b) => a.x - b.x);
    const bl = restByX[0], br = restByX[1];
    const mid = (p, q) => ({ x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 });
    const center = { x: (vertices[0].x + vertices[1].x + vertices[2].x) / 3, y: (vertices[0].y + vertices[1].y + vertices[2].y) / 3 };
    return { top, bl, br, leftMid: mid(top, bl), rightMid: mid(top, br), bottomMid: mid(bl, br), center };
}
function nearestRightAngleVertex(vertices) {
    let best = 0, bestDiff = Infinity;
    for (let i = 0; i < 3; i++) {
        const P = vertices[i], Q1 = vertices[(i + 1) % 3], Q2 = vertices[(i + 2) % 3];
        const v1 = { x: Q1.x - P.x, y: Q1.y - P.y }, v2 = { x: Q2.x - P.x, y: Q2.y - P.y };
        const len1 = Math.hypot(v1.x, v1.y) || 1, len2 = Math.hypot(v2.x, v2.y) || 1;
        const cos = (v1.x * v2.x + v1.y * v2.y) / (len1 * len2);
        const angle = Math.acos(Math.max(-1, Math.min(1, cos)));
        const diff = Math.abs(angle - Math.PI / 2);
        if (diff < bestDiff) {
            bestDiff = diff;
            best = i;
        }
    }
    return vertices[best];
}
function TickMark({ side, vertices }) {
    const map = { AB: [0, 1], BC: [1, 2], CA: [2, 0] };
    const [i, j] = map[side];
    const p = vertices[i], q = vertices[j];
    const mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2;
    const dx = q.x - p.x, dy = q.y - p.y, len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len, s = 4.5;
    return React.createElement("line", { x1: mx - nx * s, y1: my - ny * s, x2: mx + nx * s, y2: my + ny * s, stroke: "#111", strokeWidth: "1.8" });
}
function RightAngleAuto({ vertices }) {
    const P = nearestRightAngleVertex(vertices);
    const idx = vertices.indexOf(P);
    const Q1 = vertices[(idx + 1) % 3], Q2 = vertices[(idx + 2) % 3];
    const unit = (p, q) => { const dx = q.x - p.x, dy = q.y - p.y, len = Math.hypot(dx, dy) || 1; return { x: dx / len, y: dy / len }; };
    const u1 = unit(P, Q1), u2 = unit(P, Q2), s = 9;
    const p1 = { x: P.x + u1.x * s, y: P.y + u1.y * s };
    const p2 = { x: p1.x + u2.x * s, y: p1.y + u2.y * s };
    const p3 = { x: P.x + u2.x * s, y: P.y + u2.y * s };
    return React.createElement("polyline", { points: `${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y}`, fill: "none", stroke: "#111", strokeWidth: "1.3" });
}
function HeightLine({ vertices }) {
    const A = triAnchors(vertices);
    const foot = { x: A.top.x, y: A.bottomMid.y };
    const s = 6;
    return (React.createElement(React.Fragment, null,
        React.createElement("line", { x1: A.top.x, y1: A.top.y, x2: foot.x, y2: foot.y, stroke: "#555", strokeWidth: "1", strokeDasharray: "3,2" }),
        React.createElement("polyline", { points: `${foot.x - s},${foot.y} ${foot.x - s},${foot.y - s} ${foot.x},${foot.y - s}`, fill: "none", stroke: "#111", strokeWidth: "1.2" })));
}
const TRIANGLE_PRESETS = {
    equilateral: { label: "সমবাহু", vertices: [{ x: 50, y: 8 }, { x: 12, y: 92 }, { x: 88, y: 92 }] },
    isosceles: { label: "সমদ্বিবাহু", vertices: [{ x: 50, y: 2 }, { x: 28, y: 92 }, { x: 72, y: 92 }] },
    scalene: { label: "বিষমবাহু", vertices: [{ x: 30, y: 8 }, { x: 10, y: 92 }, { x: 90, y: 75 }] },
    right: { label: "সমকোণী", vertices: [{ x: 12, y: 8 }, { x: 12, y: 92 }, { x: 88, y: 92 }] },
    rightMirror: { label: "সমকোণী (উল্টো)", vertices: [{ x: 88, y: 8 }, { x: 12, y: 92 }, { x: 88, y: 92 }] },
    acute: { label: "সূক্ষ্মকোণী", vertices: [{ x: 45, y: 10 }, { x: 15, y: 85 }, { x: 88, y: 78 }] },
    obtuse: { label: "স্থূলকোণী", vertices: [{ x: 20, y: 20 }, { x: 12, y: 92 }, { x: 95, y: 82 }] },
    rightIsosceles: { label: "সমকোণী-সমদ্বিবাহু", vertices: [{ x: 12, y: 10 }, { x: 12, y: 92 }, { x: 94, y: 92 }] },
    inverted: { label: "উল্টানো ত্রিভুজ", vertices: [{ x: 50, y: 92 }, { x: 12, y: 8 }, { x: 88, y: 8 }] },
    invertedRight: { label: "উল্টানো সমকোণী", vertices: [{ x: 12, y: 92 }, { x: 12, y: 8 }, { x: 88, y: 8 }] },
};
function triDefaultData(shape) {
    return {
        shape: shape || "equilateral", width: 32, height: 32,
        labels: {
            top: { on: true, text: "A" }, bl: { on: true, text: "B" }, br: { on: true, text: "C" },
            left: { on: false, text: "" }, right: { on: false, text: "" },
            bottom: { on: false, text: "" }, center: { on: false, text: "" },
        },
        tickSides: [], rightAngleAt: null, heightLine: false,
    };
}
function TriangleSVG({ tok }) {
    const preset = TRIANGLE_PRESETS[tok.shape] || TRIANGLE_PRESETS.equilateral;
    const V = preset.vertices;
    const A = triAnchors(V);
    const pts = V.map(p => `${p.x},${p.y}`).join(" ");
    const L = tok.labels || {};
    const lbl = (key, anchor, dx, dy) => (L[key] && L[key].on && L[key].text) ? (React.createElement("text", { x: anchor.x + dx, y: anchor.y + dy, textAnchor: "middle", fontSize: "10", fontFamily: "'Noto Serif Bengali',serif", fill: "#111" }, L[key].text)) : null;
    return (React.createElement("svg", { viewBox: "-18 -16 136 132", width: `${tok.width || 32}mm`, height: `${tok.height || 32}mm`, style: { display: "inline-block", verticalAlign: "middle" } },
        React.createElement("polygon", { points: pts, fill: "none", stroke: "#111", strokeWidth: "1.8" }),
        (tok.tickSides || []).map(s => React.createElement(TickMark, { key: s, side: s, vertices: V })),
        tok.heightLine && React.createElement(HeightLine, { vertices: V }),
        tok.rightAngleAt && React.createElement(RightAngleAuto, { vertices: V }),
        lbl("top", A.top, 0, -7),
        lbl("bl", A.bl, -7, 11),
        lbl("br", A.br, 7, 11),
        lbl("left", A.leftMid, -10, 1),
        lbl("right", A.rightMid, 10, 1),
        lbl("bottom", A.bottomMid, 0, 13),
        lbl("center", A.center, 0, 3)));
}
function TrianglePickerModal({ onClose, onPick }) {
    return (React.createElement("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4", onClick: onClose },
        React.createElement("div", { className: "bg-white rounded-xl shadow-xl w-full max-w-md max-h-[85vh] overflow-y-auto", onClick: e => e.stopPropagation() },
            React.createElement("div", { className: "flex items-center justify-between px-4 py-3 border-b border-gray-100" },
                React.createElement("span", { className: "font-bold text-gray-800 text-sm", style: BN }, "\u09A4\u09CD\u09B0\u09BF\u09AD\u09C1\u099C \u09B2\u09BE\u0987\u09AC\u09CD\u09B0\u09C7\u09B0\u09BF"),
                React.createElement("button", { onClick: onClose, className: "text-gray-400 hover:text-gray-600" },
                    React.createElement(X, { className: "h-4 w-4" }))),
            React.createElement("div", { className: "p-4 grid grid-cols-3 gap-3" }, Object.entries(TRIANGLE_PRESETS).map(([key, preset]) => (React.createElement("button", { key: key, onClick: () => onPick(key), className: "flex flex-col items-center gap-1 p-2 rounded-lg border border-gray-200 hover:border-teal-400 hover:bg-teal-50 transition-colors" },
                React.createElement(TriangleSVG, { tok: { shape: key, width: 20, height: 20, labels: {}, tickSides: [], heightLine: false, rightAngleAt: null } }),
                React.createElement("span", { className: "text-[10px] text-gray-600 text-center", style: BN }, preset.label))))))));
}
// Renders one math token (fraction / power / sum / integral / sqrt) as styled JSX.
// Used both for chips inside the editor and for the final paper preview.
function MathDelimiter({ side, kind="round", large, medium }) {
    const left = side === "left";
    const paths = {
        round: left ? "M18 2 C5 12 5 88 18 98" : "M2 2 C15 12 15 88 2 98",
        square: left ? "M18 2 H4 V98 H18" : "M2 2 H16 V98 H2",
        curly: left ? "M18 2 C7 2 14 25 8 38 C4 46 4 54 8 62 C14 75 7 98 18 98" : "M2 2 C13 2 6 25 12 38 C16 46 16 54 12 62 C6 75 13 98 2 98",
        angle: left ? "M18 2 L4 50 L18 98" : "M2 2 L16 50 L2 98",
        modulus: left ? "M7 2 L7 98" : "M13 2 L13 98"
    };
    return React.createElement("svg", { viewBox:"0 0 20 100", width:large?"0.78em":medium?"0.64em":"0.54em", height:large?"2.55em":medium?"1.95em":"1.45em", preserveAspectRatio:"none", style:{ display:"inline-block", verticalAlign:"middle", overflow:"visible", flex:"0 0 auto" }, "aria-hidden":"true" },
        React.createElement("path", { d:paths[kind] || paths.round, fill:"none", stroke:"#111", strokeWidth:large?"2.5":medium?"2.2":"1.9", strokeLinecap:"round", strokeLinejoin:"round" }));
}
function renderMathText(value) {
    const text = String(value || "");
    let bracketSize = "sm";
    return React.createElement(React.Fragment, null, [...text].map((ch, i) => {
        if (ch === "\u2063") { bracketSize = "lg"; return null; }
        if (ch === "\u2062") { bracketSize = "md"; return null; }
        if (ch === "\u2064" || ch === "\u2065") { bracketSize = "sm"; return null; }
        if ("()[]{}⟨⟩|".includes(ch)) {
            const kind = "[]".includes(ch) ? "square" : "{}".includes(ch) ? "curly" : "⟨⟩".includes(ch) ? "angle" : ch === "|" ? "modulus" : "round";
            return React.createElement("span", { key: i, style: { display:"inline-flex", alignItems:"center", verticalAlign:"middle", lineHeight:1, margin:"0 0.12em" } }, React.createElement(MathDelimiter, { side: "([{⟨".includes(ch) ? "left" : "right", kind, large: bracketSize === "lg", medium: bracketSize === "md" }));
        }
        return React.createElement("span", { key: i }, ch);
    }));
}
function renderMathToken(tok) {
    if (tok.t === "frac") {
        if (tok.nested) {
            // A "bracketed mini fraction" — reuses the exact same pure-CSS
            // stretch-to-height bracket trick as the বড় ব্র্যাকেট mode above, just
            // at a smaller scale since two of these need to fit one above another.
            const miniBracketed = (num, den) => {
                const stack = React.createElement("span", { style: { display: "inline-flex", flexDirection: "column", alignItems: "center", fontSize: "0.85em", lineHeight: 1.15 } },
                    React.createElement("span", { style: { borderBottom: "1.1px solid currentColor", padding: "0 1mm" } }, num || "লব"),
                    React.createElement("span", { style: { padding: "0 1mm" } }, den || "হর"));
                const bracketBase = { display: "inline-block", alignSelf: "stretch", width: "1.3mm", borderTop: "1.1px solid currentColor", borderBottom: "1.1px solid currentColor" };
                return React.createElement("span", { style: { display: "inline-flex", alignItems: "stretch" } },
                    React.createElement("span", { style: Object.assign(Object.assign({}, bracketBase), { borderLeft: "1.1px solid currentColor", borderTopLeftRadius: "70%", borderBottomLeftRadius: "70%", marginRight: "0.6mm" }) }),
                    stack,
                    React.createElement("span", { style: Object.assign(Object.assign({}, bracketBase), { borderRight: "1.1px solid currentColor", borderTopRightRadius: "70%", borderBottomRightRadius: "70%", marginLeft: "0.6mm" }) }));
            };
            const nestedLine = (prefix, num, den, suffix) => React.createElement("span", { style: { display: "inline-flex", alignItems: "center" } },
                prefix ? React.createElement("span", { style: { marginRight: "0.5mm" } }, prefix) : null,
                miniBracketed(num, den),
                suffix ? React.createElement("span", { style: { marginLeft: "0.8mm" } }, suffix) : null);
            return (React.createElement("span", { style: Object.assign({ display: "inline-flex", flexDirection: "column", alignItems: "center", margin: "0 1.5mm", lineHeight: 1.3 }, MATH_FONT) },
                React.createElement("span", { style: { borderBottom: "1.4px solid currentColor", padding: "0.5mm 1mm" } }, nestedLine(tok.nTopPre, tok.nTopNum, tok.nTopDen, tok.nTopSuf)),
                React.createElement("span", { style: { padding: "0.5mm 1mm" } }, nestedLine(tok.nBotPre, tok.nBotNum, tok.nBotDen, tok.nBotSuf))));
        }
        const stack = React.createElement("span", { style: { display: "inline-flex", flexDirection: "column", alignItems: "center", fontSize: "0.82em", lineHeight: 1.15, verticalAlign: "middle" } },
            React.createElement("span", { style: { borderBottom: "1.2px solid currentColor", padding: "0 1mm" } }, tok.num || "লব"),
            React.createElement("span", { style: { padding: "0 1mm" } }, tok.den || "হর"));
        if (tok.bigBracket) {
            // Pure-CSS bracket: a thin tall box with only its curved side border
            // visible. `alignSelf: "stretch"` (the flex row's default cross-axis
            // behaviour) makes both brackets automatically match the num/den
            // stack's full height — no JS measurement involved, so Preview, PNG
            // and PDF (all of which lay out this same flexbox) always render
            // identically.
            const bracketBase = { display: "inline-block", alignSelf: "stretch", width: "1.6mm", borderTop: "1.3px solid currentColor", borderBottom: "1.3px solid currentColor" };
            return (React.createElement("span", { style: Object.assign({ display: "inline-flex", alignItems: "center", margin: "0 1mm" }, MATH_FONT) },
                tok.whole ? React.createElement("span", { style: { marginRight: "0.8mm" } }, tok.whole) : null,
                React.createElement("span", { style: { display: "inline-flex", alignItems: "stretch" } },
                    React.createElement("span", { style: Object.assign(Object.assign({}, bracketBase), { borderLeft: "1.3px solid currentColor", borderTopLeftRadius: "70%", borderBottomLeftRadius: "70%", marginRight: "1mm" }) }),
                    stack,
                    React.createElement("span", { style: Object.assign(Object.assign({}, bracketBase), { borderRight: "1.3px solid currentColor", borderTopRightRadius: "70%", borderBottomRightRadius: "70%", marginLeft: "1mm" }) }))));
        }
        return (React.createElement("span", { style: Object.assign({ display: "inline-flex", alignItems: "center", margin: "0 1mm" }, MATH_FONT) },
            tok.whole ? React.createElement("span", { style: { marginRight: "0.8mm" } }, tok.whole) : null,
            stack));
    }
    if (tok.t === "pow") {
        return (React.createElement("span", { style: Object.assign({ whiteSpace: "nowrap" }, MATH_FONT) },
            React.createElement("span", null, tok.base),
            (tok.sup || tok.sub) && (React.createElement("span", { style: { display: "inline-flex", flexDirection: "column", fontSize: "0.7em", lineHeight: 1, verticalAlign: tok.sup && tok.sub ? "middle" : tok.sup ? "super" : "sub", marginLeft: "0.3mm" } },
                tok.sup ? React.createElement("span", null, tok.sup) : null,
                tok.sub ? React.createElement("span", null, tok.sub) : null))));
    }
    if (tok.t === "sum") {
        return (React.createElement("span", { style: Object.assign({ display: "inline-flex", alignItems: "center", margin: "0 1.2mm" }, MATH_FONT) },
            React.createElement("span", { style: { display: "inline-flex", flexDirection: "column", alignItems: "center", lineHeight: 1.05, marginRight: "0.8mm" } },
                React.createElement("span", { style: { fontSize: "0.62em" } }, tok.end || "n"),
                React.createElement("span", { style: { fontSize: "1.7em", fontWeight: 400 } }, "\u03A3"),
                React.createElement("span", { style: { fontSize: "0.58em" } },
                    (tok.var || "i"),
                    "=",
                    tok.start || "1")),
            React.createElement("span", { style: { fontStyle: "italic" } }, tok.expr || "f(i)")));
    }
    if (tok.t === "int") {
        return (React.createElement("span", { style: Object.assign({ display: "inline-flex", alignItems: "center", margin: "0 1.2mm", fontStyle: "italic" }, MATH_FONT) },
            React.createElement("span", { style: { position: "relative", fontSize: "1.55em", fontStyle: "normal", marginRight: "0.6mm", display: "inline-block" } },
                "\u222B",
                tok.kind === "def" && (React.createElement(React.Fragment, null,
                    React.createElement("span", { style: { position: "absolute", fontSize: "0.45em", top: "-1.5mm", left: "95%" } }, tok.to),
                    React.createElement("span", { style: { position: "absolute", fontSize: "0.45em", bottom: "-1.5mm", left: "95%" } }, tok.from)))),
            React.createElement("span", null, tok.func || "f(x)"),
            React.createElement("span", { style: { marginLeft: "0.8mm" } },
                "d",
                tok.variable || "x")));
    }
    if (tok.t === "sqrt") {
        return (React.createElement("span", { style: Object.assign({ display: "inline-flex", alignItems: "flex-start", margin: "0 1mm" }, MATH_FONT) },
            tok.index && tok.index !== "2" ? React.createElement("sup", { style: { fontSize: "0.6em", marginRight: "-1.2mm", marginTop: "-0.5mm" } }, tok.index) : null,
            React.createElement("span", { style: { fontSize: "1.25em", lineHeight: 1 } }, "\u221A"),
            React.createElement("span", { style: { borderTop: "1.2px solid currentColor", paddingLeft: "0.6mm", marginLeft: "-0.3mm" } }, tok.expr || "রাশি")));
    }
    if (tok.t === "vmath") {
        const rows = [tok.a, tok.b, tok.c, tok.d].map(v => String(v || "").trim());
        const values = rows.map(v => v || "\u09E6");
        const hasC = !!rows[2];
        const hasD = !!rows[3];
        // Layout: [operator | numbers] grid. Operator sits right next to the numbers
        // (bottom-left, on the row), numbers are right-aligned as a block (place-value
        // correct) and sit centred above a slightly wider, thin line.
        // 3 columns: [operator | numbers | invisible copy of operator]. The hidden copy makes the
        // line extend by exactly the same amount on the left and right of the numbers, however
        // few digits are typed.
        const opCell = (show, ghost) => React.createElement("span", { style: { justifySelf: "start", padding: ghost ? "0 1.2mm 0 1.2mm" : "0 1.2mm 0 1.2mm", fontWeight: 600, whiteSpace: "nowrap", visibility: ghost ? "hidden" : "visible" } }, show ? tok.op : tok.op);
        const opCellL = (show) => show ? opCell(true, false) : React.createElement("span", { style: { padding: "0 1.2mm", whiteSpace: "nowrap", visibility: "hidden", fontWeight: 600 } }, tok.op);
        const numCell = (v) => React.createElement("span", { style: { justifySelf: "end", textAlign: "right", padding: "0 0.8mm", whiteSpace: "nowrap" } }, v);
        const ghostCell = () => opCell(true, true);
        const cells = [
            opCellL(false), numCell(values[0]), ghostCell(),
            opCellL(true), numCell(values[1]), ghostCell()
        ];
        if (hasC) cells.push(opCellL(true), numCell(values[2]), ghostCell());
        if (hasD) cells.push(opCellL(true), numCell(values[3]), ghostCell());
        cells.push(React.createElement("span", { style: { gridColumn: "1 / span 3", display: "block", width: "100%", height: 0, borderTop: "1.2px solid currentColor", marginTop: "0.6mm" } }));
        return (React.createElement("span", { style: { display: "inline-flex", justifyContent: "center", alignItems: "center", margin: "0 1.5mm", fontFamily: "'Noto Serif Bengali',serif", fontWeight: 600, fontSize: "1.05em", lineHeight: 1.3 } },
            React.createElement("span", { style: { display: "inline-grid", gridTemplateColumns: "auto auto auto", columnGap: 0, rowGap: "0.15mm", alignItems: "baseline", width: "max-content" } }, ...cells)));
    }
    if (tok.t === "tri") {
        return React.createElement(TriangleSVG, { tok: tok });
    }
    return null;
}
const MATH_TOOLBAR_ITEMS = [
    { type: "frac", label: "a/b", title: "ভগ্নাংশ (Fraction)" },
    { type: "sqrt", label: "√", title: "বর্গমূল / করণী (Root)" },
    { type: "pow", label: "xⁿ", title: "পাওয়ার / ইনডেক্স (Power/Index)" },
    { type: "sum", label: "Σ", title: "সমষ্টি (Summation)" },
    { type: "int", label: "∫", title: "ইন্টিগ্রাল (Integral)" },
    { type: "vmath", label: "+−×÷", title: "গাণিতিক অপারেশন (যোগ/বিয়োগ/গুণ/ভাগ)" },
    { type: "tri", label: "△", title: "ত্রিভুজ জ্যামিতি" },
];
// Modal shell shared by all math-token editors
function MathModal({ title, onClose, onConfirm, confirmLabel, children }) {
    return (React.createElement("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4", onClick: onClose },
        React.createElement("div", { className: "bg-white rounded-xl shadow-xl w-full max-w-sm max-h-[85vh] overflow-y-auto", onClick: e => e.stopPropagation() },
            React.createElement("div", { className: "flex items-center justify-between px-4 py-3 border-b border-gray-100" },
                React.createElement("span", { className: "font-bold text-gray-800 text-sm", style: BN }, title),
                React.createElement("button", { onClick: onClose, className: "text-gray-400 hover:text-gray-600" },
                    React.createElement(X, { className: "h-4 w-4" }))),
            React.createElement("div", { className: "p-4 space-y-3" }, children),
            React.createElement("div", { className: "px-4 pb-4" },
                React.createElement("button", { onClick: onConfirm, className: "w-full py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition-colors", style: BN }, confirmLabel)))));
}
function MathField({ label, value, onChange, placeholder }) {
    return (React.createElement("div", null,
        React.createElement("div", { className: "text-xs text-gray-500 mb-1", style: BN }, label),
        React.createElement("input", { defaultValue: value, placeholder: placeholder, onChange: e => onChange(e.target.value), className: `w-full ${B} text-center`, style: MATH_FONT })));
}
function MathEditorModal({ modal, onCancel, onConfirm }) {
    const [data, setData] = useState(modal.data);
    const set = (patch) => setData(d => (Object.assign(Object.assign({}, d), patch)));
    const isEdit = !!modal.editId;
    if (modal.type === "frac") {
        const nestedSection = (title, preKey, numKey, denKey, sufKey) => React.createElement("div", { className: "space-y-1.5 p-2.5 rounded-lg border border-gray-200 bg-gray-50" },
            React.createElement("div", { className: "text-xs font-semibold text-gray-600", style: BN }, title),
            React.createElement("div", { className: "grid grid-cols-2 gap-2" },
                React.createElement(MathField, { label: "\u09B6\u09C1\u09B0\u09C1\u09A4\u09C7", value: data[preKey], onChange: v => set({ [preKey]: v }), placeholder: "f" }),
                React.createElement(MathField, { label: "\u09B6\u09C7\u09B7\u09C7", value: data[sufKey], onChange: v => set({ [sufKey]: v }), placeholder: "-2" })),
            React.createElement("div", { className: "flex items-end gap-2" },
                React.createElement("div", { className: "flex-1 space-y-1" },
                    React.createElement(MathField, { label: "\u09B2\u09AC (bracket-\u098F\u09B0 \u09AD\u09BF\u09A4\u09B0\u09C7)", value: data[numKey], onChange: v => set({ [numKey]: v }), placeholder: "\u09AF\u09C7\u09AE\u09A8: 1" }),
                    React.createElement("div", { className: "border-t border-gray-300" }),
                    React.createElement(MathField, { label: "\u09B9\u09B0", value: data[denKey], onChange: v => set({ [denKey]: v }), placeholder: "\u09AF\u09C7\u09AE\u09A8: x" }))));
        return (React.createElement(MathModal, { title: "\u09AD\u0997\u09CD\u09A8\u09BE\u0982\u09B6 (Fraction)", onClose: onCancel, onConfirm: () => onConfirm(data), confirmLabel: isEdit ? "হালনাগাদ করুন" : "যোগ করুন" },
            !data.nested && React.createElement("div", { className: "flex items-end gap-2" },
                React.createElement("div", { className: "flex-1" },
                    React.createElement(MathField, { label: "\u09AA\u09C2\u09B0\u09CD\u09A3 \u09B8\u0982\u0996\u09CD\u09AF\u09BE", value: data.whole, onChange: v => set({ whole: v }), placeholder: "0" })),
                React.createElement("div", { className: "flex-1 space-y-1" },
                    React.createElement(MathField, { label: "\u09B2\u09AC", value: data.num, onChange: v => set({ num: v }), placeholder: "\u09B2\u09AC" }),
                    React.createElement("div", { className: "border-t border-gray-300" }),
                    React.createElement(MathField, { label: "\u09B9\u09B0", value: data.den, onChange: v => set({ den: v }), placeholder: "\u09B9\u09B0" }))),
            !data.nested && React.createElement("button", { type: "button", onMouseDown: e => { e.preventDefault(); e.stopPropagation(); }, onClick: e => { e.preventDefault(); e.stopPropagation(); set({ bigBracket: !data.bigBracket }); }, className: `flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-sm font-medium transition-colors ${data.bigBracket ? "bg-teal-50 border-teal-400 text-teal-700" : "bg-white text-gray-500 border-gray-300 hover:bg-gray-50"}`, style: BN },
                React.createElement("span", { className: "text-base leading-none" }, data.bigBracket ? "☑" : "☐"),
                React.createElement("span", null, "\u09AC\u09A1\u09BC \u09AC\u09CD\u09B0\u09CD\u09AF\u09BE\u0995\u09C7\u099F Fraction")),
            React.createElement("button", { type: "button", onMouseDown: e => { e.preventDefault(); e.stopPropagation(); }, onClick: e => { e.preventDefault(); e.stopPropagation(); set({ nested: !data.nested, bigBracket: false }); }, className: `flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-sm font-medium transition-colors ${data.nested ? "bg-purple-50 border-purple-400 text-purple-700" : "bg-white text-gray-500 border-gray-300 hover:bg-gray-50"}`, style: BN },
                React.createElement("span", { className: "text-base leading-none" }, data.nested ? "☑" : "☐"),
                React.createElement("span", null, "Nested Fraction / \u099C\u099F\u09BF\u09B2 \u09AD\u0997\u09CD\u09A8\u09BE\u0982\u09B6 \u09AF\u09CB\u0997 \u0995\u09B0\u09C1\u09A8")),
            data.nested && React.createElement("div", { className: "space-y-2" },
                nestedSection("\u0989\u09AA\u09B0\u09C7\u09B0 \u0985\u0982\u09B6", "nTopPre", "nTopNum", "nTopDen", "nTopSuf"),
                React.createElement("div", { className: "text-center text-xs text-gray-400" }, "── \u09AE\u09BE\u099D\u0996\u09BE\u09A8\u09C7 \u09AC\u09A1\u09BC fraction bar ──"),
                nestedSection("\u09A8\u09BF\u099A\u09C7\u09B0 \u0985\u0982\u09B6", "nBotPre", "nBotNum", "nBotDen", "nBotSuf")),
            React.createElement("div", { className: "flex justify-center pt-2 text-xl" }, renderMathToken(Object.assign({ t: "frac" }, data)))));
    }
    if (modal.type === "sqrt") {
        return (React.createElement(MathModal, { title: "\u09AC\u09B0\u09CD\u0997\u09AE\u09C2\u09B2 / \u0995\u09B0\u09A3\u09C0 (Root)", onClose: onCancel, onConfirm: () => onConfirm(data), confirmLabel: isEdit ? "হালনাগাদ করুন" : "যোগ করুন" },
            React.createElement(MathField, { label: "\u0998\u09BE\u09A4 (\u09E8 \u09B9\u09B2\u09C7 \u09AC\u09B0\u09CD\u0997\u09AE\u09C2\u09B2)", value: data.index, onChange: v => set({ index: v }), placeholder: "2" }),
            React.createElement(MathField, { label: "\u09B0\u09BE\u09B6\u09BF", value: data.expr, onChange: v => set({ expr: v }), placeholder: "\u09AF\u09C7\u09AE\u09A8: x+1" }),
            React.createElement("div", { className: "flex justify-center pt-2 text-xl" }, renderMathToken(Object.assign({ t: "sqrt" }, data)))));
    }
    if (modal.type === "pow") {
        return (React.createElement(MathModal, { title: "\u09AA\u09BE\u0993\u09AF\u09BC\u09BE\u09B0 / \u0987\u09A8\u09A1\u09C7\u0995\u09CD\u09B8", onClose: onCancel, onConfirm: () => onConfirm(data), confirmLabel: isEdit ? "হালনাগাদ করুন" : "যোগ করুন" },
            React.createElement("div", { className: "flex justify-center text-2xl font-bold text-teal-600 py-2", style: MATH_FONT }, data.base || "x"),
            React.createElement(MathField, { label: "Base", value: data.base, onChange: v => set({ base: v }), placeholder: "x" }),
            React.createElement("div", { className: "grid grid-cols-2 gap-2" },
                React.createElement(MathField, { label: "Superscript (\u0998\u09BE\u09A4)", value: data.sup, onChange: v => set({ sup: v }), placeholder: "2" }),
                React.createElement(MathField, { label: "Subscript (\u09A8\u09BF\u09AE\u09CD\u09A8\u09B2\u09BF\u09AA\u09BF)", value: data.sub, onChange: v => set({ sub: v }), placeholder: "" })),
            React.createElement("div", { className: "flex justify-center pt-2 text-xl" }, renderMathToken(Object.assign({ t: "pow" }, data)))));
    }
    if (modal.type === "sum") {
        return (React.createElement(MathModal, { title: "\u09B8\u09AE\u09B7\u09CD\u099F\u09BF (Summation)", onClose: onCancel, onConfirm: () => onConfirm(data), confirmLabel: isEdit ? "হালনাগাদ করুন" : "যোগ করুন" },
            React.createElement("div", { className: "grid grid-cols-2 gap-2" },
                React.createElement(MathField, { label: "\u099A\u09B2\u0995", value: data.var, onChange: v => set({ var: v }), placeholder: "i" }),
                React.createElement(MathField, { label: "\u09B6\u09C1\u09B0\u09C1", value: data.start, onChange: v => set({ start: v }), placeholder: "1" }),
                React.createElement(MathField, { label: "\u09B6\u09C7\u09B7", value: data.end, onChange: v => set({ end: v }), placeholder: "n" }),
                React.createElement(MathField, { label: "\u09AA\u09CD\u09B0\u0995\u09BE\u09B6", value: data.expr, onChange: v => set({ expr: v }), placeholder: "f(i)" })),
            React.createElement("div", { className: "flex justify-center pt-2 text-2xl" }, renderMathToken(Object.assign({ t: "sum" }, data)))));
    }
    if (modal.type === "int") {
        return (React.createElement(MathModal, { title: "\u0987\u09A8\u09CD\u099F\u09BF\u0997\u09CD\u09B0\u09BE\u09B2", onClose: onCancel, onConfirm: () => onConfirm(data), confirmLabel: isEdit ? "হালনাগাদ করুন" : "যোগ করুন" },
            React.createElement("div", { className: "flex gap-2" },
                React.createElement("button", { onClick: () => set({ kind: "indef" }), className: `flex-1 py-2 rounded-lg border text-sm font-semibold ${data.kind !== "def" ? "bg-teal-50 border-teal-400 text-teal-700" : "border-gray-200 text-gray-500"}` }, "\u0985\u09A8\u09BF\u09B0\u09CD\u09A6\u09BF\u09B7\u09CD\u099F \u222B"),
                React.createElement("button", { onClick: () => set({ kind: "def" }), className: `flex-1 py-2 rounded-lg border text-sm font-semibold ${data.kind === "def" ? "bg-teal-50 border-teal-400 text-teal-700" : "border-gray-200 text-gray-500"}` }, "\u09A8\u09BF\u09B0\u09CD\u09A6\u09BF\u09B7\u09CD\u099F \u222B\u2090\u1D47")),
            React.createElement(MathField, { label: "\u09AB\u09BE\u0982\u09B6\u09A8", value: data.func, onChange: v => set({ func: v }), placeholder: "f(x)" }),
            React.createElement(MathField, { label: "\u099A\u09B2\u0995", value: data.variable, onChange: v => set({ variable: v }), placeholder: "x" }),
            data.kind === "def" && (React.createElement("div", { className: "grid grid-cols-2 gap-2" },
                React.createElement(MathField, { label: "\u09A8\u09BF\u09AE\u09CD\u09A8\u09B8\u09C0\u09AE\u09BE", value: data.from, onChange: v => set({ from: v }), placeholder: "a" }),
                React.createElement(MathField, { label: "\u0989\u09B0\u09CD\u09A7\u09CD\u09AC\u09B8\u09C0\u09AE\u09BE", value: data.to, onChange: v => set({ to: v }), placeholder: "b" }))),
            React.createElement("div", { className: "flex justify-center pt-2 text-xl" }, renderMathToken(Object.assign({ t: "int" }, data)))));
    }
    if (modal.type === "vmath") {
        return (React.createElement(MathModal, { title: "\u0997\u09BE\u09A3\u09BF\u09A4\u09BF\u0995 \u0985\u09AA\u09BE\u09B0\u09C7\u09B6\u09A8 (+, \u2212, \u00D7, \u00F7)", onClose: onCancel, onConfirm: () => onConfirm(data), confirmLabel: isEdit ? "হালনাগাদ করুন" : "যোগ করুন" },
            React.createElement("div", { className: "flex gap-1.5 justify-center" }, ["+", "−", "×", "÷"].map(op => (React.createElement("button", { key: op, type:"button", onMouseDown:e=>{e.preventDefault();e.stopPropagation();}, onClick: () => { set({ op }); window.setTimeout(()=>{ try{ tmRestoreSelection(); }catch(_){} },0); }, className: `w-10 h-10 rounded-lg border text-lg font-bold transition-colors ${data.op === op ? "bg-teal-600 text-white border-teal-600" : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"}` }, op)))),
            React.createElement(MathField, { label: "\u09AA\u09CD\u09B0\u09A5\u09AE \u09B8\u0982\u0996\u09CD\u09AF\u09BE", value: data.a, onChange: v => set({ a: v }), placeholder: "\u09E9\u09EA\u09EB" }),
            React.createElement(MathField, { label: "\u09A6\u09CD\u09AC\u09BF\u09A4\u09C0\u09AF\u09BC \u09B8\u0982\u0996\u09CD\u09AF\u09BE", value: data.b, onChange: v => set({ b: v }), placeholder: "\u09E8\u09E9\u09E7" }),
            React.createElement(MathField, { label: "\u09A4\u09C3\u09A4\u09C0\u09AF\u09BC \u09B8\u0982\u0996\u09CD\u09AF\u09BE (\u0990\u099A\u09CD\u099B\u09BF\u0995)", value: data.c, onChange: v => set({ c: v }), placeholder: "\u09AA\u09CD\u09B0\u09AF\u09BC\u09CB\u099C\u09A8\u09C7 \u09B2\u09BF\u0996\u09C1\u09A8" }),
            React.createElement(MathField, { label: "\u099A\u09A4\u09C1\u09B0\u09CD\u09A5 \u09B8\u0982\u0996\u09CD\u09AF\u09BE (\u0990\u099A\u09CD\u099B\u09BF\u0995)", value: data.d, onChange: v => set({ d: v }), placeholder: "\u09AA\u09CD\u09B0\u09AF\u09BC\u09CB\u099C\u09A8\u09C7 \u09B2\u09BF\u0996\u09C1\u09A8" }),
            React.createElement("div", { className: "flex justify-center pt-2 text-lg" }, renderMathToken(Object.assign({ t: "vmath" }, data)))));
    }
    if (modal.type === "tri") {
        const setLabel = (key, patch) => set({ labels: Object.assign(Object.assign({}, data.labels), { [key]: Object.assign(Object.assign({}, data.labels[key]), patch) }) });
        const toggleTick = (side) => set({ tickSides: data.tickSides.includes(side) ? data.tickSides.filter(s => s !== side) : [...data.tickSides, side] });
        const LABEL_ROWS = [
            ["top", "উপরে"], ["bl", "বাম পাশে (নিচে)"], ["br", "ডান পাশে (নিচে)"],
            ["left", "বাম বাহু"], ["right", "ডান বাহু"], ["bottom", "নিচের বাহু"], ["center", "মাঝখানে"],
        ];
        return (React.createElement(MathModal, { title: "\u09A4\u09CD\u09B0\u09BF\u09AD\u09C1\u099C \u09B8\u09C7\u099F\u09BF\u0982\u09B8", onClose: onCancel, onConfirm: () => onConfirm(data), confirmLabel: isEdit ? "হালনাগাদ করুন" : "যোগ করুন" },
            React.createElement("div", { className: "flex justify-center py-2 bg-gray-50 rounded-lg" },
                React.createElement(TriangleSVG, { tok: data })),
            React.createElement("div", { className: "grid grid-cols-2 gap-2" },
                React.createElement(MathField, { label: "\u09AA\u09CD\u09B0\u09B8\u09CD\u09A5 (mm)", value: String(data.width), onChange: v => set({ width: Number(v) || 32 }), placeholder: "32" }),
                React.createElement(MathField, { label: "\u0989\u099A\u09CD\u099A\u09A4\u09BE (mm)", value: String(data.height), onChange: v => set({ height: Number(v) || 32 }), placeholder: "32" })),
            React.createElement("div", { className: "text-xs font-semibold text-gray-600 pt-1", style: BN }, "\u09B2\u09C7\u0996\u09BE / \u09B8\u0982\u0996\u09CD\u09AF\u09BE"),
            React.createElement("div", { className: "space-y-1.5" }, LABEL_ROWS.map(([key, label]) => (React.createElement("div", { key: key, className: "flex items-center gap-2" },
                React.createElement("button", { type: "button", onClick: () => setLabel(key, { on: !data.labels[key].on }), className: `shrink-0 px-2 py-1 rounded text-[10px] font-semibold border transition-colors ${data.labels[key].on ? "bg-teal-600 text-white border-teal-600" : "bg-white text-gray-400 border-gray-300"}` }, data.labels[key].on ? "ON" : "OFF"),
                React.createElement("span", { className: "text-xs text-gray-500 w-24 shrink-0", style: BN }, label),
                React.createElement("input", { defaultValue: data.labels[key].text, onChange: e => setLabel(key, { text: e.target.value }), disabled: !data.labels[key].on, className: `flex-1 ${B} text-sm disabled:opacity-40`, style: BN }))))),
            React.createElement("div", { className: "text-xs font-semibold text-gray-600 pt-1", style: BN }, "\u09AE\u09BE\u09B0\u09CD\u0995\u09BF\u0982"),
            React.createElement("div", { className: "flex flex-wrap gap-1.5" },
                ["AB", "BC", "CA"].map(s => (React.createElement("button", { key: s, type: "button", onClick: () => toggleTick(s), className: `px-2 py-1 rounded text-xs border transition-colors ${data.tickSides.includes(s) ? "bg-teal-50 border-teal-400 text-teal-700" : "border-gray-200 text-gray-500"}` },
                    s,
                    " \u099F\u09BF\u0995"))),
                React.createElement("button", { type: "button", onClick: () => set({ heightLine: !data.heightLine }), className: `px-2 py-1 rounded text-xs border transition-colors ${data.heightLine ? "bg-teal-50 border-teal-400 text-teal-700" : "border-gray-200 text-gray-500"}` }, "\u0989\u099A\u09CD\u099A\u09A4\u09BE \u09B0\u09C7\u0996\u09BE"),
                React.createElement("button", { type: "button", onClick: () => set({ rightAngleAt: data.rightAngleAt ? null : "auto" }), className: `px-2 py-1 rounded text-xs border transition-colors ${data.rightAngleAt ? "bg-teal-50 border-teal-400 text-teal-700" : "border-gray-200 text-gray-500"}` }, "\u09B8\u09AE\u0995\u09CB\u09A3 \u099A\u09BF\u09B9\u09CD\u09A8"))));
    }
    return null;
}
// ── Math Symbol popup helpers (isolated; only used by the Math Symbol feature) ──
function tmMathSymGetCaret(el){
    try{
        const sel=window.getSelection&&window.getSelection();
        if(!sel||!sel.rangeCount)return null;
        const range=sel.getRangeAt(0);
        if(!el.contains(range.startContainer))return null;
        const pre=range.cloneRange();
        pre.selectNodeContents(el);
        pre.setEnd(range.startContainer,range.startOffset);
        return pre.toString().length;
    }catch(_){return null;}
}
function tmMathSymSetCaret(el,offset){
    try{
        const sel=window.getSelection&&window.getSelection();
        if(!sel)return;
        let textNode=el.firstChild;
        if(!textNode){textNode=document.createTextNode("");el.appendChild(textNode);}
        const len=textNode.textContent?textNode.textContent.length:0;
        const pos=Math.max(0,Math.min(offset,len));
        const range=document.createRange();
        range.setStart(textNode,pos);
        range.collapse(true);
        sel.removeAllRanges();
        sel.addRange(range);
        el.focus();
    }catch(_){}
}
function MathTextToken({tok,onChange,onCursor,tokId,showPlaceholder=true}){
    const ref=useRef(null);
    useEffect(()=>{
        const el=ref.current;if(!el)return;
        if(document.activeElement===el)return;
        const next=String(tok.v||"");
        if(el.textContent!==next)el.textContent=next;
    },[tok.v]);
    const reportCursor=e=>{
        if(!onCursor)return;
        const off=tmMathSymGetCaret(e.currentTarget);
        if(off!==null)onCursor(tokId,off);
    };
    return React.createElement("span",{
        ref:ref,contentEditable:true,suppressContentEditableWarning:true,
        "data-ph":showPlaceholder?"লিখুন...":"",
        "data-tm-tok-id":tokId,
        onPointerDown:e=>{
            e.stopPropagation();
            const el=e.currentTarget;
            window.__tmLastEditable=el;
            requestAnimationFrame(()=>{
                try{
                    el.focus({preventScroll:true});
                    const sel=window.getSelection&&window.getSelection();
                    if(sel && (!sel.rangeCount || !el.contains(sel.anchorNode))){ tmMathSymSetCaret(el, (el.textContent||"").length); }
                    reportCursor({currentTarget:el});
                    window.dispatchEvent(new Event("tm-editor-focus"));
                }catch(_){}
            });
        },
        onPointerUp:e=>{ window.__tmLastEditable=e.currentTarget; requestAnimationFrame(()=>reportCursor({currentTarget:e.currentTarget})); },
        onFocus:e=>{window.__tmLastEditable=e.currentTarget;window.dispatchEvent(new Event("tm-editor-focus"));requestAnimationFrame(()=>reportCursor({currentTarget:e.currentTarget}));},
        onInput:e=>{window.__tmLastEditable=e.currentTarget;onChange(e.currentTarget.textContent||"");reportCursor(e);},
        onKeyDown:e=>{if(e.key==="Enter"){e.preventDefault();e.currentTarget.blur();}},
        onKeyUp:reportCursor,
        onMouseUp:reportCursor,
        onSelect:reportCursor,
        className:"tm-math-text-token tm-editable-text outline-none text-sm py-1.5 px-1 min-w-[14px] min-h-[28px] inline-block empty:before:content-[attr(data-ph)] empty:before:text-gray-400",
        style:Object.assign({},BN,{cursor:"text"})
    });
}
// ── Math Symbol popup — small, compact, mobile-friendly symbol picker ──────────
const MATH_SYMBOL_BRACKETS=[
    {label:"বাম ছোট",side:"left",size:"sm",open:"(",kind:"round",name:"বাম ছোট Mathematical Bracket"},
    {label:"ডান ছোট",side:"right",size:"sm",close:")",kind:"round",name:"ডান ছোট Mathematical Bracket"},
    {label:"বাম মাঝারি",side:"left",size:"md",open:"(",kind:"round",name:"বাম মাঝারি Mathematical Bracket"},
    {label:"ডান মাঝারি",side:"right",size:"md",close:")",kind:"round",name:"ডান মাঝারি Mathematical Bracket"},
    {label:"বাম বড়",side:"left",size:"lg",open:"(",kind:"round",name:"বাম বড় Mathematical Bracket"},
    {label:"ডান বড়",side:"right",size:"lg",close:")",kind:"round",name:"ডান বড় Mathematical Bracket"},
    {label:"বাম স্কয়ার",side:"left",size:"md",open:"[",kind:"square",name:"বাম মিডিয়াম স্কয়ার ব্র্যাকেট"},
    {label:"ডান স্কয়ার",side:"right",size:"md",close:"]",kind:"square",name:"ডান মিডিয়াম স্কয়ার ব্র্যাকেট"},
    {label:"বাম বড় স্কয়ার",side:"left",size:"lg",open:"[",kind:"square",name:"বাম লার্জ স্কয়ার ব্র্যাকেট"},
    {label:"ডান বড় স্কয়ার",side:"right",size:"lg",close:"]",kind:"square",name:"ডান লার্জ স্কয়ার ব্র্যাকেট"},
    {label:"বাম কার্লি",side:"left",size:"md",open:"{",kind:"curly",name:"বাম মিডিয়াম কার্লি ব্র্যাকেট"},
    {label:"ডান কার্লি",side:"right",size:"md",close:"}",kind:"curly",name:"ডান মিডিয়াম কার্লি ব্র্যাকেট"},
    {label:"বাম বড় কার্লি",side:"left",size:"lg",open:"{",kind:"curly",name:"বাম লার্জ কার্লি ব্র্যাকেট"},
    {label:"ডান বড় কার্লি",side:"right",size:"lg",close:"}",kind:"curly",name:"ডান লার্জ কার্লি ব্র্যাকেট"},
    {label:"বাম অ্যাঙ্গেল",side:"left",size:"md",open:"⟨",kind:"angle",name:"বাম মিডিয়াম অ্যাঙ্গেল ব্র্যাকেট"},
    {label:"ডান অ্যাঙ্গেল",side:"right",size:"md",close:"⟩",kind:"angle",name:"ডান মিডিয়াম অ্যাঙ্গেল ব্র্যাকেট"},
    {label:"বাম বড় অ্যাঙ্গেল",side:"left",size:"lg",open:"⟨",kind:"angle",name:"বাম লার্জ অ্যাঙ্গেল ব্র্যাকেট"},
    {label:"ডান বড় অ্যাঙ্গেল",side:"right",size:"lg",close:"⟩",kind:"angle",name:"ডান লার্জ অ্যাঙ্গেল ব্র্যাকেট"},
    {label:"বাম মডুলাস",side:"left",size:"md",open:"|",kind:"modulus",name:"বাম মিডিয়াম অ্যাবসোলুট ভ্যালু"},
    {label:"ডান মডুলাস",side:"right",size:"md",close:"|",kind:"modulus",name:"ডান মিডিয়াম অ্যাবসোলুট ভ্যালু"},
    {label:"বাম বড় মডুলাস",side:"left",size:"lg",open:"|",kind:"modulus",name:"বাম লার্জ অ্যাবসোলুট ভ্যালু"},
    {label:"ডান বড় মডুলাস",side:"right",size:"lg",close:"|",kind:"modulus",name:"ডান লার্জ অ্যাবসোলুট ভ্যালু"},
];
const MATH_SYMBOL_CHARS=["+","−","×","÷","=","≠","<",">","≤","≥","±","∞","√","π","∑","∫","→","↔","≈","∆","°"];
function MathSymbolPopup({onClose,onInsertPair,onInsertBracket,onInsertChar}){
    return React.createElement("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-3",onClick:onClose},
        React.createElement("div",{className:"bg-white rounded-xl shadow-xl w-full max-w-[300px] max-h-[70vh] flex flex-col overflow-hidden",onClick:e=>e.stopPropagation()},
            React.createElement("div",{className:"flex items-center justify-between px-3 py-2.5 border-b border-gray-100 shrink-0"},
                React.createElement("span",{className:"font-bold text-gray-800 text-sm",style:BN},"Math Symbol"),
                React.createElement("button",{type:"button",onClick:onClose,className:"text-gray-400 hover:text-gray-600"},
                    React.createElement(X,{className:"h-4 w-4"}))),
            React.createElement("div",{className:"p-3 space-y-3 overflow-y-auto"},
                React.createElement("div",null,
                    React.createElement("div",{className:"text-[11px] font-semibold text-gray-500 mb-1.5",style:BN},"ব্র্যাকেট"),
                    React.createElement("div",{className:"grid grid-cols-5 gap-1.5"},
                        MATH_SYMBOL_BRACKETS.map((b,idx)=>React.createElement("button",{
                            key:idx,type:"button",title:b.name,
                            onClick:()=>onInsertBracket(b.side,b.size,b.open||b.close,b.kind),
                            className:`h-9 rounded-lg border border-gray-200 bg-white hover:bg-teal-50 hover:border-teal-300 text-teal-700 font-semibold transition-colors ${b.size==="lg"?"text-lg":"text-sm"}`,
                            style:MATH_FONT
                        },b.side ? (b.open || b.close) : `${b.open}${b.close}`)))),
                React.createElement("div",null,
                    React.createElement("div",{className:"text-[11px] font-semibold text-gray-500 mb-1.5",style:BN},"গাণিতিক চিহ্ন"),
                    React.createElement("div",{className:"grid grid-cols-6 gap-1.5"},
                        MATH_SYMBOL_CHARS.map((ch,idx)=>React.createElement("button",{
                            key:idx,type:"button",
                            onClick:()=>onInsertChar(ch),
                            className:"h-9 rounded-lg border border-gray-200 bg-white hover:bg-teal-50 hover:border-teal-300 text-teal-700 font-semibold text-base transition-colors",
                            style:MATH_FONT
                        },ch))))),
            React.createElement("div",{className:"px-3 pb-3 pt-1 shrink-0"},
                React.createElement("button",{type:"button",onClick:onClose,className:"w-full py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition-colors",style:BN},"বন্ধ করুন"))));
}
// Inline rich row: mixes plain text segments with math chips — used in the question editor for "math" type.
function MathTokensEditor({ q, onChange }) {
    const tokens = (q.mathTokens && q.mathTokens.length) ? q.mathTokens : [{ id: uid(), t: "text", v: "" }];
    const [modal, setModal] = useState(null);
    const [showTriPicker, setShowTriPicker] = useState(false);
    const [showSymbolPopup, setShowSymbolPopup] = useState(false);
    const cursorRef = useRef({ id: null, offset: 0 });
    const setTokens = (next) => onChange(Object.assign(Object.assign({}, q), { mathTokens: next }));
    const updateText = (id, v) => setTokens(tokens.map(t => (t.id === id ? Object.assign(Object.assign({}, t), { v }) : t)));
    const removeToken = (id) => {
        const next = tokens.filter(t => t.id !== id);
        setTokens(next.length ? next : [{ id: uid(), t: "text", v: "" }]);
    };
    const openAdd = (type) => setModal({ type, editId: null, data: mathDefaultData(type) });
    const openEdit = (tok) => setModal({ type: tok.t, editId: tok.id, data: tok });
    const closeModal = () => setModal(null);
    const confirmModal = (data) => {
        if (modal.editId) {
            setTokens(tokens.map(t => (t.id === modal.editId ? Object.assign({ id: t.id, t: modal.type }, data) : t)));
        }
        else {
            setTokens([...tokens, Object.assign({ id: uid(), t: modal.type }, data), { id: uid(), t: "text", v: "" }]);
        }
        closeModal();
    };
    const pickTriangle = (shape) => {
        setShowTriPicker(false);
        setModal({ type: "tri", editId: null, data: triDefaultData(shape) });
    };
    // ── Math Symbol: cursor-aware insertion, isolated from the existing math token system ──
    const saveCursor = (id, offset) => { cursorRef.current = { id, offset }; };
    const focusTokenLater = (id, offset) => {
        window.setTimeout(() => {
            const el = document.querySelector('[data-tm-tok-id="' + id + '"]');
            if (el) tmMathSymSetCaret(el, offset);
        }, 0);
    };
    const insertAtCursor = (insertText, caretOffsetInInsert) => {
        const cur = cursorRef.current;
        let target = cur.id ? tokens.find(t => t.id === cur.id && t.t === "text") : null;
        if (!target) {
            for (let i = tokens.length - 1; i >= 0; i--) { if (tokens[i].t === "text") { target = tokens[i]; break; } }
        }
        if (!target) {
            const nt = { id: uid(), t: "text", v: insertText };
            setTokens([...tokens, nt]);
            cursorRef.current = { id: nt.id, offset: caretOffsetInInsert };
            focusTokenLater(nt.id, caretOffsetInInsert);
            return;
        }
        const raw = target.v || "";
        const rawOffset = (cur.id === target.id) ? Math.max(0, Math.min(cur.offset, raw.length)) : raw.length;
        const nextV = raw.slice(0, rawOffset) + insertText + raw.slice(rawOffset);
        updateText(target.id, nextV);
        const newOffset = rawOffset + caretOffsetInInsert;
        cursorRef.current = { id: target.id, offset: newOffset };
        focusTokenLater(target.id, newOffset);
    };
    const insertSymbolPair = (open, close, size) => { const value = size === "lg" ? "\u2063" + open + close + "\u2064" : open + close; insertAtCursor(value, size === "lg" ? open.length + 1 : open.length); };
    const insertSymbolBracket = (side, size, ch) => { const value = size === "lg" ? "\u2063" + ch + "\u2064" : size === "md" ? "\u2062" + ch + "\u2065" : ch; insertAtCursor(value, size === "sm" ? 1 : 2); };
    const insertSymbolChar = (ch) => insertAtCursor(ch, ch.length);
    const focusTitleAtEnd = e => {
        if (e.target.closest && e.target.closest("button")) return;
        const first = tokens.find(t => t.t === "text");
        if (!first) return;
        window.setTimeout(() => {
            const el = document.querySelector('[data-tm-tok-id="' + first.id + '"]');
            if (!el) return;
            let node = el.firstChild;
            if (!node) { node = document.createTextNode(""); el.appendChild(node); }
            const sel = window.getSelection();
            const range = document.createRange();
            range.setStart(node, node.textContent.length);
            range.collapse(true);
            sel.removeAllRanges(); sel.addRange(range);
            el.focus({ preventScroll: true });
            window.__tmLastEditable = el;
            window.__tmSavedRange = range.cloneRange();
            window.dispatchEvent(new Event("tm-editor-focus"));
        }, 0);
    };
    return (React.createElement("div", { className: "mt-2 space-y-2" },
        React.createElement("div", { className: "flex flex-wrap items-center gap-1.5" },
            MATH_TOOLBAR_ITEMS.map(item => (React.createElement("button", { key: item.type, type: "button", title: item.title, onClick: () => item.type === "tri" ? setShowTriPicker(true) : openAdd(item.type), className: "min-w-[36px] px-2 py-1.5 rounded-lg border border-gray-200 bg-white hover:bg-teal-50 hover:border-teal-300 text-teal-700 font-semibold text-sm transition-colors", style: MATH_FONT }, item.label))),
            React.createElement("button", { type: "button", title: "Math Symbol", onClick: () => setShowSymbolPopup(true), className: "px-2 py-1.5 rounded-lg border border-gray-200 bg-white hover:bg-teal-50 hover:border-teal-300 text-teal-700 font-semibold text-xs whitespace-nowrap transition-colors", style: BN }, "Math Symbol")),
        React.createElement("div", { className: "tm-math-token-editor-surface flex flex-nowrap items-center gap-1 p-2.5 rounded-lg border border-gray-200 bg-white min-h-[44px]", onPointerDown: focusTitleAtEnd, style: Object.assign(Object.assign({}, BN), { whiteSpace: "nowrap", wordSpacing: "normal", letterSpacing: "normal", overflowX: "auto", overflowY: "hidden", cursor: "text", WebkitUserSelect: "text", userSelect: "text", touchAction: "manipulation" }) }, tokens.map(tok => tok.t === "text" ? (React.createElement(MathTextToken, { key: tok.id, tok: tok, tokId: tok.id, showPlaceholder:false, onChange: v => updateText(tok.id, v), onCursor: saveCursor })) : (React.createElement("span", { key: tok.id, className: "group relative inline-flex items-center cursor-pointer rounded px-1.5 py-1 bg-teal-50 border border-teal-200 hover:bg-teal-100 transition-colors", onClick: () => openEdit(tok) },
            renderMathToken(tok),
            React.createElement("button", { type: "button", onClick: e => { e.stopPropagation(); removeToken(tok.id); }, className: "ml-1 opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 transition-opacity" },
                React.createElement(X, { className: "h-3 w-3" })))))),
        modal && React.createElement(MathEditorModal, { modal: modal, onCancel: closeModal, onConfirm: confirmModal }),
        showTriPicker && React.createElement(TrianglePickerModal, { onClose: () => setShowTriPicker(false), onPick: pickTriangle }),
        showSymbolPopup && React.createElement(MathSymbolPopup, { onClose: () => setShowSymbolPopup(false), onInsertPair: insertSymbolPair, onInsertBracket: insertSymbolBracket, onInsertChar: insertSymbolChar })));
}
// ─── Primary math workshop renderer ────────────────────────────────────────────
function RenderMathWorkshop({ q, i }) {
    const subs = Array.isArray(q.workshopSubs) ? q.workshopSubs : [];
    const style = q.workshopNumStyle || "bn-num";
    const label = (si) => {
        if (style === "bn-alpha") return `${BN_LETTERS[si] || String(si + 1)})`;
        if (style === "en-alpha") return `${String.fromCharCode(65 + si)})`;
        if (style === "en-num") return `${si + 1})`;
        return `${toBn(si + 1)})`;
    };
    const renderLine = (text) => String(text || "")
        .split(/(\[\[BLANK\]\]|\[□\]|\[\s*\])/g)
        .map((part, idx) => {
            const isBlank = /^\[\[BLANK\]\]$|^\[□\]$|^\[\s*\]$/.test(part);
            return isBlank
                ? React.createElement("span", {
                    key: idx,
                    "aria-label": "ফাঁকা ঘর",
                    style: {
                        display: "inline-block",
                        width: "1.05em",
                        height: "1.05em",
                        minWidth: "1.05em",
                        border: "1.4px solid #222",
                        borderRadius: "0.06em",
                        verticalAlign: "-0.10em",
                        margin: "0 0.16em",
                        boxSizing: "border-box",
                        lineHeight: 1,
                        flex: "0 0 auto"
                    }
                })
                : React.createElement("span", {
                    key: idx,
                    style: {
                        whiteSpace: "pre-wrap",
                        verticalAlign: "baseline"
                    }
                }, part);
        });
    // Same table-based column alignment as RenderSub — guarantees every row's
    // text starts at the same X position regardless of that row's own label
    // width (ক vs ঞ, ১ vs ১০, etc.).
    const workshopRows = subs.map((sp, si) => {
        const cellNum = React.createElement("div", { key: "n", style: { display: "table-cell", verticalAlign: "top", whiteSpace: "nowrap", paddingRight: "2.5mm", paddingBottom: "1.5mm" } },
            React.createElement("span", { className: "tm-sub-number-label" }, label(si)));
        const cellText = React.createElement("div", { key: "t", style: { display: "table-cell", verticalAlign: "top", paddingBottom: "1.5mm" } },
            React.createElement("span", { className:"tm-question-preview-text", style: { display: "inline-flex", alignItems: "baseline", flexWrap: "wrap" } }, renderLine(sp.text)));
        return React.createElement("div", { key: sp.id, style: { display: "table-row", fontSize: "13pt" } }, cellNum, cellText);
    });
    return React.createElement("li", { style: { marginBottom: "2mm", lineHeight: 1.6, breakInside: "avoid" } },
        React.createElement("div", { style: { display: "flex", gap: "3mm", alignItems: "flex-start" } },
            React.createElement("span", { className: "tm-question-number", style: NUM }, questionNumber(q, i)),
            React.createElement("div", { style: { flex: 1 } },
                React.createElement("div", { className:"tm-question-preview-text", style: { marginBottom: "2mm" } }, q.text || "নিচের ফাঁকা ঘরগুলো পূরণ করো:"),
                React.createElement("div", { style: { display: "table", borderCollapse: "collapse" } }, workshopRows))),
        marksSpan(q.marks));
}
// ─── Math question renderer (paper preview) ────────────────────────────────────
function RenderMath({ q, i }) {
    const tokens = (q.mathTokens && q.mathTokens.length) ? q.mathTokens : [];
    const mathSubs = Array.isArray(q.mathSubs) ? q.mathSubs : [];
    const subStyle = q.mathSubStyle || "bn-alpha";
    const subLabel = si => subStyle === "en-alpha" ? `${String.fromCharCode(65+si)})` : subStyle === "en-num" ? `${si+1})` : subStyle === "bn-num" ? `${BN_NUMS[si] || si+1})` : `${BN_LETTERS[si] || si+1})`;
    const { onUpdateQ } = useContext(PreviewEditContext);
    const mainFlow = React.createElement("div", { className: "tm-question-font-only", style: { flex: 1, minWidth: 0, display: "flex", flexWrap: "wrap", alignItems: "center", columnGap: "0.8mm", rowGap: 0, lineHeight: 1.8, wordSpacing: "normal", letterSpacing: "normal" } },
        React.createElement("span", { className: "tm-question-number", style: Object.assign(Object.assign({}, NUM), { marginRight: "3mm" }) }, questionNumber(q, i)),
        tokens.map(tok => tok.t === "text" ? (tok.v ? React.createElement("span", { key: tok.id }, renderMathText(tok.v)) : null) : React.createElement("span", { key: tok.id, style: { display: "inline-block", verticalAlign: "middle" } }, renderMathToken(tok))));
    const mathCols = subLayoutCols(q.subLayout);
    const subFlowContainerStyle = mathCols > 1
        ? { marginTop: "1.5mm", marginLeft: SUB_NUM_INDENT, display: "grid", gridTemplateColumns: `repeat(${mathCols}, 1fr)`, columnGap: "4mm", rowGap: "0.2mm" }
        : { marginTop: "1.5mm", marginLeft: SUB_NUM_INDENT, display: "flex", flexDirection: "column", gap: "0.8mm" };
    const subFlow = mathSubs.length > 0 ? React.createElement("div", { style: subFlowContainerStyle }, mathSubs.map((sub, si) => React.createElement("div", { key: sub.id, style: { display: "flex", alignItems: "center", gap: SUB_NUM_GAP, lineHeight: 1.5 } },
            // NOTE: the old "minWidth: 6mm" here had no effect in standard
            // browsers (min-width does not apply to a plain inline <span>) but
            // was removed because it is exactly the kind of per-category
            // ad-hoc sizing this fix eliminates — spacing now comes solely
            // from the shared SUB_NUM_GAP flex gap above, same as every
            // other category.
            React.createElement("span", { className: "tm-sub-number-label", style: { whiteSpace: "nowrap" } }, subLabel(si)),
        React.createElement(EditableText, { defaultValue: sub.text || "", style: { flex: 1 }, multiline: true, onChange: text => onUpdateQ(Object.assign(Object.assign({}, q), { mathSubs: mathSubs.map((x, idx) => idx === si ? Object.assign(Object.assign({}, x), { text }) : x) })) }),
        sub.marks && React.createElement("span", { style: { whiteSpace: "nowrap", fontSize: "10pt" } }, tmWrapMarks(sub.marks))))) : null;
    return React.createElement("li", { style: Object.assign(Object.assign({}, ROW), { alignItems: "flex-start" }) },
        React.createElement("div", { style: { flex: 1, minWidth: 0 } }, mainFlow, subFlow),
        marksSpan(q.marks));
}
function RenderFillBank({ q, i }) {
    const words = q.fillWords || [];
    const subs = q.fillSubs || [];
    const numLabel = (si) => {
        var _b, _c, _d;
        const s = (_b = q.fillNumStyle) !== null && _b !== void 0 ? _b : "bn-alpha";
        if (s === "en-alpha")
            return `${String.fromCharCode(65 + si)})`;
        if (s === "en-num")
            return `${si + 1})`;
        if (s === "bn-num")
            return `${(_c = BN_NUMS[si]) !== null && _c !== void 0 ? _c : String(si + 1)})`;
        return `${(_d = BN_LETTERS[si]) !== null && _d !== void 0 ? _d : String(si + 1)})`;
    };
    return (React.createElement("li", { style: { marginBottom: "1.5mm" } },
        React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "4mm" } },
            React.createElement("div", { style: { display: "flex", gap: "2mm", flex: 1, alignItems: "baseline" } },
                React.createElement("span", { className: "tm-question-number", style: NUM },
                    questionNumber(q, i)),
                React.createElement("span", { className:"tm-question-preview-text", style: { flex: 1 } }, q.text || "খালিঘরে সঠিক শব্দ লেখ:")),
            marksSpan(q.marks)),
        words.length > 0 && (React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: "2mm", margin: "2mm 0 0 10mm" } }, words.map(w => (React.createElement("div", { key: w.id, className:"tm-question-preview-text", style: { border: "1px solid #333", borderRadius: "1mm", padding: "1.5mm 3mm", textAlign: "center", minWidth: "16mm" } },
            w.img && React.createElement("img", { src: w.img, style: { height: "9mm", display: "block", margin: "0 auto 1mm auto" } }),
            w.word && React.createElement("span", null, w.word)))))),
        subs.length > 0 && (React.createElement("ol", { style: { margin: `2mm 0 0 ${SUB_NUM_INDENT}`, padding: 0, listStyle: "none" } }, subs.map((sp, si) => (React.createElement("li", { key: sp.id, className:"tm-question-preview-text", style: { display: "flex", alignItems: "baseline", gap: SUB_NUM_GAP, marginBottom: "0.8mm" } },
            // Previously a literal " " text-node sat between the label and the
            // text — its rendered width depended on the ambient font's space
            // character instead of a fixed gap, which is why this category's
            // spacing looked different from the others. Now uses the same
            // shared flex-gap mechanism as every other category.
            React.createElement("span", { className: "tm-sub-number-label", style: { whiteSpace: "nowrap" } }, numLabel(si)),
            React.createElement("span", null, sp.text))))))));
}
function RenderWordMeaning({ q, i }) {
    const words = (q.wordsRaw || "").split(",").map(w => w.trim()).filter(Boolean);
    return (React.createElement("li", { style: Object.assign(Object.assign({}, ROW), { alignItems: "flex-start" }) },
        React.createElement("div", { style: { display: "flex", gap: "3mm", flex: 1, alignItems: "baseline" } },
            React.createElement("span", { className: "tm-question-number", style: NUM },
                questionNumber(q, i)),
            React.createElement("div", { style: { flex: 1 } },
                React.createElement("div", {className:"tm-question-preview-text"}, q.text || "শব্দার্থ লেখো: (যে কোনো ৫ টি)"),
                words.length > 0 && (React.createElement("div", { className:"tm-question-preview-text", style: { marginTop: "1.5mm" } }, q.answerLines
                    ? words.map((w, idx) => (React.createElement("span", { key: idx },
                        w,
                        " \u2014 __________",
                        idx < words.length - 1 ? ", " : "")))
                    : words.join(", "))))),
        marksSpan(q.marks)));
}
// ─── Image Question renderer ───────────────────────────────────────────────────
const IQ_SIZE = {
    small: "27mm",
    medium: "38mm",
    large: "52mm",
};
function RenderImageQ({ q, i }) {
    var _b, _c;
    const { onUpdateQ } = useContext(PreviewEditContext);
    const imgs = (_b = q.images) !== null && _b !== void 0 ? _b : [];
    const sz = IQ_SIZE[(_c = q.imgSize) !== null && _c !== void 0 ? _c : "medium"];
    return (React.createElement("li", { style: { marginBottom: "1.5mm", lineHeight: 1.4 } },
        React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "4mm", marginBottom: "0.8mm" } },
            React.createElement("div", { style: { display: "flex", gap: "3mm", flex: 1, alignItems: "baseline" } },
                React.createElement("span", { className: "tm-question-number", style: NUM },
                    questionNumber(q, i)),
                React.createElement(EditableText, { defaultValue: q.text || "", placeholder: "\u099B\u09AC\u09BF \u09A6\u09C7\u0996\u09C7 \u09A8\u09BE\u09AE\u0997\u09C1\u09B2\u09CB \u09B2\u09BF\u0996\u09CB:", style: { flex: 1 }, onChange: text => onUpdateQ(Object.assign(Object.assign({}, q), { text })) })),
            marksSpan(q.marks)),
        React.createElement("div", { style: { marginLeft: "8mm" } }, imgs.length === 0 ? (React.createElement("div", { style: { color: "#bbb", fontSize: "10pt", fontStyle: "italic" } }, "[\u099B\u09AC\u09BF \u0986\u09AA\u09B2\u09CB\u09A1 \u0995\u09B0\u09C1\u09A8]")) : (React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: "5mm", alignItems: "flex-start" } }, imgs.map((src, idx) => (React.createElement("div", { key: idx, style: { display: "inline-flex", flexDirection: "column", alignItems: "center" } },
            React.createElement("div", { style: {
                    width: sz, height: sz,
                    border: "1.5px solid #111",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    overflow: "hidden", flexShrink: 0,
                } },
                React.createElement("img", { src: src, style: { width: "100%", height: "100%", objectFit: "contain", display: "block" } })),
            React.createElement("div", { style: { height: "6mm" } }),
            React.createElement("div", { style: { width: sz, borderBottom: "1.5px solid #333" } }),
            React.createElement("div", { style: { height: "1.5mm" } })))))))));
}
// ─── Question Header renderer (auto-numbered) ──────────────────────────────────
function RenderQHeader({ q }) {
    var _b;
    const rankMap = useContext(QheaderRankContext);
    const { onUpdateQ } = useContext(PreviewEditContext);
    const rank = (_b = rankMap.get(q.id)) !== null && _b !== void 0 ? _b : 1;
    return (React.createElement("li", { style: { marginBottom: "1mm", lineHeight: 1.5, breakInside: "avoid" } },
        React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "4mm" } },
            React.createElement("div", { style: { flex: 1 } },
                React.createElement("span", { style: { fontWeight: 700 } }, questionNumber(q, rank - 1)),
                " ",
                React.createElement(EditableText, { defaultValue: q.text || "", placeholder: "(\u09B6\u09BF\u09B0\u09CB\u09A8\u09BE\u09AE \u09B2\u09BF\u0996\u09C1\u09A8)", onChange: text => onUpdateQ(Object.assign(Object.assign({}, q), { text })) })),
            marksSpan(q.marks))));
}
// ─── Section divider renderer ──────────────────────────────────────────────────
function RenderSection({ q }) {
    const { onUpdateQ } = useContext(PreviewEditContext);
    return (React.createElement("li", { style: { marginBottom: "1mm", marginTop: "1mm", breakInside: "avoid" } },
        React.createElement("div", { style: { textAlign: "center", fontWeight: 700, fontSize: "12pt", lineHeight: 1.6 } },
            React.createElement(EditableText, { defaultValue: q.text || "", placeholder: "\u09AC\u09BF\u09AD\u09BE\u0997", onChange: text => onUpdateQ(Object.assign(Object.assign({}, q), { text })) }))));
}
// ─── Sub-question renderer ─────────────────────────────────────────────────────
function RenderSubQ({ q }) {
    const { onUpdateQ } = useContext(PreviewEditContext);
    return (React.createElement("li", { style: { marginBottom: "0.5mm", lineHeight: 1.5 } },
        React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "4mm", marginLeft: SUB_NUM_INDENT } },
            React.createElement("div", { style: { display: "flex", gap: SUB_NUM_GAP, flex: 1 } },
                React.createElement("span", { className: "tm-sub-number-label", style: { whiteSpace: "nowrap" } }, q.subqPrefix || "ক)"),
                React.createElement(EditableText, { defaultValue: q.text || "", placeholder: "(\u0989\u09AA-\u09AA\u09CD\u09B0\u09B6\u09CD\u09A8 \u09B2\u09BF\u0996\u09C1\u09A8)", style: { flex: 1 }, multiline: true, onChange: text => onUpdateQ(Object.assign(Object.assign({}, q), { text })) })),
            marksSpan(q.marks))));
}
// ─── MCQ shared helpers ────────────────────────────────────────────────────────
// Circled-number Unicode chars ①②③④⑤⑥⑦⑧ (U+2460…)
const ENCLOSED_CHARS = ["①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧"];
// Lowercase roman numerals for the i. ii. iii. ... numbering option (up to 20 —
// far beyond the 8-option cap already enforced elsewhere in the app).
const ROMAN_LOWER = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii", "xiii", "xiv", "xv", "xvi", "xvii", "xviii", "xix", "xx"];
function mcqOptLabel(style, idx) {
    var _b, _c, _d;
    const s = style !== null && style !== void 0 ? style : "bn-alpha";
    if (s === "roman")
        return `${(_b = ROMAN_LOWER[idx]) !== null && _b !== void 0 ? _b : String(idx + 1)}.`;
    if (s === "enclosed")
        return (_b = ENCLOSED_CHARS[idx]) !== null && _b !== void 0 ? _b : `(${idx + 1})`;
    if (s === "en-alpha")
        return `${String.fromCharCode(65 + idx)})`;
    if (s === "bn-num")
        return `${(_c = BN_NUMS[idx]) !== null && _c !== void 0 ? _c : String(idx + 1)})`;
    if (s === "en-num")
        return `${idx + 1})`;
    return `${(_d = BN_LETTERS[idx]) !== null && _d !== void 0 ? _d : String(idx + 1)})`; // bn-alpha default
}
function mcqLabelFontStyle(style) {
    return style === "roman" ? "italic" : "normal";
}
function mcqCorrectIndices(q) {
    var _b;
    if (q.mcqMultiAnswer) {
        return ((_b = q.mcqAnswers) === null || _b === void 0 ? void 0 : _b.length) ? q.mcqAnswers : (q.mcqAnswer != null ? [q.mcqAnswer] : []);
    }
    return q.mcqAnswer != null ? [q.mcqAnswer] : [0];
}
// ─── MCQ A4 preview renderer ───────────────────────────────────────────────────
function RenderMCQ({ q, i }) {
    var _b, _c, _d, _e, _f, _g;
    const { onUpdateQ } = useContext(PreviewEditContext);
    const tableMode = !!q.questionTableEnabled && !!q.questionTable;
    const opts = (_b = q.mcqOptions) !== null && _b !== void 0 ? _b : [];
    const layout = (_c = q.mcqLayout) !== null && _c !== void 0 ? _c : "2col";
    const cols = layout === "1col" ? 1 : layout === "4col" ? 4 : 2;
    const numStyle = (_d = q.mcqNumStyle) !== null && _d !== void 0 ? _d : "bn";
    const circleStyle = !!q.mcqCircleStyle;
    const circleBold = !!q.mcqCircleBold;
    const starsEnabled = !!q.mcqStarsEnabled;
    const starCount = Math.max(1, Math.min(3, Number(q.mcqStarCount) || 1));
    const starColor = q.mcqStarColor || "#16835b";
    const correctAnswerEnabled = !!q.mcqCorrectAnswerEnabled;
    const correctIndices = mcqCorrectIndices(q);
    const qNum = q.questionNumStyle ? questionNumber(q, i) : (numStyle === "en" ? `${i + 1}.` : `${toBn(i + 1)}.`);
    const gridStyle = {
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gap: "1mm 5mm",
        marginTop: "1.5mm",
        marginLeft: SUB_NUM_INDENT,
    };
    const optionTextStyle = {
        fontSize: "8pt", color: "#444", whiteSpace: "nowrap", lineHeight: 1.6,
    };
    const stimulusEnabled = !!q.mcqStimulusEnabled; // first block's own stimulus
    const secondEnabled = !!q.mcqSecondEnabled;
    const secondOpts = (_e = q.mcqSecondOptions) !== null && _e !== void 0 ? _e : [];
    const secondLayout = (_f = q.mcqSecondLayout) !== null && _f !== void 0 ? _f : "2col"; // independent from the first block's layout
    const secondCols = secondLayout === "1col" ? 1 : secondLayout === "4col" ? 4 : 2;
    const secondGridStyle = Object.assign(Object.assign({}, gridStyle), { gridTemplateColumns: `repeat(${secondCols}, 1fr)` });
    const secondStimulusEnabled = !!q.mcqSecondStimulusEnabled; // second block's own stimulus
    const secondCircleStyle = !!q.mcqSecondCircleStyle;
    const secondCircleBold = !!q.mcqSecondCircleBold;
    return (React.createElement("li", { style: { marginBottom: "2.5mm", lineHeight: 1.4, position: "relative" } },
        React.createElement("div", { className: "mcq-header", style: { marginBottom: tableMode ? "0.5mm" : "1.5mm" } },
            React.createElement("div", { className: "mcq-header-main" },
                React.createElement("span", { className: "tm-question-number", style: Object.assign(Object.assign({}, NUM), { flex: "0 0 auto", alignSelf: "baseline" }) }, qNum),
                !tableMode && React.createElement(EditableText, { defaultValue: q.text || "", placeholder: "(\u09AA\u09CD\u09B0\u09B6\u09CD\u09B0 \u09B2\u09BF\u0996\u09C1\u09A8)", style: { flex: 1, minWidth: 0 }, onChange: text => onUpdateQ(Object.assign(Object.assign({}, q), { text })) })),
            (starsEnabled || correctAnswerEnabled) && React.createElement("div", { className: "mcq-star-answer-rail" },
                starsEnabled && React.createElement(McqStarBadge, { count: starCount, color: starColor }),
                correctAnswerEnabled && correctIndices.map((ai, ri) => React.createElement(McqCorrectIndicator, { key: `header-correct-${ai}`, style: q.mcqOptStyle, idx: ai, position: { position: "static" } }))),
            marksSpan(q.marks)),
        tableMode && React.createElement(RenderQuestionTable, { table:q.questionTable, onUpdate:cells=>onUpdateQ(Object.assign(Object.assign({},q),{questionTable:Object.assign(Object.assign({},q.questionTable),{cells})})) }),
        React.createElement("div", { style: Object.assign(Object.assign({}, gridStyle), { position: "relative" }) }, opts.map((opt, oi) => {
            var _b;
            const isEnclosed = ((_b = q.mcqOptStyle) !== null && _b !== void 0 ? _b : "bn-alpha") === "enclosed";
            return (React.createElement("div", { key: opt.id, style: { display: "flex", gap: SUB_NUM_GAP, alignItems: "center" } },
                // The old "minWidth: 9mm" reserved a fixed-width box for the
                // label regardless of its actual (much narrower) glyph width,
                // which is what made MCQ's number-to-text spacing look several
                // spaces wider than every other category. Removed — spacing
                // now comes solely from the shared SUB_NUM_GAP flex gap above.
                circleStyle ? React.createElement(McqCircleBadge, { style: q.mcqOptStyle, idx: oi, bold: circleBold }) : React.createElement("span", { className: "tm-sub-number-label", style: { whiteSpace: "nowrap", fontSize: isEnclosed ? "10pt" : undefined, fontStyle: mcqLabelFontStyle(q.mcqOptStyle) } }, mcqOptLabel(q.mcqOptStyle, oi)),
                React.createElement(EditableText, { defaultValue: opt.text || "", placeholder: `বিকল্প ${oi + 1}`, style: { flex: 1 }, multiline: true, onChange: text => onUpdateQ(Object.assign(Object.assign({}, q), { mcqOptions: opts.map((o, idx) => idx === oi ? Object.assign(Object.assign({}, o), { text }) : o) })) })));
        })),
        // First block's own stimulus — only after the first block's own sub-questions,
        // and only before the (optional) second Main Question below.
        stimulusEnabled && React.createElement("div", { style: { marginTop: "1.5mm" } },
            React.createElement(EditableText, { defaultValue: q.mcqStimulusText || "", placeholder: "উদ্দীপক", style: { flex: 1 }, onChange: text => onUpdateQ(Object.assign(Object.assign({}, q), { mcqStimulusText: text })) })),
        secondEnabled && (React.createElement("div", { style: { marginTop: "2mm" } },
            // The second Main Question title previously started flush at the
            // left edge (same X as the FIRST Main Question's own number/text).
            // Now anchored to the same shared SUB_NUM_INDENT used by the
            // sub-question options below it (গ/ঘ column), per request — it no
            // longer lines up with the main question numbering.
            React.createElement("div", { style: { display: "flex", gap: "3mm", marginLeft: SUB_NUM_INDENT } },
                React.createElement(EditableText, { defaultValue: q.mcqSecondText || "", placeholder: "(\u09A6\u09CD\u09AC\u09BF\u09A4\u09C0\u09AF\u09BC \u09AA\u09CD\u09B0\u09B6\u09CD\u09A8)", style: { flex: 1 }, onChange: text => onUpdateQ(Object.assign(Object.assign({}, q), { mcqSecondText: text })) })),
            React.createElement("div", { style: secondGridStyle }, secondOpts.map((opt, oi) => {
                var _b;
                const isEnclosed = ((_b = q.mcqSecondOptStyle) !== null && _b !== void 0 ? _b : "bn-alpha") === "enclosed";
                return (React.createElement("div", { key: opt.id, style: { display: "flex", gap: SUB_NUM_GAP, alignItems: "flex-start" } },
                    secondCircleStyle ? React.createElement(McqCircleBadge, { style: q.mcqSecondOptStyle, idx: oi }) : React.createElement("span", { className: "tm-sub-number-label", style: { whiteSpace: "nowrap", fontSize: isEnclosed ? "10pt" : undefined, fontStyle: mcqLabelFontStyle(q.mcqSecondOptStyle) } }, mcqOptLabel(q.mcqSecondOptStyle, oi)),
                    React.createElement(EditableText, { defaultValue: opt.text || "", placeholder: `বিকল্প ${oi + 1}`, style: { flex: 1 }, multiline: true, onChange: text => onUpdateQ(Object.assign(Object.assign({}, q), { mcqSecondOptions: secondOpts.map((o, idx) => idx === oi ? Object.assign(Object.assign({}, o), { text }) : o) })) })));
            })),
            // Second block's own stimulus — only after the second block's own sub-questions.
            secondStimulusEnabled && React.createElement("div", { style: { marginTop: "1.5mm" } },
                React.createElement(EditableText, { defaultValue: q.mcqSecondStimulusText || "", placeholder: "উদ্দীপক", style: { flex: 1 }, onChange: text => onUpdateQ(Object.assign(Object.assign({}, q), { mcqSecondStimulusText: text })) }))))));
}
function renderQuestion(q, i) {
    if (q && q.__paginationBlock) return React.createElement(RenderPaginatedFragment, { key: q.__paginationKey || q.id, q, i });
    switch (q.type) {
        case "normal": return React.createElement(RenderNormal, { key: q.id, q: q, i: i });
        case "fill": return React.createElement(RenderFill, { key: q.id, q: q, i: i });
        case "truefalse": return React.createElement(RenderTrueFalse, { key: q.id, q: q, i: i });
        case "sub": return React.createElement(RenderSub, { key: q.id, q: q, i: i });
        case "matching": return React.createElement(RenderMatching, { key: q.id, q: q, i: i });
        case "box": return React.createElement(RenderBox, { key: q.id, q: q, i: i });
        case "mathbox": return React.createElement(RenderMathBox, { key: q.id, q: q, i: i });
        case "arabic": return React.createElement(RenderArabic, { key: q.id, q: q, i: i });
        case "cellgrid": return React.createElement(RenderCellGrid, { key: q.id, q: q, i: i });
        case "writelines": return React.createElement(RenderWriteLines, { key: q.id, q: q, i: i });
        case "numboxes": return React.createElement(RenderNumBoxes, { key: q.id, q: q, i: i });
        case "mathgrid": return React.createElement(RenderMathGrid, { key: q.id, q: q, i: i });
        case "vertmath": return React.createElement(RenderVertMath, { key: q.id, q: q, i: i });
        case "math": return React.createElement(RenderMath, { key: q.id, q: q, i: i });
        case "wordmeaning": return React.createElement(RenderWordMeaning, { key: q.id, q: q, i: i });
        case "fillbank": return React.createElement(RenderFillBank, { key: q.id, q: q, i: i });
        case "imageq": return React.createElement(RenderImageQ, { key: q.id, q: q, i: i });
        case "qheader": return React.createElement(RenderQHeader, { key: q.id, q: q });
        case "section": return React.createElement(RenderSection, { key: q.id, q: q });
        case "subq": return React.createElement(RenderSubQ, { key: q.id, q: q });
        case "mcq": return React.createElement(RenderMCQ, { key: q.id, q: q, i: i });
        case "mathworkshop": return React.createElement(RenderMathWorkshop, { key: q.id, q: q, i: i });
        default: return null;
    }
}
// ─── Paper header ──────────────────────────────────────────────────────────────
function PaperHeader({ info, headerConfig, headerLabels }) {
    const c = normalizeHeaderConfig(headerConfig), labels = normalizeHeaderLabels(headerLabels), accent = c.accentColor || "#111111", bg = c.backgroundEnabled ? (c.backgroundColor || "#fff") : "#fff";
    const inst = info.institution || "প্রতিষ্ঠানের নাম", exam = info.exam || "পরীক্ষার নাম", cls = info.className || "—", subject = info.subject || "—", time = info.time || "—", marks = info.fullMarks ? String(info.fullMarks) : "—";
    // Address line: directly after the institution name, before the exam title. Renders only when
    // ON and non-empty, so OFF/empty leaves no blank line. Reuses the header-subtitle typography.
    const addrRow = (align="center") => (c.showAddress && String(c.address || "").trim()) ? React.createElement("div", { className:"tm-header-subtitle", style: { textAlign: align, fontSize: "11pt", lineHeight: 1.3, marginTop: "0.6mm", color: c.addressColor || "#111", opacity: 1 } }, String(c.address).trim()) : null;
    const title = React.createElement(React.Fragment, null,
        c.showInstitution && React.createElement("div", { className:"tm-header-main", style: { textAlign: "center", fontSize: "18pt", fontWeight: 700, lineHeight: 1.2, color: accent, opacity: 1 }, dangerouslySetInnerHTML: { __html: richTextHtml(inst) } }),
        addrRow(),
        c.showExam && React.createElement("div", { className:"tm-header-subtitle", style: { textAlign: "center", fontSize: "12.5pt", fontWeight: 600, lineHeight: 1.3, marginTop: "0.8mm", color: "#111", opacity: 1 }, dangerouslySetInnerHTML: { __html: richTextHtml(exam) } }));
    // শ্রেণী/বিষয়/সময়/পূর্ণমান — previously the LABEL word was hardcoded bold
    // via <b> (always on, couldn't be turned off) while the value text had no
    // font-weight at all. Both are now plain text inside a single
    // "tm-header-meta-bold" wrapper, which reads the SAME --tm-header-sub-weight
    // CSS variable as "Header Subtitle" — so the existing Header Subtitle
    // Bold/Unbold toggle in the "🔤 ফন্ট ও লেখা" panel now controls this row
    // too, as one shared on/off system, instead of being stuck permanently bold.
    const subjectRow = (align="center") => React.createElement("div", { className: "tm-header-meta-bold", style: { textAlign: align, fontSize: "10.5pt", lineHeight: 1.45, marginTop: "1.2mm", color: "#111", opacity: 1 } },
        c.showClass && React.createElement(React.Fragment, null, labels.classLabel, " ", cls), c.showClass && c.showSubject && "  ", c.showSubject && React.createElement(React.Fragment, null, labels.subjectLabel, " ", subject));
    const meta = React.createElement("div", { className: "tm-header-meta-bold", style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "5mm", flexWrap: "wrap", fontSize: "10.5pt", lineHeight: 1.45, color: "#111", opacity: 1 } },
        c.showTime && React.createElement("span", null, labels.timeLabel, " ", time), c.showFullMarks && React.createElement("span", null, labels.fullMarksLabel, " ", marks));
    const studentRow = (c.showStudent || c.showRoll || c.showSet) ? React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: "3mm", marginTop: "2mm", fontSize: "10pt", color: "#111", opacity: 1 } },
        c.showStudent ? React.createElement("div", { style: { border: "0.8px solid #333", padding: "1.2mm 2mm" } }, "শিক্ষার্থীর নাম: ", c.studentName || "—") : React.createElement("div", null),
        c.showRoll ? React.createElement("div", { style: { border: "0.8px solid #333", padding: "1.2mm 2mm" } }, "রোল: ", c.roll || "—") : React.createElement("div", null),
        c.showSet ? React.createElement("div", { style: { border: "0.8px solid #333", padding: "1.2mm 2mm" } }, "সেট/কোড: ", c.setCode || "—") : React.createElement("div", null)) : null;
    const footer = c.showFooter && c.footerText ? React.createElement("div", { style: { marginTop: "2mm", paddingTop: "1mm", borderTop: `0.7px solid ${accent}`, textAlign: "center", fontSize: "9pt", color: "#111", opacity: 1 } }, c.footerText) : null;
    let content;
    switch (c.template) {
        case "boxed": content = React.createElement("div", { style: { border: `1.2px solid ${accent}`, borderRadius: "2mm", padding: "4mm 5mm", background: bg, color: "#111", opacity: 1 } }, title, subjectRow(), meta, studentRow, footer); break;
        case "banner": content = React.createElement("div", { style: { background: bg, color: "#111", opacity: 1 } }, React.createElement("div", { className:"tm-header-main", style: { background: accent, color: "#fff", opacity: 1, borderRadius: "2mm", padding: "3mm 4mm", textAlign: "center", fontWeight: 700, fontSize: "13pt" }, dangerouslySetInnerHTML: { __html: richTextHtml(inst) } }), addrRow(), c.showExam && React.createElement("div", { className:"tm-header-subtitle", style: { textAlign: "center", marginTop: "2mm", color: "#111", opacity: 1 }, dangerouslySetInnerHTML: { __html: richTextHtml(exam) } }), subjectRow(), meta, studentRow, footer); break;
        case "compact": content = React.createElement("div", { style: { background: bg, color: "#111", opacity: 1 } }, React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "5mm" } }, React.createElement("div", { style: { flex: 1 } }, title, subjectRow("left")), c.showSet && React.createElement("div", { style: { border: `1px solid ${accent}`, padding: "1mm 3mm", fontSize: "10pt", fontWeight: 700, color: "#111", opacity: 1 } }, "সেট: ", c.setCode || "—")), meta, studentRow, footer); break;
        case "split": content = React.createElement("div", { style: { background: bg, color: "#111", opacity: 1 } }, React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1.5fr 1fr", alignItems: "center", gap: "4mm" } }, React.createElement("div", { style: { textAlign: "left", color: "#111", opacity: 1 } }, c.showInstitution && React.createElement("b", { className:"tm-header-main", style: { fontSize: "14pt", color: accent, opacity: 1 }, dangerouslySetInnerHTML: { __html: richTextHtml(inst) } }), addrRow("left")), React.createElement("div", { style: { textAlign: "center" } }, c.showExam && React.createElement("b", { className:"tm-header-subtitle", style: { fontSize: "13pt", color: "#111", opacity: 1 }, dangerouslySetInnerHTML: { __html: richTextHtml(exam) } }), subjectRow()), React.createElement("div", { style: { textAlign: "right", fontSize: "10pt", color: "#111", opacity: 1 } }, c.showSet && React.createElement("div", null, "সেট: ", c.setCode || "—"), c.showTime && React.createElement("div", { className: "tm-header-meta-bold" }, labels.timeLabel, " ", time), c.showFullMarks && React.createElement("div", { className: "tm-header-meta-bold" }, labels.fullMarksLabel, " ", marks))), studentRow, footer); break;
        case "board": content = React.createElement("div", { style: { background: bg, color: "#111", opacity: 1 } }, React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "5mm" } }, React.createElement("div", { style: { flex: 1 } }, title, subjectRow("left")), React.createElement("div", { style: { textAlign: "right", fontSize: "10pt", color: "#111", opacity: 1 } }, c.showSet && React.createElement("div", { style: { border: "0.8px solid #333", padding: "0.8mm 2mm", marginBottom: "1mm" } }, "সেট: ", c.setCode || "—"), meta)), studentRow, footer); break;
        case "madrasa": content = React.createElement("div", { style: { border: `1.2px solid ${accent}`, padding: "4mm 5mm", background: bg, color: "#111", opacity: 1 } }, React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "4mm" } }, React.createElement("div", { style: { flex: 1 } }, title, subjectRow("left")), c.showSet && React.createElement("div", { style: { border: `1px solid ${accent}`, padding: "1mm 2.5mm", fontWeight: 700, fontSize: "10pt", color: "#111", opacity: 1 } }, "সেট: ", c.setCode || "—")), React.createElement("div", { style: { borderTop: `1px solid ${accent}`, margin: "2mm 0" } }), meta, studentRow, footer); break;
        case "student": content = React.createElement("div", { style: { border: `1px solid ${accent}`, padding: "4mm", background: bg, color: "#111", opacity: 1 } }, title, subjectRow(), studentRow || React.createElement("div", { style: { marginTop: "2mm" } }), meta, footer); break;
        case "minimal": content = React.createElement("div", { style: { background: bg, color: "#111", opacity: 1 } }, title, subjectRow(), meta, studentRow, footer); break;
        case "doubleline": content = React.createElement("div", { style: { background: bg, color: "#111", opacity: 1, borderTop: `2px solid ${accent}`, borderBottom: `2px solid ${accent}`, padding: "3mm 0" } }, title, subjectRow(), meta, studentRow, footer); break;
        default: content = React.createElement("div", { style: { background: bg, color: "#111", opacity: 1 } }, title, subjectRow(), meta, studentRow, footer); break;
    }
    return React.createElement("div", { className: "tm-header", style: { marginBottom: "2.5mm", color: "#111", opacity: 1 } }, content, c.showDivider && React.createElement("div", { style: { borderTop: `1px solid ${accent}`, marginTop: "2.5mm" } }));
}

function HeaderCustomizationPanel({ headerConfig, headerConfig2, onChange, onChange2, twoColumn }) {
    const [activeHeader, setActiveHeader] = useState(1);
    const activeConfig = activeHeader === 2 && twoColumn ? (headerConfig2 || headerConfig) : headerConfig;
    const c = normalizeHeaderConfig(activeConfig), patch = p => (activeHeader === 2 && twoColumn && onChange2 ? onChange2 : onChange)(Object.assign(Object.assign({}, c), p));
    const [open, setOpen] = useState(false);
    const Toggle = ({ k, label }) => React.createElement("button", {
        type: "button", onClick: () => patch({ [k]: !c[k] }),
        className: `px-2 py-1.5 rounded border text-[11px] font-semibold transition-colors ${c[k] ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-gray-500 border-gray-300 hover:bg-gray-50"}`,
        style: BN
    }, `${c[k] ? "ON" : "OFF"} · ${label}`);

    return React.createElement(React.Fragment, null,
        /* Compact control: stays directly under the top toolbar and never pushes the preview. */
        React.createElement("div", { className: "no-print header-custom-trigger-wrap border-b border-gray-200 bg-white px-3 py-1.5", style: BN },
            React.createElement("button", {
                type: "button",
                onClick: () => setOpen(true),
                className: "w-full sm:w-auto inline-flex items-center justify-between gap-3 px-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50 hover:bg-white hover:border-blue-300 text-gray-700 text-xs font-semibold transition-colors",
                title: "হেডার কাস্টমাইজেশন খুলুন"
            },
                React.createElement("span", { className: "flex items-center gap-2" },
                    React.createElement("span", { className: "text-base leading-none" }, "🎨"),
                    React.createElement("span", null, "হেডার কাস্টমাইজেশন"),
                    React.createElement("span", { className: "text-[10px] text-gray-400 font-normal" }, `· ${HEADER_TEMPLATES[c.template]?.label || "ক্লাসিক স্কুল"}`)),
                React.createElement("span", { className: "text-gray-400 text-[11px]" }, "▾")
            )
        ),
        /* Small overlay editor: does not change the position/size of the live preview. */
        open && React.createElement("div", {
            className: "no-print header-custom-modal fixed inset-0 z-[100] flex items-start justify-center p-3 sm:p-5",
            onMouseDown: e => { if (e.target === e.currentTarget) setOpen(false); },
            style: { background: "rgba(15,23,42,.28)" }
        },
            React.createElement("div", {
                className: "w-full max-w-2xl max-h-[82vh] overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-2xl",
                style: Object.assign({}, BN, { color: "#111" })
            },
                React.createElement("div", { className: "sticky top-0 z-10 flex items-center justify-between gap-3 px-4 py-2.5 border-b border-gray-200 bg-white rounded-t-xl" },
                    React.createElement("div", null,
                        React.createElement("div", { className: "text-sm font-bold text-gray-800" }, "🎨 হেডার কাস্টমাইজেশন"),
                        React.createElement("div", { className: "text-[10px] text-gray-400 mt-0.5" }, "টেমপ্লেট বদলালেও আপনার তথ্য অপরিবর্তিত থাকবে")
                    ),
                    React.createElement("button", { type: "button", onClick: () => setOpen(false), className: "w-8 h-8 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 text-lg leading-none", title: "বন্ধ করুন" }, "×")
                ),
                React.createElement("div", { className: "p-3 sm:p-4 space-y-3" },
                    twoColumn && React.createElement("div", {className:"flex gap-2 border-b border-gray-200 pb-2 sticky top-[52px] z-10 bg-white"},
                        React.createElement("button",{type:"button",onClick:()=>setActiveHeader(1),className:`px-3 py-1.5 rounded-lg text-xs font-semibold ${activeHeader===1?"bg-blue-600 text-white":"bg-gray-100 text-gray-600"}`},"Header 1"),
                        React.createElement("button",{type:"button",onClick:()=>setActiveHeader(2),className:`px-3 py-1.5 rounded-lg text-xs font-semibold ${activeHeader===2?"bg-blue-600 text-white":"bg-gray-100 text-gray-600"}`},"Header 2")),
                    React.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2" },
                        React.createElement("div", null,
                            React.createElement("label", { className: "text-[11px] text-gray-500 block mb-1" }, "হেডার টেমপ্লেট"),
                            React.createElement("select", {
                                value: c.template,
                                onChange: e => { const v = e.target.value; patch({ template: v, accentColor: HEADER_TEMPLATES[v].accent }); },
                                className: `w-full ${B}`,
                                style: BN
                            }, Object.entries(HEADER_TEMPLATES).map(([k,v]) => React.createElement("option", { key:k, value:k }, v.label))),
                            React.createElement("div", { className: "text-[10px] text-gray-400 mt-1" }, HEADER_TEMPLATES[c.template]?.desc || "")
                        ),
                        React.createElement("div", null,
                            React.createElement("label", { className: "text-[11px] text-gray-500 block mb-1" }, "রঙ"),
                            React.createElement("div", { className: "flex items-center gap-2" },
                                React.createElement("input", { type:"color", value:c.accentColor, onChange:e=>patch({accentColor:e.target.value}), className:"h-9 w-12 p-0.5 border rounded cursor-pointer", title:"Accent / Border color" }),
                                React.createElement(Toggle, { k:"backgroundEnabled", label:"Background" }),
                                React.createElement("input", { type:"color", value:c.backgroundColor, onChange:e=>patch({backgroundColor:e.target.value}), className:"h-9 w-12 p-0.5 border rounded cursor-pointer", title:"Background color" })
                            )
                        )
                    ),
                    React.createElement("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-1.5" }, [
                        ["showInstitution","প্রতিষ্ঠান"],["showAddress","ঠিকানা"],["showExam","পরীক্ষা"],["showClass","শ্রেণি"],["showSubject","বিষয়"],
                        ["showTime","সময়"],["showFullMarks","পূর্ণমান"],["showStudent","শিক্ষার্থী"],["showRoll","রোল"],
                        ["showSet","সেট/কোড"],["showDivider","Divider"],["showFooter","Footer"]
                    ].map(([k,l])=>React.createElement(Toggle,{key:k,k,label:l}))),
                    c.showAddress && React.createElement("div", { className: "flex items-center gap-2" },
                        React.createElement("input", { value: c.address || "", onChange: e => patch({ address: e.target.value }), placeholder: "প্রতিষ্ঠানের ঠিকানা (নামের নিচে দেখাবে)", className: `flex-1 min-w-0 ${WB}`, style: BN }),
                        React.createElement("input", { type: "color", value: c.addressColor || "#111111", onChange: e => patch({ addressColor: e.target.value }), className: "h-9 w-12 p-0.5 border rounded cursor-pointer shrink-0", title: "ঠিকানার লেখার রঙ" })),
                    (c.showStudent || c.showRoll || c.showSet) && React.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-2" },
                        c.showStudent && React.createElement("input", { value:c.studentName, onChange:e=>patch({studentName:e.target.value}), placeholder:"শিক্ষার্থীর নাম", className:WB, style:BN }),
                        c.showRoll && React.createElement("input", { value:c.roll, onChange:e=>patch({roll:e.target.value}), placeholder:"রোল", className:WB, style:BN }),
                        c.showSet && React.createElement("input", { value:c.setCode, onChange:e=>patch({setCode:e.target.value}), placeholder:"সেট / কোড", className:WB, style:BN })
                    ),
                    c.showFooter && React.createElement("input", { value:c.footerText, onChange:e=>patch({footerText:e.target.value}), placeholder:"Footer text", className:`w-full ${B}`, style:BN }),
                    React.createElement("div", { className: "flex justify-end pt-1" },
                        React.createElement("button", { type:"button", onClick:()=>setOpen(false), className:"px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700" }, "সম্পন্ন")
                    )
                )
            )
        )
    );
}

// ─── Text Formatting System ────────────────────────────────────────────────────
const TM_FONT_OPTIONS = [
    ["Noto Serif Bengali","Noto Serif Bengali"],["Noto Sans Bengali","Noto Sans Bengali"],["SolaimanLipi","SolaimanLipi"],
    ["Georgia","Georgia"],["Times New Roman","Times New Roman"],["Noto Naskh Arabic","Noto Naskh Arabic"],["Amiri","Amiri"]
];
// ─── Browser-compatible bundled Nikosh + user custom-font storage ─────────────
const NIKOSH_WOFF2_DATA = "data:font/woff2;base64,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";
const MM_FONT_DB_NAME = "madrasa-maker-custom-fonts-v4";
const MM_FONT_LEGACY_DB_NAME = "madrasa-maker-custom-fonts-v2";
const MM_FONT_LEGACY_DB_NAME_1 = "madrasa-maker-custom-fonts-v1";
const MM_FONT_DB_STORE = "fonts";
const MM_FONT_DB_VERSION = 1;
const MM_FONT_LOCAL_KEY = "madrasa-maker-custom-fonts-local-v4";
const MM_FONT_LOCAL_LEGACY_KEY = "madrasa-maker-custom-fonts-local-v3";
const MM_FONT_REGISTRY_KEY = "madrasa-maker-custom-font-registry-v4";
const MM_FONT_CACHE_NAME = "madrasa-maker-custom-fonts-cache-v4";
// CacheStorage accepts HTTP(S) request keys even when the app itself is opened
// from a local file. This avoids relative-file URL failures on Android.
const MM_FONT_CACHE_PREFIX = "https://madrasa-maker-font-storage.invalid/__font__/";
const mmFontRuntime = new Map();
let mmFontStyleEl = null;
let mmFontDbPromise = null;
let mmFontPersistencePromise = null;
let mmFontLoadPromise = null;

function mmEnsureFontStyle(){
    if(mmFontStyleEl) return mmFontStyleEl;
    mmFontStyleEl=document.createElement("style");
    mmFontStyleEl.id="mm-custom-font-faces";
    document.head.appendChild(mmFontStyleEl);
    return mmFontStyleEl;
}
function mmFontFamilySafe(name,id){
    const clean=String(name||"Custom Font").replace(/["\\]/g,"").trim()||"Custom Font";
    return clean+"__MMCF_"+(id||"local");
}
function mmRequestPersistentStorage(){
    if(mmFontPersistencePromise)return mmFontPersistencePromise;
    mmFontPersistencePromise=(async()=>{try{
        if(navigator.storage&&navigator.storage.persist){
            const already=await navigator.storage.persisted().catch(()=>false);
            if(!already) await navigator.storage.persist().catch(()=>false);
        }
    }catch(_){} })();
    return mmFontPersistencePromise;
}
function mmOpenFontDb(){
    if(mmFontDbPromise)return mmFontDbPromise;
    mmFontDbPromise=new Promise((resolve,reject)=>{
        let settled=false;
        const fail=e=>{if(settled)return;settled=true;mmFontDbPromise=null;reject(e)};
        try{
            if(!window.indexedDB){fail(new Error("INDEXEDDB_UNAVAILABLE"));return;}
            const req=indexedDB.open(MM_FONT_DB_NAME,MM_FONT_DB_VERSION);
            req.onupgradeneeded=()=>{try{
                const db=req.result;
                if(!db.objectStoreNames.contains(MM_FONT_DB_STORE))db.createObjectStore(MM_FONT_DB_STORE,{keyPath:"id"});
            }catch(e){fail(e)}};
            req.onblocked=()=>fail(new Error("FONT_DB_BLOCKED"));
            req.onerror=()=>fail(req.error||new Error("FONT_DB_OPEN_FAILED"));
            req.onsuccess=()=>{if(settled){try{req.result.close()}catch(_){};return} settled=true;const db=req.result;db.onversionchange=()=>{try{db.close()}catch(_){};mmFontDbPromise=null};resolve(db)};
        }catch(e){fail(e)}
    });
    return mmFontDbPromise;
}
function mmFontDbGetAll(dbPromise=mmOpenFontDb()){
    return dbPromise.then(db=>new Promise((resolve,reject)=>{try{
        const tx=db.transaction(MM_FONT_DB_STORE,"readonly"),r=tx.objectStore(MM_FONT_DB_STORE).getAll();
        r.onsuccess=()=>resolve(r.result||[]); r.onerror=()=>reject(r.error||new Error("FONT_DB_READ_FAILED")); tx.onerror=()=>reject(tx.error||new Error("FONT_DB_READ_FAILED"));
    }catch(e){reject(e)}}));
}
function mmFontDbPut(rec){
    return mmOpenFontDb().then(db=>new Promise((resolve,reject)=>{try{
        const tx=db.transaction(MM_FONT_DB_STORE,"readwrite");tx.objectStore(MM_FONT_DB_STORE).put(rec);
        tx.oncomplete=()=>resolve(rec);tx.onerror=()=>reject(tx.error||new Error("FONT_DB_WRITE_FAILED"));tx.onabort=()=>reject(tx.error||new Error("FONT_DB_WRITE_ABORTED"));
    }catch(e){reject(e)}}));
}
function mmFontDbDelete(id){
    return mmOpenFontDb().then(db=>new Promise((resolve,reject)=>{try{
        const tx=db.transaction(MM_FONT_DB_STORE,"readwrite");tx.objectStore(MM_FONT_DB_STORE).delete(id);
        tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error||new Error("FONT_DB_DELETE_FAILED"));tx.onabort=()=>reject(tx.error||new Error("FONT_DB_DELETE_ABORTED"));
    }catch(e){reject(e)}}));
}
function mmReadDbByName(name,version){
    if(!window.indexedDB)return Promise.resolve([]);
    return new Promise(resolve=>{let done=false;const finish=v=>{if(done)return;done=true;resolve(v||[])};try{
        const req=indexedDB.open(name,version);
        req.onerror=()=>finish([]);
        req.onupgradeneeded=()=>{try{req.transaction.abort()}catch(_){} };
        req.onsuccess=()=>{const db=req.result;if(!db.objectStoreNames.contains(MM_FONT_DB_STORE)){try{db.close()}catch(_){};finish([]);return}try{
            const tx=db.transaction(MM_FONT_DB_STORE,"readonly"),r=tx.objectStore(MM_FONT_DB_STORE).getAll();
            r.onsuccess=()=>{const v=r.result||[];try{db.close()}catch(_){};finish(v)};r.onerror=()=>{try{db.close()}catch(_){};finish([])};
        }catch(_){try{db.close()}catch(_){};finish([])}};
    }catch(_){finish([])}});
}
function mmBytesToBase64(value){
    const bytes=value instanceof ArrayBuffer?new Uint8Array(value):new Uint8Array(value.buffer,value.byteOffset,value.byteLength);let out="";const chunk=0x8000;
    for(let i=0;i<bytes.length;i+=chunk)out+=String.fromCharCode.apply(null,bytes.subarray(i,Math.min(i+chunk,bytes.length)));return btoa(out);
}
function mmBase64ToArrayBuffer(base64){const bin=atob(base64||"");const bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);return bytes.buffer}
function mmReadFontRegistry(){try{const raw=localStorage.getItem(MM_FONT_REGISTRY_KEY);const rows=raw?JSON.parse(raw):[];return Array.isArray(rows)?rows.filter(r=>r&&r.id):[]}catch(e){console.warn("[CustomFont] registry read failed:",e);return []}}
function mmWriteFontRegistry(rows){try{const clean=(Array.isArray(rows)?rows:[]).filter(r=>r&&r.id).map(r=>({id:r.id,name:r.name||"Custom Font",family:r.family||mmFontFamilySafe(r.name,r.id),mime:r.mime||"font/ttf",size:Number(r.size)||0,lastModified:Number(r.lastModified)||0,createdAt:Number(r.createdAt)||Date.now()}));localStorage.setItem(MM_FONT_REGISTRY_KEY,JSON.stringify(clean));return true}catch(e){console.warn("[CustomFont] registry write failed:",e);return false}}
function mmRegistryUpsert(rec){const rows=mmReadFontRegistry().filter(r=>r.id!==rec.id);rows.push(rec);return mmWriteFontRegistry(rows)}
function mmRegistryDelete(id){return mmWriteFontRegistry(mmReadFontRegistry().filter(r=>r.id!==id))}
function mmReadLocalRows(key){try{const raw=localStorage.getItem(key);if(!raw)return [];const rows=JSON.parse(raw);if(!Array.isArray(rows))return [];return rows.filter(r=>r&&r.id&&r.dataBase64).map(r=>{const x=Object.assign({},r,{data:mmBase64ToArrayBuffer(r.dataBase64)});delete x.dataBase64;return x})}catch(e){return []}}
function mmLocalGetAll(){return mmReadLocalRows(MM_FONT_LOCAL_KEY).concat(mmReadLocalRows(MM_FONT_LOCAL_LEGACY_KEY))}
function mmLocalPut(rec){
    // localStorage is only an emergency fallback. Do not block font adding on
    // a multi-megabyte base64 conversion when IndexedDB/Cache already succeeded.
    try{
        if((rec.size||0)>3500000)return false;
        const rows=mmLocalGetAll().filter(r=>r.id!==rec.id);rows.push(Object.assign({},rec,{dataBase64:mmBytesToBase64(rec.data),data:undefined}));
        localStorage.setItem(MM_FONT_LOCAL_KEY,JSON.stringify(rows));return true;
    }catch(e){return false}
}
function mmLocalDelete(id){try{localStorage.setItem(MM_FONT_LOCAL_KEY,JSON.stringify(mmLocalGetAll().filter(r=>r.id!==id).map(r=>Object.assign({},r,{dataBase64:mmBytesToBase64(r.data),data:undefined}))))}catch(e){}}
function mmFontCacheKey(id){return MM_FONT_CACHE_PREFIX+encodeURIComponent(String(id))}
async function mmCachePut(rec){if(!('caches' in window))throw new Error("CACHE_UNAVAILABLE");const cache=await caches.open(MM_FONT_CACHE_NAME);const blob=rec.data instanceof Blob?rec.data:new Blob([rec.data],{type:rec.mime||"font/ttf"});await cache.put(new Request(mmFontCacheKey(rec.id)),new Response(blob,{headers:{"Content-Type":rec.mime||"font/ttf","X-MM-Font-Meta":JSON.stringify({id:rec.id,name:rec.name,family:rec.family,mime:rec.mime,size:rec.size,lastModified:rec.lastModified,createdAt:rec.createdAt})}}));return true}
async function mmCacheGetAll(){if(!('caches' in window))return [];try{const cache=await caches.open(MM_FONT_CACHE_NAME);const requests=await cache.keys();return (await Promise.all(requests.map(async req=>{try{const res=await cache.match(req);if(!res)return null;const meta=JSON.parse(res.headers.get("X-MM-Font-Meta")||"{}");if(!meta.id)return null;return Object.assign(meta,{data:await res.arrayBuffer()})}catch(_){return null}}))).filter(Boolean)}catch(e){return []}}
async function mmCacheDelete(id){if(!('caches' in window))return;try{const cache=await caches.open(MM_FONT_CACHE_NAME);await cache.delete(new Request(mmFontCacheKey(id)))}catch(e){}}
function mmNotifyFontListChanged(){try{window.dispatchEvent(new Event("mm-custom-fonts-updated"))}catch(_) {}}
function mmMergeFontRecords(...lists){const map=new Map();for(const list of lists)for(const r of(Array.isArray(list)?list:[])){if(r&&r.id&&!map.has(r.id))map.set(r.id,r)}return Array.from(map.values()).sort((a,b)=>(a.createdAt||0)-(b.createdAt||0))}
async function mmGetPersistedCustomFonts(){
    await mmRequestPersistentStorage();
    const [v4,v2,v1,cache,local]=await Promise.all([mmFontDbGetAll().catch(()=>[]),mmReadDbByName(MM_FONT_LEGACY_DB_NAME,2),mmReadDbByName(MM_FONT_LEGACY_DB_NAME_1,1),mmCacheGetAll(),Promise.resolve(mmLocalGetAll())]);
    const binary=mmMergeFontRecords(v4,cache,v2,v1,local),registry=mmReadFontRegistry(),byId=new Map();
    // Registry is metadata-only and must NEVER be erased because a binary read
    // temporarily failed. Binary sources fill in data when available.
    for(const r of registry)byId.set(r.id,Object.assign({},r));
    for(const r of binary)byId.set(r.id,Object.assign({},byId.get(r.id)||{},r));
    const merged=Array.from(byId.values()).sort((a,b)=>(a.createdAt||0)-(b.createdAt||0));
    if(merged.length>registry.length)mmWriteFontRegistry(merged);
    // Heal the new authoritative DB in the background; do not block the UI.
    for(const rec of merged){if(rec.data&&!v4.some(x=>x.id===rec.id))mmFontDbPut(rec).catch(()=>{});}
    return merged;
}
function mmAddExportRule(rec){
    if(!rec||!rec.data)return Promise.resolve();
    const family=rec.family||mmFontFamilySafe(rec.name,rec.id);if(mmFontRuntime.get(rec.id)?.exportReady)return Promise.resolve();
    return Promise.resolve().then(async()=>{try{const blob=rec.data instanceof Blob?rec.data:new Blob([rec.data],{type:rec.mime||"font/ttf"});const b64=mmBytesToBase64(await blob.arrayBuffer());const dataUrl=`data:${rec.mime||"font/ttf"};base64,${b64}`;const css=mmEnsureFontStyle();css.sheet.insertRule(`@font-face{font-family:"${family.replace(/"/g,'\\"')}";src:url("${dataUrl}");font-display:block;}`,css.sheet.cssRules.length);const r=mmFontRuntime.get(rec.id);if(r)r.exportReady=true}catch(e){console.warn("[CustomFont] export rule deferred/failed:",e)}})
}
async function mmInstallFontRecord(rec){
    if(!rec||!rec.data)throw new Error("FONT_BINARY_MISSING");
    const family=rec.family||mmFontFamilySafe(rec.name,rec.id),existing=mmFontRuntime.get(rec.id);if(existing&&existing.family===family)return family;
    const blob=rec.data instanceof Blob?rec.data:new Blob([rec.data],{type:rec.mime||"font/ttf"}),url=URL.createObjectURL(blob);
    try{if(!window.FontFace)throw new Error("FONTFACE_UNAVAILABLE");const ff=new FontFace(family,`url(${url})`);const loadPromise=ff.load();document.fonts.add(ff);
        // Make the font immediately selectable. Loading is allowed to continue in
        // the background; the persistence operation must not wait on font decoding.
        const runtime={family,name:rec.name,face:ff,url,loaded:loadPromise.catch(()=>null),exportReady:false};mmFontRuntime.set(rec.id,runtime);
        loadPromise.then(()=>{try{document.fonts.add(ff)}catch(_){};mmNotifyFontListChanged()}).catch(e=>console.warn("[CustomFont] background decode failed:",rec.name,e));
        return family;
    }catch(err){URL.revokeObjectURL(url);throw err}
}
async function mmLoadCustomFonts(){
    if(mmFontLoadPromise)return mmFontLoadPromise;
    mmFontLoadPromise=(async()=>{try{
        await mmRequestPersistentStorage();
        if(window.FontFace&&!mmFontRuntime.has("bundled-nikosh")){try{const ff=new FontFace("Nikosh",`url(${NIKOSH_WOFF2_DATA})`);const loaded=ff.load();document.fonts.add(ff);mmFontRuntime.set("bundled-nikosh",{family:"Nikosh",name:"Nikosh",face:ff,loaded:loaded.catch(()=>null),exportReady:true})}catch(e){}}
        const rows=await mmGetPersistedCustomFonts();
        const out=await Promise.all(rows.map(async rec=>{if(!rec.data)return Object.assign({},rec,{loadFailed:true});try{await mmInstallFontRecord(rec);return Object.assign({},rec,{loadFailed:false})}catch(e){return Object.assign({},rec,{loadFailed:true})}}));
        return out;
    }catch(e){console.error("[CustomFont] load failed:",e);return []}finally{mmFontLoadPromise=null}})();
    return mmFontLoadPromise;
}
async function mmWaitForCustomFontsReady(rowsOverride){
    // rowsOverride lets a caller (e.g. PNG export) restrict export-rule
    // preparation to only the custom fonts it actually needs. When omitted,
    // behavior is unchanged from before: every persisted custom font is
    // prepared, exactly as it was for every existing caller (PDF export, etc).
    const rows=rowsOverride||await mmLoadCustomFonts().catch(()=>[]);
    // Export-only data URLs are generated here, NOT while the user is adding a font.
    // mmAddExportRule already no-ops per-font once exportReady is true, so
    // repeat calls (and repeat downloads) never re-convert the same font.
    await Promise.all(rows.filter(r=>r&&r.data).map(mmAddExportRule));
    if(document.fonts&&document.fonts.ready)await document.fonts.ready.catch(()=>{});
}
// Scans the element that is about to be captured and returns the ids of only
// the custom fonts (from the Font Library) that are actually rendered inside
// it. This is purely a read of computed styles — it never touches storage,
// never installs/uninstalls a font, and never changes what is visible.
// Used so PNG export can skip base64-embedding custom fonts that exist in the
// Library but are not used anywhere on this document/page (item 5 above).
function mmDetectUsedCustomFontIds(el, allRows){
    if(!el||!allRows||!allRows.length)return [];
    const familyToId=new Map();
    for(const r of allRows){if(r&&r.family)familyToId.set(r.family,r.id);}
    if(!familyToId.size)return [];
    const used=new Set();
    let nodes;
    try{nodes=el.querySelectorAll("*");}catch(_e){return Array.from(familyToId.values());}
    const scanList=[el].concat(Array.from(nodes));
    for(const node of scanList){
        let ff;
        try{ff=getComputedStyle(node).fontFamily;}catch(_e){continue;}
        if(!ff)continue;
        for(const[family,id]of familyToId){
            if(!used.has(id)&&ff.indexOf(family)!==-1)used.add(id);
        }
        if(used.size===familyToId.size)break;
    }
    return Array.from(used);
}
function mmHashLite(file){return [file.name,file.size,file.lastModified].join("|")}
async function mmAddCustomFont(file){
    if(!file)return null;
    const name=(file.name||"").replace(/\.[^.]+$/i,"")||"Custom Font";
    if(!/\.(ttf|otf|woff|woff2)$/i.test(file.name||""))throw new Error("UNSUPPORTED_FONT");
    const id="font-"+btoa(unescape(encodeURIComponent(mmHashLite(file)))).replace(/[^a-zA-Z0-9]/g,"").slice(0,36),family=mmFontFamilySafe(name,id),data=await file.arrayBuffer();
    const rec={id,name,family,mime:file.type||"font/ttf",data,size:file.size,lastModified:file.lastModified||0,createdAt:Date.now()};
    // Ask the browser for persistent storage in the background; never make the
    // user wait for this advisory request.
    mmRequestPersistentStorage().catch(()=>{});
    // The first durable backend wins. The slower backend(s) continue in the
    // background. This keeps font-add latency bounded instead of waiting for
    // IndexedDB + Cache + localStorage one after another.
    const dbPromise=Promise.race([mmFontDbPut(rec),new Promise((_,rej)=>setTimeout(()=>rej(new Error("FONT_DB_TIMEOUT")),2200))]);
    const cachePromise=Promise.race([mmCachePut(rec),new Promise((_,rej)=>setTimeout(()=>rej(new Error("FONT_CACHE_TIMEOUT")),2200))]);
    const results=await Promise.allSettled([dbPromise,cachePromise]);
    const dbSaved=results[0].status==='fulfilled',cacheSaved=results[1].status==='fulfilled';
    if(!dbSaved)mmFontDbPut(rec).catch(()=>{});
    if(!cacheSaved)mmCachePut(rec).catch(()=>{});
    let localSaved=false;if(!dbSaved&&!cacheSaved)localSaved=mmLocalPut(rec);
    if(!dbSaved&&!cacheSaved&&!localSaved)throw new Error("FONT_SAVE_FAILED");
    // Metadata is tiny and independent from document state.
    if(!mmRegistryUpsert(rec)&&!dbSaved&&!cacheSaved)throw new Error("FONT_REGISTRY_SAVE_FAILED");
    // Register without waiting for decoding. The font remains permanently saved
    // even if the browser decoder takes longer than 3 seconds.
    try{await mmInstallFontRecord(rec)}catch(e){console.warn("[CustomFont] registration deferred:",e)}
    mmNotifyFontListChanged();
    return Object.assign({},rec,{loadFailed:false});
}
async function mmDeleteCustomFont(id){
    if(id==="bundled-nikosh")return;
    const r=mmFontRuntime.get(id);if(r&&r.url)URL.revokeObjectURL(r.url);mmFontRuntime.delete(id);
    await Promise.allSettled([mmFontDbDelete(id),mmCacheDelete(id)]);mmLocalDelete(id);mmRegistryDelete(id);mmNotifyFontListChanged();
}
function mmAllFontOptions(customRows){
    const base=TM_FONT_OPTIONS.slice();
    if(!base.some(x=>x[0]==="Nikosh"))base.splice(3,0,["Nikosh","Nikosh"]);
    const custom=(customRows||[]).map(r=>[r.family||mmFontFamilySafe(r.name,r.id),r.name]);
    return base.concat(custom);
}

const TM_SIZE_OPTIONS=[12,13,14,15,16,18,20,24];
function tmCaptureSelection(e, prevent=true){
    const sel=window.getSelection&&window.getSelection();
    if(!sel||!sel.rangeCount) return false;
    const n=sel.anchorNode; const el=n&&(n.nodeType===1?n:n.parentElement);
    const root=el&&el.closest&&el.closest('.tm-editable-text, .tm-question-editor');
    if(!root) return false;
    window.__tmLastEditable=root;
    try{window.__tmSavedRange=sel.getRangeAt(0).cloneRange();}catch(_e){}
    if(e&&prevent){e.preventDefault();e.stopPropagation();}
    return true;
}
// Keep the latest real caret/selection continuously saved while the teacher edits.
document.addEventListener("selectionchange",()=>{
    try{
        const sel=window.getSelection&&window.getSelection();
        if(!sel||!sel.rangeCount) return;
        const n=sel.anchorNode;
        const el=n&&(n.nodeType===1?n:n.parentElement);
        const root=el&&el.closest&&el.closest('.tm-editable-text, .tm-question-editor');
        if(root){
            window.__tmLastEditable=root;
            window.__tmSavedRange=sel.getRangeAt(0).cloneRange();
        }
    }catch(_){}
},true);
function tmRestoreSelection(){
    const sel=window.getSelection&&window.getSelection();
    if(!sel) return false;
    try{
        if(window.__tmSavedRange){sel.removeAllRanges();sel.addRange(window.__tmSavedRange.cloneRange());return true;}
    }catch(_e){}
    return !!sel.rangeCount;
}
function tmGetRoot(){
    const sel=window.getSelection&&window.getSelection();
    const n=sel&&sel.anchorNode; const el=n&&(n.nodeType===1?n:n.parentElement);
    return el&&el.closest?el.closest('.tm-editable-text, .tm-question-editor'):window.__tmLastEditable||null;
}
function tmAfterFormat(root){
    if(root){
        window.__tmLastEditable=root;
        try{root.dispatchEvent(new Event("input",{bubbles:true}));}catch(_){}
    }
    window.dispatchEvent(new Event("tm-selection-updated"));
}
function tmWrapSelectionWithStyle(root, styleMap){
    const sel=window.getSelection&&window.getSelection();
    if(!sel||!sel.rangeCount) return false;
    const range=sel.getRangeAt(0);
    if(range.collapsed) return false;
    const common=range.commonAncestorContainer;
    const holder=common.nodeType===1?common:common.parentElement;
    if(!holder || !(holder.closest&&holder.closest('.tm-editable-text,.tm-question-editor')) || !root.contains(holder)) return false;
    const span=document.createElement('span');
    Object.keys(styleMap).forEach(k=>{span.style[k]=styleMap[k];});
    try{
        const frag=range.extractContents();
        span.appendChild(frag);
        range.insertNode(span);
        const nr=document.createRange();
        nr.selectNodeContents(span);
        sel.removeAllRanges();sel.addRange(nr);
        window.__tmSavedRange=nr.cloneRange();
        return true;
    }catch(_){return false;}
}
function tmApplyInline(command,value){
    const sel=window.getSelection&&window.getSelection();
    const root=window.__tmLastEditable||tmGetRoot();
    if(!sel||!root) return false;
    if(!root.isConnected) return false;
    // Focus first, then restore the saved selection. Focusing a contentEditable
    // can collapse the selection in some editors/categories, so restoring after
    // focus is essential for reliable formatting in every question type.
    try{root.focus({preventScroll:true});}catch(_){ }
    if(!tmRestoreSelection()||!sel.rangeCount) return false;
    const range=sel.getRangeAt(0);
    let ok=false;
    try{document.execCommand("styleWithCSS",false,true);}catch(_){ }
    if(command==="justify"){
        // Alignment is a block-level property; apply it to the current editable field
        // (or the nearest block inside it) instead of relying on selection-only execCommand.
        let node=range.commonAncestorContainer;
        let el=node.nodeType===1?node:node.parentElement;
        while(el&&el!==root&&!/^(DIV|P|LI|TD|TH|H1|H2|H3|H4|H5|H6)$/.test(el.tagName)) el=el.parentElement;
        const target=(el&&el!==root)?el:root;
        const align=({left:"left",center:"center",right:"right",justify:"justify"}[value]||"left");
        if(target===root){
            const block=document.createElement("div");
            block.style.textAlign=align;
            while(root.firstChild) block.appendChild(root.firstChild);
            root.appendChild(block);
        }else target.style.textAlign=align;
        ok=true;
    }else if(command==="fontSize"){
        const px=Math.max(8,Math.min(72,Number(value)||16));
        ok=tmWrapSelectionWithStyle(root,{fontSize:px+"px"});
        if(!ok&&range.collapsed){
            // Put a zero-width styled span at the caret so the next typed characters inherit the size.
            const span=document.createElement("span");span.style.fontSize=px+"px";span.appendChild(document.createTextNode("\u200b"));
            range.insertNode(span);
            const nr=document.createRange();nr.setStart(span.firstChild,0);nr.collapse(true);sel.removeAllRanges();sel.addRange(nr);window.__tmSavedRange=nr.cloneRange();ok=true;
        }
    }else if(command==="fontName"){
        const family=String(value).replace(/'/g,"");
        ok=tmWrapSelectionWithStyle(root,{fontFamily:"'"+family+"', sans-serif"});
        if(!ok&&range.collapsed){
            const span=document.createElement("span");span.style.fontFamily="'"+family+"', sans-serif";span.appendChild(document.createTextNode("\u200b"));
            range.insertNode(span);const nr=document.createRange();nr.setStart(span.firstChild,0);nr.collapse(true);sel.removeAllRanges();sel.addRange(nr);window.__tmSavedRange=nr.cloneRange();ok=true;
        }
    }else{
        try{ok=document.execCommand(command,false,value);}catch(_){ok=false;}
    }
    if(ok){
        tmAfterFormat(root);
        try{window.__tmSavedRange=sel.getRangeAt(0).cloneRange();}catch(_){ }
        return true;
    }
    return false;
}
function tmInline(command,value,fallback){if(tmApplyInline(command,value))return true;if(typeof fallback==="function")fallback();return false;}

function TMField({label,children}){return React.createElement("label",null,React.createElement("span",null,label),children);}
function TextFormattingPanel({textStyle,headerLabels,onChange,onHeaderLabelsChange,onClose,onSaveDefaults}){
    const [open,setOpen]=useState("question");
    const [customFonts,setCustomFonts]=useState([]);
    useEffect(()=>{
        let alive=true;
        const refresh=()=>mmLoadCustomFonts().then(rows=>{if(alive)setCustomFonts(rows||[]);});
        refresh();
        const onFontsUpdated=()=>refresh();
        window.addEventListener("mm-custom-fonts-updated",onFontsUpdated);
        return()=>{alive=false;window.removeEventListener("mm-custom-fonts-updated",onFontsUpdated);};
    },[]);
    useEffect(()=>{ const close=(e)=>{ if(!e.target.closest?.(".tm-format-popup") && !e.target.closest?.(".tm-direct-btn[title=\"ফন্ট ও লেখা\"]")) onClose(); }; document.addEventListener("mousedown",close,true); return ()=>document.removeEventListener("mousedown",close,true); },[onClose]);
    const section=(key,title,subtitle,fields)=>{
        const show=(name)=>!fields||fields.includes(name);
        const c=textStyle[key]||DEFAULT_TEXT_STYLE[key];
        const patch=p=>onChange({[key]:Object.assign({},c,p)});
        const sizeOpts=(key==="header")?[14,16,18,20,22,24,28,32]:TM_SIZE_OPTIONS;
        return React.createElement("div",{className:"tm-format-section",key:key},
            React.createElement("button",{type:"button",onClick:()=>setOpen(open===key?"":key)},React.createElement("span",null,`🔽 ${title}`),React.createElement("span",null,open===key?"▴":"▾")),
            open===key&&React.createElement("div",{className:"tm-format-body"},
                React.createElement("div",{className:"tm-format-grid"},
                    show("font")&&React.createElement(TMField,{label:"ফন্ট"},React.createElement("select",{value:c.fontFamily,onChange:e=>patch({fontFamily:e.target.value})},mmAllFontOptions(customFonts).map(([v,l])=>React.createElement("option",{key:v,value:v},l)))),
                    show("size")&&React.createElement(TMField,{label:"সাইজ"},React.createElement("div",{className:"space-y-1"},React.createElement("select",{value:sizeOpts.includes(Number(c.fontSize))?Number(c.fontSize):"custom",onChange:e=>{if(e.target.value!=="custom")patch({fontSize:Number(e.target.value)})}},sizeOpts.map(v=>React.createElement("option",{key:v,value:v},`${v}px`)),React.createElement("option",{value:"custom"},"Custom")),React.createElement("input",{type:"number",min:8,max:72,value:c.fontSize,onChange:e=>patch({fontSize:Math.max(8,Math.min(72,Number(e.target.value)||14))}),placeholder:"Custom px"}))),
                    show("align")&&React.createElement(TMField,{label:"Alignment"},React.createElement("select",{value:c.align,onChange:e=>patch({align:e.target.value})},["left","center","right","justify"].map(v=>React.createElement("option",{key:v,value:v},({left:"Left",center:"Center",right:"Right",justify:"Justify"})[v])))),
                    show("lineHeight")&&React.createElement(TMField,{label:"Line Height"},React.createElement(PS_NumField,{value:c.lineHeight,min:1,max:2.5,step:.1,fallback:1.5,onCommit:v=>patch({lineHeight:v})})))),
                React.createElement("div",{className:"tm-format-actions",style:{marginTop:8}},
                    show("bold")&&React.createElement("button",{type:"button",className:`tm-format-mini ${c.bold?"active":""}`,onClick:()=>patch({bold:!c.bold})},"B · Bold"),
                    show("underline")&&React.createElement("button",{type:"button",className:`tm-format-mini ${c.underline?"active":""}`,onClick:()=>patch({underline:!c.underline})},"U · Underline")));
    };
    return React.createElement("div",{className:"tm-format-popup",role:"dialog","aria-label":"ফন্ট ও লেখা",onMouseDown:e=>e.stopPropagation()},
        React.createElement("div",{style:{padding:"8px 9px",borderBottom:"1px solid #e5e7eb",display:"flex",alignItems:"center",justifyContent:"space-between"}},React.createElement("div",null,React.createElement("div",{style:{fontWeight:700,fontSize:12,color:"#111827"}},"🔤 ফন্ট ও লেখা"),React.createElement("div",{style:{fontSize:10,color:"#9ca3af",marginTop:2}},"পুরো প্রশ্নপত্রের Default Text Style")),React.createElement("button",{type:"button",onClick:onClose,className:"tm-format-mini",style:{padding:"4px 8px"}},"×")),
        section("question","প্রশ্নের লেখা",""),section("number","প্রশ্ন নম্বর",""),section("subNumber","সাব প্রশ্নের নম্বর","",["font","size","bold","underline"]),section("header","Header",""),section("headerSubtitle","Header Subtitle",""),section("answer","উত্তর/সাধারণ লেখা",""),
        React.createElement("div",{className:"tm-format-section"},
            React.createElement("button",{type:"button",onClick:()=>setOpen(open==="headerLabels"?"":"headerLabels")},
                React.createElement("span",null,"🔽 হেডারের লেখা"),
                React.createElement("span",null,open==="headerLabels"?"▴":"▾")),
            open==="headerLabels"&&React.createElement("div",{className:"tm-format-body"},
                React.createElement("div",{className:"tm-format-grid"},
                    React.createElement(TMField,{label:"শ্রেণী"},React.createElement("select",{value:headerLabels.classLabel,onChange:e=>onHeaderLabelsChange({classLabel:e.target.value})},
                        [["শ্রেণী","শ্রেণী"],["জামাত:","জামাত:"],["Class:","Class:"],["Jamat:","Jamat:"],[":جماعة",":جماعة"]].map(([v,l])=>React.createElement("option",{key:v,value:v},l)))),
                    React.createElement(TMField,{label:"বিষয়"},React.createElement("select",{value:headerLabels.subjectLabel,onChange:e=>onHeaderLabelsChange({subjectLabel:e.target.value})},
                        [["বিষয়","বিষয়"],["কিতাব:","কিতাব:"],["Subject:","Subject:"],[":كتاب",":كتاب"]].map(([v,l])=>React.createElement("option",{key:v,value:v},l)))),
                    React.createElement(TMField,{label:"সময়"},React.createElement("select",{value:headerLabels.timeLabel,onChange:e=>onHeaderLabelsChange({timeLabel:e.target.value})},
                        [["সময়","সময়"],["Time:","Time:"],["Duration:","Duration:"],[":الوقت",":الوقت"]].map(([v,l])=>React.createElement("option",{key:v,value:v},l)))),
                    React.createElement(TMField,{label:"পূর্ণমান"},React.createElement("select",{value:headerLabels.fullMarksLabel,onChange:e=>onHeaderLabelsChange({fullMarksLabel:e.target.value})},
                        [["পূর্ণমান","পূর্ণমান"],["Full Marks:","Full Marks:"],["Total Marks:","Total Marks"],["درجة الكمال","درجة الكمال"],["الدرجة الكاملة","الدرجة الكاملة"]].map(([v,l])=>React.createElement("option",{key:v,value:v},l))))
                )
            )
        ),
        React.createElement("div",{className:"tm-format-section"},
            React.createElement("button",{type:"button",onClick:()=>setOpen(open==="marksBrackets"?"":"marksBrackets")},
                React.createElement("span",null,"🔽 মার্ক নম্বর"),
                React.createElement("span",null,open==="marksBrackets"?"▴":"▾")),
            open==="marksBrackets"&&React.createElement("div",{className:"tm-format-body"},
                React.createElement("div",{className:"tm-format-note"},"মার্ক নম্বর [ ] ব্র্যাকেট দিয়ে দেখাবে নাকি শুধু সংখ্যা — পুরো প্রশ্নপত্র জুড়ে।"),
                React.createElement("button",{
                    type:"button",
                    onClick:()=>onChange({marksBrackets:!(textStyle.marksBrackets!==false)}),
                    className:`tm-format-mini ${textStyle.marksBrackets!==false?"active":""}`
                }, textStyle.marksBrackets!==false ? "ON · [১০]" : "OFF · ১০"))),
        React.createElement("div",{className:"tm-format-section"},React.createElement("button",{type:"button",onClick:()=>setOpen(open==="default"?"":"default")},React.createElement("span",null,"🔽 Default Settings"),React.createElement("span",null,open==="default"?"▴":"▾")),open==="default"&&React.createElement("div",{className:"tm-format-body"},React.createElement("div",{className:"tm-format-note"},"নতুন প্রশ্নে এই Default Style ব্যবহার হবে। আগে থেকে কাস্টমাইজ করা লেখা পরিবর্তন হবে না."),React.createElement("button",{type:"button",className:"tm-format-save",onClick:()=>{onSaveDefaults();onClose();}},"💾 Default হিসেবে সংরক্ষণ করুন"))),
        React.createElement("div",{style:{padding:"10px 12px",borderTop:"1px solid #f1f5f9",fontSize:10,color:"#9ca3af"}},"Global Style = Default · Selected text = Override")
    );
}
// ─── Single page content ───────────────────────────────────────────────────────
function PageContent({ info, info2, headerConfig, headerConfig2, headerLabels, headerTwoColumn, boardHeaderActive, columns, startIndex, questionIndexMap, showHeader, columnGap, columnPartition, mcqTwoCol, pageNumber }) {
    // `columns` is an array of column arrays, e.g. [[q1,q2],[q3,q4]] for a 2-column
    // page — already decided question-by-question by the pagination effect above,
    // which only ever places a question once it fully fits. Each column is
    // rendered here as a plain stacked block (NOT CSS `columns`), so there is no
    // browser column-fill engine involved that could clip a question at a column
    // boundary — what JS decided is exactly what renders.
    const flatQuestions = columns.reduce((a, c) => a.concat(c), []);
    const renderCol = (qs, offset) => React.createElement("ol", { style: { margin: 0, padding: 0, listStyle: "none", minWidth: 0 } },
        qs.map((q, qi) => React.createElement("div", { key: q.id }, renderQuestion(q, questionIndexMap && questionIndexMap.has(q.id) ? questionIndexMap.get(q.id) : offset + qi))));
    const renderColumns = () => {
        if (columns.length <= 1)
            return renderCol(columns[0] || [], startIndex);
        let idx = startIndex;
        const colNodes = columns.map((colQs, ci) => {
            const s = idx;
            idx += colQs.length;
            return React.createElement("div", {
                key: ci,
                style: {
                    flex: "1 1 0", minWidth: 0, height: "100%",
                    borderLeft: (ci > 0 && columnPartition) ? "1px solid #000" : "none",
                    paddingLeft: (ci > 0 && columnPartition) ? `${Number(columnGap || 8) / 2}mm` : 0,
                },
            }, headerTwoColumn && showHeader && (!boardHeaderActive || ci === 1) && React.createElement(React.Fragment,null,
                React.createElement(PaperHeader,{info:ci===0?info:(info2||info),headerConfig:ci===0?headerConfig:(headerConfig2||headerConfig),headerLabels:headerLabels}),
                React.createElement("div",{style:{borderTop:"1px solid #111",marginBottom:"3mm"}})),
                renderCol(colQs, s));
        });
        return React.createElement("div", { style: { display: "flex", alignItems: "flex-start", height: "100%", gap: `${Number(columnGap || 8)}mm` } }, colNodes);
    };
    // For MCQ board layout: split the full flat list into two equal halves
    // (unchanged — this is a separate feature from the general Page-Setup Column
    // count above, and keeps its own existing behaviour).
    const half = Math.ceil(flatQuestions.length / 2);
    const leftQs = flatQuestions.slice(0, half);
    const rightQs = flatQuestions.slice(half);
    const dividerStyle = {
        width: "1px", backgroundColor: "#333", alignSelf: "stretch", flexShrink: 0, margin: "0 5mm",
    };
    return (React.createElement("div", { style: { fontFamily: "'Noto Serif Bengali',serif", color: "#111", lineHeight: 1.5, height: "100%", display: "flex", flexDirection: "column", minHeight: 0 } },
        showHeader && !headerTwoColumn && (React.createElement(React.Fragment, null,
            React.createElement(PaperHeader, { info: info, headerConfig: headerConfig, headerLabels: headerLabels }),
            React.createElement("div", { style: { borderTop: "1px solid #111", marginBottom: "3mm" } }))),
        flatQuestions.length === 0 ? (React.createElement("div", { style: { color: "#999", textAlign: "center", paddingTop: "8mm", fontSize: "11pt" } }, "\u09AA\u09CD\u09B0\u09B6\u09CD\u09A8 \u09AF\u09CB\u0997 \u0995\u09B0\u09C1\u09A8...")) : mcqTwoCol ? (React.createElement("div", { style: { display: "flex", alignItems: "flex-start" } },
            React.createElement("div", { style: { flex: 1, minWidth: 0 } }, renderCol(leftQs, startIndex)),
            React.createElement("div", { style: dividerStyle }),
            React.createElement("div", { style: { flex: 1, minWidth: 0 } }, renderCol(rightQs, startIndex + half)))) : (renderColumns()),
        pageNumber && React.createElement("div", { className: "page-number-overlay", style: { position: "absolute", left: pageNumber.position === "bottom-right" ? "auto" : pageNumber.position === "bottom-center" ? "50%" : "2mm", right: pageNumber.position === "bottom-right" ? "2mm" : "auto", top: pageNumber.position === "top-center" ? "2mm" : "auto", bottom: pageNumber.position === "top-center" ? "auto" : "2mm", transform: pageNumber.position === "bottom-center" || pageNumber.position === "top-center" ? "translateX(-50%)" : "none", fontSize: "9pt", color: "#111", opacity: 1 } }, pageNumber.lang === "bn" ? toBn(pageNumber.number) : String(pageNumber.number))));
}
// ─── editor helpers ────────────────────────────────────────────────────────────
const B = "px-2 py-1.5 text-sm rounded border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white placeholder-gray-400";
const WB = `w-full ${B}`;
const TA = `${WB} resize-none`;
const BN = { fontFamily: "'Hind Siliguri',sans-serif" };
function NumInput({ label, value, min, max, onChange }) {
    return (React.createElement("div", { className: "flex items-center gap-2" },
        React.createElement("label", { className: "text-xs text-gray-500 whitespace-nowrap" },
            label,
            ":"),
        React.createElement("input", { type: "number", min: min, max: max, value: value, onChange: e => onChange(clamp(parseInt(e.target.value) || min, min, max)), className: `w-20 ${B} text-center` }),
        React.createElement("span", { className: "text-xs text-gray-400" },
            min,
            "\u2013",
            max)));
}
function FillBankEditor({ q, onChange }) {
    const addCell = () => onChange(Object.assign(Object.assign({}, q), { fillWords: [...(q.fillWords || []), { id: uid(), word: "", img: "" }] }));
    const delCell = (id) => onChange(Object.assign(Object.assign({}, q), { fillWords: (q.fillWords || []).filter(c => c.id !== id) }));
    const updCell = (id, f, v) => onChange(Object.assign(Object.assign({}, q), { fillWords: (q.fillWords || []).map(c => c.id === id ? Object.assign(Object.assign({}, c), { [f]: v }) : c) }));
    const addSub = () => onChange(Object.assign(Object.assign({}, q), { fillSubs: [...(q.fillSubs || []), { id: uid(), text: "" }] }));
    const delSub = (id) => onChange(Object.assign(Object.assign({}, q), { fillSubs: (q.fillSubs || []).filter(s => s.id !== id) }));
    const updSub = (id, v) => onChange(Object.assign(Object.assign({}, q), { fillSubs: (q.fillSubs || []).map(s => s.id === id ? Object.assign(Object.assign({}, s), { text: v }) : s) }));
    const numLabel = (si) => {
        var _b, _c, _d;
        const s = (_b = q.fillNumStyle) !== null && _b !== void 0 ? _b : "bn-alpha";
        if (s === "en-alpha")
            return `${String.fromCharCode(65 + si)})`;
        if (s === "en-num")
            return `${si + 1})`;
        if (s === "bn-num")
            return `${(_c = BN_NUMS[si]) !== null && _c !== void 0 ? _c : String(si + 1)})`;
        return `${(_d = BN_LETTERS[si]) !== null && _d !== void 0 ? _d : String(si + 1)})`;
    };
    return (React.createElement("div", { className: "space-y-2 mt-2" },
        React.createElement(RichInlineField, { value:q.text||"", multiline:true, placeholder:"মূল প্রশ্ন/নির্দেশনা...", onChange: text => onChange(Object.assign(Object.assign({}, q), { text })), className:TA, style:BN }),
        React.createElement("div", { className: "text-xs font-semibold text-gray-600", style: BN }, "\u09B6\u09AC\u09CD\u09A6/\u099B\u09AC\u09BF \u09AC\u0995\u09CD\u09B8"),
        React.createElement("div", { className: "flex flex-wrap gap-2" },
            (q.fillWords || []).map(cell => (React.createElement("div", { key: cell.id, className: "relative group border border-gray-200 rounded-lg p-1.5 bg-gray-50 flex flex-col items-center gap-1 w-20" },
                React.createElement(RichInlineField, { value:cell.word||"", placeholder:"শব্দ", onChange: text => updCell(cell.id,"word",text), className:"w-full text-center text-xs border-none bg-transparent outline-none", style:BN }),
                cell.img ? (React.createElement("div", { className: "relative" },
                    React.createElement("img", { src: cell.img, className: "h-10 w-10 object-cover rounded" }),
                    React.createElement("button", { onClick: () => updCell(cell.id, "img", ""), className: "absolute -top-1 -right-1 bg-red-500 text-white rounded-full h-3.5 w-3.5 text-[9px] flex items-center justify-center" }, "\u00D7"))) : (React.createElement("label", { className: "text-[10px] text-blue-500 cursor-pointer hover:underline" },
                    "+\u099B\u09AC\u09BF",
                    React.createElement("input", { type: "file", accept: "image/*", className: "hidden", onChange: e => {
                            var _a;
                            const f = (_a = e.target.files) === null || _a === void 0 ? void 0 : _a[0];
                            e.target.value = "";
                            if (!f)
                                return;
                            compressImages([f], 300, 0.68).then(([src]) => updCell(cell.id, "img", src));
                        } }))),
                React.createElement("button", { onClick: () => delCell(cell.id), className: "absolute -top-1.5 -right-1.5 bg-red-500 text-white rounded-full h-4 w-4 text-[10px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" }, "\u00D7")))),
            React.createElement("button", { onClick: addCell, className: "w-20 h-20 rounded-lg border-2 border-dashed border-gray-300 text-gray-400 hover:border-blue-300 hover:text-blue-500 flex items-center justify-center text-xl" }, "+")),
        React.createElement("div", { className: "text-xs font-semibold text-gray-600 pt-1", style: BN }, "\u09AA\u09CD\u09B0\u09B6\u09CD\u09A8 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE (\u09B6\u09C2\u09A8\u09CD\u09AF\u09B8\u09CD\u09A5\u09BE\u09A8 ___ \u09A6\u09BF\u09AF\u09BC\u09C7 \u09B2\u09BF\u0996\u09C1\u09A8)"),
        React.createElement("div", { className: "flex items-center gap-1.5 flex-wrap" },
            React.createElement("span", { className: "text-xs text-gray-500 shrink-0" }, "\u09A8\u09AE\u09CD\u09AC\u09B0\u09BF\u0982:"),
            [
                { v: "bn-alpha", label: "ক, খ, গ" },
                { v: "en-alpha", label: "A, B, C" },
                { v: "en-num", label: "1, 2, 3" },
                { v: "bn-num", label: "১, ২, ৩" },
            ].map(({ v, label }) => {
                var _b;
                return (React.createElement("button", { key: v, onClick: () => onChange(Object.assign(Object.assign({}, q), { fillNumStyle: v })), className: `px-2 py-0.5 rounded text-xs font-medium border transition-colors ${((_b = q.fillNumStyle) !== null && _b !== void 0 ? _b : "bn-alpha") === v ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"}` }, label));
            })),
        (q.fillSubs || []).map((sp, si) => (React.createElement("div", { key: sp.id, className: "flex items-start gap-1.5" },
            React.createElement("span", { className: "text-xs font-bold text-gray-500 mt-2 min-w-[20px]" }, numLabel(si)),
            React.createElement(RichInlineField, { value:sp.text||"", multiline:true, placeholder:"___ সহ বাক্য লিখুন...", onChange: text => updSub(sp.id,text), className:`${TA} flex-1`, style:BN }),
            React.createElement("button", { onClick: () => delSub(sp.id), disabled: (q.fillSubs || []).length <= 1, className: "p-1.5 rounded border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 disabled:opacity-100 text-red-600 mt-0.5 shrink-0", style: { opacity: 1, visibility: "visible", display: "inline-flex" } },
                React.createElement(Trash2, { className: "h-3.5 w-3.5" }))))),
        React.createElement("button", { onClick: addSub, className: "w-full py-1.5 rounded border border-dashed border-gray-300 text-xs text-gray-500 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 transition-colors" }, "+ \u09AA\u09CD\u09B0\u09B6\u09CD\u09A8 \u09AF\u09CB\u0997 \u0995\u09B0\u09C1\u09A8")));
}

// ─── Optional question table (reuses the existing rich-text cell editor) ────────
function RenderQuestionTable({ table, onUpdate, rtl }) {
    if (!table || !table.rows || !table.cols) return null;
    const cells = table.cells || [];
    const cellAt = (r,c) => cells[r * table.cols + c] || "";
    const updateCell = (r,c,text) => onUpdate(Array.from({length: table.rows * table.cols}, (_,i) => i === r * table.cols + c ? text : (cells[i] || "")));
    // rtl (used by "আরবি প্রশ্ন RTL"): dir="rtl" on the <table> itself makes
    // the browser reverse the visual column order (first data column on the
    // right) exactly like the rest of that category already reads — no
    // change at all when rtl is falsy (উপ-প্রশ্ন/MCQ keep their exact old markup).
    return React.createElement("table", { dir: rtl ? "rtl" : undefined, className:"tm-question-preview-text", style: Object.assign(Object.assign({}, compactQuestionTableStyle()), { borderCollapse: "collapse", tableLayout: "fixed", marginTop: "1mm", marginBottom: "1.5mm", fontSize: "10.5pt" }, rtl ? { fontFamily: "'Noto Naskh Arabic','Noto Serif Bengali',serif" } : null) },
        React.createElement("tbody", null, Array.from({length: table.rows}, (_,r) => React.createElement("tr", { key:r }, Array.from({length: table.cols}, (_,c) => React.createElement("td", { key:c, style:{ border:"1px solid #111", padding:"1.5mm 2mm", verticalAlign:"middle", overflowWrap:"anywhere", wordBreak:"break-word", textAlign: rtl ? "right" : undefined } },
            React.createElement("div", { style:{ display:"block", width:"100%", minHeight:"1.2em", overflowWrap:"anywhere", wordBreak:"break-word", direction: rtl ? "rtl" : undefined }, dangerouslySetInnerHTML:{ __html:richTextHtml(cellAt(r,c)) } })) )))));
}
function QuestionTableEditor({ q, onChange, kind }) {
    const active = !!q.questionTableEnabled && !!q.questionTable;
    const [open,setOpen] = useState(false);
    const existing = q.questionTable || { rows:0, cols:0, cells:[] };
    const [rows,setRows] = useState(existing.rows || 0), [cols,setCols] = useState(existing.cols || 0);
    useEffect(()=>{ if(open){setRows(existing.rows||0);setCols(existing.cols||0);}},[open, q.questionTable]);
    const isMcq = kind === "mcq";
    const rtl = kind === "arabic";
    const hasTitle = isMcq && !!stripRichText(q.text || "").trim();
    const openEditor = () => {
        if(isMcq && hasTitle){ alert("টেবিল প্রশ্ন যোগ করতে হলে প্রথমে মূল প্রশ্নের লেখা খালি করুন।"); return; }
        setOpen(true);
    };
    const close = () => setOpen(false);
    const confirm = () => {
        if(rows < 1 || cols < 1){ alert("টেবিল তৈরি করতে সারি ও কলাম ১ বা তার বেশি হতে হবে।"); return; }
        const old=existing.cells||[];
        const cells=Array.from({length:rows*cols},(_,i)=>old[i]||"");
        onChange(Object.assign(Object.assign({},q),{questionTableEnabled:true,questionTable:{rows,cols,cells}}));
        setOpen(false);
    };
    const editCell = (index, text) => {
        const cells = Array.from({length: existing.rows * existing.cols}, (_,i) => existing.cells && existing.cells[i] || "");
        cells[index] = text;
        onChange(Object.assign(Object.assign({},q), { questionTable: Object.assign(Object.assign({}, existing), { cells }) }));
    };
    const toggle = () => {
        if(active){ onChange(Object.assign(Object.assign({},q),{questionTableEnabled:false})); return; }
        openEditor();
    };
    const popupRows = Array.from({ length: rows }, (_, r) => React.createElement("tr", { key: r },
        Array.from({ length: cols }, (_, c) => {
            const index = r * cols + c;
            return React.createElement("td", { key: c, style: { border: "1px solid #111", padding: "4px", verticalAlign: "top", minWidth: "70px" } },
                React.createElement(RichInlineField, { value: existing.cells && existing.cells[index] || "", placeholder: "", onChange: text => editCell(index, text), className: "w-full", style: rtl ? { minHeight: "30px", padding: "2px 4px", fontSize: "13px", background: "#fff", direction: "rtl", textAlign: "right", fontFamily: "'Noto Naskh Arabic','Hind Siliguri',sans-serif" } : { minHeight: "30px", padding: "2px 4px", fontSize: "13px", background: "#fff" } }));
        })
    ));
    const popupTable = rows > 0 && cols > 0 ? React.createElement("div", { className: "mb-5 overflow-auto max-w-full" },
        React.createElement("table", { dir: rtl ? "rtl" : undefined, style: { width: "100%", minWidth: `${Math.max(220, cols * 90)}px`, borderCollapse: "collapse", tableLayout: "fixed" } },
            React.createElement("tbody", null, popupRows))) : null;
    return React.createElement(React.Fragment,null,
        React.createElement("div",{className:"flex items-center gap-2 mt-2 flex-wrap",style:BN},
            React.createElement("button",{type:"button",onClick:toggle,disabled:isMcq&&hasTitle&&!active,className:`px-2.5 py-1 rounded text-xs font-semibold border transition-colors ${active?"bg-blue-600 text-white border-blue-600":"bg-white text-gray-600 border-gray-300 hover:bg-blue-50"}`},active?"☑ টেবিল প্রশ্ন চালু":"☐ টেবিল প্রশ্ন যোগ করুন"),
            active&&React.createElement("button",{type:"button",onClick:openEditor,className:"px-2 py-1 rounded text-xs border border-blue-200 text-blue-700 hover:bg-blue-50"},"টেবিল সম্পাদনা")),
        open&&React.createElement("div",{className:"fixed inset-0 z-[90] bg-black/35 flex items-center justify-center p-3",onMouseDown:e=>e.stopPropagation()},
            React.createElement("div",{className:"bg-white rounded-2xl shadow-2xl w-full max-w-md p-5",style:BN},
                React.createElement("div",{className:"flex items-center justify-between mb-4"},React.createElement("h3",{className:"text-xl font-bold text-gray-900"},"টেবিল কাস্টমাইজেশন"),React.createElement("button",{type:"button",onClick:close,className:"text-2xl text-gray-700"},"×")),
                React.createElement("div",{className:"grid grid-cols-2 gap-3 mb-3"},
                    React.createElement("label",{className:"text-sm font-semibold text-gray-800"},"সারি",React.createElement("input",{type:"number",min:0,max:20,value:rows,onChange:e=>setRows(Math.max(0,Math.min(20,Number(e.target.value)||0))),className:"mt-1 w-full rounded-xl border border-gray-200 px-3 py-3 text-lg font-bold"})),
                    React.createElement("label",{className:"text-sm font-semibold text-gray-800"},"কলাম",React.createElement("input",{type:"number",min:0,max:12,value:cols,onChange:e=>setCols(Math.max(0,Math.min(12,Number(e.target.value)||0))),className:"mt-1 w-full rounded-xl border border-gray-200 px-3 py-3 text-lg font-bold"}))),
                popupTable,
                React.createElement("div",{className:"flex justify-end gap-2"},React.createElement("button",{type:"button",onClick:close,className:"px-5 py-2.5 rounded-xl border border-gray-200 text-gray-800"},"বাতিল"),React.createElement("button",{type:"button",onClick:confirm,className:"px-5 py-2.5 rounded-xl bg-blue-600 text-white font-semibold"},"টেবিল যোগ করুন")))));
}

// "বিন্যাস" (column layout) selector shared by উপ-প্রশ্ন / গণিত / আরবি RTL —
// same 1/2/4-column concept MCQ's own editor already exposes for its
// options, reused here via each type's own "subLayout" field.
function SubLayoutButtons({ value, onSelect }) {
    const v = value || "1col";
    return React.createElement("div", { className: "flex items-center gap-1.5 flex-wrap" },
        React.createElement("span", { className: "text-xs text-gray-500 shrink-0" }, "\u09AC\u09BF\u09A8\u09CD\u09AF\u09BE\u09B8:"),
        [["1col", "একক কলাম"], ["2col", "দুই কলাম"], ["4col", "চার কলাম"]].map(([val, label]) => React.createElement("button", { key: val, type: "button", onClick: () => onSelect(val), className: `px-2 py-0.5 rounded text-xs font-medium border transition-colors ${v === val ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"}`, style: BN }, label)));
}
function SubPartsEditor({ q, onChange }) {
    const add = () => onChange(Object.assign(Object.assign({}, q), { subParts: [...q.subParts, { id: uid(), text: "", marks: "" }] }));
    const del = (id) => onChange(Object.assign(Object.assign({}, q), { subParts: q.subParts.filter(s => s.id !== id) }));
    const upd = (id, f, v) => onChange(Object.assign(Object.assign({}, q), { subParts: q.subParts.map(s => s.id === id ? Object.assign(Object.assign({}, s), { [f]: v }) : s) }));
    const labelFor = (si) => {
        var _b, _c, _d;
        const s = (_b = q.subStyle) !== null && _b !== void 0 ? _b : "bn-alpha";
        if (s === "en-alpha")
            return `${String.fromCharCode(65 + si)})`;
        if (s === "en-num")
            return `${si + 1})`;
        if (s === "bn-num")
            return `${(_c = BN_NUMS[si]) !== null && _c !== void 0 ? _c : String(si + 1)})`;
        return `${(_d = BN_LETTERS[si]) !== null && _d !== void 0 ? _d : String(si + 1)})`;
    };
    return (React.createElement("div", { className: "space-y-1.5 mt-2" },
        React.createElement(RichInlineField, { value:q.text||"", multiline:true, placeholder:"প্রধান প্রশ্ন (ঐচ্ছিক)...", onChange: text => onChange(Object.assign(Object.assign({}, q), { text })), className:TA, style:BN }),
        React.createElement(QuestionTableEditor, { q:q, onChange:onChange, kind:"sub" }),
        React.createElement("div", { className: "flex items-center gap-1.5 flex-wrap" },
            React.createElement("span", { className: "text-xs text-gray-500 shrink-0" }, "\u09A7\u09B0\u09A8:"),
            [
                { v: "bn-alpha", label: "ক, খ, গ" },
                { v: "en-alpha", label: "A, B, C" },
                { v: "en-num", label: "1, 2, 3" },
                { v: "bn-num", label: "১, ২, ৩" },
            ].map(({ v, label }) => {
                var _b;
                return (React.createElement("button", { key: v, onClick: () => onChange(Object.assign(Object.assign({}, q), { subStyle: v })), className: `px-2 py-0.5 rounded text-xs font-medium border transition-colors ${((_b = q.subStyle) !== null && _b !== void 0 ? _b : "bn-alpha") === v ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"}` }, label));
            })),
        React.createElement(SubLayoutButtons, { value: q.subLayout, onSelect: v => onChange(Object.assign(Object.assign({}, q), { subLayout: v })) }),
        q.subParts.map((sp, si) => (React.createElement("div", { key: sp.id, className: "flex items-start gap-1.5" },
            React.createElement("span", { className: "text-xs font-bold text-gray-500 mt-2 min-w-[20px]" }, labelFor(si)),
            React.createElement(RichInlineField, { value:sp.text||"", multiline:true, placeholder:"উপ-প্রশ্ন...", onChange: text => upd(sp.id,"text",text), className:`${TA} flex-1`, style:BN }),
            React.createElement("input", { defaultValue: sp.marks, placeholder: "\u09A8\u09AE\u09CD\u09AC\u09B0", onChange: e => upd(sp.id, "marks", e.target.value), className: `w-14 ${B} text-center` }),
            React.createElement("button", { onClick: () => del(sp.id), className: "p-1.5 rounded border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 text-red-600 mt-0.5 shrink-0", style: { opacity: 1, visibility: "visible", display: "inline-flex" } },
                React.createElement(XIcon, { className: "h-3.5 w-3.5" }))))),
        React.createElement("button", { onClick: add, className: "w-full py-1.5 rounded border border-dashed border-gray-300 text-xs text-gray-500 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 transition-colors" }, "+ \u0989\u09AA-\u09AA\u09CD\u09B0\u09B6\u09CD\u09A8 \u09AF\u09CB\u0997 \u0995\u09B0\u09C1\u09A8")));
}
// ─── MCQ editor (used inside QuestionCard) ─────────────────────────────────────
// Numbering choices shared by MCQ's "বিকল্প:" selector — used for both the
// existing (first) option set and the new second Main Question's option set.
const MCQ_OPT_STYLE_CHOICES = [
    { v: "bn-alpha", label: "ক, খ, গ" },
    { v: "en-alpha", label: "A, B, C" },
    { v: "bn-num", label: "১, ২, ৩" },
    { v: "en-num", label: "1, 2, 3" },
    { v: "enclosed", label: "① ② ③" },
    { v: "roman", label: "i, ii, iii", red: true },
];
function McqOptStyleButtons({ value, onPick, circle, onCircle, bold, onBold }) {
    return React.createElement(React.Fragment, null,
        MCQ_OPT_STYLE_CHOICES.map(({ v, label, red }) => React.createElement("button", {
            key: v, onClick: () => onPick(v),
            className: `px-2 py-0.5 rounded text-xs font-medium border transition-colors ${value === v ? "bg-blue-600 text-white border-blue-600" : red ? "bg-white text-red-600 border-red-300 hover:bg-red-50" : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"}`,
            style: BN,
        }, label)),
        React.createElement("button", {
            type: "button", onClick: () => onCircle(!circle), title: "গোলাকার স্টাইল চালু/বন্ধ",
            className: `inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium border transition-colors ${circle ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"}`,
            style: BN,
        }, React.createElement("span", { className: "text-sm leading-none" }, circle ? "◉" : "○"), "গোলাকার"),
        React.createElement("button", {
            type: "button", onClick: () => onBold(!bold), title: "MCQ circle ও অক্ষর bold চালু/বন্ধ",
            className: `inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium border transition-colors ${bold ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"}`,
            style: BN,
        }, React.createElement("span", { className: "text-sm leading-none" }, bold ? "●" : "○"), "বোল্ড"));
}
function McqCircleBadge({ style, idx, bold }) {
    const label = style === "enclosed" ? String(idx + 1) : mcqOptLabel(style, idx).replace(/[.)]+$/, "");
    return React.createElement("span", {
        className: "mcq-circle-badge",
        style: { fontStyle: mcqLabelFontStyle(style), fontWeight: bold ? 700 : 600, borderWidth: bold ? "0.65mm" : undefined }
    }, React.createElement("span", { className: "mcq-circle-badge-label tm-sub-number-label" }, label));
}
function McqStarBadge({ count, color }) {
    const n = Math.max(1, Math.min(3, Number(count) || 1));
    return React.createElement("span", { className: "mcq-star-badge", style: { color: color || "#16835b" }, "aria-label": `${n} star` }, [0, 1, 2].map(i => React.createElement("span", { key: i, className: "mcq-star-box", style: { backgroundColor: i >= 3 - n ? (color || "#16835b") : "transparent", color: i >= 3 - n ? "#fff" : "transparent" } }, "★")));
}
function McqCorrectIndicator({ style, idx, position }) {
    const label = style === "enclosed" ? String(idx + 1) : mcqOptLabel(style, idx).replace(/[.)]+$/, "");
    return React.createElement("span", { className: "mcq-correct-indicator", style: Object.assign({ position: "absolute", top: 0, zIndex: 2 }, position || {}) }, React.createElement("span", { className: "mcq-correct-indicator-label" }, label));
}
function MCQEditor({ q, onChange }) {
    var _b, _c, _d, _e, _f, _g, _h, _j, _k;
    const opts = (_b = q.mcqOptions) !== null && _b !== void 0 ? _b : [];
    const layout = (_c = q.mcqLayout) !== null && _c !== void 0 ? _c : "2col";
    const optStyle = (_d = q.mcqOptStyle) !== null && _d !== void 0 ? _d : "bn-alpha";
    const circleStyle = !!q.mcqCircleStyle;
    const circleBold = !!q.mcqCircleBold;
    const starsEnabled = !!q.mcqStarsEnabled;
    const starCount = Math.max(1, Math.min(3, Number(q.mcqStarCount) || 1));
    const starColor = q.mcqStarColor || "#16835b";
    const correctAnswerEnabled = !!q.mcqCorrectAnswerEnabled;
    const [starCustomizeOpen, setStarCustomizeOpen] = React.useState(false);
    const numStyle = (_e = q.mcqNumStyle) !== null && _e !== void 0 ? _e : "bn";
    const isMulti = (_f = q.mcqMultiAnswer) !== null && _f !== void 0 ? _f : false;
    const firstStimulusEnabled = !!q.mcqStimulusEnabled;
    const secondEnabled = (_g = q.mcqSecondEnabled) !== null && _g !== void 0 ? _g : false;
    const secondOpts = (_h = q.mcqSecondOptions) !== null && _h !== void 0 ? _h : [];
    const secondOptStyle = (_j = q.mcqSecondOptStyle) !== null && _j !== void 0 ? _j : "bn-alpha";
    const secondCircleStyle = !!q.mcqSecondCircleStyle;
    const secondCircleBold = !!q.mcqSecondCircleBold;
    const secondLayout = (_k = q.mcqSecondLayout) !== null && _k !== void 0 ? _k : "2col";
    const secondStimulusEnabled = !!q.mcqSecondStimulusEnabled;
    const tableMode = !!q.questionTableEnabled && !!q.questionTable;
    const correct = mcqCorrectIndices(q);
    const addOpt = () => {
        if (opts.length >= 8)
            return;
        onChange(Object.assign(Object.assign({}, q), { mcqOptions: [...opts, { id: uid(), text: "" }] }));
    };
    const delOpt = (id) => {
        var _b, _c;
        const newOpts = opts.filter(o => o.id !== id);
        const maxIdx = newOpts.length - 1;
        if (isMulti) {
            onChange(Object.assign(Object.assign({}, q), { mcqOptions: newOpts, mcqAnswers: ((_b = q.mcqAnswers) !== null && _b !== void 0 ? _b : []).filter(i => i <= maxIdx) }));
        }
        else {
            onChange(Object.assign(Object.assign({}, q), { mcqOptions: newOpts, mcqAnswer: Math.min((_c = q.mcqAnswer) !== null && _c !== void 0 ? _c : 0, maxIdx) }));
        }
    };
    const updOpt = (id, text) => onChange(Object.assign(Object.assign({}, q), { mcqOptions: opts.map(o => o.id === id ? Object.assign(Object.assign({}, o), { text }) : o) }));
    const toggleCorrect = (oi) => {
        var _b;
        if (isMulti) {
            const cur = (_b = q.mcqAnswers) !== null && _b !== void 0 ? _b : [];
            const next = cur.includes(oi) ? cur.filter(x => x !== oi) : [...cur, oi];
            onChange(Object.assign(Object.assign({}, q), { mcqAnswers: next }));
        }
        else {
            onChange(Object.assign(Object.assign({}, q), { mcqAnswer: oi }));
        }
    };
    // ── Second (nested) Main Question block — lives inside this SAME question,
    // never creates a new question number. Its numbering/options are fully
    // independent of the first block above. ─────────────────────────────────
    const toggleSecond = () => {
        if (!secondEnabled) {
            // Turning ON: seed with 2 empty options, as requested.
            onChange(Object.assign(Object.assign({}, q), { mcqSecondEnabled: true, mcqSecondOptions: secondOpts.length ? secondOpts : [{ id: uid(), text: "" }, { id: uid(), text: "" }] }));
        }
        else {
            onChange(Object.assign(Object.assign({}, q), { mcqSecondEnabled: false }));
        }
    };
    const addSecondOpt = () => {
        if (secondOpts.length >= 8)
            return;
        onChange(Object.assign(Object.assign({}, q), { mcqSecondOptions: [...secondOpts, { id: uid(), text: "" }] }));
    };
    const delSecondOpt = (id) => onChange(Object.assign(Object.assign({}, q), { mcqSecondOptions: secondOpts.filter(o => o.id !== id) }));
    const updSecondOpt = (id, text) => onChange(Object.assign(Object.assign({}, q), { mcqSecondOptions: secondOpts.map(o => o.id === id ? Object.assign(Object.assign({}, o), { text }) : o) }));
    return (React.createElement("div", { className: "space-y-2 mt-2" },
        !tableMode && React.createElement(RichInlineField, { value:q.text||"", multiline:true, placeholder:"বহুনির্বাচনী প্রশ্ন লিখুন...", onChange: text => onChange(Object.assign(Object.assign({}, q), { text })), className:TA, style:BN }),
        React.createElement(QuestionTableEditor, { q:q, onChange:onChange, kind:"mcq" }),
        React.createElement("div", { className: "flex items-center gap-1.5 flex-wrap" },
            React.createElement("span", { className: "text-xs text-gray-500 shrink-0", style: BN }, "\u09A8\u09AE\u09CD\u09AC\u09B0:"),
            [
                { v: "bn", label: "বাংলা (১|)" },
                { v: "en", label: "ইংরেজি (1|)" },
            ].map(({ v, label }) => (React.createElement("button", { key: v, onClick: () => onChange(Object.assign(Object.assign({}, q), { mcqNumStyle: v })), className: `px-2 py-0.5 rounded text-xs font-medium border transition-colors ${numStyle === v ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"}`, style: BN }, label)))),
        React.createElement("div", { className: "flex items-center gap-1.5 flex-wrap" },
            React.createElement("span", { className: "text-xs text-gray-500 shrink-0", style: BN }, "\u09AC\u09BF\u0995\u09B2\u09CD\u09AA:"),
            React.createElement(McqOptStyleButtons, { value: optStyle, onPick: v => onChange(Object.assign(Object.assign({}, q), { mcqOptStyle: v })), circle: circleStyle, onCircle: v => onChange(Object.assign(Object.assign({}, q), { mcqCircleStyle: v })), bold: circleBold, onBold: v => onChange(Object.assign(Object.assign({}, q), { mcqCircleBold: v })) })),
        React.createElement("div", { className: "flex items-center gap-1.5 flex-wrap" },
            React.createElement("span", { className: "text-xs text-gray-500 shrink-0", style: BN }, "\u09AC\u09BF\u09A8\u09CD\u09AF\u09BE\u09B8:"),
            [
                { v: "1col", label: "একক কলাম" },
                { v: "2col", label: "দুই কলাম" },
                { v: "4col", label: "চার কলাম" },
            ].map(({ v, label }) => (React.createElement("button", { key: v, onClick: () => onChange(Object.assign(Object.assign({}, q), { mcqLayout: v })), className: `px-2 py-0.5 rounded text-xs font-medium border transition-colors ${layout === v ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"}`, style: BN }, label)))),
        React.createElement("div", { className: "flex items-center gap-2" },
            React.createElement("button", { onClick: () => {
                    var _b, _c, _d;
                    if (!isMulti) {
                        // switch to multi — seed from existing single answer
                        onChange(Object.assign(Object.assign({}, q), { mcqMultiAnswer: true, mcqAnswers: q.mcqAnswer != null ? [q.mcqAnswer] : [] }));
                    }
                    else {
                        // switch to single — keep first selected answer
                        const first = (_d = (_c = ((_b = q.mcqAnswers) !== null && _b !== void 0 ? _b : [])[0]) !== null && _c !== void 0 ? _c : q.mcqAnswer) !== null && _d !== void 0 ? _d : 0;
                        onChange(Object.assign(Object.assign({}, q), { mcqMultiAnswer: false, mcqAnswer: first, mcqAnswers: [] }));
                    }
                }, className: `flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium border transition-colors ${isMulti ? "bg-orange-50 border-orange-400 text-orange-700" : "bg-white text-gray-500 border-gray-300 hover:bg-gray-50"}`, style: BN },
                React.createElement("span", { className: "text-sm leading-none" }, isMulti ? "☑" : "☐"),
                React.createElement("span", null, "\u098F\u0995\u09BE\u09A7\u09BF\u0995 \u0989\u09A4\u09CD\u09A4\u09B0 \u09B8\u09A0\u09BF\u0995"))),
        React.createElement("div", { className: "flex items-center gap-1.5 flex-wrap" },
            React.createElement("button", { type: "button", onClick: () => onChange(Object.assign(Object.assign({}, q), { mcqStarsEnabled: !starsEnabled })), className: `flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium border transition-colors ${starsEnabled ? "bg-emerald-50 border-emerald-500 text-emerald-700" : "bg-white text-gray-500 border-gray-300 hover:bg-gray-50"}`, style: BN }, starsEnabled ? "★ স্টার ON" : "☆ স্টার OFF"),
            starsEnabled && React.createElement("button", { type: "button", onClick: () => setStarCustomizeOpen(!starCustomizeOpen), className: "px-2.5 py-1 rounded text-xs font-medium border border-gray-300 text-gray-600 hover:bg-gray-50", style: BN }, "স্টার কাস্টমাইজেশন"),
            React.createElement("button", { type: "button", onClick: () => onChange(Object.assign(Object.assign({}, q), { mcqCorrectAnswerEnabled: !correctAnswerEnabled })), className: `px-2.5 py-1 rounded text-xs font-medium border transition-colors ${correctAnswerEnabled ? "bg-gray-800 border-gray-800 text-white" : "bg-white text-gray-500 border-gray-300 hover:bg-gray-50"}`, style: BN }, correctAnswerEnabled ? "● উত্তর দেখান ON" : "○ উত্তর দেখান OFF")),
        starsEnabled && starCustomizeOpen && React.createElement("div", { className: "flex items-center gap-1.5 flex-wrap rounded border border-emerald-200 bg-emerald-50 px-2 py-1", style: BN },
            React.createElement("span", { className: "text-xs text-gray-600" }, "স্টার:"),
            [1, 2, 3].map(n => React.createElement("button", { key: n, type: "button", onClick: () => onChange(Object.assign(Object.assign({}, q), { mcqStarCount: n })), className: `px-2 py-0.5 rounded border text-xs ${starCount === n ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-gray-600 border-gray-300"}` }, "★".repeat(n))),
            React.createElement("label", { className: "flex items-center gap-1 text-xs text-gray-600" }, "রং", React.createElement("input", { type: "color", value: starColor, onChange: e => onChange(Object.assign(Object.assign({}, q), { mcqStarColor: e.target.value })), className: "h-5 w-7 cursor-pointer" }))),
        React.createElement("div", { className: "text-xs font-semibold text-gray-500 mt-1", style: BN }, "\u09AC\u09BF\u0995\u09B2\u09CD\u09AA\u09B8\u09AE\u09C2\u09B9:"),
        opts.map((opt, oi) => {
            const isCorrect = correct.includes(oi);
            return (React.createElement("div", { key: opt.id, className: "flex items-center gap-1.5" },
                React.createElement("button", { onClick: () => toggleCorrect(oi), title: isMulti ? "সঠিক উত্তর চিহ্নিত/বাতিল করুন" : "সঠিক উত্তর হিসেবে চিহ্নিত করুন", className: `shrink-0 flex items-center justify-center transition-colors ${isMulti
                        ? `h-4 w-4 rounded border-2 ${isCorrect ? "bg-green-500 border-green-500" : "border-gray-300 hover:border-green-400"}`
                        : `h-4 w-4 rounded-full border-2 ${isCorrect ? "bg-green-500 border-green-500" : "border-gray-300 hover:border-green-400"}`}` }, isMulti && isCorrect && React.createElement("span", { className: "text-white text-[9px] leading-none font-bold" }, "\u2713")),
                circleStyle ? React.createElement(McqCircleBadge, { style: optStyle, idx: oi, bold: circleBold }) : React.createElement("span", { className: `text-xs font-bold text-gray-600 shrink-0 min-w-[22px] ${optStyle === "enclosed" ? "text-sm" : ""}`, style: Object.assign(Object.assign({}, BN), { fontStyle: mcqLabelFontStyle(optStyle) }) }, mcqOptLabel(optStyle, oi)),
                React.createElement(RichInlineField, { value:opt.text||"", multiline:true, placeholder:`বিকল্প ${oi + 1}...`, onChange: text => updOpt(opt.id, text), className:`${WB} flex-1`, style:BN }),
                React.createElement("button", { onClick: () => delOpt(opt.id), disabled: opts.length <= 2, title: "বিকল্প মুছুন", className: "p-1.5 rounded border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 disabled:opacity-30 shrink-0" },
                    React.createElement(Trash2, { className: "h-3.5 w-3.5" }))));
        }),
        opts.length < 8 && (React.createElement("button", { onClick: addOpt, className: "w-full py-1.5 rounded border border-dashed border-gray-300 text-xs text-gray-500 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 transition-colors", style: BN }, "+ \u09A8\u09A4\u09C1\u09A8 \u09AC\u09BF\u0995\u09B2\u09CD\u09AA \u09AF\u09CB\u0997 \u0995\u09B0\u09C1\u09A8")),
        React.createElement("p", { className: "text-[10px] text-green-700 bg-green-50 border border-green-200 rounded px-2 py-1", style: BN }, isMulti
            ? "☑ বর্গাকার বাক্সে ক্লিক করুন → একাধিক সঠিক উত্তর চিহ্নিত করুন"
            : "🟢 সবুজ বৃত্তে ক্লিক করুন → সঠিক উত্তর চিহ্নিত করুন (উত্তরপত্র তৈরিতে ব্যবহৃত হবে)"),
        React.createElement("button", { onClick: () => onChange(Object.assign(Object.assign({}, q), { mcqStimulusEnabled: !firstStimulusEnabled })), className: `flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium border transition-colors ${firstStimulusEnabled ? "bg-amber-50 border-amber-400 text-amber-700" : "bg-white text-gray-500 border-gray-300 hover:bg-gray-50"}`, style: BN },
            React.createElement("span", { className: "text-sm leading-none" }, firstStimulusEnabled ? "☑" : "☐"),
            React.createElement("span", null, "\u0989\u09A6\u09CD\u09A6\u09C0\u09AA\u0995 \u09AF\u09CB\u0997 \u0995\u09B0\u09C1\u09A8")),
        firstStimulusEnabled && React.createElement(RichInlineField, { value: q.mcqStimulusText || "", multiline: true, placeholder: "উদ্দীপক লিখুন...", onChange: text => onChange(Object.assign(Object.assign({}, q), { mcqStimulusText: text })), className: TA, style: BN }),
        React.createElement("div", { className: "flex items-center gap-2 pt-1 border-t border-gray-100 mt-2" },
            React.createElement("button", { onClick: toggleSecond, className: `flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium border transition-colors ${secondEnabled ? "bg-purple-50 border-purple-400 text-purple-700" : "bg-white text-gray-500 border-gray-300 hover:bg-gray-50"}`, style: BN },
                React.createElement("span", { className: "text-sm leading-none" }, secondEnabled ? "☑" : "☐"),
                React.createElement("span", null, "\u09A6\u09CD\u09AC\u09BF\u09A4\u09C0\u09AF\u09BC Main Question Title \u09AF\u09CB\u0997 \u0995\u09B0\u09C1\u09A8"))),
        secondEnabled && React.createElement("div", { className: "space-y-2 pl-2 border-l-2 border-purple-200" },
            React.createElement(RichInlineField, { value: q.mcqSecondText || "", multiline: true, placeholder: "দ্বিতীয় Main Question লিখুন...", onChange: text => onChange(Object.assign(Object.assign({}, q), { mcqSecondText: text })), className: TA, style: BN }),
            React.createElement("div", { className: "flex items-center gap-1.5 flex-wrap" },
                React.createElement("span", { className: "text-xs text-gray-500 shrink-0", style: BN }, "\u09AC\u09BF\u0995\u09B2\u09CD\u09AA:"),
                React.createElement(McqOptStyleButtons, { value: secondOptStyle, onPick: v => onChange(Object.assign(Object.assign({}, q), { mcqSecondOptStyle: v })), circle: secondCircleStyle, onCircle: v => onChange(Object.assign(Object.assign({}, q), { mcqSecondCircleStyle: v })), bold: secondCircleBold, onBold: v => onChange(Object.assign(Object.assign({}, q), { mcqSecondCircleBold: v })) })),
            React.createElement("div", { className: "flex items-center gap-1.5 flex-wrap" },
                React.createElement("span", { className: "text-xs text-gray-500 shrink-0", style: BN }, "\u09AC\u09BF\u09A8\u09CD\u09AF\u09BE\u09B8:"),
                [
                    { v: "1col", label: "একক কলাম" },
                    { v: "2col", label: "দুই কলাম" },
                    { v: "4col", label: "চার কলাম" },
                ].map(({ v, label }) => (React.createElement("button", { key: v, onClick: () => onChange(Object.assign(Object.assign({}, q), { mcqSecondLayout: v })), className: `px-2 py-0.5 rounded text-xs font-medium border transition-colors ${secondLayout === v ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"}`, style: BN }, label)))),
            secondOpts.map((opt, oi) => (React.createElement("div", { key: opt.id, className: "flex items-center gap-1.5" },
                secondCircleStyle ? React.createElement(McqCircleBadge, { style: secondOptStyle, idx: oi, bold: secondCircleBold }) : React.createElement("span", { className: `text-xs font-bold text-gray-600 shrink-0 min-w-[22px] ${secondOptStyle === "enclosed" ? "text-sm" : ""}`, style: Object.assign(Object.assign({}, BN), { fontStyle: mcqLabelFontStyle(secondOptStyle) }) }, mcqOptLabel(secondOptStyle, oi)),
                React.createElement(RichInlineField, { value: opt.text || "", multiline:true, placeholder: `বিকল্প ${oi + 1}...`, onChange: text => updSecondOpt(opt.id, text), className: `${WB} flex-1`, style: BN }),
                React.createElement("button", { onClick: () => delSecondOpt(opt.id), disabled: secondOpts.length <= 1, title: "বিকল্প মুছুন", className: "p-1.5 rounded border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 disabled:opacity-30 shrink-0" },
                    React.createElement(Trash2, { className: "h-3.5 w-3.5" }))))),
            secondOpts.length < 8 && (React.createElement("button", { onClick: addSecondOpt, className: "w-full py-1.5 rounded border border-dashed border-gray-300 text-xs text-gray-500 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 transition-colors", style: BN }, "+ \u09A8\u09A4\u09C1\u09A8 \u09AC\u09BF\u0995\u09B2\u09CD\u09AA \u09AF\u09CB\u0997 \u0995\u09B0\u09C1\u09A8")),
            React.createElement("button", { onClick: () => onChange(Object.assign(Object.assign({}, q), { mcqSecondStimulusEnabled: !secondStimulusEnabled })), className: `flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium border transition-colors ${secondStimulusEnabled ? "bg-amber-50 border-amber-400 text-amber-700" : "bg-white text-gray-500 border-gray-300 hover:bg-gray-50"}`, style: BN },
                React.createElement("span", { className: "text-sm leading-none" }, secondStimulusEnabled ? "☑" : "☐"),
                React.createElement("span", null, "\u0989\u09A6\u09CD\u09A6\u09C0\u09AA\u0995 \u09AF\u09CB\u0997 \u0995\u09B0\u09C1\u09A8")),
            secondStimulusEnabled && React.createElement(RichInlineField, { value: q.mcqSecondStimulusText || "", multiline: true, placeholder: "উদ্দীপক লিখুন...", onChange: text => onChange(Object.assign(Object.assign({}, q), { mcqSecondStimulusText: text })), className: TA, style: BN }))));
}
function MatchingEditor({ q, onChange }) {
    const add = () => onChange(Object.assign(Object.assign({}, q), { matchPairs: [...q.matchPairs, { id: uid(), left: "", right: "" }] }));
    const del = (id) => onChange(Object.assign(Object.assign({}, q), { matchPairs: q.matchPairs.filter(p => p.id !== id) }));
    const upd = (id, f, v) => onChange(Object.assign(Object.assign({}, q), { matchPairs: q.matchPairs.map(p => p.id === id ? Object.assign(Object.assign({}, p), { [f]: v }) : p) }));
    return (React.createElement("div", { className: "space-y-1.5 mt-2" },
        React.createElement(RichInlineField, { value:q.text||"", placeholder:"নির্দেশনা (যেমন: মিলকরণ কর)...", onChange: text => onChange(Object.assign(Object.assign({}, q), { text })), className:TA, style:BN }),
        React.createElement("div", { className: "grid grid-cols-2 gap-1 text-xs font-semibold text-gray-500 px-0.5" },
            React.createElement("span", null, "\u09AC\u09BE\u09AE\u09AA\u09BE\u09B6"),
            React.createElement("span", null, "\u09A1\u09BE\u09A8\u09AA\u09BE\u09B6")),
        q.matchPairs.map((p, pi) => (React.createElement("div", { key: p.id, className: "flex items-center gap-1.5" },
            React.createElement("span", { className: "text-xs text-gray-400 min-w-[14px]" },
                BN_LETTERS[pi] || pi + 1,
                ")"),
            React.createElement(RichInlineField, { value:p.left||"", multiline:true, placeholder:"বামপাশ", onChange: text => upd(p.id,"left",text), className:`${WB} flex-1`, style:BN }),
            React.createElement("span", { className: "text-xs text-gray-400 min-w-[18px] text-center" },
                BN_NUMS[pi] || pi + 1,
                ")"),
            React.createElement(RichInlineField, { value:p.right||"", multiline:true, placeholder:"ডানপাশ", onChange: text => upd(p.id,"right",text), className:`${WB} flex-1`, style:BN }),
            React.createElement("button", { onClick: () => del(p.id), disabled: q.matchPairs.length <= 1, className: "p-1.5 shrink-0 inline-flex items-center justify-center rounded border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 disabled:opacity-40", style: { opacity: 1, visibility: "visible", display: "inline-flex" }, title: "সারি মুছুন", "aria-label": "সারি মুছুন" },
                React.createElement(Trash2, { className: "h-3.5 w-3.5" }))))),
        React.createElement("button", { onClick: add, className: "w-full py-1.5 rounded border border-dashed border-gray-300 text-xs text-gray-500 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 transition-colors" }, "+ \u09B8\u09BE\u09B0\u09BF \u09AF\u09CB\u0997 \u0995\u09B0\u09C1\u09A8")));
}
function MathWorkshopEditor({ q, onChange }) {
    const rows = Array.isArray(q.workshopSubs) && q.workshopSubs.length ? q.workshopSubs : [{ id: uid(), text: "" }];
    const refs = useRef({});
    const setRows = (next) => onChange(Object.assign(Object.assign({}, q), { workshopSubs: next }));
    const insert = (rowId, value) => {
        const el = refs.current[rowId];
        const row = rows.find(r => r.id === rowId);
        if (!row) return;
        const start = el && typeof el.selectionStart === "number" ? el.selectionStart : String(row.text || "").length;
        const end = el && typeof el.selectionEnd === "number" ? el.selectionEnd : start;
        const text = String(row.text || "");
        setRows(rows.map(r => r.id === rowId ? Object.assign(Object.assign({}, r), { text: text.slice(0, start) + value + text.slice(end) }) : r));
        requestAnimationFrame(() => { const target = refs.current[rowId]; if (!target) return; target.focus({ preventScroll: true }); const pos = start + value.length; try { target.setSelectionRange(pos, pos); } catch (_) {} });
    };
    const updateText = (rowId, text) => setRows(rows.map(r => r.id === rowId ? Object.assign(Object.assign({}, r), { text }) : r));
    const addRow = () => setRows([...rows, { id: uid(), text: "" }]);
    const removeRow = (rowId) => { if (rows.length > 1) setRows(rows.filter(r => r.id !== rowId)); };
    const moveRow = (idx, dir) => { const ni = idx + dir; if (ni < 0 || ni >= rows.length) return; const next = [...rows]; [next[idx], next[ni]] = [next[ni], next[idx]]; setRows(next); };
    const styles = [["bn-alpha", "ক), খ), গ), ঘ)"], ["bn-num", "১), ২), ৩), ৪)"], ["en-alpha", "A), B), C), D)"], ["en-num", "1), 2), 3), 4)"]];
    const tools = [["[□]", "[[BLANK]]"], ["+", " + "], ["−", " − "], ["×", " × "], ["÷", " ÷ "], ["=", " = "]];
    const quickInsert = (e, rowId, value) => {
        e.preventDefault();
        e.stopPropagation();
        insert(rowId, value);
    };
    return React.createElement("div", { className: "mt-2 space-y-2" },
        React.createElement("div", null, React.createElement("div", { className: "text-xs text-gray-500 mb-1", style: BN }, "নির্দেশনা"), React.createElement("input", { defaultValue: stripRichText(q.text) || "নিচের ফাঁকা ঘরগুলো পূরণ করো:", onChange: e => onChange(Object.assign(Object.assign({}, q), { text: e.target.value })), className: `w-full ${B}`, style: BN })),
        React.createElement("div", { className: "flex flex-wrap items-center gap-1.5" }, React.createElement("span", { className: "text-xs text-gray-500", style: BN }, "সিরিয়াল:"), styles.map(([v, label]) => React.createElement("button", { key: v, type: "button", onClick: () => onChange(Object.assign(Object.assign({}, q), { workshopNumStyle: v })), className: `px-2 py-1 rounded border text-[10px] font-semibold ${(q.workshopNumStyle || "bn-num") === v ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-300"}`, style: BN }, label))),
        React.createElement("div", { className: "space-y-2" }, rows.map((row, idx) => React.createElement("div", { key: row.id, className: "rounded-lg border border-gray-200 bg-white p-2" },
            React.createElement("div", { className: "flex items-center justify-between gap-2 mb-1" }, React.createElement("span", { className: "text-[11px] font-semibold text-gray-500", style: BN }, `উপ-প্রশ্ন ${idx + 1}`), React.createElement("div", { className: "flex items-center gap-1" }, React.createElement("button", { type: "button", onClick: () => moveRow(idx, -1), disabled: idx === 0, className: "px-1.5 py-1 rounded border text-xs disabled:opacity-30" }, "↑"), React.createElement("button", { type: "button", onClick: () => moveRow(idx, 1), disabled: idx === rows.length - 1, className: "px-1.5 py-1 rounded border text-xs disabled:opacity-30" }, "↓"), React.createElement("button", { type: "button", onClick: () => removeRow(row.id), disabled: rows.length <= 1, className: "px-2 py-1 rounded border border-red-300 bg-red-50 text-red-600 font-bold text-sm opacity-100 hover:bg-red-100 hover:text-red-700 transition-colors" , title: "উপ-প্রশ্ন মুছুন", "aria-label": "উপ-প্রশ্ন মুছুন" }, "❌"))),
            React.createElement("textarea", {
                ref: el => { refs.current[row.id] = el; },
                defaultValue: stripRichText(row.text),
                rows: 2,
                onChange: e => updateText(row.id, e.target.value),
                onSelect: e => { refs.current[row.id] = e.currentTarget; },
                placeholder: "যেমন: ৮২ + [□] =",
                className: `w-full ${TA}`,
                style: Object.assign(Object.assign({}, BN), {
                    fontSize: "14px",
                    lineHeight: 1.7,
                    minHeight: "58px",
                    touchAction: "manipulation"
                })
            }),
            React.createElement("div", { className: "math-workshop-quick flex items-center gap-1 mt-1 overflow-x-auto pb-0.5", style: { WebkitOverflowScrolling: "touch", touchAction: "pan-x" } }, tools.map(([label, value]) => React.createElement("button", {
                key: label,
                type: "button",
                title: label === "[□]" ? "ফাঁকা বক্স যোগ করুন" : `${label} চিহ্ন যোগ করুন`,
                onPointerDown: e => quickInsert(e, row.id, value),
                onMouseDown: e => e.preventDefault(),
                className: "shrink-0 min-w-[44px] h-10 px-2 rounded-lg border border-gray-300 bg-gray-50 hover:bg-blue-50 active:bg-blue-100 text-base font-bold text-gray-700 touch-manipulation select-none"
            }, label)))
        ))),
        React.createElement("button", { type: "button", onClick: addRow, className: "w-full py-2 rounded-lg border border-dashed border-blue-300 text-blue-600 text-xs font-semibold hover:bg-blue-50", style: BN }, "+ উপ-প্রশ্ন যোগ করুন")
    );
}

function MathSubQuestionsEditor({ q, onChange }) {
    const subs = Array.isArray(q.mathSubs) ? q.mathSubs : [];
    const style = q.mathSubStyle || "bn-alpha";
    const labelFor = i => style === "en-alpha" ? `${String.fromCharCode(65+i)})` : style === "en-num" ? `${i+1})` : style === "bn-num" ? `${BN_NUMS[i] || i+1})` : `${BN_LETTERS[i] || i+1})`;
    const update = (id, patch) => onChange(Object.assign(Object.assign({}, q), { mathSubs: subs.map(s => s.id===id ? Object.assign(Object.assign({},s),patch) : s) }));
    const add = () => onChange(Object.assign(Object.assign({}, q), { mathSubs: [...subs, { id: uid(), text: "", marks: "" }] }));
    const remove = id => onChange(Object.assign(Object.assign({}, q), { mathSubs: subs.filter(s => s.id!==id) }));
    return React.createElement("div", { className:"mt-3 space-y-2", style:BN },
        React.createElement("div", { className:"flex items-center gap-1.5 flex-wrap" },
            React.createElement("span", { className:"text-xs text-gray-500 shrink-0" }, "উপ-প্রশ্ন নম্বরিং:"),
            [["bn-alpha","ক, খ, গ"],["en-alpha","A, B, C"],["bn-num","১, ২, ৩"],["en-num","1, 2, 3"]].map(([v,l])=>React.createElement("button", { key:v, type:"button", onClick:()=>onChange(Object.assign(Object.assign({},q),{mathSubStyle:v})), className:`px-2 py-0.5 rounded text-xs font-medium border ${style===v?"bg-blue-600 text-white border-blue-600":"bg-white text-gray-600 border-gray-300"}` },l))),
        React.createElement(SubLayoutButtons, { value: q.subLayout, onSelect: v => onChange(Object.assign(Object.assign({}, q), { subLayout: v })) }),
        subs.map((sub,i)=>React.createElement("div", { key:sub.id, className:"flex items-center gap-1.5" },
            React.createElement("span", { className:"font-bold text-gray-600 min-w-[24px] text-center" }, labelFor(i)),
            React.createElement(RichInlineField, { value:sub.text||"", multiline:true, placeholder:"", onChange:text=>update(sub.id,{text}), className:`${WB} flex-1`, style:BN }),
            React.createElement("input", { value:sub.marks||"", placeholder:"নম্বর", onChange:e=>update(sub.id,{marks:e.target.value}), className:`w-14 ${B} text-center`, style:BN }),
            React.createElement("button", { type:"button", onClick:()=>remove(sub.id), className:"p-1.5 rounded border border-red-200 bg-red-50 text-red-600 hover:bg-red-100", title:"উপ-প্রশ্ন মুছুন" }, React.createElement(XIcon,{className:"h-3.5 w-3.5"})))),
        React.createElement("button", { type:"button", onClick:add, className:"w-full py-1.5 rounded border border-dashed border-gray-300 text-xs text-gray-500 hover:bg-blue-50 hover:border-blue-300" }, "+ উপ-প্রশ্ন যোগ করুন"));
}

function ArabicSubQuestionsEditor({ q, onChange }) {
    const subs = Array.isArray(q.arabicSubs) ? q.arabicSubs : [];
    const style = q.arabicSubStyle || "letter";
    const labelFor = i => style === "number" ? `(${toAr(i + 1)})` : `(${ARABIC_SUB_LETTERS[i] || String(i + 1)})`;
    const update = (id, patch) => onChange(Object.assign(Object.assign({}, q), { arabicSubs: subs.map(s => s.id === id ? Object.assign(Object.assign({}, s), patch) : s) }));
    const add = () => onChange(Object.assign(Object.assign({}, q), { arabicSubs: [...subs, { id: uid(), text: "", marks: "" }] }));
    const remove = id => onChange(Object.assign(Object.assign({}, q), { arabicSubs: subs.filter(s => s.id !== id) }));
    return React.createElement("div", { className: "mt-2 space-y-2", style: Object.assign({}, BN, { direction: "rtl" }) },
        React.createElement("div", { className: "flex items-center gap-1.5 flex-wrap", style: { direction: "rtl" } },
            React.createElement("span", { className: "text-xs text-gray-500 shrink-0" }, "উপ-প্রশ্ন নম্বরিং:"),
            [["letter", "أ، ب، ت، ث، ج"], ["number", "١، ٢، ٣، ٤، ٥"]].map(([v, label]) => React.createElement("button", { key: v, type: "button", onClick: () => onChange(Object.assign(Object.assign({}, q), { arabicSubStyle: v })), className: `px-2 py-0.5 rounded text-xs font-medium border ${style === v ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-300"}` }, label))),
        React.createElement("div", { style: { direction: "ltr" } },
            React.createElement(SubLayoutButtons, { value: q.subLayout, onSelect: v => onChange(Object.assign(Object.assign({}, q), { subLayout: v })) })),
        subs.map((sub, i) => React.createElement("div", { key: sub.id, className: "flex items-start gap-1.5", style: { direction: "rtl" } },
            React.createElement("span", { className: "text-xs font-bold text-gray-500 mt-2 min-w-[28px] text-center", dir: "rtl" }, labelFor(i)),
            React.createElement(RichInlineField, { value: sub.text || "", multiline:true, placeholder: "উপ-প্রশ্নের আরবি বাক্য...", onChange: text => update(sub.id, { text }), className: `${TA} flex-1`, style: { direction: "rtl", textAlign: "right", fontFamily: "'Noto Naskh Arabic','Hind Siliguri',sans-serif" } }),
            React.createElement("input", { value: sub.marks || "", placeholder: "নম্বর", onChange: e => update(sub.id, { marks: e.target.value }), className: `w-14 ${B} text-center mt-0.5`, style: BN }),
            React.createElement("button", { type: "button", onClick: () => remove(sub.id), className: "p-1.5 rounded border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 shrink-0", title: "উপ-প্রশ্ন মুছুন" }, React.createElement(XIcon, { className: "h-3.5 w-3.5" })))),
        React.createElement("button", { type: "button", onClick: add, className: "w-full py-1.5 rounded border border-dashed border-gray-300 text-xs text-gray-500 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 transition-colors" }, "+ উপ-প্রশ্ন যোগ করুন"));
}

function QuestionCard({ q, index, total, onChange, onRemove, onMove, displayIndex }) {
    var _b, _c;
    // displayIndex (optional) overrides only the visible "X নং প্রশ্ন" label —
    // used for pasted column-duplicate questions so the editor list shows the
    // same number as the original (Update 1/F). `index` itself is left
    // untouched since it still drives the real move-up/move-down boundaries.
    const labelIndex = displayIndex != null ? displayIndex : index;
    const showText = ["normal", "fill", "truefalse", "arabic", "qheader", "section"].includes(q.type);
    const ph = q.type === "fill" ? "শূন্যস্থান চিহ্নিত করতে ___ ব্যবহার করুন..." :
        q.type === "truefalse" ? "বিবৃতিটি লিখুন..." :
            q.type === "arabic" ? "اكتب السؤال بالعربية..." :
                q.type === "qheader" ? "শিরোনামের পরে টেক্সট (যেমন: নিচের প্রশ্নগুলোর উত্তর দাও)..." :
                    q.type === "section" ? "বিভাগের নাম (যেমন: ক বিভাগ)..." :
                        "প্রশ্ন লিখুন...";
    return (React.createElement("div", { className: "bg-gray-50 rounded-lg border border-gray-200 p-3" },
        React.createElement("div", { className: "flex items-center gap-2 mb-2 min-w-0 overflow-hidden" },
            React.createElement("span", { className: "text-xs font-bold text-blue-700 whitespace-nowrap", style: (q.questionNumStyle === "custom" && String(q.questionCustomNumber || "").trim()) ? { maxWidth: "6.5rem", overflow: "hidden", textOverflow: "ellipsis" } : undefined },
                (q.questionNumStyle === "custom" && String(q.questionCustomNumber || "").trim())
                    ? String(q.questionCustomNumber).trim()
                    : `${toBn(labelIndex + 1)} \u09A8\u0982 \u09AA\u09CD\u09B0\u09B6\u09CD\u09A8:`),
            React.createElement("select", { value: q.type, onChange: e => {
                const nextType = e.target.value;
                const next = Object.assign(Object.assign({}, q), { type: nextType });
                if (nextType === "mathworkshop" && !Array.isArray(next.workshopSubs)) {
                    next.text = next.text || "নিচের ফাঁকা ঘরগুলো পূরণ করো:";
                    next.workshopSubs = [{ id: uid(), text: "৮২ + [[BLANK]] =" }, { id: uid(), text: "[[BLANK]] − ৫ =" }, { id: uid(), text: "৮ × [[BLANK]] =" }, { id: uid(), text: "১৮ ÷ [[BLANK]] =" }, { id: uid(), text: "[[BLANK]] + ৭ =" }];
                    next.workshopNumStyle = "bn-num";
                }
                if (nextType === "arabic" && !Array.isArray(next.arabicSubs)) {
                    next.arabicSubStyle = "letter";
                    next.arabicSubs = Array.from({ length: 5 }, () => ({ id: uid(), text: "" }));
                }
                onChange(next);
            }, className: "flex-1 min-w-0 px-2 py-1 text-xs rounded border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700", style: BN }, Object.entries(TYPE_LABELS).map(([v, l]) => (React.createElement("option", { key: v, value: v }, l)))),
            React.createElement("select", { value: q.questionNumStyle && /^ar-letter/.test(q.questionNumStyle) ? "ar-letter" : (q.questionNumStyle || "legacy-bn"), onChange: e => onChange(Object.assign(Object.assign({}, q), { questionNumStyle: e.target.value })), className: "w-12 min-w-[48px] px-1 py-1 text-xs rounded border border-gray-200 bg-white text-gray-700 shrink-0 text-center overflow-hidden", title: "প্রশ্নের নম্বরের ধরন", style: BN },
                React.createElement("option", { value: "legacy-bn" }, "১ নং প্রশ্ন"),
                React.createElement("option", { value: "bn-dot" }, "১."),
                React.createElement("option", { value: "en-dot" }, "1."),
                React.createElement("option", { value: "ar-dot" }, "١."),
                React.createElement("option", { value: "q-en" }, "Q1."),
                React.createElement("option", { value: "ar-letter" }, "أ."),
                React.createElement("option", { value: "custom" }, "কাস্টম লেখা যোগ করুন")),
            React.createElement("div", { className: "flex items-center gap-0.5 shrink-0" },
                React.createElement("button", { onClick: () => onMove(-1), disabled: index === 0, className: "p-1 rounded hover:bg-gray-200 disabled:opacity-30 text-gray-500" },
                    React.createElement(ChevronUp, { className: "h-3.5 w-3.5" })),
                React.createElement("button", { onClick: () => onMove(1), disabled: index === total - 1, className: "p-1 rounded hover:bg-gray-200 disabled:opacity-30 text-gray-500" },
                    React.createElement(ChevronDown, { className: "h-3.5 w-3.5" })),
                React.createElement("button", { type: "button", onClick: onRemove, title: "প্রশ্ন মুছুন", "aria-label": "প্রশ্ন মুছুন", className: "inline-flex items-center gap-1 px-2 py-1 rounded-md border border-red-200 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white font-semibold text-xs transition-colors shrink-0 whitespace-nowrap shadow-sm", style: { opacity: 1, visibility: "visible", display: "inline-flex" } },
                    React.createElement(Trash2, { className: "h-3.5 w-3.5" }), "মুছুন"))),
        q.questionNumStyle === "custom" && React.createElement("div", { className: "flex items-center gap-1.5 mb-2" },
            React.createElement("label", { className: "text-[11px] text-gray-500 shrink-0", style: BN }, "কাস্টম লেখা"),
            React.createElement("input", { type: "text", value: q.questionCustomNumber || "", onChange: e => onChange(Object.assign(Object.assign({}, q), { questionCustomNumber: e.target.value })), placeholder: "যেমন: প্রশ্ন-১, অধ্যায়-১, A-1, ১ম প্রশ্ন", className: "flex-1 min-w-0 px-2 py-1 text-xs rounded border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700", style: BN })),
        showText && (React.createElement(RichQuestionField, { value:q.text||"", rows:2, placeholder:ph, onChange:text=>onChange(Object.assign(Object.assign({},q),{text})), className:`${TA} mb-2`, style:Object.assign({},BN,(q.type === "arabic" ? {direction:"rtl",textAlign:"right",fontFamily:"'Noto Naskh Arabic','Hind Siliguri',sans-serif"} : {})) })),
        q.type === "arabic" && React.createElement(QuestionTableEditor, { q: q, onChange: onChange, kind: "arabic" }),
        q.type === "arabic" && React.createElement(ArabicSubQuestionsEditor, { q: q, onChange: onChange }),
        q.type === "sub" && React.createElement(SubPartsEditor, { q: q, onChange: onChange }),
        q.type === "matching" && React.createElement(MatchingEditor, { q: q, onChange: onChange }),
        q.type === "box" && (React.createElement("div", { className: "space-y-2 mt-2" },
            React.createElement(RichQuestionField, { value:q.text||"", rows:2, placeholder:"\u09AA\u09CD\u09B0\u09B6\u09CD\u09A8 \u09B2\u09BF\u0996\u09C1\u09A8 (\u0990\u099A\u09CD\u099B\u09BF\u0995)...", onChange: text => onChange(Object.assign(Object.assign({}, q), { text })), className:TA, style:BN }),
            React.createElement(NumInput, { label: "\u09AC\u09BE\u0995\u09CD\u09B8\u09C7\u09B0 \u09B8\u0982\u0996\u09CD\u09AF\u09BE", value: q.boxCount, min: 1, max: 30, onChange: v => onChange(Object.assign(Object.assign({}, q), { boxCount: v })) }))),
        q.type === "mathbox" && (React.createElement("div", { className: "space-y-2 mt-2" },
            React.createElement(RichQuestionField, { value:q.text||"", rows:2, placeholder:"\u09AA\u09CD\u09B0\u09B6\u09CD\u09A8 \u09B2\u09BF\u0996\u09C1\u09A8 (\u0990\u099A\u09CD\u099B\u09BF\u0995)...", onChange: text => onChange(Object.assign(Object.assign({}, q), { text })), className:TA, style:BN }),
            React.createElement(NumInput, { label: "\u0998\u09B0\u09C7\u09B0 \u09B8\u0982\u0996\u09CD\u09AF\u09BE", value: q.boxCount, min: 1, max: 20, onChange: v => onChange(Object.assign(Object.assign({}, q), { boxCount: v })) }))),
        q.type === "cellgrid" && (React.createElement("div", { className: "space-y-2 mt-2" },
            React.createElement(RichQuestionField, { value:q.text||"", rows:2, placeholder:"\u09AF\u09C7\u09AE\u09A8: \u0995 \u09A5\u09C7\u0995\u09C7 \u09CE \u09AA\u09B0\u09CD\u09AF\u09A8\u09CD\u09A4 \u09B2\u09BF\u0996\u09CB...", onChange: text => onChange(Object.assign(Object.assign({}, q), { text })), className:TA, style:BN }),
            React.createElement(NumInput, { label: "\u09B8\u09BE\u09B0\u09BF (rows)", value: q.gridRows, min: 1, max: 8, onChange: v => onChange(Object.assign(Object.assign({}, q), { gridRows: v })) }),
            React.createElement(NumInput, { label: "\u0995\u09B2\u09BE\u09AE (cols)", value: q.gridCols, min: 2, max: 20, onChange: v => onChange(Object.assign(Object.assign({}, q), { gridCols: v })) }))),
        q.type === "writelines" && (React.createElement("div", { className: "space-y-2 mt-2" },
            React.createElement(RichQuestionField, { value:q.text||"", rows:2, placeholder:"\u09A8\u09BF\u09B0\u09CD\u09A6\u09C7\u09B6\u09A8\u09BE \u09B2\u09BF\u0996\u09C1\u09A8...", onChange: text => onChange(Object.assign(Object.assign({}, q), { text })), className:TA, style:BN }),
            React.createElement(NumInput, { label: "\u09B0\u09C7\u0996\u09BE\u09B0 \u09B8\u0982\u0996\u09CD\u09AF\u09BE", value: q.lineCount, min: 1, max: 20, onChange: v => onChange(Object.assign(Object.assign({}, q), { lineCount: v })) }))),
        q.type === "numboxes" && (React.createElement("div", { className: "space-y-2 mt-2" },
            React.createElement(RichQuestionField, { value:q.text||"", rows:2, placeholder:"\u09AF\u09C7\u09AE\u09A8: \u09E7 \u09A5\u09C7\u0995\u09C7 \u09E8\u09E6 \u09AA\u09B0\u09CD\u09AF\u09A8\u09CD\u09A4 \u09B2\u09BF\u0996\u09CB...", onChange: text => onChange(Object.assign(Object.assign({}, q), { text })), className:TA, style:BN }),
            React.createElement(NumInput, { label: "\u09AA\u09CD\u09B0\u09A4\u09BF \u09B8\u09BE\u09B0\u09BF\u09A4\u09C7 \u09AC\u09BE\u0995\u09CD\u09B8", value: q.boxCount, min: 1, max: 15, onChange: v => onChange(Object.assign(Object.assign({}, q), { boxCount: v })) }),
            React.createElement(NumInput, { label: "\u09B8\u09BE\u09B0\u09BF\u09B0 \u09B8\u0982\u0996\u09CD\u09AF\u09BE (rows)", value: q.boxRows, min: 1, max: 5, onChange: v => onChange(Object.assign(Object.assign({}, q), { boxRows: v })) }))),
        q.type === "mathgrid" && (React.createElement("div", { className: "space-y-2 mt-2" },
            React.createElement(RichQuestionField, { value:q.text||"", rows:2, placeholder:"\u09AA\u09CD\u09B0\u09B6\u09CD\u09A8 \u09B2\u09BF\u0996\u09C1\u09A8 (\u0990\u099A\u09CD\u099B\u09BF\u0995)...", onChange: text => onChange(Object.assign(Object.assign({}, q), { text })), className:TA, style:BN }),
            React.createElement(NumInput, { label: "\u09B8\u09BE\u09B0\u09BF (rows)", value: q.gridRows, min: 2, max: 20, onChange: v => onChange(Object.assign(Object.assign({}, q), { gridRows: v })) }),
            React.createElement(NumInput, { label: "\u0995\u09B2\u09BE\u09AE (cols)", value: q.gridCols, min: 2, max: 30, onChange: v => onChange(Object.assign(Object.assign({}, q), { gridCols: v })) }))),
        q.type === "vertmath" && (() => {
            const setN = (ni, v) => {
                const n = [...q.mathNumbers];
                n[ni] = v;
                onChange(Object.assign(Object.assign({}, q), { mathNumbers: n }));
            };
            return (React.createElement("div", { className: "space-y-2 mt-2" },
                React.createElement(RichQuestionField, { value:q.text||"", rows:1, placeholder:"\u0985\u0999\u09CD\u0995\u09C7\u09B0 \u09A8\u09BF\u09B0\u09CD\u09A6\u09C7\u09B6\u09A8\u09BE (\u0990\u099A\u09CD\u099B\u09BF\u0995)...", onChange: text => onChange(Object.assign(Object.assign({}, q), { text })), className:TA, style:BN }),
                React.createElement("div", { className: "flex items-center gap-2" },
                    React.createElement("label", { className: "text-xs text-gray-500 whitespace-nowrap" }, "\u0985\u09AA\u09BE\u09B0\u09C7\u099F\u09B0:"),
                    ["+", "−", "×", "÷"].map(op => (React.createElement("button", { key: op, onClick: () => onChange(Object.assign(Object.assign({}, q), { mathOp: op })), className: `w-9 h-9 rounded border text-sm font-bold transition-colors ${q.mathOp === op ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"}` }, op)))),
                [0, 1, 2].map(ni => (q.mathOp === "÷" && ni === 2 ? null : (React.createElement("div", { key: ni, className: "flex items-center gap-2" },
                    React.createElement("span", { className: "text-xs text-gray-500 min-w-[52px]" }, ni === 0 ? "প্রথম:" : ni === 1 ? (q.mathOp === "÷" ? "ভাজক:" : "দ্বিতীয়:") : "তৃতীয়:"),
                    React.createElement("input", { defaultValue: q.mathNumbers[ni], placeholder: ni === 0 ? "যেমন: ৩৪৫" : "যেমন: ২৩১", onChange: e => setN(ni, e.target.value), className: `flex-1 ${B}`, style: BN })))))));
        })(),
        q.type === "math" && React.createElement(React.Fragment, null,
            React.createElement(MathTokensEditor, { q: q, onChange: onChange }),
            React.createElement(MathSubQuestionsEditor, { q: q, onChange: onChange })),
        q.type === "mathworkshop" && React.createElement(MathWorkshopEditor, { q: q, onChange: onChange }),
        q.type === "wordmeaning" && (React.createElement("div", { className: "mt-2 space-y-2" },
            React.createElement("div", null,
                React.createElement("div", { className: "text-xs text-gray-500 mb-1", style: BN }, "\u09A8\u09BF\u09B0\u09CD\u09A6\u09C7\u09B6\u09A8\u09BE"),
                React.createElement(RichInlineField, { value:q.text||"শব্দার্থ লেখো: (যে কোনো ৫ টি)", placeholder:"শব্দার্থ লেখো...", onChange: text => onChange(Object.assign(Object.assign({}, q), { text })), className:`w-full ${B}`, style:BN })),
            React.createElement("div", null,
                React.createElement("div", { className: "text-xs text-gray-500 mb-1", style: BN }, "\u09B6\u09AC\u09CD\u09A6 (\u0995\u09AE\u09BE \u09A6\u09BF\u09AF\u09BC\u09C7 \u0986\u09B2\u09BE\u09A6\u09BE \u0995\u09B0\u09C1\u09A8)"),
                React.createElement(RichInlineField, { value:q.wordsRaw||"", multiline:true, placeholder:"আহরণ, বুনি, পাখা, পরাগ, চাষি, ক্ষত", onChange: text => onChange(Object.assign(Object.assign({}, q), { wordsRaw: text })), className:`w-full ${B}`, style:Object.assign({},BN,{minHeight:"68px"}) })),
            React.createElement("label", { className: "flex items-center gap-2 cursor-pointer" },
                React.createElement("button", { type: "button", onClick: () => onChange(Object.assign(Object.assign({}, q), { answerLines: !q.answerLines })), className: `px-2 py-1 rounded text-[10px] font-semibold border transition-colors ${q.answerLines ? "bg-teal-600 text-white border-teal-600" : "bg-white text-gray-400 border-gray-300"}` }, q.answerLines ? "ON" : "OFF"),
                React.createElement("span", { className: "text-xs text-gray-600", style: BN }, "\u0989\u09A4\u09CD\u09A4\u09B0 \u09B2\u09C7\u0996\u09BE\u09B0 \u09B2\u09BE\u0987\u09A8")))),
        q.type === "fillbank" && React.createElement(FillBankEditor, { q: q, onChange: onChange }),
        q.type === "imageq" && (React.createElement("div", { className: "space-y-2 mt-2" },
            React.createElement(RichQuestionField, { value:q.text||"", rows:2, placeholder:"\u09A8\u09BF\u09B0\u09CD\u09A6\u09C7\u09B6\u09A8\u09BE \u09B2\u09BF\u0996\u09C1\u09A8 (\u09AF\u09C7\u09AE\u09A8: \u099B\u09AC\u09BF \u09A6\u09C7\u0996\u09C7 \u09A8\u09BE\u09AE\u0997\u09C1\u09B2\u09CB \u09B2\u09BF\u0996\u09CB)...", onChange: text => onChange(Object.assign(Object.assign({}, q), { text })), className:TA, style:BN }),
            React.createElement("div", { className: "flex items-center gap-1.5" },
                React.createElement("span", { className: "text-xs text-gray-500 shrink-0" }, "\u099B\u09AC\u09BF\u09B0 \u0986\u0995\u09BE\u09B0:"),
                ["small", "medium", "large"].map(sz => {
                    var _b;
                    return (React.createElement("button", { key: sz, onClick: () => onChange(Object.assign(Object.assign({}, q), { imgSize: sz })), className: `px-2 py-0.5 rounded text-xs font-medium border transition-colors ${((_b = q.imgSize) !== null && _b !== void 0 ? _b : "medium") === sz ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"}` }, sz === "small" ? "ছোট" : sz === "medium" ? "মাঝারি" : "বড়"));
                })),
            React.createElement("label", { className: "w-full flex items-center justify-center gap-2 py-2 rounded border-2 border-dashed border-blue-200 text-blue-600 hover:bg-blue-50 text-xs cursor-pointer transition-colors" },
                React.createElement(ImageIcon, { className: "h-3.5 w-3.5" }),
                "\u099B\u09AC\u09BF \u09AF\u09CB\u0997 \u0995\u09B0\u09C1\u09A8 (\u098F\u0995\u09BE\u09A7\u09BF\u0995 \u09B8\u09AE\u09CD\u09AD\u09AC)",
                React.createElement("input", { type: "file", accept: "image/*", multiple: true, className: "hidden", onChange: e => {
                        var _b;
                        const files = Array.from((_b = e.target.files) !== null && _b !== void 0 ? _b : []);
                        e.target.value = "";
                        if (!files.length)
                            return;
                        compressImages(files, 500, 0.68).then(srcs => { var _b; return onChange(Object.assign(Object.assign({}, q), { images: [...((_b = q.images) !== null && _b !== void 0 ? _b : []), ...srcs] })); }).catch(err => console.warn("Image compress error:", err));
                    } })),
            ((_b = q.images) !== null && _b !== void 0 ? _b : []).length > 0 && (React.createElement("div", { className: "flex flex-wrap gap-2" }, ((_c = q.images) !== null && _c !== void 0 ? _c : []).map((src, idx) => (React.createElement("div", { key: idx, className: "relative group" },
                React.createElement("img", { src: src, className: "h-16 w-auto rounded border border-gray-200 object-cover" }),
                React.createElement("button", { onClick: () => { var _b; return onChange(Object.assign(Object.assign({}, q), { images: ((_b = q.images) !== null && _b !== void 0 ? _b : []).filter((_, i) => i !== idx) })); }, className: "absolute -top-1.5 -right-1.5 bg-red-500 text-white rounded-full h-4 w-4 text-[10px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" }, "\u00D7")))))))),
        q.type === "subq" && (React.createElement("div", { className: "flex items-center gap-1.5 mt-2" },
            React.createElement("span", { className: "shrink-0 text-xs font-bold text-purple-700 bg-purple-50 border border-purple-200 rounded px-1.5 py-0.5 whitespace-nowrap" }, q.subqPrefix || "ক)"),
            React.createElement(RichQuestionField, { value:q.text||"", rows:2, placeholder:"\u0989\u09AA-\u09AA\u09CD\u09B0\u09B6\u09CD\u09A8 \u09B2\u09BF\u0996\u09C1\u09A8...", onChange: text => onChange(Object.assign(Object.assign({}, q), { text })), className:TA, style:BN }))),
        q.type === "mcq" && React.createElement(MCQEditor, { q: q, onChange: onChange }),
        React.createElement("div", { className: "flex items-center gap-2 mt-2" },
            React.createElement("label", { className: "text-xs text-gray-500 whitespace-nowrap" }, q.type === "sub" ? "মোট নম্বর:" : "নম্বর:"),
            React.createElement("input", { type: "text", defaultValue: q.marks, placeholder: "\u09EB", onChange: e => onChange(Object.assign(Object.assign({}, q), { marks: e.target.value })), className: `w-16 ${B} text-center`, style: BN }))));
}
function FloatingImgOverlay({ img, onUpdate, onDelete }) {
    const selfRef = useRef(null);
    const dragging = useRef(false);
    const resizing = useRef(false);
    const dragStart = useRef({ px: 0, py: 0, ix: 0, iy: 0 });
    const resizeStart = useRef({ px: 0, iw: 0 });
    const [hovered, setHovered] = useState(false);
    const [resizeActive, setResizeActive] = useState(false);
    const showControls = hovered || resizeActive;
    const paperRect = () => {
        var _b;
        const parent = (_b = selfRef.current) === null || _b === void 0 ? void 0 : _b.offsetParent;
        return parent ? parent.getBoundingClientRect() : null;
    };
    const onDragDown = (e) => {
        e.stopPropagation();
        const r = paperRect();
        if (!r)
            return;
        dragging.current = true;
        dragStart.current = { px: e.clientX, py: e.clientY, ix: img.x, iy: img.y };
        e.currentTarget.setPointerCapture(e.pointerId);
    };
    const onDragMove = (e) => {
        if (!dragging.current)
            return;
        const r = paperRect();
        if (!r)
            return;
        const dx = (e.clientX - dragStart.current.px) / r.width * 100;
        const dy = (e.clientY - dragStart.current.py) / r.height * 100;
        onUpdate(img.id, {
            x: Math.max(0, Math.min(100 - img.w, dragStart.current.ix + dx)),
            y: Math.max(0, Math.min(95, dragStart.current.iy + dy)),
        });
    };
    const onDragUp = () => { dragging.current = false; };
    const onResizeDown = (e) => {
        e.stopPropagation();
        resizing.current = true;
        setResizeActive(true);
        resizeStart.current = { px: e.clientX, iw: img.w };
        e.currentTarget.setPointerCapture(e.pointerId);
    };
    const onResizeMove = (e) => {
        if (!resizing.current)
            return;
        const r = paperRect();
        if (!r)
            return;
        const dw = (e.clientX - resizeStart.current.px) / r.width * 100;
        onUpdate(img.id, { w: Math.max(8, Math.min(95, resizeStart.current.iw + dw)) });
    };
    const onResizeUp = () => { resizing.current = false; setResizeActive(false); };
    return (React.createElement("div", { ref: selfRef, style: { position: "absolute", left: `${img.x}%`, top: `${img.y}%`, width: `${img.w}%`, zIndex: 10, touchAction: "none", userSelect: "none" }, onMouseEnter: () => setHovered(true), onMouseLeave: () => setHovered(false), onPointerDown: onDragDown, onPointerMove: onDragMove, onPointerUp: onDragUp, onPointerCancel: onDragUp },
        React.createElement("img", { src: img.src, style: { width: "100%", display: "block", cursor: showControls ? "grab" : "default", pointerEvents: "none" }, draggable: false }),
        showControls && (React.createElement("button", { className: "no-print", onClick: e => { e.stopPropagation(); onDelete(img.id); }, style: { position: "absolute", top: -8, right: -8, background: "#ef4444", color: "#fff", border: "none", borderRadius: "50%", width: 18, height: 18, fontSize: 11, cursor: "pointer", lineHeight: "18px", textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 20 } }, "\u00D7")),
        showControls && (React.createElement("div", { className: "no-print", style: { position: "absolute", bottom: -5, right: -5, width: 14, height: 14, background: "#3b82f6", borderRadius: 3, cursor: "se-resize", zIndex: 20 }, onPointerDown: onResizeDown, onPointerMove: onResizeMove, onPointerUp: onResizeUp, onPointerCancel: onResizeUp }))));
}
function FloatingTableOverlay({ table, onUpdate, onDelete, onEdit }) {
    const selfRef = useRef(null);
    const dragging = useRef(false);
    const dragStart = useRef({ px: 0, py: 0, ix: 0, iy: 0 });
    const [active, setActive] = useState(false);
    const paperRect = () => { var _b; const parent = (_b = selfRef.current) === null || _b === void 0 ? void 0 : _b.offsetParent; return parent ? parent.getBoundingClientRect() : null; };
    const onDragDown = (e) => {
        if (e.target.closest && e.target.closest("button")) return;
        e.stopPropagation();
        const r = paperRect(); if (!r) return;
        dragging.current = true; setActive(true);
        dragStart.current = { px: e.clientX, py: e.clientY, ix: table.x, iy: table.y };
        e.currentTarget.setPointerCapture(e.pointerId);
    };
    const onDragMove = (e) => {
        if (!dragging.current) return;
        const r = paperRect(); if (!r) return;
        const dx = (e.clientX - dragStart.current.px) / r.width * 100;
        const dy = (e.clientY - dragStart.current.py) / r.height * 100;
        onUpdate(table.id, { x: Math.max(0, Math.min(100 - table.w, dragStart.current.ix + dx)), y: Math.max(0, Math.min(96, dragStart.current.iy + dy)) });
    };
    const onDragUp = () => { dragging.current = false; };
    const cellAt = (r,c) => (table.cells || [])[r * table.cols + c] || "";
    return React.createElement("div", { ref: selfRef, className: "floating-table-overlay", style: { position: "absolute", left: `${table.x}%`, top: `${table.y}%`, width: `${table.w}%`, zIndex: 12, touchAction: "none", userSelect: "none" }, onPointerDown: onDragDown, onPointerMove: onDragMove, onPointerUp: onDragUp, onPointerCancel: onDragUp, onMouseEnter: () => setActive(true), onMouseLeave: () => setActive(false) },
        React.createElement("div", { style: { position: "relative", background: "#fff", border: active ? "1.5px solid #2563eb" : "1px solid #111", boxShadow: active ? "0 3px 12px rgba(37,99,235,.16)" : "none", cursor: "grab" } },
            React.createElement("table", { style: { width: "100%", borderCollapse: "collapse", tableLayout: "fixed", fontFamily: "'Noto Serif Bengali',serif", fontSize: "10.5pt", color: "#000", opacity: 1 } },
                React.createElement("tbody", null, Array.from({ length: table.rows }, (_, r) => React.createElement("tr", { key: r }, Array.from({ length: table.cols }, (_, c) => React.createElement("td", { key: c, style: { border: "1px solid #111", padding: "2mm 2.5mm", minHeight: "8mm", verticalAlign: "middle", textAlign: "center", whiteSpace: "pre-wrap", wordBreak: "break-word", color: "#000", opacity: 1 } }, cellAt(r,c))))))),
            active && React.createElement("div", { className: "no-print", style: { position: "absolute", top: -10, right: -10, display: "flex", gap: 4, zIndex: 20 } },
                React.createElement("button", { title: "টেবিল কাস্টমাইজ করুন", onClick: e => { e.stopPropagation(); onEdit(table); }, style: { background: "#2563eb", color: "#fff", border: 0, borderRadius: 6, padding: "3px 6px", fontSize: 10, cursor: "pointer" } }, "✎"),
                React.createElement("button", { title: "টেবিল মুছুন", onClick: e => { e.stopPropagation(); onDelete(table.id); }, style: { background: "#ef4444", color: "#fff", border: 0, borderRadius: 6, padding: "3px 6px", fontSize: 10, cursor: "pointer" } }, "×"))));
}
function FloatingTableCustomization({ onAdd, onSave, initialTable, onClose }) {
    const editing = !!initialTable;
    const [rows, setRows] = useState(initialTable ? initialTable.rows : 0);
    const [cols, setCols] = useState(initialTable ? initialTable.cols : 0);
    const [cells, setCells] = useState(initialTable ? (initialTable.cells || []) : []);
    useEffect(() => {
        setCells(prev => Array.from({ length: rows * cols }, (_, i) => prev[i] || ""));
    }, [rows, cols]);
    const setCell = (i, v) => setCells(prev => prev.map((x, j) => j === i ? v : x));
    const submit = () => {
        if (rows < 1 || cols < 1) {
            alert("সারি ও কলামের সংখ্যা আগে দিন।");
            return;
        }
        const data = { rows, cols, cells: Array.from({ length: rows * cols }, (_, i) => cells[i] || "") };
        if (editing && onSave) onSave(data);
        else onAdd(data);
    };
    return React.createElement("div", { className: "fixed inset-0 z-50 bg-black/35 flex items-start justify-center p-4 pt-20" },
        React.createElement("div", { className: "bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[80vh] overflow-auto p-4", onPointerDown: e => e.stopPropagation() },
            React.createElement("div", { className: "flex items-center justify-between mb-3" },
                React.createElement("h3", { className: "font-bold text-black opacity-100" }, editing ? "টেবিল এডিট করুন" : "টেবিল কাস্টমাইজেশন"),
                React.createElement("button", { onClick: onClose, className: "p-1 rounded hover:bg-gray-100 text-black opacity-100" }, "×")),
            React.createElement("div", { className: "grid grid-cols-2 gap-3 mb-3" },
                React.createElement("label", { className: "text-xs font-semibold text-black opacity-100" }, "সারি",
                    React.createElement("input", { type: "number", min: 0, max: 12, value: rows, onChange: e => setRows(Math.max(0, Math.min(12, +e.target.value || 0))), className: "mt-1 w-full border rounded-lg px-2 py-2 text-black opacity-100" })),
                React.createElement("label", { className: "text-xs font-semibold text-black opacity-100" }, "কলাম",
                    React.createElement("input", { type: "number", min: 0, max: 8, value: cols, onChange: e => setCols(Math.max(0, Math.min(8, +e.target.value || 0))), className: "mt-1 w-full border rounded-lg px-2 py-2 text-black opacity-100" }))),
            rows > 0 && cols > 0 && React.createElement("div", { className: "grid gap-1.5 mb-4", style: { gridTemplateColumns: `repeat(${cols},minmax(0,1fr))` } },
                cells.slice(0, rows * cols).map((v, i) => React.createElement("input", { key: i, value: v, onChange: e => setCell(i, e.target.value), placeholder: `ঘর ${i + 1}`, className: "border rounded-md px-2 py-2 text-sm min-w-0 text-black opacity-100", style: Object.assign({}, BN, { color: "#000", opacity: 1 }) }))),
            React.createElement("div", { className: "flex justify-end gap-2" },
                React.createElement("button", { onClick: onClose, className: "px-3 py-2 rounded-lg border text-sm text-black opacity-100" }, "বাতিল"),
                React.createElement("button", { onClick: submit, disabled: !(rows > 0 && cols > 0), className: "px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed" }, editing ? "পরিবর্তন সংরক্ষণ" : "টেবিল যোগ করুন"))));
}
// ─── Dialog components ─────────────────────────────────────────────────────────
function Dialog({ title, body, actions }) {
    return (React.createElement("div", { className: "fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" },
        React.createElement("div", { className: "bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full" },
            React.createElement("h3", { className: "text-base font-bold text-gray-800 mb-2" }, title),
            React.createElement("p", { className: "text-sm text-gray-600 mb-5" }, body),
            React.createElement("div", { className: "flex flex-col gap-2" }, actions.map((a, i) => (React.createElement("button", { key: i, onClick: a.onClick, className: `w-full py-2.5 rounded-xl text-sm font-semibold transition-colors
                ${a.danger ? "bg-red-600 text-white hover:bg-red-700" :
                    a.primary ? "bg-blue-600 text-white hover:bg-blue-700" :
                        "border border-gray-300 text-gray-700 hover:bg-gray-50"}` }, a.label)))))));
}
function SaveBadge({ status, isDirty }) {
    if (status === "saving")
        return (React.createElement("span", { className: "flex items-center gap-1 text-xs text-blue-600 animate-pulse font-medium" },
            React.createElement(Cloud, { className: "h-3.5 w-3.5" }),
            "\u09B8\u09C7\u09AD \u09B9\u099A\u09CD\u099B\u09C7..."));
    if (!isDirty)
        return (React.createElement("span", { className: "flex items-center gap-1 text-xs text-green-600 font-medium" },
            React.createElement(Cloud, { className: "h-3.5 w-3.5" }),
            "\u09B8\u0982\u09B0\u0995\u09CD\u09B7\u09BF\u09A4"));
    return (React.createElement("span", { className: "flex items-center gap-1 text-xs text-amber-600 font-medium" },
        React.createElement(CloudOff, { className: "h-3.5 w-3.5" }),
        "\u0985\u09B8\u0982\u09B0\u0995\u09CD\u09B7\u09BF\u09A4"));
}
function tmInsertExistingMathToken(type,data){
    const root=window.__tmLastEditable;
    if(!root || !root.isConnected || !tmRestoreSelection()) return false;
    const host=document.createElement("span");
    host.style.cssText="position:fixed;left:-10000px;top:-10000px;visibility:hidden;pointer-events:none";
    document.body.appendChild(host);
    const token=Object.assign({t:type},data||{});
    const reactRoot=ReactDOM.createRoot(host);
    reactRoot.render(renderMathToken(token));
    window.setTimeout(()=>{ const html=host.innerHTML; reactRoot.unmount(); host.remove(); if(html) tmInsertMathHtml(html); },0);
    return true;
}
function tmInsertMathHtml(html){
    const root=window.__tmLastEditable;
    if(!root || !root.isConnected || !tmRestoreSelection()) return false;
    const atomic=`<span data-tm-math-atomic="true" contenteditable="false" style="display:inline-flex;vertical-align:middle;align-items:center;white-space:nowrap;line-height:1.15;">${html}</span>`;
    try{
        root.focus({preventScroll:true});
        if(!tmRestoreSelection()) return false;
        const ok=document.execCommand("insertHTML",false,atomic);
        if(ok){ root.dispatchEvent(new Event("input",{bubbles:true})); window.__tmLastEditable=root; return true; }
    }catch(_){ }
    return false;
}

function tmBracketSvgHtml(side, size, kind="round") {
    const large=size==="lg", h=large?"2.55em":size==="md"?"1.95em":"1.45em", w=large?"0.78em":size==="md"?"0.64em":"0.54em", sw=large?"2.5":size==="md"?"2.2":"1.9";
    const left=side==="left";
    const paths={round:left?"M18 2 C5 12 5 88 18 98":"M2 2 C15 12 15 88 2 98",square:left?"M18 2 H4 V98 H18":"M2 2 H16 V98 H2",curly:left?"M18 2 C7 2 14 25 8 38 C4 46 4 54 8 62 C14 75 7 98 18 98":"M2 2 C13 2 6 25 12 38 C16 46 16 54 12 62 C6 75 13 98 2 98",angle:left?"M18 2 L4 50 L18 98":"M2 2 L16 50 L2 98",modulus:left?"M7 2 L7 98":"M13 2 L13 98"};
    const d=paths[kind]||paths.round;
    return `<svg viewBox="0 0 20 100" width="${w}" height="${h}" preserveAspectRatio="none" style="display:inline-block;vertical-align:middle;overflow:visible"><path d="${d}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
function tmBracketPairSvgHtml(open, close, size, kind) {
    const inferred=kind || (open==="["?"square":open==="{"?"curly":open==="⟨"?"angle":open==="|"?"modulus":"round");
    return `${tmBracketSvgHtml("left",size,inferred)}${tmBracketSvgHtml("right",size,inferred)}`;
}
function FloatingTextToolbar({ visible, textStyle, onGlobalPatch, onUndo, onRedo }) {
    const [menu,setMenu]=useState(null);
    const [customFonts,setCustomFonts]=useState([]);
    const [fontBusy,setFontBusy]=useState(false);
    const fontInputRef=useRef(null);
    const [font,setFont]=useState("Noto Serif Bengali");
    const [size,setSize]=useState(16);
    const [bold,setBold]=useState(false),[italic,setItalic]=useState(false),[underline,setUnderline]=useState(false);
    const [mathModal,setMathModal]=useState(null);
    useEffect(()=>{
        mmLoadCustomFonts().then(setCustomFonts);
    },[]);
    useEffect(()=>{
        if(!visible){setMenu(null);return;}
        const update=()=>{ const sel=window.getSelection&&window.getSelection(); let n=sel&&sel.rangeCount?sel.anchorNode:null; let el=n&&(n.nodeType===1?n:n.parentElement); el=el&&el.closest&&el.closest(".tm-editable-text,.tm-question-editor"); el=el||window.__tmLastEditable; if(!el)return; const node=(sel&&sel.rangeCount&&sel.anchorNode&&sel.anchorNode.parentElement)||el; const cs=getComputedStyle(node); const fs=parseFloat(cs.fontSize); setFont((cs.fontFamily||"").split(",")[0].replace(/^['"]|['"]$/g,"")||"Noto Serif Bengali"); setSize(Number.isFinite(fs)?Math.round(fs):16); setBold(parseInt(cs.fontWeight,10)>=600); setItalic(cs.fontStyle==="italic"); setUnderline((cs.textDecorationLine||"").includes("underline")); };
        update(); document.addEventListener("selectionchange",update,true); window.addEventListener("tm-selection-updated",update); return()=>{document.removeEventListener("selectionchange",update,true);window.removeEventListener("tm-selection-updated",update);};
    },[visible]);
    useEffect(()=>{ if(!visible||!menu)return; requestAnimationFrame(()=>{const bar=document.querySelector('.tm-floating-text-toolbar'),pop=document.querySelector('.tm-floating-menu');if(!bar||!pop)return;const bs=bar.querySelectorAll('button');let a=menu==='font'?Array.from(bs).find(b=>b.title==='Text Style'):menu==='size'?Array.from(bs).find(b=>b.title==='Font Size'):menu==='align'?Array.from(bs).find(b=>b.title==='Alignment'):menu==='math'?Array.from(bs).find(b=>b.title==='Math'):bar;const r=a.getBoundingClientRect(),w=pop.offsetWidth||260,h=pop.offsetHeight||180;let left=Math.max(6,Math.min(r.left,window.innerWidth-w-6)),top=r.top-h-7;if(top<6)top=Math.min(window.innerHeight-h-6,r.bottom+7);pop.style.left=left+'px';pop.style.top=Math.max(6,top)+'px';});},[visible,menu]);
    if(!visible)return null;
    const capture=e=>{e.preventDefault();e.stopPropagation();tmCaptureSelection(e,false);};
    const openMath=type=>{tmRestoreSelection();setMenu(null);if(type==='symbol'){setMathModal({type:'symbol'});return;}setMathModal({type,editId:null,data:mathDefaultData(type)});};
    const confirmMath=data=>{if(mathModal&&mathModal.type!=='symbol')tmInsertExistingMathToken(mathModal.type,data);setMathModal(null);};
    const applyFont=v=>{tmRestoreSelection();tmApplyInline("fontName",v);setFont(v);setMenu(null);};
    const applySize=v=>{tmRestoreSelection();if(v==='custom'){const n=prompt("ফন্ট সাইজ (8–72px):",String(size||16));if(n===null)return;v=String(Math.max(8,Math.min(72,Number(n)||16)));}tmApplyInline("fontSize",String(v));setSize(Number(v));setMenu(null);};
    const applyAlign=v=>{tmRestoreSelection();tmApplyInline("justify",v);setMenu(null);};
    const toggle=cmd=>{tmRestoreSelection();tmApplyInline(cmd,"");setMenu(null);};
    const mathItems=[...MATH_TOOLBAR_ITEMS,{type:'symbol',label:'Ω',title:'Math Symbol'}];
    return React.createElement(React.Fragment,null,
      React.createElement("div",{className:"tm-floating-text-toolbar",role:"toolbar","aria-label":"টেক্সট ফরম্যাটিং",onMouseDown:e=>{if(!e.target.closest("button"))e.preventDefault();}},
        React.createElement("button",{type:"button",className:"tm-blue",title:"Undo",onMouseDown:e=>{e.preventDefault();e.stopPropagation();},onClick:()=>window.setTimeout(()=>onUndo&&onUndo(),0)},"↶"),
        React.createElement("button",{type:"button",className:"tm-blue",title:"Redo",onMouseDown:e=>{e.preventDefault();e.stopPropagation();},onClick:()=>window.setTimeout(()=>onRedo&&onRedo(),0)},"↷"),
        React.createElement("span",{className:"tm-fmt-divider"}),
        React.createElement("button",{type:"button",title:"Text Style",className:menu==='font'?"tm-active":"",onMouseDown:capture,onClick:()=>setMenu(menu==='font'?null:'font')},"T⌄"),
        React.createElement("button",{type:"button",title:"Font Size",className:menu==='size'?"tm-active":"",onMouseDown:capture,onClick:()=>setMenu(menu==='size'?null:'size')},`${size}⌄`),
        React.createElement("button",{type:"button",title:"Bold",className:bold?"tm-active":"",onMouseDown:e=>{e.preventDefault();e.stopPropagation();toggle('bold');}},"B"),
        React.createElement("button",{type:"button",title:"Italic",className:italic?"tm-active":"",onMouseDown:e=>{e.preventDefault();e.stopPropagation();toggle('italic');}},React.createElement("i",null,"I")),
        React.createElement("button",{type:"button",title:"Underline",className:underline?"tm-active":"",onMouseDown:e=>{e.preventDefault();e.stopPropagation();toggle('underline');}},React.createElement("u",null,"U")),
        React.createElement("button",{type:"button",title:"Alignment",className:menu==='align'?"tm-active":"",onMouseDown:capture,onClick:()=>setMenu(menu==='align'?null:'align')},"≡"),
        React.createElement("button",{type:"button",title:"Math",className:menu==='math'?"tm-active":"",onMouseDown:capture,onClick:()=>setMenu(menu==='math'?null:'math')},"∑ Math"),
        menu==='font'&&React.createElement("div",{className:"tm-floating-menu tm-floating-font-menu"},
          mmAllFontOptions(customFonts).map(([v,l])=>React.createElement("button",{key:v,type:"button",onMouseDown:capture,onClick:()=>applyFont(v)},l)),
          React.createElement("div",{className:"tm-custom-font-head"},React.createElement("span",null,"Custom Font"),React.createElement("span",null,customFonts.length+1)),
          React.createElement("button",{type:"button",className:"tm-custom-font-add",onMouseDown:e=>{e.preventDefault();e.stopPropagation();tmCaptureSelection(e,false);},onClick:()=>fontInputRef.current&&fontInputRef.current.click()},fontBusy?"লোড হচ্ছে…":"＋ ফন্ট যোগ করুন (.ttf/.otf/.woff/.woff2)"),
          customFonts.map(r=>React.createElement("div",{key:r.id,className:"tm-custom-font-row"},
             React.createElement("button",{type:"button",className:"tm-custom-font-row",style:{flex:1,minWidth:0},onMouseDown:capture,onClick:()=>applyFont(r.family)},React.createElement("span",{className:"tm-custom-font-name"},r.name)),
             React.createElement("button",{type:"button",title:"ফন্ট মুছুন",className:"tm-custom-font-delete",onMouseDown:e=>{e.preventDefault();e.stopPropagation();},onClick:async()=>{try{await mmDeleteCustomFont(r.id);setCustomFonts(await mmLoadCustomFonts());}catch(e){console.error("[CustomFont] delete-then-refresh failed:",e);}}},"×")
          )),
          React.createElement("input",{ref:fontInputRef,type:"file",accept:".ttf,.otf,.woff,.woff2,font/ttf,font/otf,font/woff,font/woff2",style:{display:"none"},onChange:async e=>{const file=e.target.files&&e.target.files[0];e.target.value="";if(!file)return;setFontBusy(true);try{const rec=await mmAddCustomFont(file);setCustomFonts(prev=>{const next=(Array.isArray(prev)?prev:[]).filter(x=>x&&x.id!==rec.id);next.push(rec);return next});applyFont(rec.family);mmLoadCustomFonts().then(rows=>setCustomFonts(rows||[])).catch(()=>{});}catch(err){alert(err.message==="UNSUPPORTED_FONT"?"শুধু TTF, OTF, WOFF বা WOFF2 ফন্ট গ্রহণ করা হবে।":"ফন্টটি ব্রাউজারে লোড করা যায়নি। অন্য একটি valid font file চেষ্টা করুন।");}finally{setFontBusy(false);}}})
        ),
        menu==='size'&&React.createElement("div",{className:"tm-floating-menu tm-floating-size-menu"},TM_SIZE_OPTIONS.concat(['custom']).map(v=>React.createElement("button",{key:v,type:"button",onMouseDown:capture,onClick:()=>applySize(v)},v==='custom'?'⋯':String(v)))),
        menu==='align'&&React.createElement("div",{className:"tm-floating-menu"},[["left","≡"],["center","≡"],["right","≡"],["justify","≡"]].map(([v,icon])=>React.createElement("button",{key:v,type:"button",onMouseDown:capture,onClick:()=>applyAlign(v)},icon))),
        menu==='math'&&React.createElement("div",{className:"tm-floating-menu tm-math-compact-menu","aria-label":"Math tools"},React.createElement("div",{className:"tm-menu-title"},"Math tools"),mathItems.map(item=>React.createElement("button",{key:item.type,type:"button",title:item.title,onMouseDown:capture,onClick:()=>openMath(item.type),style:MATH_FONT},item.label)))
      ),
      mathModal&&mathModal.type!=='symbol'&&React.createElement(MathEditorModal,{modal:mathModal,onCancel:()=>setMathModal(null),onConfirm:confirmMath}),
      mathModal&&mathModal.type==='symbol'&&React.createElement(MathSymbolPopup,{onInsertBracket:(side,size,ch,kind)=>{tmInsertMathHtml(`<span style="display:inline-flex;align-items:center;vertical-align:middle;line-height:1">${tmBracketSvgHtml(side,size,kind)}</span>`);setMathModal(null);},onClose:()=>setMathModal(null),onInsertPair:(a,b,size,kind)=>{tmInsertMathHtml(`<span style="display:inline-flex;align-items:center;vertical-align:middle;line-height:1">${tmBracketPairSvgHtml(a,b,size,kind)}</span>`);setMathModal(null);},onInsertChar:ch=>{tmInsertMathHtml(`<span style="font-family:'Cambria Math','Times New Roman',serif">${ch}</span>`);setMathModal(null);}})
    );
}
// ═════════════════════════════════════════════════════════════════════════════
// Main Home Component
// ═════════════════════════════════════════════════════════════════════════════

const DEFAULT_TEXT_STYLE = {
    question: { fontFamily:"Noto Serif Bengali", fontSize:16, bold:false, italic:false, underline:false, align:"left", lineHeight:1.5 },
    number: { fontFamily:"Noto Serif Bengali", fontSize:16, bold:true, italic:false, underline:false, align:"left", lineHeight:1.5 },
    subNumber: { fontFamily:"Noto Serif Bengali", fontSize:17, bold:false, italic:false, underline:false, align:"left", lineHeight:1 },
    header: { fontFamily:"Noto Serif Bengali", fontSize:24, bold:true, italic:false, underline:false, align:"center", lineHeight:1.3 },
    headerSubtitle: { fontFamily:"Noto Serif Bengali", fontSize:16, bold:false, italic:false, underline:false, align:"center", lineHeight:1.4 },
    answer: { fontFamily:"Noto Serif Bengali", fontSize:16, bold:false, italic:false, underline:false, align:"left", lineHeight:1.5 },
    // Flat (non-section) setting — true = "[10]" (current/original behavior,
    // so every document saved before this feature existed keeps showing
    // brackets exactly as before); false = "10" (no brackets).
    marksBrackets: true,
};
const TEXT_STYLE_DEFAULTS_KEY = "madrasa_text_style_defaults_v1";
const HEADER_LABEL_DEFAULTS_KEY = "madrasa_header_label_defaults_v1";
function loadHeaderLabelDefaults(){
    try { return normalizeHeaderLabels(JSON.parse(localStorage.getItem(HEADER_LABEL_DEFAULTS_KEY)||"null")); }
    catch(e){ return HEADER_LABEL_DEFAULTS; }
}
function loadTextStyleDefaults(){
    try { const x=JSON.parse(localStorage.getItem(TEXT_STYLE_DEFAULTS_KEY)||"null"); return x ? Object.assign({}, DEFAULT_TEXT_STYLE, x) : DEFAULT_TEXT_STYLE; }
    catch(e){ return DEFAULT_TEXT_STYLE; }
}
function mergeTextStyle(base, patch){
    const out={};
    ["question","number","subNumber","header","headerSubtitle","answer"].forEach(k=>out[k]=Object.assign({}, (base&&base[k])||DEFAULT_TEXT_STYLE[k], (patch&&patch[k])||{}));
    // marksBrackets is a single flat boolean, not a per-section font/style
    // object, so it can't go through the loop above — carried over explicitly
    // instead (patch wins, then base, then the DEFAULT_TEXT_STYLE fallback for
    // documents saved before this field existed).
    out.marksBrackets = (patch && patch.marksBrackets !== undefined) ? patch.marksBrackets
        : (base && base.marksBrackets !== undefined) ? base.marksBrackets
        : DEFAULT_TEXT_STYLE.marksBrackets;
    return out;
}
function normalizeDocumentSnapshot(s){
    const x=s||{};
    return {
        info:x.info||EMPTY_INFO,
        headerConfig:normalizeHeaderConfig(x.headerConfig),
        headerConfig2:normalizeHeaderConfig(x.headerConfig2 || x.headerConfig),
        info2:x.info2 || x.info || EMPTY_INFO,
        headerLabels:normalizeHeaderLabels(x.headerLabels),
        questions:Array.isArray(x.questions)&&x.questions.length?x.questions:[blankQ("normal")],
        twoCol:!!x.twoCol,
        mcqTwoCol:!!x.mcqTwoCol,
        pageSetup:x.pageSetup||{},
        floatingTables:Array.isArray(x.floatingTables)?x.floatingTables:[],
        textStyle:mergeTextStyle(loadTextStyleDefaults(),x.textStyle||{}),
    };
}
function richTextHtml(v){
    const str=String(v==null?"":v);
    if(!str) return "";
    if(/<(?:div|p|span|b|strong|u|i|em|font|br)\b/i.test(str)) return str;
    return str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\n/g,"<br>");
}
function stripRichText(v){
    const str=String(v==null?"":v);
    if(!str) return "";
    if(!/<[a-z][\s\S]*>/i.test(str)) return str;
    const d=document.createElement("div"); d.innerHTML=str; return d.textContent||"";
}
function textStyleCssVars(ts){
    const t=mergeTextStyle(DEFAULT_TEXT_STYLE,ts);
    const f=k=>`'${String(t[k].fontFamily).replace(/'/g,"\\'")}', sans-serif`;
    return {
      "--tm-question-font":f("question"),"--tm-question-size":`${t.question.fontSize}px`,"--tm-question-weight":t.question.bold?"700":"400","--tm-question-style":t.question.italic?"italic":"normal","--tm-question-decoration":t.question.underline?"underline":"none","--tm-question-align":t.question.align,"--tm-question-line":t.question.lineHeight,
      "--tm-number-font":f("number"),"--tm-number-size":`${t.number.fontSize}px`,"--tm-number-weight":t.number.bold?"700":"400","--tm-number-style":t.number.italic?"italic":"normal","--tm-number-decoration":t.number.underline?"underline":"none","--tm-number-align":t.number.align,"--tm-number-line":t.number.lineHeight,
      "--tm-subnum-font":f("subNumber"),"--tm-subnum-size":`${t.subNumber.fontSize}px`,"--tm-subnum-decoration":t.subNumber.underline?"underline":"none",
      "--tm-header-font":f("header"),"--tm-header-size":`${t.header.fontSize}px`,"--tm-header-weight":t.header.bold?"700":"400","--tm-header-style":t.header.italic?"italic":"normal","--tm-header-decoration":t.header.underline?"underline":"none","--tm-header-align":t.header.align,"--tm-header-line":t.header.lineHeight,
      "--tm-header-sub-font":f("headerSubtitle"),"--tm-header-sub-size":`${t.headerSubtitle.fontSize}px`,"--tm-header-sub-weight":t.headerSubtitle.bold?"700":"400","--tm-header-sub-style":t.headerSubtitle.italic?"italic":"normal","--tm-header-sub-decoration":t.headerSubtitle.underline?"underline":"none","--tm-header-sub-align":t.headerSubtitle.align,"--tm-header-sub-line":t.headerSubtitle.lineHeight,
      "--tm-answer-font":f("answer"),"--tm-answer-size":`${t.answer.fontSize}px`,"--tm-answer-weight":t.answer.bold?"700":"400","--tm-answer-style":t.answer.italic?"italic":"normal","--tm-answer-decoration":t.answer.underline?"underline":"none","--tm-answer-align":t.answer.align,"--tm-answer-line":t.answer.lineHeight,
    };
}
const defaultSnapshot = {
    info: EMPTY_INFO,
    headerConfig: DEFAULT_HEADER_CONFIG,
    headerConfig2: DEFAULT_HEADER_CONFIG,
    info2: EMPTY_INFO,
    headerLabels: loadHeaderLabelDefaults(),
    questions: [blankQ("normal")],
    twoCol: false,
    mcqTwoCol: false,
    pageSetup: { size: "A4", orientation: "portrait", margin: "normal", marginTop: 18, marginRight: 20, marginBottom: 18, marginLeft: 20, columns: 1, columnGap: 8, columnPartition: false, fillColumnsCompletely: false, border: false, borderWidth: 1, borderStyle: "solid", borderColor: "#111111", background: true, backgroundColor: "#ffffff", printBackground: true, pageNumbers: false, pageNumberPosition: "bottom-center", pageNumberLang: "bn", headerOn: true, headerTwoColumn: false, footerOn: false, autoFit: true, contentWidth: "auto", customWidth: 210, customHeight: 297, boardMode: false },
    floatingTables: [],
    textStyle: loadTextStyleDefaults(),
};
// Hoisted to module scope: PS_Row/PS_Section must NOT be redefined on every
// render of PageSetupPanel. Defining them inline (as before) gave React a new
// component reference every render, forcing every input inside them to fully
// unmount+remount on each keystroke — which is what was closing the mobile
// keyboard and resetting focus while typing in Custom Width/Height, Margin
// and Column fields. Hoisting fixes that for every field in this panel.
const PS_Row = ({label, children}) => React.createElement("div", {className:"flex items-center justify-between gap-3 py-1.5", style:{color:"#111",opacity:1}}, React.createElement("span", {className:"text-xs font-medium shrink-0",style:{color:"#111",opacity:1}}, label), React.createElement("div", {className:"flex-1 flex justify-end",style:{color:"#111",opacity:1}}, children));
const PS_Section = ({id, title, open, setOpen, children}) => React.createElement("div", {className:"border border-gray-200 rounded-xl overflow-hidden"},
    React.createElement("button", {onClick:()=>setOpen(open===id?"":id), className:"w-full flex items-center justify-between px-3 py-2.5 bg-gray-50 hover:bg-gray-100 text-sm font-bold",style:{color:"#111",opacity:1}}, React.createElement("span",null,title), React.createElement("span",null,open===id?"▴":"▾")),
    open===id && React.createElement("div", {className:"p-3 space-y-1.5 bg-white",style:{color:"#111",opacity:1}}, children));
// Number field for the Custom Width/Height/Margin/Column inputs: passes the
// raw typed value straight through on every keystroke (no forced clamping
// while typing, which used to snap the value mid-type) and only clamps to
// the valid range when the field loses focus.
// Draft-string number input: keeps its own local text state while typing so
// selecting-all + typing a new value never gets clobbered mid-keystroke by a
// React re-render (the old pattern committed Number(value)||fallback into
// parent state on every keystroke, which reset the input's value prop and
// broke the browser's text selection/cursor). The numeric value is only
// clamped and committed to parent state on blur; while typing, any raw text
// (including an empty string, "-", or a partial decimal like "1.") is kept
// as-is so the user can freely edit. `step` is optional and only forwarded
// to the native input for finer-grained spinner/decimal support (e.g. 0.1
// for Line Height) — omitting it preserves the exact previous behaviour for
// every existing caller.
const PS_NumField = ({ value, min, max, fallback, step, className, onCommit }) => {
    const [raw, setRaw] = useState(String(value));
    useEffect(() => { setRaw(String(value)); }, [value]);
    return React.createElement("input", {
        type: "number", min, max, step, value: raw, inputMode: "decimal",
        onChange: e => setRaw(e.target.value),
        onBlur: () => onCommit(Math.min(max, Math.max(min, Number(raw) || fallback))),
        className: className || "mt-1 w-full border rounded px-2 py-1 text-xs",
        style: { color: "#111", opacity: 1 },
    });
};
function PageSetupPanel({ config, onChange, onClose }) {
    const [open, setOpen] = useState("paper");
    const c = config;
    const Row = PS_Row;
    return React.createElement("div", {className:"no-print fixed inset-0 z-[70] bg-black/35 flex items-start justify-center p-3 pt-16"},
        React.createElement("div", {className:"bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[82vh] overflow-hidden flex flex-col",style:{color:"#111",opacity:1}},
            React.createElement("div", {className:"flex items-center justify-between px-4 py-3 border-b",style:{color:"#111",opacity:1}}, React.createElement("div", {className:"flex items-center gap-2",style:{color:"#111",opacity:1}}, React.createElement("h3", {className:"font-bold",style:{color:"#111",opacity:1}},"⚙️ পেজ সেটআপ"), React.createElement("button", {onClick:onClose,title:"পেজ সেটআপ সম্পন্ন করে সেভ করুন", "aria-label":"পেজ সেটআপ সম্পন্ন", className:"inline-flex items-center justify-center h-7 w-7 rounded-full bg-green-100 text-green-700 hover:bg-green-200 border border-green-300 transition-colors",style:{opacity:1}},"✅")), React.createElement("button", {onClick:onClose,title:"বন্ধ করুন", "aria-label":"পেজ সেটআপ বন্ধ করুন", className:"p-1.5 rounded hover:bg-gray-100",style:{color:"#111",opacity:1}},React.createElement(XIcon,{className:"h-4 w-4"}))),
            React.createElement("div", {className:"overflow-y-auto p-3 space-y-2"},
                React.createElement(PS_Section,{id:"paper",title:"🔽 ১. 📄 কাগজের মাপ",open,setOpen},
                    React.createElement(Row,{label:"সাইজ"},React.createElement("select",{value:c.size,onChange:e=>onChange({size:e.target.value}),className:"border rounded px-2 py-1 text-xs",style:{color:"#111",opacity:1}},React.createElement("option",{value:"A4"},"A4"),React.createElement("option",{value:"Legal"},"Legal"),React.createElement("option",{value:"Letter"},"Letter"),React.createElement("option",{value:"Custom"},"Custom"))),
                    React.createElement(Row,{label:"দিক"},React.createElement("select",{value:c.orientation,onChange:e=>onChange({orientation:e.target.value}),className:"border rounded px-2 py-1 text-xs",style:{color:"#111",opacity:1}},React.createElement("option",{value:"portrait"},"Portrait"),React.createElement("option",{value:"landscape"},"Landscape"))),
                    React.createElement(Row,{label:"মার্জিন"},React.createElement("select",{value:c.margin,onChange:e=>{const v=e.target.value; const preset=v==="narrow"?{marginTop:10,marginRight:10,marginBottom:10,marginLeft:10}:v==="wide"?{marginTop:25,marginRight:25,marginBottom:25,marginLeft:25}:{marginTop:18,marginRight:20,marginBottom:18,marginLeft:20}; onChange(Object.assign({margin:v},preset));},className:"border rounded px-2 py-1 text-xs",style:{color:"#111",opacity:1}},React.createElement("option",{value:"normal"},"স্বাভাবিক"),React.createElement("option",{value:"narrow"},"কম"),React.createElement("option",{value:"wide"},"বেশি"),React.createElement("option",{value:"custom"},"কাস্টম"))),
                    c.margin==="custom" && React.createElement("div",{className:"grid grid-cols-2 gap-2 pt-1"},[["marginTop","Top"],["marginRight","Right"],["marginBottom","Bottom"],["marginLeft","Left"]].map(([k,l])=>React.createElement("label",{key:k,className:"text-[11px] font-medium",style:{color:"#111",opacity:1}},l,React.createElement(PS_NumField,{key:k,value:c[k],min:0,max:50,fallback:0,onCommit:v=>onChange({[k]:v})})))),
                    c.size === "Custom" && React.createElement("div",{className:"grid grid-cols-2 gap-2 pt-1"},
                        React.createElement("label",{className:"text-[11px] font-medium",style:{color:"#111",opacity:1}},"প্রস্থ (mm)",React.createElement(PS_NumField,{value:c.customWidth,min:100,max:400,fallback:210,onCommit:v=>onChange({customWidth:v})})),
                        React.createElement("label",{className:"text-[11px] font-medium",style:{color:"#111",opacity:1}},"উচ্চতা (mm)",React.createElement(PS_NumField,{value:c.customHeight,min:100,max:500,fallback:297,onCommit:v=>onChange({customHeight:v})}))),
                    React.createElement(Row,{label:"কলাম"},React.createElement("select",{value:c.columns<=2?c.columns:"custom",onChange:e=>{const v=e.target.value==="custom"?3:Number(e.target.value); onChange({columns:v, boardMode: v===2 ? c.boardMode : false});},className:"border rounded px-2 py-1 text-xs",style:{color:"#111",opacity:1}},React.createElement("option",{value:1},"১"),React.createElement("option",{value:2},"২"),React.createElement("option",{value:"custom"},"Custom"))),
                    c.columns>2 && React.createElement(Row,{label:"Custom কলাম"},React.createElement(PS_NumField,{value:c.columns,min:3,max:6,fallback:3,className:"w-20 border rounded px-2 py-1 text-xs",onCommit:v=>onChange({columns:v, boardMode:false})})),
                    React.createElement(Row,{label:"প্রথম কলাম পূর্ণ করুন"},React.createElement("div",{className:"flex items-center gap-2"},React.createElement("span",{className:"text-[11px] font-semibold",style:{color:"#111",opacity:1}},c.fillColumnsCompletely?"চালু":"বন্ধ"),React.createElement("input",{type:"checkbox",checked:!!c.fillColumnsCompletely,disabled:Number(c.columns||1)<2,onChange:e=>onChange({fillColumnsCompletely:e.target.checked}),className:"h-4 w-4",title:"প্রথম কলামে যতগুলো সম্পূর্ণ প্রশ্ন সম্ভব রাখুন, তারপর পরের কলামে যান"}))),
                    React.createElement(Row,{label:"দুই কলামে Header"},React.createElement("div",{className:"flex items-center gap-2"},React.createElement("span",{className:"text-[11px] font-semibold"},c.headerTwoColumn?"চালু":"বন্ধ"),React.createElement("input",{type:"checkbox",checked:!!c.headerTwoColumn,disabled:Number(c.columns||1)!==2,onChange:e=>onChange({headerTwoColumn:e.target.checked}),className:"h-4 w-4",title:"দুই কলামে একই Header দেখান"}))),React.createElement(Row,{label:"বোর্ড প্রশ্ন নিয়মে পেজ সেটআপ করুন"},React.createElement("div",{className:"flex items-center gap-2"},React.createElement("span",{className:"text-[11px] font-semibold",style:{color:"#111",opacity:1}},c.boardMode?"চালু":"বন্ধ"),React.createElement("input",{type:"checkbox",checked:!!c.boardMode,onChange:e=>onChange(e.target.checked?{boardMode:true,columns:2}:{boardMode:false}),className:"h-4 w-4",title:"১ → Page 1 ডান, ২ → Page 2 বাম, ৩ → Page 2 ডান, ৪ → Page 1 বাম। এই নিয়মের জন্য কলাম স্বয়ংক্রিয়ভাবে ২ করা হবে।"}))),c.boardMode && React.createElement("p",{className:"text-[10px] text-gray-400 leading-snug -mt-1 mb-1"},"১ → পেজ ১ ডান, ২ → পেজ ২ বাম, ৩ → পেজ ২ ডান, ৪ → পেজ ১ বাম"),
                    React.createElement(Row,{label:"মাঝের গ্যাপ (mm)"},React.createElement(PS_NumField,{value:c.columnGap,min:2,max:30,fallback:8,className:"w-20 border rounded px-2 py-1 text-xs",onCommit:v=>onChange({columnGap:v})})),
                    React.createElement(Row,{label:"মাঝবরাবর পার্টিশন"},React.createElement("div",{className:"flex items-center gap-2"},React.createElement("span",{className:"text-[11px] font-semibold",style:{color:"#111",opacity:1}},c.columnPartition?"চালু":"বন্ধ"),React.createElement("input",{type:"checkbox",checked:!!c.columnPartition,onChange:e=>onChange({columnPartition:e.target.checked}),className:"h-4 w-4",title:"কলামের মাঝখানে কালো পার্টিশন দেখান"}))),
                    React.createElement(Row,{label:"লেখার চওড়া"},React.createElement("select",{value:c.contentWidth,onChange:e=>onChange({contentWidth:e.target.value}),className:"border rounded px-2 py-1 text-xs",style:{color:"#111",opacity:1}},React.createElement("option",{value:"auto"},"Auto"),React.createElement("option",{value:"full"},"Full")))
                ),
                React.createElement(PS_Section,{id:"design",title:"🔽 ২. 🎨 কাগজের ডিজাইন",open,setOpen},
                    React.createElement(Row,{label:"বর্ডার"},React.createElement("input",{type:"checkbox",checked:!!c.border,onChange:e=>onChange({border:e.target.checked}),className:"h-4 w-4"})),
                    c.border && React.createElement("div",{className:"grid grid-cols-3 gap-2"},React.createElement("input",{type:"number",min:1,max:4,value:c.borderWidth,onChange:e=>onChange({borderWidth:Number(e.target.value)||1}),className:"border rounded px-2 py-1 text-xs",style:{color:"#111",opacity:1}}),React.createElement("select",{value:c.borderStyle,onChange:e=>onChange({borderStyle:e.target.value}),className:"border rounded px-2 py-1 text-xs",style:{color:"#111",opacity:1}},React.createElement("option",{value:"solid"},"Solid"),React.createElement("option",{value:"dashed"},"Dashed"),React.createElement("option",{value:"double"},"Double")),React.createElement("input",{type:"color",value:c.borderColor,onChange:e=>onChange({borderColor:e.target.value}),className:"h-8 w-full"})),
                    React.createElement(Row,{label:"ব্যাকগ্রাউন্ড"},React.createElement("input",{type:"checkbox",checked:!!c.background,onChange:e=>onChange({background:e.target.checked}),className:"h-4 w-4"})),
                    c.background && React.createElement(Row,{label:"রঙ"},React.createElement("input",{type:"color",value:c.backgroundColor,onChange:e=>onChange({backgroundColor:e.target.value}),className:"h-8 w-16"})),
                    React.createElement(Row,{label:"Print Background"},React.createElement("input",{type:"checkbox",checked:!!c.printBackground,onChange:e=>onChange({printBackground:e.target.checked}),className:"h-4 w-4"}))
                ),
                React.createElement(PS_Section,{id:"print",title:"🔽 ৩. 🔢 পেজ নাম্বার ও প্রিন্ট",open,setOpen},
                    React.createElement(Row,{label:"পেজ নাম্বার"},React.createElement("input",{type:"checkbox",checked:!!c.pageNumbers,onChange:e=>onChange({pageNumbers:e.target.checked}),className:"h-4 w-4"})),
                    c.pageNumbers && React.createElement(React.Fragment,null,
                        React.createElement(Row,{label:"অবস্থান"},React.createElement("select",{value:c.pageNumberPosition,onChange:e=>onChange({pageNumberPosition:e.target.value}),className:"border rounded px-2 py-1 text-xs",style:{color:"#111",opacity:1}},React.createElement("option",{value:"bottom-left"},"নিচে বাম"),React.createElement("option",{value:"bottom-center"},"নিচে মাঝখানে"),React.createElement("option",{value:"bottom-right"},"নিচে ডান"),React.createElement("option",{value:"top-center"},"উপরে মাঝখানে"))),
                        React.createElement(Row,{label:"ভাষা"},React.createElement("select",{value:c.pageNumberLang,onChange:e=>onChange({pageNumberLang:e.target.value}),className:"border rounded px-2 py-1 text-xs",style:{color:"#111",opacity:1}},React.createElement("option",{value:"bn"},"বাংলা"),React.createElement("option",{value:"en"},"English")))),
                    React.createElement(Row,{label:"Header"},React.createElement("input",{type:"checkbox",checked:c.headerOn!==false,onChange:e=>onChange({headerOn:e.target.checked}),className:"h-4 w-4"})),
                    React.createElement(Row,{label:"Footer"},React.createElement("input",{type:"checkbox",checked:!!c.footerOn,onChange:e=>onChange({footerOn:e.target.checked}),className:"h-4 w-4"})),
                    React.createElement(Row,{label:"Auto Fit"},React.createElement("input",{type:"checkbox",checked:c.autoFit!==false,onChange:e=>onChange({autoFit:e.target.checked}),className:"h-4 w-4"}))
                )
            )
        )
    );
}

// ─── compact "প্রোফাইল" dropdown (replaces the old large Gmail/Free-Premium/Logout box) ──
function MMProfileDropdown() {
    return null;
}

// ─── multi-page PNG download: pick exactly one page instead of one long stitched image ──
function MMPngPagePicker({ pageCount, busy, onPick, onClose }) {
    return React.createElement("div", { className: "no-print fixed inset-0 z-[80] bg-black/35 flex items-center justify-center p-3" },
        React.createElement("div", { className: "w-full max-w-xs bg-white rounded-2xl shadow-xl p-4", style: BN },
            React.createElement("div", { className: "flex items-center justify-between mb-3" },
                React.createElement("h3", { className: "text-sm font-bold text-gray-800" }, "PNG Download — পৃষ্ঠা বেছে নিন"),
                React.createElement("button", { onClick: onClose, className: "text-gray-400 hover:text-gray-600 text-lg leading-none" }, "×")),
            React.createElement("div", { className: "grid grid-cols-3 gap-2 max-h-64 overflow-y-auto" },
                Array.from({ length: pageCount }).map((_, i) => React.createElement("button", {
                    key: i, disabled: busy, onClick: () => onPick(i),
                    className: "px-2 py-2.5 rounded-lg border border-gray-200 hover:bg-blue-50 hover:border-blue-300 text-xs font-semibold text-gray-700 disabled:opacity-50",
                }, `পৃষ্ঠা ${i + 1}`))),
            React.createElement("p", { className: "text-[11px] text-gray-400 mt-3" }, "যে পৃষ্ঠা বেছে নেবেন শুধু সেটিই আসল আকারে (A4/Letter/Custom) PNG হিসেবে ডাউনলোড হবে।")));
}

// ─── first-column copy / paste helpers + measurement-accurate pagination ───────
const MM_COL_COPY_TYPE = "madrasa-maker-column-copy";
// Separate payload type for "প্রথম পেজ কপি/পেস্ট" so a column JSON can never be
// pasted as a page (and vice-versa).
const MM_PAGE_COPY_TYPE = "madrasa-maker-page-copy";

// Copy via a temporary <textarea> + document.execCommand("copy"). Must run
// synchronously inside the click handler (user activation) — Android
// WebView / content:// pages have no navigator.clipboard at all.
function mmExecCopyTextarea(text, readOnly) {
    let ta = null;
    const prevActive = document.activeElement;
    try {
        ta = document.createElement("textarea");
        ta.value = text;
        if (readOnly) ta.setAttribute("readonly", "");
        ta.setAttribute("aria-hidden", "true");
        ta.style.cssText = "position:fixed;top:0;left:0;width:2px;height:2px;padding:0;border:0;outline:0;box-shadow:none;background:transparent;opacity:0.01;font-size:16px;z-index:2147483647;";
        document.body.appendChild(ta);
        ta.focus({ preventScroll: true });
        ta.select();
        try { ta.setSelectionRange(0, text.length); } catch (_) {}
        return !!document.execCommand("copy");
    } catch (_) {
        return false;
    } finally {
        try { if (ta && ta.parentNode) ta.parentNode.removeChild(ta); } catch (_) {}
        try { if (prevActive && prevActive.focus) prevActive.focus({ preventScroll: true }); } catch (_) {}
    }
}
// Second fallback: select the text of a temporary element via Range.
function mmExecCopyRange(text) {
    let el = null;
    const sel = window.getSelection && window.getSelection();
    try {
        el = document.createElement("pre");
        el.textContent = text;
        el.style.cssText = "position:fixed;top:0;left:0;margin:0;padding:0;opacity:0.01;white-space:pre;user-select:text;-webkit-user-select:text;z-index:2147483647;";
        document.body.appendChild(el);
        const range = document.createRange();
        range.selectNodeContents(el);
        if (sel) { sel.removeAllRanges(); sel.addRange(range); }
        return !!document.execCommand("copy");
    } catch (_) {
        return false;
    } finally {
        try { if (sel) sel.removeAllRanges(); } catch (_) {}
        try { if (el && el.parentNode) el.parentNode.removeChild(el); } catch (_) {}
    }
}
// Returns true ONLY if some automatic method reported success. Never throws.
async function mmCopyTextRobust(text) {
    // No `await` happens before the execCommand fallbacks when the async
    // Clipboard API is missing (content:// / WebView), so they still run
    // inside the original tap's user-activation window.
    try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function" && window.isSecureContext !== false) {
            await navigator.clipboard.writeText(text);
            return true;
        }
    } catch (_) { /* fall through to execCommand */ }
    if (mmExecCopyTextarea(text, true)) return true;
    if (mmExecCopyTextarea(text, false)) return true;
    if (mmExecCopyRange(text)) return true;
    return false;
}
// Deep-clone a question giving EVERY nested `id` a fresh value; string values
// that referenced an old id (e.g. an MCQ "correct option") are re-pointed to
// the new one so the duplicate is fully independent of the original.
function mmCloneWithFreshIds(src) {
    const clone = JSON.parse(JSON.stringify(src));
    const idMap = new Map();
    const collect = (v) => {
        if (Array.isArray(v)) { v.forEach(collect); return; }
        if (v && typeof v === "object") {
            for (const k of Object.keys(v)) {
                const x = v[k];
                if (k === "id" && typeof x === "string" && x) { if (!idMap.has(x)) idMap.set(x, uid()); }
                else collect(x);
            }
        }
    };
    collect(clone);
    const remap = (v) => {
        if (typeof v === "string") return idMap.has(v) ? idMap.get(v) : v;
        if (Array.isArray(v)) return v.map(remap);
        if (v && typeof v === "object") { const o = {}; for (const k of Object.keys(v)) o[k] = remap(v[k]); return o; }
        return v;
    };
    return remap(clone);
}

// Smart content-block pagination metadata. These clones are runtime-only and are
// never written into the document snapshot. A block keeps the original q.id so
// all editing/numbering continues to target the same real question.
function mmPaginationUnit(q, block, partIndex) {
    return Object.assign({}, q, {
        __paginationBlock: block,
        __paginationPartIndex: partIndex == null ? 0 : partIndex,
        __paginationKey: `${q.id}::${block}::${partIndex == null ? 0 : partIndex}`,
    });
}
function mmBuildPaginationUnits(questions) {
    const out = [];
    for (const q of questions) {
        if (q.type === "sub") {
            out.push(mmPaginationUnit(q, "head", 0));
            if (q.questionTableEnabled && q.questionTable) out.push(mmPaginationUnit(q, "table", 0));
            const subs = Array.isArray(q.subParts) ? q.subParts : [];
            subs.forEach((_, i) => out.push(mmPaginationUnit(q, "sub", i)));
        } else if (q.type === "math") {
            out.push(mmPaginationUnit(q, "head", 0));
            const subs = Array.isArray(q.mathSubs) ? q.mathSubs : [];
            subs.forEach((_, i) => out.push(mmPaginationUnit(q, "mathsub", i)));
        } else if (q.type === "fillbank") {
            out.push(mmPaginationUnit(q, "head", 0));
            if ((q.fillWords || []).length) out.push(mmPaginationUnit(q, "words", 0));
            (Array.isArray(q.fillSubs) ? q.fillSubs : []).forEach((_, i) => out.push(mmPaginationUnit(q, "fillsub", i)));
        } else if (q.type === "mcq") {
            out.push(mmPaginationUnit(q, "head", 0));
            if (q.questionTableEnabled && q.questionTable) out.push(mmPaginationUnit(q, "table", 0));
            if ((q.mcqOptions || []).length) out.push(mmPaginationUnit(q, "options", 0));
            if (q.mcqStimulusEnabled) out.push(mmPaginationUnit(q, "stimulus", 0));
            if (q.mcqSecondEnabled) out.push(mmPaginationUnit(q, "second", 0));
        } else {
            // Categories without a safe independently-renderable child structure
            // remain one indivisible block. This preserves their existing markup.
            out.push(mmPaginationUnit(q, "whole", 0));
        }
    }
    return out;
}
function mmStripPaginationMeta(q) {
    if (!q || typeof q !== "object") return q;
    const x = Object.assign({}, q);
    delete x.__paginationBlock; delete x.__paginationPartIndex; delete x.__paginationKey;
    return x;
}
function mmStripPaginationMetaDeep(v) {
    if (Array.isArray(v)) return v.map(mmStripPaginationMetaDeep);
    if (v && typeof v === "object") {
        const o = {};
        for (const k of Object.keys(v)) if (k !== "__paginationBlock" && k !== "__paginationPartIndex" && k !== "__paginationKey") o[k] = mmStripPaginationMetaDeep(v[k]);
        return o;
    }
    return v;
}

function RenderPaginatedFragment({ q, i }) {
    const block = q.__paginationBlock || "whole";
    const pi = Number(q.__paginationPartIndex) || 0;
    const { onUpdateQ } = useContext(PreviewEditContext);
    const patch = p => onUpdateQ(Object.assign({}, mmStripPaginationMeta(q), p));
    const qNum = questionNumber(q, i);
    const head = (placeholder) => React.createElement("div", { style: { display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:"4mm", marginBottom:"0.8mm" } },
        React.createElement("div", { style:{ display:"flex", gap:"3mm", flex:1, alignItems:"baseline" } },
            React.createElement("span", { className:"tm-question-number", style:NUM }, qNum),
            React.createElement(EditableText, { defaultValue:q.text||"", placeholder:placeholder||"(প্রশ্ন লিখুন)", style:{flex:1}, onChange:text=>patch({text}) })),
        marksSpan(q.marks));
    if (block === "head") {
        if (q.type === "math") {
            const tokens=(q.mathTokens||[]).filter(t=>t.t!=="text" || t.v);
            const tokenNodes=(tokens.length ? tokens : [{id:"empty",t:"text",v:""}]).map(t=>t.t==="text" ? React.createElement("span",{key:t.id},renderMathText(t.v||"")) : React.createElement("span",{key:t.id,style:{display:"inline-block",verticalAlign:"middle"}},renderMathToken(t)));
            return React.createElement("li", { style:Object.assign({},ROW,{alignItems:"flex-start"}) },
                React.createElement("div", { style:{flex:1,minWidth:0} },
                    React.createElement("div", { className:"tm-question-font-only", style:{display:"flex",flexWrap:"wrap",alignItems:"center",columnGap:"0.8mm",lineHeight:1.8} },
                        React.createElement("span", { className:"tm-question-number", style:Object.assign({},NUM,{marginRight:"3mm"}) },qNum), tokenNodes)),
                marksSpan(q.marks));
        }
        return React.createElement("li", { style:Object.assign({},ROW,{alignItems:"flex-start"}) }, head(q.type==="sub"?"(উপ-প্রশ্ন লিখুন)":"(প্রশ্ন লিখুন)"));
    }
    if (block === "table") return React.createElement("div", { style:{marginBottom:"1.2mm"} }, React.createElement(RenderQuestionTable,{table:q.questionTable,rtl:q.type==="arabic",onUpdate:cells=>patch({questionTable:Object.assign({},q.questionTable,{cells})})}));
    if (block === "sub") {
        const sp=(q.subParts||[])[pi]; if(!sp) return null;
        const s=q.subStyle||"bn-alpha";
        const label=s==="en-alpha"?`${String.fromCharCode(65+pi)})`:s==="en-num"?`${pi+1})`:s==="bn-num"?`${BN_NUMS[pi]||pi+1})`:`${BN_LETTERS[pi]||pi+1})`;
        return React.createElement("li",{style:{marginBottom:"0.6mm",lineHeight:1.5}},
            React.createElement("div",{style:{display:"flex",gap:SUB_NUM_GAP,marginLeft:SUB_NUM_INDENT,alignItems:"baseline",lineHeight:1.5}},
                React.createElement("span",{className:"tm-sub-number-label",style:{whiteSpace:"nowrap"}},label),
                React.createElement(EditableText,{defaultValue:sp.text||"",placeholder:"(উপ-প্রশ্ন লিখুন)",style:{flex:1},multiline:true,onChange:text=>patch({subParts:(q.subParts||[]).map((x,j)=>j===pi?Object.assign({},x,{text}):x)})}),
                sp.marks?React.createElement("span",{style:{whiteSpace:"nowrap",fontSize:"10pt"}},tmWrapMarks(toBn(sp.marks))):null));
    }
    if (block === "mathsub") {
        const sp=(q.mathSubs||[])[pi]; if(!sp) return null;
        const style=q.mathSubStyle||"bn-alpha";
        const label=style==="en-alpha"?`${String.fromCharCode(65+pi)})`:style==="en-num"?`${pi+1})`:style==="bn-num"?`${BN_NUMS[pi]||pi+1})`:`${BN_LETTERS[pi]||pi+1})`;
        return React.createElement("li",{style:{marginBottom:"0.8mm"}},React.createElement("div",{style:{display:"flex",alignItems:"baseline",gap:SUB_NUM_GAP,marginLeft:SUB_NUM_INDENT,lineHeight:1.5}},React.createElement("span",{className:"tm-sub-number-label",style:{whiteSpace:"nowrap"}},label),React.createElement(EditableText,{defaultValue:sp.text||"",style:{flex:1},multiline:true,onChange:text=>patch({mathSubs:(q.mathSubs||[]).map((x,j)=>j===pi?Object.assign({},x,{text}):x)})}),sp.marks&&React.createElement("span",{style:{whiteSpace:"nowrap",fontSize:"10pt"}},tmWrapMarks(sp.marks))));
    }
    if (block === "words") {
        return React.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:"2mm",margin:"1.5mm 0 1.2mm 10mm"}},(q.fillWords||[]).map(w=>React.createElement("div",{key:w.id,className:"tm-question-preview-text",style:{border:"1px solid #333",borderRadius:"1mm",padding:"1.5mm 3mm",textAlign:"center",minWidth:"16mm"}},w.img&&React.createElement("img",{src:w.img,style:{height:"9mm",display:"block",margin:"0 auto 1mm auto"}}),w.word&&React.createElement("span",null,w.word))));
    }
    if (block === "fillsub") {
        const sp=(q.fillSubs||[])[pi]; if(!sp) return null;
        const s=q.fillNumStyle||"bn-alpha"; const label=s==="en-alpha"?`${String.fromCharCode(65+pi)})`:s==="en-num"?`${pi+1})`:s==="bn-num"?`${BN_NUMS[pi]||pi+1})`:`${BN_LETTERS[pi]||pi+1})`;
        return React.createElement("div",{style:{display:"flex",gap:SUB_NUM_GAP,margin:"0 0 0.8mm 10mm",alignItems:"baseline"}},React.createElement("span",{className:"tm-sub-number-label",style:{whiteSpace:"nowrap"}},label),React.createElement("span",{className:"tm-question-preview-text"},sp.text||""));
    }
    if (block === "options") {
        const opts=q.mcqOptions||[]; const layout=q.mcqLayout||"2col"; const cols=layout==="1col"?1:layout==="4col"?4:2; const circle=!!q.mcqCircleStyle;
        return React.createElement("div",{style:{display:"grid",gridTemplateColumns:`repeat(${cols},1fr)`,gap:"1mm 5mm",marginTop:"1.5mm",marginLeft:SUB_NUM_INDENT}},opts.map((opt,oi)=>React.createElement("div",{key:opt.id,style:{display:"flex",gap:SUB_NUM_GAP,alignItems:"center"}},circle?React.createElement(McqCircleBadge,{style:q.mcqOptStyle,idx:oi,bold:!!q.mcqCircleBold}):React.createElement("span",{className:"tm-sub-number-label",style:{whiteSpace:"nowrap",fontStyle:mcqLabelFontStyle(q.mcqOptStyle)}},mcqOptLabel(q.mcqOptStyle,oi)),React.createElement(EditableText,{defaultValue:opt.text||"",placeholder:`বিকল্প ${oi+1}`,style:{flex:1},multiline:true,onChange:text=>patch({mcqOptions:opts.map((o,j)=>j===oi?Object.assign({},o,{text}):o)})}))));
    }
    if (block === "stimulus") return React.createElement("div",{style:{marginTop:"1.5mm"}},React.createElement(EditableText,{defaultValue:q.mcqStimulusText||"",placeholder:"উদ্দীপক",style:{flex:1},onChange:text=>patch({mcqStimulusText:text})}));
    if (block === "second") {
        const opts = q.mcqSecondOptions || [];
        const layout = q.mcqSecondLayout || "2col";
        const cols = layout === "1col" ? 1 : layout === "4col" ? 4 : 2;
        const title = React.createElement("div", { style:{display:"flex",gap:"3mm",marginLeft:SUB_NUM_INDENT} },
            React.createElement(EditableText, { defaultValue:q.mcqSecondText||"", placeholder:"(দ্বিতীয় প্রশ্ন)", style:{flex:1}, multiline:true, onChange:text=>patch({mcqSecondText:text}) }));
        const optionGrid = React.createElement("div", { style:{display:"grid",gridTemplateColumns:`repeat(${cols},1fr)`,gap:"1mm 5mm",marginTop:"1.5mm",marginLeft:SUB_NUM_INDENT} },
            opts.map((opt,oi)=>React.createElement("div", { key:opt.id, style:{display:"flex",gap:SUB_NUM_GAP,alignItems:"flex-start"} },
                q.mcqSecondCircleStyle ? React.createElement(McqCircleBadge,{style:q.mcqSecondOptStyle,idx:oi,bold:!!q.mcqSecondCircleBold}) : React.createElement("span",{className:"tm-sub-number-label",style:{whiteSpace:"nowrap",fontStyle:mcqLabelFontStyle(q.mcqSecondOptStyle)}},mcqOptLabel(q.mcqSecondOptStyle,oi)),
                React.createElement(EditableText,{defaultValue:opt.text||"",placeholder:`বিকল্প ${oi+1}`,style:{flex:1},multiline:true,onChange:text=>patch({mcqSecondOptions:opts.map((o,j)=>j===oi?Object.assign({},o,{text}):o)})}))));
        const stimulus = q.mcqSecondStimulusEnabled ? React.createElement("div",{style:{marginTop:"1.5mm"}},React.createElement(EditableText,{defaultValue:q.mcqSecondStimulusText||"",placeholder:"উদ্দীপক",style:{flex:1},onChange:text=>patch({mcqSecondStimulusText:text})})) : null;
        return React.createElement("div",{style:{marginTop:"2mm"}},title,optionGrid,stimulus);
    }
    return renderQuestion(mmStripPaginationMeta(q), i);
}

function mmSamePages(a, b) {
    if (a === b) return true;
    if (!a || !b || a.length !== b.length) return false;
    for (let p = 0; p < a.length; p++) {
        if (a[p].length !== b[p].length) return false;
        for (let c = 0; c < a[p].length; c++) {
            if (a[p][c].length !== b[p][c].length) return false;
            for (let i = 0; i < a[p][c].length; i++) if (a[p][c][i] !== b[p][c][i]) return false;
        }
    }
    return true;
}
// Pure column-placement algorithm (no DOM). A question is placed in the current
// column iff its COMPLETE height fits in what is left of that column; otherwise
// it goes to the next column (never split, never moved early).
//   metrics[i] = { h: own height, gap: space between it and the next question }
//   headerByCol[c] = height the page-1 header takes from column c
//   fill=true  : exact fit — real usable height, no percentage cushion
//   fill=false : previous behaviour (0.98 cushion), unchanged
function mmPaginateQuestions(questions, metrics, colCount, pageContentPx, headerByCol, fill) {
    const factor = fill ? 1 : 0.98;
    const eps = fill ? 0.5 : 0;
    const availFor = (pageIdx, col) => {
        const hp = pageIdx === 0 ? (Number(headerByCol && headerByCol[col]) || 0) : 0;
        return Math.max(40, (pageContentPx - hp) * factor - eps);
    };
    const newCols = () => Array.from({ length: colCount }, () => []);
    const newUsed = () => Array.from({ length: colCount }, () => 0);
    const newPages = [];
    let curCols = newCols();
    let usedCol = newUsed();
    let pageHasContent = false, colIndex = 0, pageIdx = 0;
    let pageCopyStartedId = null; // additive: first-page paste block (isPageDuplicate)
    for (let i = 0; i < questions.length; i++) {
        const q = questions[i];
        const m = metrics[i] || { h: pageContentPx * 0.06, gap: 0 };
        // Additive "প্রথম পেজ পেস্ট" block: its first question always opens a NEW page
        // (fragments of the same question share q.id, so this fires once), and each
        // copied question keeps the column it had on the source page (forward moves
        // only). Questions without isPageDuplicate never enter this block, so normal
        // pagination is untouched.
        if (q.isPageDuplicate) {
            if (q.pageCopyStart && q.id !== pageCopyStartedId) {
                pageCopyStartedId = q.id;
                if (pageHasContent) {
                    newPages.push(curCols);
                    curCols = newCols();
                    usedCol = newUsed();
                    colIndex = 0;
                    pageIdx += 1;
                    pageHasContent = false;
                }
            }
            if (colCount > 1 && Number.isInteger(q.pageCopyCol) && q.pageCopyCol > colIndex && q.pageCopyCol < colCount) colIndex = q.pageCopyCol;
        }
        // Pasted column-duplicates carry an explicit target column.
        if (q.columnPlacement && colCount > 1) {
            const forcedCol = q.columnPlacement === "second" ? 1 : q.columnPlacement === "first" ? 0 : null;
            if (forcedCol != null && forcedCol < colCount && forcedCol !== colIndex) colIndex = forcedCol;
        }
        // if (questionHeight <= remainingHeight) current column else next column
        if (pageHasContent && usedCol[colIndex] + m.h > availFor(pageIdx, colIndex)) {
            if (colIndex + 1 < colCount) {
                colIndex += 1;
            } else {
                newPages.push(curCols);
                curCols = newCols();
                usedCol = newUsed();
                colIndex = 0;
                pageIdx += 1;
            }
        }
        curCols[colIndex].push(q);
        pageHasContent = true;
        usedCol[colIndex] += m.h + m.gap;
    }
    if (pageHasContent || newPages.length === 0) newPages.push(curCols);
    return newPages;
}
// ── "বোর্ড প্রশ্ন নিয়মে পেজ সেটআপ করুন" (Board Question Layout) ───────────────────
// Additive layer on top of the pagination system above. It does NOT change
// mmPaginateQuestions or the normal 1/2/custom-column path at all — normal mode
// is completely untouched. This only runs when boardMode is ON and columns===2.
//
// Teachers write questions in a single continuous logical order:
//   Logical Column 1 → 2 → 3 → 4 → (next cycle) 1 → 2 → 3 → 4 → ...
// but the two PHYSICAL A4 pages must show them in this fixed arrangement:
//   PAGE 1:  LEFT = Column 4   RIGHT = Column 1
//   PAGE 2:  LEFT = Column 2   RIGHT = Column 3
// (a classic "booklet"/board layout: page 1 is the outside spread, page 2 is
// the inside spread). Every group of 4 logical columns is one "cycle" and
// always renders as exactly 2 physical pages, even if some of its columns
// are still empty — that is what lets the teacher see the whole board frame
// while typing.
//
// Step 1: mmPaginateQuestionsBoard() places questions one-by-one into a FLAT
// stream of logical columns (slot 0,1,2,3 = cycle-0 columns 1-4, slot 4-7 =
// cycle-1 columns 1-4, …), reusing the exact same fit-or-move-on rule as
// mmPaginateQuestions (a question only moves to the next column if it does
// not fully fit — never split). Only slot 0 (logical Column 1) and slot 3
// (logical Column 4) ever sit on the page that shows the header — that is
// the only physical page with a header, exactly like colCount>1 mode already
// only removes header height on the very first page — so only those two
// slots get the header-height deduction, and each looks it up from the side
// of the page it will physically land on (Column 1 ends up on the RIGHT of
// physical Page 1, Column 4 on the LEFT).
function mmPaginateQuestionsBoard(questions, metrics, pageContentPx, headerByCol, fill, suppressLeftHeader) {
    const factor = fill ? 1 : 0.98;
    const eps = fill ? 0.5 : 0;
    const availForSlot = (slot) => {
        const posInCycle = slot % 4;
        // Only the very first cycle's Column 1 / Column 4 share physical Page 1
        // with the header (later cycles' page 1 never carries a header, exactly
        // like normal mode only ever removes header height on page index 0).
        const isHeaderSlot = slot < 4 && (posInCycle === 0 || posInCycle === 3);
        // Column 1 physically sits on the RIGHT of Page 1 (headerByCol[1]);
        // Column 4 physically sits on the LEFT of Page 1 (headerByCol[0]).
        // UPDATE-1: when Board Layout + Two Column Header are both active,
        // only the RIGHT side (Column 1) actually renders a header now — the
        // LEFT side (Column 4) no longer does, so it must not have header
        // height deducted from its available space either. Every other
        // combination keeps the original dual-side deduction untouched.
        const isSuppressedLeftSlot = suppressLeftHeader && posInCycle === 3;
        const hp = (isHeaderSlot && !isSuppressedLeftSlot) ? (Number(headerByCol && headerByCol[posInCycle === 0 ? 1 : 0]) || 0) : 0;
        return Math.max(40, (pageContentPx - hp) * factor - eps);
    };
    const slots = [];
    let cur = [];
    let used = 0;
    let slotIdx = 0;
    let slotHasContent = false;
    for (let i = 0; i < questions.length; i++) {
        const q = questions[i];
        const m = metrics[i] || { h: pageContentPx * 0.06, gap: 0 };
        if (q.columnPlacement) {
            const forcedSlot = q.columnPlacement === "second" ? 1 : q.columnPlacement === "first" ? 0 : null;
            if (forcedSlot != null && forcedSlot !== (slotIdx % 4)) { /* board mode ignores legacy column-paste targeting */ }
        }
        if (slotHasContent && used + m.h > availForSlot(slotIdx)) {
            slots.push(cur);
            cur = [];
            used = 0;
            slotIdx += 1;
            slotHasContent = false;
        }
        cur.push(q);
        slotHasContent = true;
        used += m.h + m.gap;
    }
    if (slotHasContent || slots.length === 0) slots.push(cur);
    return slots;
}
// Step 2: fold the flat logical-column stream into physical page pairs using
// the fixed mapping [Col4,Col1] / [Col2,Col3]. Result has the exact same
// shape mmPaginateQuestions returns (array of pages → array of 2 columns →
// array of questions), so every downstream consumer (preview, print, PNG,
// page numbers, floating images/tables keyed by pageIndex) needs no changes
// at all.
function mmBuildBoardPages(slots) {
    const cycles = Math.max(1, Math.ceil(slots.length / 4));
    const pages = [];
    for (let cyc = 0; cyc < cycles; cyc++) {
        const c1 = slots[cyc * 4] || [];
        const c2 = slots[cyc * 4 + 1] || [];
        const c3 = slots[cyc * 4 + 2] || [];
        const c4 = slots[cyc * 4 + 3] || [];
        pages.push([c4, c1]); // Page A of this cycle: LEFT=Col4, RIGHT=Col1
        pages.push([c2, c3]); // Page B of this cycle: LEFT=Col2, RIGHT=Col3
    }
    return pages;
}
function MMManualCopyModal({ text, onClose, onDone, title }) {
    const taRef = useRef(null);
    const selectAll = () => {
        const t = taRef.current;
        if (!t) return;
        try { t.focus({ preventScroll: true }); t.select(); t.setSelectionRange(0, t.value.length); } catch (_) {}
        try { document.execCommand("copy"); } catch (_) {}
    };
    useEffect(() => { const id = setTimeout(selectAll, 60); return () => clearTimeout(id); }, []);
    return React.createElement("div", { className: "no-print fixed inset-0 z-[90] bg-black/40 flex items-center justify-center p-3", style: BN },
        React.createElement("div", { className: "w-full max-w-md bg-white rounded-2xl shadow-xl p-4" },
            React.createElement("div", { className: "flex items-center justify-between mb-2" },
                React.createElement("h3", { className: "text-sm font-bold text-gray-800" }, title || "প্রথম কলাম — ম্যানুয়াল কপি"),
                React.createElement("button", { onClick: onClose, className: "text-gray-400 hover:text-gray-600 text-lg leading-none" }, "×")),
            React.createElement("p", { className: "text-xs font-semibold text-red-600 mb-2" }, "অটোমেটিক কপি করা যায়নি। নিচের JSON কপি করুন।"),
            React.createElement("textarea", { ref: taRef, readOnly: true, value: text, rows: 8, onFocus: e => { try { e.target.select(); } catch (_) {} }, onClick: e => { try { e.target.select(); } catch (_) {} }, className: "w-full text-[11px] border border-gray-300 rounded p-2 bg-gray-50", style: { fontFamily: "monospace", userSelect: "text", WebkitUserSelect: "text" } }),
            React.createElement("p", { className: "text-[11px] text-gray-500 mt-1.5" }, "লেখাটি সিলেক্ট হয়ে গেছে — ট্যাপ করে ধরে রেখে “Copy” চাপুন। তারপর “কপি করেছি” চাপুন।"),
            React.createElement("div", { className: "flex gap-2 mt-3" },
                React.createElement("button", { onClick: selectAll, className: "flex-1 px-2 py-2 rounded-lg border border-gray-300 text-xs font-semibold text-gray-700" }, "সব সিলেক্ট করুন"),
                React.createElement("button", { onClick: onDone, className: "flex-1 px-2 py-2 rounded-lg border border-green-400 bg-green-50 text-xs font-semibold text-green-700" }, "কপি করেছি"))));
}
function MMColumnPasteModal({ value, onChange, onApply, onClose, error, onUseLast, hasLast, title, lastLabel }) {
    return React.createElement("div", { className: "no-print fixed inset-0 z-[90] bg-black/40 flex items-center justify-center p-3", style: BN },
        React.createElement("div", { className: "w-full max-w-md bg-white rounded-2xl shadow-xl p-4" },
            React.createElement("div", { className: "flex items-center justify-between mb-2" },
                React.createElement("h3", { className: "text-sm font-bold text-gray-800" }, title || "প্রথম কলাম পেস্ট করুন"),
                React.createElement("button", { onClick: onClose, className: "text-gray-400 hover:text-gray-600 text-lg leading-none" }, "×")),
            React.createElement("p", { className: "text-[11px] text-gray-500 mb-1.5" }, "নিচের বক্সে ট্যাপ করে কিবোর্ডের Paste দিয়ে কপি করা JSON বসান।"),
            React.createElement("textarea", { autoFocus: true, value: value, onChange: e => onChange(e.target.value), rows: 8, placeholder: "এখানে JSON পেস্ট করুন", className: "w-full text-[11px] border border-gray-300 rounded p-2", style: { fontFamily: "monospace" } }),
            error && React.createElement("p", { className: "text-xs text-red-600 mt-1.5" }, error),
            React.createElement("div", { className: "flex gap-2 mt-3" },
                React.createElement("button", { onClick: onClose, className: "flex-1 px-2 py-2 rounded-lg border border-gray-300 text-xs font-semibold text-gray-700" }, "বাতিল"),
                React.createElement("button", { onClick: onApply, disabled: !String(value || "").trim(), className: "flex-1 px-2 py-2 rounded-lg border border-green-400 bg-green-50 text-xs font-semibold text-green-700 disabled:opacity-50" }, "পেস্ট করুন")),
            hasLast && React.createElement("button", { onClick: onUseLast, className: "w-full mt-2 text-[11px] text-blue-600 underline" }, lastLabel || "সিস্টেম ক্লিপবোর্ড কাজ না করলে: সর্বশেষ কপি করা কলামটি বসান")));
}
function EditorApp({ firebaseUser, userProfile, onLogout, onAdmin }) {
    var _b, _c;
    // Register every previously-uploaded Custom Font with document.fonts as
    // early as possible on app mount — independent of whether the "ফন্ট"
    // settings panel or the floating text toolbar has ever been opened.
    // ROOT CAUSE of "Custom Font reload করলে Noto Serif Bengali-তে ফিরে যায়":
    // mmLoadCustomFonts() (the only function that actually creates the
    // FontFace objects and calls document.fonts.add) was previously called
    // ONLY from inside TextFormattingPanel/FloatingTextToolbar's own mount
    // effects. So on a fresh reload, the saved textStyle correctly restored
    // the CUSTOM FONT'S NAME into --tm-question-font/--tm-number-font/
    // --tm-subnum-font, but the browser had no matching FontFace registered
    // yet — so it silently fell through to the CSS fallback
    // ('Noto Serif Bengali', serif) until the user happened to open the font
    // panel. This effect fixes that race without touching textStyle/document
    // state at all, so Global Default vs Existing-document Saved Font
    // behavior is unchanged — it only makes sure the font FILE is ready.
    useEffect(() => { mmLoadCustomFonts(); }, []);
    // ── undo / redo ─────────────────────────────────────────────────────────────
    const { snapshot, push, undo, redo, reset, canUndo, canRedo } = useUndoRedo(defaultSnapshot);
    const { info, info2 = info, headerConfig, headerConfig2 = headerConfig, headerLabels = HEADER_LABEL_DEFAULTS, questions, twoCol, mcqTwoCol, pageSetup = {}, floatingTables = [], textStyle = DEFAULT_TEXT_STYLE } = snapshot;
    // Sync the module-level marks-bracket flag for this render pass BEFORE any
    // child (RenderSub/RenderMath/RenderMCQ/... via marksSpan/tmWrapMarks)
    // renders — safe because this assignment happens synchronously in
    // EditorApp's own function body, which always finishes running before
    // React calls any of the child components that read it.
    TM_SHOW_MARKS_BRACKETS = textStyle.marksBrackets !== false;
    const effectivePageSetup = Object.assign({ size: "A4", orientation: "portrait", margin: "normal", marginTop: 18, marginRight: 20, marginBottom: 18, marginLeft: 20, columns: twoCol ? 2 : 1, columnGap: 8, columnPartition: false, fillColumnsCompletely: false, border: false, borderWidth: 1, borderStyle: "solid", borderColor: "#111111", background: true, backgroundColor: "#ffffff", printBackground: true, pageNumbers: false, pageNumberPosition: "bottom-center", pageNumberLang: "bn", headerOn: true, headerTwoColumn: false, footerOn: false, autoFit: true, contentWidth: "auto", customWidth: 210, customHeight: 297, boardMode: false }, pageSetup);
    // Resolve physical page dimensions in millimeters for preview, pagination and export.
    const pageDims = useMemo(() => {
        const size = effectivePageSetup.size || "A4";
        let w = 210, h = 297;
        if (size === "Letter") { w = 215.9; h = 279.4; }
        else if (size === "Legal") { w = 215.9; h = 355.6; }
        else if (size === "Custom") {
            w = Math.max(50, Number(effectivePageSetup.customWidth) || 210);
            h = Math.max(50, Number(effectivePageSetup.customHeight) || 297);
        }
        if (effectivePageSetup.orientation === "landscape") {
            const tmp = w; w = h; h = tmp;
        }
        return { w, h };
    }, [effectivePageSetup.size, effectivePageSetup.orientation, effectivePageSetup.customWidth, effectivePageSetup.customHeight]);
    // Real per-column CONTENT width in mm — must equal, to the pixel, the width
    // a question really renders at inside PageContent, otherwise text wraps
    // differently in the hidden measurement copy and every height is wrong.
    // Real layout (see PageContent): paper content box = page width − left/right
    // margin − 2×paper-border (when the border is on); columns are a flex row
    // with `gap: columnGap`; when "মাঝবরাবর পার্টিশন" is on, every column after the
    // first also has paddingLeft = columnGap/2 and a 1px borderLeft, which is
    // taken out of the shared flex space (each column's content ends up equal).
    const headerTwoColActive = Number(effectivePageSetup.columns || 1) === 2 && !!effectivePageSetup.headerTwoColumn;
    // Board Question Layout + Two Column Header (UPDATE-1): when BOTH are on,
    // only the RIGHT side of physical Page 1 shows a header — the LEFT side of
    // Page 1 and both sides of every later page never do. Physical mapping
    // (Page1 LEFT=Col4/RIGHT=Col1, Page2 LEFT=Col2/RIGHT=Col3, ...) is untouched;
    // this only narrows WHICH column, on the already-header-eligible first
    // page, is allowed to render its header. Any other combination (board off,
    // or two-column-header off) is unaffected — see boardHeaderActive usage below.
    const boardHeaderActive = headerTwoColActive && !!effectivePageSetup.boardMode;
    const fillActiveMeasure = !!effectivePageSetup.fillColumnsCompletely && Number(effectivePageSetup.columns || 1) > 1;
    const paperBorderPx = effectivePageSetup.border ? 2 * (Number(effectivePageSetup.borderWidth) || 1) : 0;
    const contentWidthMm = useMemo(() => Math.max(10, pageDims.w - effectivePageSetup.marginLeft - effectivePageSetup.marginRight - paperBorderPx * 25.4 / 96),
        [pageDims.w, effectivePageSetup.marginLeft, effectivePageSetup.marginRight, paperBorderPx]);
    const measureColWidth = useMemo(() => {
        const colCount = Math.max(1, Number(effectivePageSetup.columns || (twoCol ? 2 : 1)));
        if (colCount <= 1) return contentWidthMm;
        const gap = Number(effectivePageSetup.columnGap || 8);
        const partitionExtra = effectivePageSetup.columnPartition ? (gap / 2 + 25.4 / 96) : 0;
        return Math.max(10, (contentWidthMm - (gap + partitionExtra) * (colCount - 1)) / colCount);
    }, [contentWidthMm, effectivePageSetup.columns, effectivePageSetup.columnGap, effectivePageSetup.columnPartition, twoCol]);
    const [landscapePreviewScale, setLandscapePreviewScale] = useState(1);
    const landscapePreviewRef = useRef(null);
    useEffect(() => {
        if (effectivePageSetup.orientation !== "landscape") {
            setLandscapePreviewScale(1);
            return;
        }
        const fit = () => {
            const box = landscapePreviewRef.current;
            if (!box) return;
            const pxPerMm = 96 / 25.4;
            const pageW = pageDims.w * pxPerMm;
            const pageH = pageDims.h * pxPerMm;
            const availableW = Math.max(1, box.clientWidth - 8);
            const availableH = Math.max(1, box.clientHeight - 8);
            setLandscapePreviewScale(Math.min(1, availableW / pageW, availableH / pageH));
        };
        fit();
        const box = landscapePreviewRef.current;
        const ro = typeof ResizeObserver !== "undefined" && box ? new ResizeObserver(fit) : null;
        if (ro) ro.observe(box);
        window.addEventListener("resize", fit);
        return () => { if (ro) ro.disconnect(); window.removeEventListener("resize", fit); };
    }, [effectivePageSetup.orientation, pageDims.w, pageDims.h]);
    useEffect(() => {
        const id = "tm-selected-print-dimensions";
        document.getElementById(id)?.remove();
        const style = document.createElement("style");
        style.id = id;
        style.textContent = `@media print { @page { size: ${pageDims.w}mm ${pageDims.h}mm; margin: 0; } .a4-page-wrapper { width: ${pageDims.w}mm !important; } .a4-paper { width: ${pageDims.w}mm !important; height: ${pageDims.h}mm !important; } }`;
        document.head.appendChild(style);
        return () => document.getElementById(id)?.remove();
    }, [effectivePageSetup.orientation, pageDims.w, pageDims.h]);
    // ── document identity ────────────────────────────────────────────────────────
    const [docId, setDocId] = useState(() => getCurrentDocId());
    const [docName, setDocName] = useState(() => getCurrentDocName());
    const [editingName, setEditingName] = useState(false);
    const [editNameVal, setEditNameVal] = useState("");
    // ── dirty tracking ───────────────────────────────────────────────────────────
    const snapshotStr = useMemo(() => JSON.stringify(snapshot), [snapshot]);
    const [lastSavedStr, setLastSavedStr] = useState(() => {
        // If we have a saved doc, compare against it
        if (getCurrentDocId()) {
            const d = getDoc(getCurrentDocId());
            if (d)
                return JSON.stringify(normalizeDocumentSnapshot(d));
        }
        return "";
    });
    const isDirty = snapshotStr !== lastSavedStr;
    const isDirtyRef = useRef(isDirty);
    useEffect(() => { isDirtyRef.current = isDirty; }, [isDirty]);
    // ── save status ──────────────────────────────────────────────────────────────
    const [saveStatus, setSaveStatus] = useState("saved");
    // ── UI state ─────────────────────────────────────────────────────────────────
    const [dl, setDl] = useState(null);
    const [showMyDocs, setShowMyDocs] = useState(false);
    const [pendingDelete, setPendingDelete] = useState(null); // question id
    const [recoveryDraft, setRecoveryDraft] = useState(null);
    // ── edit mode (direct preview editing) ───────────────────────────────────────
    const [editMode, setEditMode] = useState(false);
    const [showTextFormatting, setShowTextFormatting] = useState(false);
    const [textFormatAnchor, setTextFormatAnchor] = useState(null);
    const [tmFloatingVisible, setTmFloatingVisible] = useState(false);
    useEffect(()=>{const f=()=>setTmFloatingVisible(true),b=()=>setTmFloatingVisible(false),openStyle=()=>setShowTextFormatting(true);window.addEventListener("tm-editor-focus",f);window.addEventListener("tm-editor-blur",b);window.addEventListener("tm-open-text-style",openStyle);return()=>{window.removeEventListener("tm-editor-focus",f);window.removeEventListener("tm-editor-blur",b);window.removeEventListener("tm-open-text-style",openStyle);};},[]);
    // ── MCQ answer key ────────────────────────────────────────────────────────────
    const [showAnswerKey, setShowAnswerKey] = useState(false);
    const [answerKeyFmt, setAnswerKeyFmt] = useState("bn-alpha");
    // ── floating images (Tool 1) ─────────────────────────────────────────────────
    const [floatingImages, setFloatingImages] = useState([]);
    const [showTablePanel, setShowTablePanel] = useState(false);
    const [showPageSetup, setShowPageSetup] = useState(false);
    // ── first-column copy/paste (Update 1) ───────────────────────────────────────
    const [colCopyState, setColCopyState] = useState("idle"); // idle | copied | manual | error
    const [colCopyText, setColCopyText] = useState("");
    const [colManualCopyOpen, setColManualCopyOpen] = useState(false);
    const [colPasteOpen, setColPasteOpen] = useState(false);
    const [colPasteManual, setColPasteManual] = useState(false);
    const [colPasteText, setColPasteText] = useState("");
    const [colMsg, setColMsg] = useState(null); // {kind:'error'|'info', text}
    // ── first-page copy/paste (separate state + payload from first-column) ───────
    const [pageCopyState, setPageCopyState] = useState("idle"); // idle | copied | manual | error
    const [pageCopyText, setPageCopyText] = useState("");
    const [pageManualCopyOpen, setPageManualCopyOpen] = useState(false);
    const [pagePasteOpen, setPagePasteOpen] = useState(false);
    const [pagePasteManual, setPagePasteManual] = useState(false);
    const [pagePasteText, setPagePasteText] = useState("");
    const [pageMsg, setPageMsg] = useState(null); // {kind:'error'|'info', text}
    const editingTableRef = useRef(null);
    const floatImgInputRef = useRef(null);
    // ── project backup (JSON) ────────────────────────────────────────────────────
    const [projectMsg, setProjectMsg] = useState(null);
    const projectFileInputRef = useRef(null);
    const [dirtyDialog, setDirtyDialog] = useState(null); // callback after "exit without saving"
    // ── pagination refs ──────────────────────────────────────────────────────────
    // Each page is now an array of COLUMN arrays (e.g. [[q1,q2,q3],[q4,q5]] for a
    // 2-column page) instead of one flat list. See the pagination effect below for why.
    const [pages, setPages] = useState([[questions]]);
    const pageRefs = useRef([]);
    const measureContainerRef = useRef(null);
    const headerMeasureRef = useRef(null);
    const headerMeasureRef2 = useRef(null);
    const pageContentHRef = useRef(null);
    const qMeasureRefs = useRef(new Map());
    // The Bengali web font ('Noto Serif Bengali') can still be downloading on
    // first load; measuring question height before it's ready uses fallback-font
    // metrics, which are slightly off from the real font. That's a small,
    // constant error — barely noticeable with a generous (narrow-margin) usable
    // area, but enough to waste a visible amount of space / bump a question to
    // the next column-or-page once margin makes the usable area tighter. This
    // re-triggers pagination once the real font has actually loaded.
    const [fontsReadyTick, setFontsReadyTick] = useState(0);
    useEffect(() => {
        if (typeof document !== "undefined" && document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => setFontsReadyTick(t => t + 1)).catch(() => {});
        }
        // Fonts (incl. persisted custom fonts) can finish loading long after
        // mount; a pagination measured with fallback-font metrics is wrong, so
        // measure again whenever a font finishes loading / the font list changes.
        let raf = 0;
        const bump = () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; setFontsReadyTick(t => t + 1); }); };
        const fontSet = typeof document !== "undefined" ? document.fonts : null;
        if (fontSet && fontSet.addEventListener) fontSet.addEventListener("loadingdone", bump);
        window.addEventListener("mm-custom-fonts-updated", bump);
        return () => {
            if (fontSet && fontSet.removeEventListener) fontSet.removeEventListener("loadingdone", bump);
            window.removeEventListener("mm-custom-fonts-updated", bump);
            if (raf) cancelAnimationFrame(raf);
        };
    }, []);
    // ── on mount: session restore + crash recovery ───────────────────────────────
    useEffect(() => {
        // Restore last doc if we have a saved docId
        const savedId = getCurrentDocId();
        if (savedId) {
            const doc = getDoc(savedId);
            if (doc) {
                // ROOT CAUSE of "ABC Toolbar থেকে নির্বাচিত Font Setting reload-এর পর
                // Noto Serif Bengali হয়ে যায়": performSave() DID correctly write
                // doc.textStyle (see performSave below), but this reload-time restore
                // path built `snap` WITHOUT a textStyle key at all — so on the very
                // next line, EditorApp's `const { ..., textStyle = DEFAULT_TEXT_STYLE }
                // = snapshot` destructuring saw `undefined` and silently fell back to
                // DEFAULT_TEXT_STYLE (Noto Serif Bengali), discarding the saved
                // Question Text / Question Number / Sub Question Number font settings
                // entirely. openDoc() (used by "My Docs" → open) already restored
                // textStyle correctly — this mount-time path just never matched it.
                const snap = normalizeDocumentSnapshot(doc);
                reset(snap);
                setLastSavedStr(JSON.stringify(snap));
                setDocName(doc.name);
            }
        }
        // Check for crash recovery (after restoring current doc)
        const draft = getCrashDraft();
        if (!draft)
            return;
        // Only show recovery if draft is newer / different from saved state
        const savedStr = savedId
            ? (() => { const d = getDoc(savedId); return d ? JSON.stringify(normalizeDocumentSnapshot(d)) : ""; })()
            : "";
        const draftStr = JSON.stringify(normalizeDocumentSnapshot(draft));
        if (draftStr !== savedStr)
            setRecoveryDraft(draft);
        else
            setCrashDraft(null);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    // ── crash draft: write on every change (debounced 2s) ────────────────────────
    useEffect(() => {
        const t = setTimeout(() => {
            setCrashDraft(Object.assign(Object.assign({}, snapshot), { docId: docId !== null && docId !== void 0 ? docId : undefined, docName, floatingImages: floatingImages || [] }));
        }, 2000);
        return () => clearTimeout(t);
    }, [snapshot, docId, docName, floatingImages]);
    // ── beforeunload: warn if dirty ───────────────────────────────────────────────
    useEffect(() => {
        const handler = (e) => {
            if (isDirtyRef.current)
                e.preventDefault();
        };
        window.addEventListener("beforeunload", handler);
        return () => window.removeEventListener("beforeunload", handler);
    }, []);
    // ── pagination measurement ────────────────────────────────────────────────────
    // Measurement source = the hidden copy rendered below with the SAME
    // renderQuestion(), the SAME inherited typography (CSS variables from the
    // editor root: font / custom font / size / line-height / bold / underline)
    // and the EXACT real column width. Everything that can change a height is in
    // the dependency list, and every run measures the DOM afresh.
    const paginationUnits = useMemo(() => {
        const fill = !!effectivePageSetup.fillColumnsCompletely && Math.max(1, Number(effectivePageSetup.columns || (twoCol ? 2 : 1))) > 1 && !mcqTwoCol;
        return fill ? mmBuildPaginationUnits(questions) : questions.map(q => mmPaginationUnit(q, "whole", 0));
    }, [questions, effectivePageSetup.fillColumnsCompletely, effectivePageSetup.columns, twoCol, mcqTwoCol]);
    useLayoutEffect(() => {
        const raf = requestAnimationFrame(() => {
            const headerEl = headerMeasureRef.current;
            const pageHEl = pageContentHRef.current;
            if (!headerEl || !pageHEl)
                return;
            const colCount = Math.max(1, Number(effectivePageSetup.columns || (twoCol ? 2 : 1)));
            // "প্রথম কলাম পূর্ণ করুন": exact-fit measurement (fractional heights, real
            // gaps between questions, no percentage cushion). OFF keeps the previous
            // integer / 0.98-cushion behaviour untouched.
            const fill = !!effectivePageSetup.fillColumnsCompletely && colCount > 1 && !mcqTwoCol;
            const hOf = (el) => (!el ? 0 : fill ? el.getBoundingClientRect().height : el.offsetHeight);
            const pageContentPx = Math.max(1, hOf(pageHEl) - paperBorderPx);
            const headerShown = effectivePageSetup.headerOn !== false;
            const h1 = headerShown ? hOf(headerEl) : 0;
            const h2 = headerShown && headerTwoColActive ? hOf(headerMeasureRef2.current) : h1;
            const headerByCol = headerTwoColActive ? [h1, h2] : [h1, h1];
            const fallbackH = pageContentPx * 0.06;
            let metrics;
            if (fill) {
                const rects = paginationUnits.map(q => { const el = qMeasureRefs.current.get(q.__paginationKey || q.id); return el && el.isConnected ? el.getBoundingClientRect() : null; });
                metrics = rects.map((r, i) => {
                    if (!r) return { h: fallbackH, gap: 0 };
                    const nx = rects[i + 1];
                    return { h: r.height, gap: nx ? Math.max(0, nx.top - r.bottom) : 0 };
                });
            } else {
                metrics = paginationUnits.map(q => { const el = qMeasureRefs.current.get(q.__paginationKey || q.id); return { h: Math.max(1, el ? el.offsetHeight : fallbackH), gap: 0 }; });
            }
            const boardActive = !!effectivePageSetup.boardMode && colCount === 2;
            const newPages = boardActive
                ? mmBuildBoardPages(mmPaginateQuestionsBoard(paginationUnits, metrics, pageContentPx, headerByCol, fill, boardHeaderActive))
                : mmPaginateQuestions(paginationUnits, metrics, colCount, pageContentPx, headerByCol, fill);
            setPages(prev => (mmSamePages(prev, newPages) ? prev : newPages));
        });
        return () => cancelAnimationFrame(raf);
    }, [paginationUnits, questions, twoCol, textStyle, info, info2, headerConfig, headerConfig2, headerLabels, mcqTwoCol, headerTwoColActive, measureColWidth, contentWidthMm, paperBorderPx, pageDims.w, pageDims.h, effectivePageSetup.columns, effectivePageSetup.marginTop, effectivePageSetup.marginBottom, effectivePageSetup.marginLeft, effectivePageSetup.marginRight, effectivePageSetup.orientation, effectivePageSetup.size, effectivePageSetup.customWidth, effectivePageSetup.customHeight, effectivePageSetup.columnGap, effectivePageSetup.columnPartition, effectivePageSetup.fillColumnsCompletely, effectivePageSetup.headerOn, effectivePageSetup.headerTwoColumn, effectivePageSetup.border, effectivePageSetup.borderWidth, effectivePageSetup.boardMode, fontsReadyTick]);
    // Re-measure when any hidden measurement block changes size for a reason the
    // state above cannot see (image finished loading, late font swap, ...). The
    // first callback per element only records its size, so this cannot loop.
    useEffect(() => {
        if (typeof ResizeObserver === "undefined")
            return;
        const seen = new WeakMap();
        let raf = 0;
        const ro = new ResizeObserver(entries => {
            let changed = false;
            for (const e of entries) {
                const sig = `${e.contentRect.width}x${e.contentRect.height}`;
                const prev = seen.get(e.target);
                seen.set(e.target, sig);
                if (prev !== undefined && prev !== sig) changed = true;
            }
            if (changed && !raf) raf = requestAnimationFrame(() => { raf = 0; setFontsReadyTick(t => t + 1); });
        });
        qMeasureRefs.current.forEach(el => { if (el) ro.observe(el); });
        if (headerMeasureRef.current) ro.observe(headerMeasureRef.current);
        if (headerMeasureRef2.current) ro.observe(headerMeasureRef2.current);
        return () => { ro.disconnect(); if (raf) cancelAnimationFrame(raf); };
    }, [paginationUnits, questions, headerTwoColActive]);
    // ── auto-save every 10 seconds (safety-net for continuous typing) ────────────
    useEffect(() => {
        const interval = setInterval(() => {
            if (isDirtyRef.current)
                performSave();
        }, 10000);
        return () => clearInterval(interval);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [snapshot, docId, docName]);
    // ── auto-save shortly after any change (debounced 1.2s) ──────────────────────
    // REAL ROOT CAUSE of "ABC Toolbar Font select করার পর Reload করলে হারিয়ে
    // যায়" (confirmed by real testing): the fix that made reload correctly READ
    // doc.textStyle was necessary but not sufficient — doc.textStyle in storage
    // was only ever WRITTEN every 10 seconds (the interval above) or on an
    // explicit manual Save. A Font dropdown selection is a single, instant
    // action: reloading/closing the browser within that up-to-10-second window
    // (which is exactly how a person actually tests "select font → reload")
    // meant the new textStyle had simply never reached localStorage yet, so
    // there was nothing to restore — the old value that WAS saved (Noto Serif
    // Bengali or whatever was saved before) is what came back, correctly, but
    // that is not what the user just chose. This effect commits the full
    // document (same performSave() used everywhere else — no new storage
    // system) 1.2s after ANY change, so a discrete action like a font choice
    // is durable almost immediately, while the 10s interval above remains as a
    // safety net during continuous typing (where this 1.2s timer keeps
    // resetting and may not fire until a typing pause).
    useEffect(() => {
        if (!isDirtyRef.current) return;
        const t = setTimeout(() => { if (isDirtyRef.current) performSave(); }, 1200);
        return () => clearTimeout(t);
    }, [snapshot, docId, docName]);
    // ── save logic ────────────────────────────────────────────────────────────────
    const performSave = useCallback(() => {
        var _b, _c;
        setSaveStatus("saving");
        const now = Date.now();
        const id = docId !== null && docId !== void 0 ? docId : uid();
        const existing = getDoc(id);
        const prevVersions = (_b = existing === null || existing === void 0 ? void 0 : existing.versions) !== null && _b !== void 0 ? _b : [];
        // Add current saved state as a version (keep last 5)
        const versions = existing
            ? [{ savedAt: existing.updatedAt, info: existing.info, info2: existing.info2 || existing.info, headerConfig: normalizeHeaderConfig(existing.headerConfig), headerConfig2: normalizeHeaderConfig(existing.headerConfig2 || existing.headerConfig), headerLabels: normalizeHeaderLabels(existing.headerLabels), questions: existing.questions, twoCol: existing.twoCol, mcqTwoCol: existing.mcqTwoCol, pageSetup: existing.pageSetup || {}, floatingTables: existing.floatingTables || [], textStyle: existing.textStyle || DEFAULT_TEXT_STYLE },
                ...prevVersions].slice(0, 5)
            : [];
        const doc = {
            id, name: docName,
            info: snapshot.info, info2: snapshot.info2 || snapshot.info, headerConfig: normalizeHeaderConfig(snapshot.headerConfig), headerConfig2: normalizeHeaderConfig(snapshot.headerConfig2 || snapshot.headerConfig), headerLabels: normalizeHeaderLabels(snapshot.headerLabels), questions: snapshot.questions, twoCol: snapshot.twoCol, mcqTwoCol: snapshot.mcqTwoCol, pageSetup: snapshot.pageSetup || {}, floatingTables: snapshot.floatingTables || [], textStyle: snapshot.textStyle || DEFAULT_TEXT_STYLE,
            createdAt: (_c = existing === null || existing === void 0 ? void 0 : existing.createdAt) !== null && _c !== void 0 ? _c : now,
            updatedAt: now,
            versions,
        };
        saveDoc(doc);
        setCurrentDocId(id);
        setCurrentDocName(docName);
        setCrashDraft(null);
        if (!docId)
            setDocId(id);
        setLastSavedStr(JSON.stringify(snapshot));
        setTimeout(() => setSaveStatus("saved"), 400);
    }, [snapshot, docId, docName]);
    // ── change helpers (all go through push for undo/redo) ───────────────────────
    const updateInfo = (k) => (e) => push(Object.assign(Object.assign({}, snapshot), { info: Object.assign(Object.assign({}, info), { [k]: e.target.value }) }));
    const updateHeaderConfig = (next) => push(Object.assign(Object.assign({}, snapshot), { headerConfig: normalizeHeaderConfig(next) }));
    const updateHeaderConfig2 = (next) => push(Object.assign(Object.assign({}, snapshot), { headerConfig2: normalizeHeaderConfig(next) }));
    const updateInfo2 = (k) => (e) => push(Object.assign(Object.assign({}, snapshot), { info2: Object.assign(Object.assign({}, info2), { [k]: e.target.value }) }));
    const setTwoCol = (v) => push(Object.assign(Object.assign({}, snapshot), { twoCol: v, pageSetup: Object.assign(Object.assign({}, effectivePageSetup), { columns: v ? 2 : 1 }) }));
    const updatePageSetup = (patch) => { const next = Object.assign(Object.assign({}, effectivePageSetup), patch); const enabling = !!patch.headerTwoColumn && !effectivePageSetup.headerTwoColumn; const nextSnap = Object.assign(Object.assign({}, snapshot), { pageSetup: next, twoCol: Number(next.columns || 1) > 1 }); if (enabling) { nextSnap.info2 = Object.assign({}, info); nextSnap.headerConfig2 = normalizeHeaderConfig(headerConfig); } push(nextSnap); };
    const setMcqTwoCol = (v) => push(Object.assign(Object.assign({}, snapshot), { mcqTwoCol: v }));
    const addQ = () => push(Object.assign(Object.assign({}, snapshot), { questions: [...questions, blankQ("normal")] }));
    // Safe delete: ask confirmation first
    const requestRemoveQ = (id) => setPendingDelete(id);
    const confirmRemoveQ = () => {
        if (!pendingDelete)
            return;
        push(Object.assign(Object.assign({}, snapshot), { questions: questions.filter(q => q.id !== pendingDelete) }));
        setPendingDelete(null);
    };
    const updateQ = (u) => push(Object.assign(Object.assign({}, snapshot), { questions: questions.map(q => q.id === u.id ? u : q) }));
    const updateTextStyle = (patch) => push(Object.assign(Object.assign({}, snapshot), { textStyle: mergeTextStyle(textStyle, patch) }));
    const updateHeaderLabels = (patch) => push(Object.assign(Object.assign({}, snapshot), { headerLabels: normalizeHeaderLabels(Object.assign(Object.assign({}, headerLabels), patch)) }));
    const saveTextStyleDefaults = () => {
        try {
            localStorage.setItem(TEXT_STYLE_DEFAULTS_KEY, JSON.stringify(textStyle));
            localStorage.setItem(HEADER_LABEL_DEFAULTS_KEY, JSON.stringify(headerLabels));
        } catch(e) {}
    };
    const moveQ = (idx, dir) => {
        const next = idx + dir;
        if (next < 0 || next >= questions.length)
            return;
        const qs = [...questions];
        [qs[idx], qs[next]] = [qs[next], qs[idx]];
        push(Object.assign(Object.assign({}, snapshot), { questions: qs }));
    };
    // ── open a document (check dirty first) ──────────────────────────────────────
    const openDoc = useCallback((snap, id, name) => {
        const doOpen = () => {
            reset(Object.assign({}, snap, { headerLabels: normalizeHeaderLabels(snap.headerLabels), textStyle: mergeTextStyle(loadTextStyleDefaults(), snap.textStyle || {}) }));
            setDocId(id);
            setDocName(name);
            setCurrentDocId(id);
            setCurrentDocName(name);
            setLastSavedStr(JSON.stringify(normalizeDocumentSnapshot(snap)));
            setShowMyDocs(false);
        };
        if (isDirtyRef.current) {
            setDirtyDialog(() => doOpen);
        }
        else {
            doOpen();
        }
    }, [reset]);
    // ── new document ──────────────────────────────────────────────────────────────
    const newDoc = () => {
        const doNew = () => {
            reset(Object.assign({}, defaultSnapshot, { headerLabels: loadHeaderLabelDefaults(), textStyle: loadTextStyleDefaults(), questions: [blankQ("normal")] }));
            setDocId(null);
            setDocName("নতুন প্রশ্নপত্র");
            setCurrentDocId(null);
            setCurrentDocName("নতুন প্রশ্নপত্র");
            setLastSavedStr("");
        };
        if (isDirtyRef.current) {
            setDirtyDialog(() => doNew);
        }
        else {
            doNew();
        }
    };
    // ── project backup: SAVE PROJECT / OPEN PROJECT (.json) ────────────────────────
    // These are independent of the Local Storage auto-save system above; they let the
    // user export/import the full editable project as a portable .json backup file.
    const showProjectMsg = (type, text) => {
        const token = Date.now();
        setProjectMsg({ type, text, token });
        setTimeout(() => setProjectMsg(m => (m && m.token === token ? null : m)), 2600);
    };
    const buildProjectPayload = () => ({
        projectType: "question-paper-maker-project",
        version: 1,
        savedAt: new Date().toISOString(),
        project: {
            docName,
            info: snapshot.info,
            info2: snapshot.info2 || snapshot.info,
            headerConfig: normalizeHeaderConfig(snapshot.headerConfig),
            headerConfig2: normalizeHeaderConfig(snapshot.headerConfig2 || snapshot.headerConfig),
            headerLabels: normalizeHeaderLabels(snapshot.headerLabels),
            questions: snapshot.questions,
            twoCol: snapshot.twoCol,
            mcqTwoCol: snapshot.mcqTwoCol,
            pageSetup: snapshot.pageSetup || {},
            floatingTables: snapshot.floatingTables || [],
            textStyle: snapshot.textStyle || DEFAULT_TEXT_STYLE,
            floatingImages: floatingImages || [],
        },
    });
    const handleSaveProject = () => {
        try {
            const payload = buildProjectPayload();
            const json = JSON.stringify(payload, null, 2);
            const blob = new Blob([json], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const d = new Date();
            const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
            const safeName = (docName || "").replace(/[\\/:*?"<>|]+/g, "").trim();
            const fileName = `${safeName || "Question-Paper"}-${dateStr}.json`;
            const a = document.createElement("a");
            a.href = url;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            showProjectMsg("success", "প্রজেক্ট সংরক্ষণ হয়েছে");
        }
        catch (err) {
            console.warn("Save project error:", err);
            showProjectMsg("error", "প্রজেক্ট সংরক্ষণ করা যায়নি");
        }
    };
    const applyProjectData = (data, name) => {
        var _b;
        const p = data.project || {};
        const snap = {
            info: p.info || EMPTY_INFO,
            info2: p.info2 || p.info || EMPTY_INFO,
            headerConfig: normalizeHeaderConfig(p.headerConfig),
            headerConfig2: normalizeHeaderConfig(p.headerConfig2 || p.headerConfig),
            headerLabels: normalizeHeaderLabels(p.headerLabels),
            questions: (p.questions && p.questions.length) ? p.questions : [blankQ("normal")],
            twoCol: !!p.twoCol,
            mcqTwoCol: !!p.mcqTwoCol,
            pageSetup: p.pageSetup || {},
            floatingTables: p.floatingTables || [],
            textStyle: mergeTextStyle(loadTextStyleDefaults(), p.textStyle || {}),
        };
        reset(snap);
        setFloatingImages(Array.isArray(p.floatingImages) ? p.floatingImages : []);
        const newId = uid();
        setDocId(newId);
        setDocName(name);
        setCurrentDocId(newId);
        setCurrentDocName(name);
        setLastSavedStr(JSON.stringify(snap));
        // Also register it in the Local Storage document list so a page reload keeps
        // the restored project available (Local Storage system stays untouched otherwise).
        try {
            saveDoc({
                id: newId, name,
                info: snap.info, info2: snap.info2, headerConfig: snap.headerConfig, headerConfig2: snap.headerConfig2, headerLabels: snap.headerLabels, questions: snap.questions,
                twoCol: snap.twoCol, mcqTwoCol: snap.mcqTwoCol, pageSetup: snap.pageSetup,
                floatingTables: snap.floatingTables, textStyle: snap.textStyle,
                createdAt: Date.now(), updatedAt: Date.now(), versions: [],
            });
        }
        catch (err) { console.warn("Project doc register error:", err); }
        showProjectMsg("success", "Project Loaded Successfully");
        (_b = window.dispatchEvent) === null || _b === void 0 ? void 0 : _b.call(window, new Event("tm-project-restored"));
    };
    const handleOpenProjectClick = () => {
        var _b;
        (_b = projectFileInputRef.current) === null || _b === void 0 ? void 0 : _b.click();
    };
    const handleProjectFileChange = (e) => {
        var _b;
        const file = (_b = e.target.files) === null || _b === void 0 ? void 0 : _b[0];
        e.target.value = "";
        if (!file)
            return;
        const reader = new FileReader();
        reader.onload = () => {
            let data;
            try {
                data = JSON.parse(String(reader.result));
            }
            catch (err) {
                showProjectMsg("error", "Invalid Project File");
                return;
            }
            if (!data || typeof data !== "object" || data.projectType !== "question-paper-maker-project" || !data.project) {
                showProjectMsg("error", "এই JSON ফাইলটি এই Question Paper Maker-এর Project File নয়।");
                return;
            }
            const name = (data.project && data.project.docName) || file.name.replace(/\.json$/i, "") || "নতুন প্রশ্নপত্র";
            const doOpen = () => {
                try {
                    applyProjectData(data, name);
                }
                catch (err) {
                    console.warn("Open project error:", err);
                    showProjectMsg("error", "Invalid Project File");
                }
            };
            if (isDirtyRef.current) {
                setDirtyDialog(() => doOpen);
            }
            else {
                doOpen();
            }
        };
        reader.onerror = () => showProjectMsg("error", "Invalid Project File");
        reader.readAsText(file);
    };
    // ── crash recovery handlers ───────────────────────────────────────────────────
    const handleRecoverYes = () => {
        if (!recoveryDraft) return;
        const snap = normalizeDocumentSnapshot(recoveryDraft);
        reset(snap);
        setFloatingImages(Array.isArray(recoveryDraft.floatingImages) ? recoveryDraft.floatingImages : []);
        if (recoveryDraft.docId) { setDocId(recoveryDraft.docId); setCurrentDocId(recoveryDraft.docId); }
        else { setDocId(null); setCurrentDocId(null); }
        setDocName(recoveryDraft.docName || "নতুন প্রশ্নপত্র");
        setCurrentDocName(recoveryDraft.docName || "নতুন প্রশ্নপত্র");
        setLastSavedStr("");
        setRecoveryDraft(null);
    };
    const handleRecoverNo = () => {
        // Start a truly empty document, but deliberately do NOT touch the
        // independent Custom Font Library/registry.
        reset(Object.assign({}, defaultSnapshot, { headerLabels: loadHeaderLabelDefaults(), textStyle: loadTextStyleDefaults(), questions: [blankQ("normal")] }));
        setFloatingImages([]);
        setDocId(null);
        setDocName("নতুন প্রশ্নপত্র");
        setCurrentDocId(null);
        setCurrentDocName("নতুন প্রশ্নপত্র");
        setLastSavedStr("");
        setCrashDraft(null);
        setRecoveryDraft(null);
    };
    // ── export helpers ────────────────────────────────────────────────────────────
    const capturePage = useCallback(async (el) => {
        const t0 = (window.MM_DEBUG_PNG_PERF && performance.now) ? performance.now() : 0;
        const hti = window.htmlToImage;
        if (!hti || typeof hti.toPng !== "function") {
            throw new Error("PNG_RENDERER_UNAVAILABLE");
        }
        if (document.fonts) {
            // Only wait/prepare the custom fonts actually used on THIS page —
            // fonts sitting unused in the Font Library must not slow down or
            // block PNG export. The Font Library itself, its persistence, and
            // every other caller of mmWaitForCustomFontsReady() are untouched.
            const allCustomRows = await mmLoadCustomFonts().catch(() => []);
            const usedIds = new Set(mmDetectUsedCustomFontIds(el, allCustomRows));
            const rowsToPrepare = allCustomRows.filter(r => r && usedIds.has(r.id));
            if (window.MM_DEBUG_PNG_PERF) console.log("[PNG perf] fonts to prepare:", rowsToPrepare.length, "/", allCustomRows.length);
            await mmWaitForCustomFontsReady(rowsToPrepare);
            // (document.fonts.ready is already awaited inside
            // mmWaitForCustomFontsReady above — no need to await it twice.)
            await Promise.all([
                document.fonts.load("16px 'Noto Serif Bengali'"),
                document.fonts.load("16px 'Noto Sans Bengali'"),
                document.fonts.load("16px 'Noto Naskh Arabic'"),
                document.fonts.load("16px 'Amiri'"),
                ...Array.from(mmFontRuntime.values()).map(x=>x.loaded||Promise.resolve()),
            ]);
        }
        if (window.MM_DEBUG_PNG_PERF) console.log("[PNG perf] fonts ready at +", (performance.now() - t0).toFixed(0), "ms");
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        if (window.MM_DEBUG_PNG_PERF) console.log("[PNG perf] paint settled at +", (performance.now() - t0).toFixed(0), "ms");
        // html2canvas's canvas text routine shifts Bengali/Arabic glyphs even
        // when the DOM bounding rectangles match. html-to-image uses the
        // browser SVG/foreignObject text renderer and preserves the live
        // preview baseline instead. Return its PNG data URL to the caller.
        //
        // UPDATE-2 (PNG-only line-height fix): question text
        // (.tm-question-editor / .tm-question-preview-text / .tm-editable-text /
        // .tm-question-font-only) gets its line-height from a CSS custom
        // property — line-height: var(--tm-question-line, 1.5) — set once as
        // an inline style on a distant ANCESTOR (the print-app-shell root),
        // not on `el` itself or on the text nodes. Preview and the printed
        // PDF read this the normal way, through the live cascade, so they are
        // unaffected. html-to-image's toPng(), however, works from a cloned
        // snapshot of just `el` and its descendants; multi-line question text
        // ended up losing that inherited custom-property value in the clone,
        // so the browser's UA default line-height applied instead — visibly
        // shorter than 1.5 and different per font/weight — which is exactly
        // why lines only crowd together in the PNG. Resolving each such
        // element's line-height to its already-computed pixel value and
        // writing that as the element's OWN inline style (right on the node,
        // not an inherited custom property) removes the ambiguity for the
        // clone entirely, so the PNG reproduces the exact line spacing
        // Preview/PDF already show. The override is written immediately
        // before capture and put back immediately after, so live editing,
        // Preview and PDF line-height are never touched.
        const pngLineHeightPins = [];
        const pngLineHeightSelector = ".tm-question-editor,.tm-question-preview-text,.tm-editable-text,.tm-question-font-only";
        el.querySelectorAll(pngLineHeightSelector).forEach(node => {
            const resolvedLh = window.getComputedStyle(node).lineHeight;
            if (resolvedLh && resolvedLh !== "normal") {
                pngLineHeightPins.push([node, node.style.lineHeight]);
                node.style.lineHeight = resolvedLh;
            }
        });
        let result;
        try {
            result = await hti.toPng(el, {
                pixelRatio: 8,
                backgroundColor: "#ffffff",
                cacheBust: true,
            });
        } finally {
            pngLineHeightPins.forEach(([node, prevLh]) => { node.style.lineHeight = prevLh; });
        }
        if (window.MM_DEBUG_PNG_PERF) console.log("[PNG perf] capture done at +", (performance.now() - t0).toFixed(0), "ms");
        return result;
    }, []);
    const handlePrint = () => window.print();
    const [showPngPagePicker, setShowPngPagePicker] = useState(false);
    // Downloads exactly ONE page (at its real A4/Letter/Custom page size) as a PNG —
    // never the whole document stitched into one long image.
    const showUpgradeAfterFirstFreeDownload = (result) => { if (result && result.premium === false && Number(result.remaining) === 0) setTimeout(() => window.dispatchEvent(new CustomEvent("mm-open-upgrade")), 350); };

    const downloadSinglePagePNG = async (pageIndex) => {
        setDl("png");
        try {
            // Download permission is enforced by Firestore Security Rules.
            const downloadPermission = await mmConsumeDownload();
            const el = pageRefs.current[pageIndex];
            if (!el) return;
            // Keep the live element's CSS context so inherited typography and
            // browser font shaping remain identical to the visible preview.
            // Temporarily remove only the responsive preview transform while
            // capturing, then restore it before returning control to the user.
            const previousTransform = el.style.transform;
            const previousTransformOrigin = el.style.transformOrigin;
            const previousWidth = el.style.width;
            const previousHeight = el.style.height;
            el.style.transform = "none";
            el.style.transformOrigin = "top left";
            el.style.width = `${pageDims.w}mm`;
            el.style.height = `${pageDims.h}mm`;
            let pngDataUrl;
            try {
                pngDataUrl = await capturePage(el);
            } finally {
                el.style.transform = previousTransform;
                el.style.transformOrigin = previousTransformOrigin;
                el.style.width = previousWidth;
                el.style.height = previousHeight;
            }
            const a = document.createElement("a");
            a.download = pages.length > 1 ? `${docName}-page-${pageIndex + 1}.png` : `${docName}.png`;
            a.href = pngDataUrl;
            a.click();
            showUpgradeAfterFirstFreeDownload(downloadPermission);
        } catch (err) {
            console.warn("PNG download permission/export error:", err);
            if (err && (err.message === "FREE_LIMIT_REACHED" || err.code === "free/limit-reached" || err.code === "permission-denied")) {
                window.dispatchEvent(new CustomEvent("mm-open-upgrade"));
            } else {
                alert("Download permission যাচাই করা যায়নি। Firestore setup যাচাই করে আবার চেষ্টা করুন।");
            }
        } finally {
            setDl(null);
            setShowPngPagePicker(false);
        }
    };
    // Multiple pages → ask which page first (small popup). Single page → download directly.
    const handleDownloadPNG = () => {
        if (pages.length <= 1) { downloadSinglePagePNG(0); return; }
        setShowPngPagePicker(true);
    };
    // PDF via browser's native print-to-PDF: true vector text, properly-shaped
    // Bengali fonts, sharp at any zoom. jsPDF embedded a raster canvas image which
    // pixelated on zoom — window.print() renders the live HTML directly to PDF.
    const handleDownloadPDF = async () => {
        try {
            const downloadPermission = await mmConsumeDownload();
            await mmWaitForCustomFontsReady();
            window.print();
            if (downloadPermission && downloadPermission.premium === false && Number(downloadPermission.remaining) === 0) {
                setTimeout(() => window.dispatchEvent(new CustomEvent("mm-open-upgrade")), 350);
            }
        } catch (err) {
            console.warn("PDF download permission error:", err);
            if (err && (err.message === "FREE_LIMIT_REACHED" || err.code === "free/limit-reached" || err.code === "permission-denied")) {
                window.dispatchEvent(new CustomEvent("mm-open-upgrade"));
            } else {
                alert("Download permission যাচাই করা যায়নি। Firestore setup যাচাই করে আবার চেষ্টা করুন।");
            }
        }
    };
    // ── floating image handlers ───────────────────────────────────────────────────
    const handleFloatImgUpload = (e) => {
        var _b;
        const files = Array.from((_b = e.target.files) !== null && _b !== void 0 ? _b : []);
        e.target.value = "";
        if (!files.length)
            return;
        compressImages(files, 800, 0.70).then(srcs => {
            setFloatingImages(prev => [
                ...prev,
                ...srcs.map(src => ({ id: uid(), src, pageIndex: 0, x: 10, y: 10, w: 35 })),
            ]);
        }).catch(err => console.warn("Image compress error:", err));
    };
    const updateFloatingImg = (id, patch) => {
        setFloatingImages(prev => prev.map(img => img.id === id ? Object.assign(Object.assign({}, img), patch) : img));
    };
    const deleteFloatingImg = (id) => {
        setFloatingImages(prev => prev.filter(img => img.id !== id));
    };
    // ── floating table handlers ──────────────────────────────────────────────────
    const addFloatingTable = (table) => {
        const t = Object.assign({ id: uid(), pageIndex: 0, x: 10, y: 18, w: 70, rows: 2, cols: 3, cells: [] }, table || {});
        const total = Math.max(1, t.rows * t.cols);
        t.cells = Array.from({ length: total }, (_, i) => (t.cells && t.cells[i]) || "");
        push(Object.assign(Object.assign({}, snapshot), { floatingTables: [...floatingTables, t] }));
        setShowTablePanel(false);
    };
    const saveFloatingTableEdit = (id, patch) => {
        const next = floatingTables.map(t => t.id === id ? Object.assign({}, t, patch) : t);
        push(Object.assign({}, snapshot, { floatingTables: next }));
        editingTableRef.current = null;
        setShowTablePanel(false);
    };
    const updateFloatingTable = (id, patch) => {
        const next = floatingTables.map(t => t.id === id ? Object.assign(Object.assign({}, t), patch) : t);
        push(Object.assign(Object.assign({}, snapshot), { floatingTables: next }));
    };
    const deleteFloatingTable = (id) => {
        push(Object.assign(Object.assign({}, snapshot), { floatingTables: floatingTables.filter(t => t.id !== id) }));
    };
    // ── add imageq question (Tool 2) ─────────────────────────────────────────────
    const addImageQ = () => {
        const q = blankQ("imageq");
        q.text = "ছবি দেখে নামগুলো লিখো:";
        push(Object.assign(Object.assign({}, snapshot), { questions: [...questions, q] }));
    };
    // ── first-column copy/paste (Update 1) ───────────────────────────────────────
    // Copy source is deliberately the ACTUAL current pagination result
    // (pages[0][0], the real first page/first column) rather than "the first N
    // questions" — pagination re-measures on every font/size/line-height/
    // margin/column-gap/header change, so this stays correct automatically.
    const firstColQuestions = (pages[0] && pages[0][0]) ? pages[0][0].map(mmStripPaginationMetaDeep) : [];
    const handleCopyFirstColumn = async () => {
        const cur = (pages[0] && pages[0][0]) ? pages[0][0].map(mmStripPaginationMetaDeep) : [];
        if (!cur.length) return;
        let text;
        try {
            text = JSON.stringify({ type: MM_COL_COPY_TYPE, version: 1, source: "first-column", questions: JSON.parse(JSON.stringify(cur)) });
        } catch (e) {
            setColCopyState("error");
            setColMsg({ kind: "error", text: "প্রথম কলাম কপি করা যায়নি" });
            return;
        }
        setColCopyText(text);
        setColMsg(null);
        const ok = await mmCopyTextRobust(text);
        if (ok) {
            setColCopyState("copied");
            setColPasteOpen(true);
        } else {
            // Never fail silently: show the JSON in a selectable box.
            setColCopyState("error");
            setColMsg({ kind: "error", text: "অটোমেটিক কপি করা যায়নি" });
            setColManualCopyOpen(true);
        }
    };
    const applyColumnPaste = (rawText) => {
        let payload = null;
        let str = String(rawText || "").replace(/^\uFEFF/, "").trim();
        try { payload = JSON.parse(str); }
        catch (e) {
            // tolerate stray text around the JSON object
            const a = str.indexOf("{"), b = str.lastIndexOf("}");
            if (a !== -1 && b > a) { try { payload = JSON.parse(str.slice(a, b + 1)); } catch (e2) { payload = null; } }
        }
        if (!payload) { setColMsg({ kind: "error", text: "সঠিক কলাম JSON পাওয়া যায়নি" }); return false; }
        if (payload.type !== MM_COL_COPY_TYPE || !Array.isArray(payload.questions) || !payload.questions.length || payload.questions.some(x => !x || typeof x !== "object")) {
            setColMsg({ kind: "error", text: "এটি প্রথম কলামের কপি JSON নয়" });
            return false;
        }
        // Every duplicated question (and every nested id inside it) gets a fresh
        // id, so original and duplicate are fully independent. The duplicate keeps
        // the ORIGINAL's number (displayNumberOverride) — first column ১–৮, second
        // column ১–৮ — and is pinned to the second column (columnPlacement).
        const newQs = payload.questions.map(oq => {
            const originalIdx = questionIndexMap.has(oq.id) ? questionIndexMap.get(oq.id) : undefined;
            const clone = mmCloneWithFreshIds(oq);
            clone.isColumnDuplicate = true;
            clone.duplicateOf = oq.id;
            if (originalIdx !== undefined) clone.displayNumberOverride = originalIdx;
            else if (oq.displayNumberOverride != null) clone.displayNumberOverride = oq.displayNumberOverride;
            clone.columnPlacement = "second";
            return clone;
        });
        const lastOrigId = payload.questions[payload.questions.length - 1].id;
        const idx = questions.findIndex(q => q.id === lastOrigId);
        const insertAt = idx !== -1 ? idx + 1 : questions.length;
        const nextQuestions = [...questions.slice(0, insertAt), ...newQs, ...questions.slice(insertAt)];
        push(Object.assign(Object.assign({}, snapshot), { questions: nextQuestions }));
        setColMsg(null);
        setColPasteOpen(false);
        setColPasteManual(false);
        setColPasteText("");
        return true;
    };
    // Paste always opens a real textarea: on Android the person long-presses /
    // uses the keyboard's Paste — this works even where readText() is blocked.
    const handlePasteFirstColumnClick = () => {
        setColMsg(null);
        setColPasteText("");
        setColPasteManual(true);
    };
    // ── first-page copy/paste (additive) ─────────────────────────────────────────
    // Source = the ACTUAL pagination result pages[0] (every column of the first
    // physical page), never "the first N questions". Only question objects are
    // copied — header/info/headerConfig/headerLabels are never part of the payload.
    // Fill-mode fragments of one question share an id, so ids are de-duplicated and
    // each whole question is copied once, in page order (col 1 then col 2 ...).
    const buildFirstPageBundle = () => {
        const p0 = pages[0] || [];
        const seen = new Set();
        let list = [];
        p0.forEach((col, ci) => (col || []).forEach(u => {
            if (!u || seen.has(u.id)) return;
            seen.add(u.id);
            const live = questions.find(x => x.id === u.id);
            list.push({ q: JSON.parse(JSON.stringify(live || mmStripPaginationMetaDeep(u))), ci });
        }));
        // Board mode lays logical columns out in a different physical order; keep the
        // logical (question-array) order there so nothing is reordered.
        if (effectivePageSetup.boardMode && Number(effectivePageSetup.columns || 1) === 2) {
            const ix = (id) => { const k = questions.findIndex(x => x.id === id); return k === -1 ? 1e9 : k; };
            list = list.map((x, k) => ({ x, k })).sort((a, b) => (ix(a.x.q.id) - ix(b.x.q.id)) || (a.k - b.k)).map(o => o.x);
        }
        return { questions: list.map(x => x.q), columnIndexes: list.map(x => x.ci), columnCount: p0.length };
    };
    const firstPageHasQuestions = !!(pages[0] && pages[0].some(col => col && col.length));
    const handleCopyFirstPage = async () => {
        const bundle = buildFirstPageBundle();
        if (!bundle.questions.length) return;
        let text;
        try {
            text = JSON.stringify({ type: MM_PAGE_COPY_TYPE, version: 1, source: "first-page", columnCount: bundle.columnCount, columnIndexes: bundle.columnIndexes, questions: bundle.questions });
        } catch (e) {
            setPageCopyState("error");
            setPageMsg({ kind: "error", text: "প্রথম পেজ কপি করা যায়নি" });
            return;
        }
        setPageCopyText(text);
        setPageMsg(null);
        const ok = await mmCopyTextRobust(text);
        if (ok) {
            setPageCopyState("copied");
            setPagePasteOpen(true);
        } else {
            setPageCopyState("error");
            setPageMsg({ kind: "error", text: "অটোমেটিক কপি করা যায়নি" });
            setPageManualCopyOpen(true);
        }
    };
    const applyPagePaste = (rawText) => {
        let payload = null;
        let str = String(rawText || "").replace(/^\uFEFF/, "").trim();
        try { payload = JSON.parse(str); }
        catch (e) {
            const a = str.indexOf("{"), b = str.lastIndexOf("}");
            if (a !== -1 && b > a) { try { payload = JSON.parse(str.slice(a, b + 1)); } catch (e2) { payload = null; } }
        }
        if (!payload) { setPageMsg({ kind: "error", text: "সঠিক পেজ JSON পাওয়া যায়নি" }); return false; }
        if (payload.type === MM_COL_COPY_TYPE) { setPageMsg({ kind: "error", text: "এটি প্রথম কলামের JSON — প্রথম পেজ পেস্টে ব্যবহার করা যাবে না" }); return false; }
        if (payload.type !== MM_PAGE_COPY_TYPE || !Array.isArray(payload.questions) || !payload.questions.length || payload.questions.some(x => !x || typeof x !== "object")) {
            setPageMsg({ kind: "error", text: "এটি প্রথম পেজের কপি JSON নয়" });
            return false;
        }
        const colIdx = Array.isArray(payload.columnIndexes) ? payload.columnIndexes : [];
        // Deep clone with fresh ids (same helper as column paste). The copy keeps the
        // ORIGINAL's displayed number, is flagged isPageDuplicate (starts on a new
        // page, keeps its source column) and never carries column-duplicate flags.
        const newQs = payload.questions.map((oq, k) => {
            const originalIdx = questionIndexMap.has(oq.id) ? questionIndexMap.get(oq.id) : undefined;
            const clone = mmCloneWithFreshIds(oq);
            delete clone.isColumnDuplicate; delete clone.columnPlacement;
            delete clone.pageCopyStart; delete clone.pageCopyCol; delete clone.displayNumberOverride;
            clone.isPageDuplicate = true;
            clone.duplicateOf = oq.id;
            if (clone.type !== "section") {
                if (originalIdx !== undefined) clone.displayNumberOverride = originalIdx;
                else if (oq.displayNumberOverride != null) clone.displayNumberOverride = oq.displayNumberOverride;
            }
            clone.pageCopyCol = Number.isInteger(colIdx[k]) && colIdx[k] >= 0 ? colIdx[k] : 0;
            if (k === 0) clone.pageCopyStart = true;
            return clone;
        });
        // Insert right after the last question that is currently on page 1, so the
        // block begins page 2; existing page-2 questions are kept and simply follow it.
        const p0ids = new Set();
        (pages[0] || []).forEach(col => (col || []).forEach(u => { if (u) p0ids.add(u.id); }));
        let lastIdx = -1;
        questions.forEach((q, i) => { if (p0ids.has(q.id)) lastIdx = i; });
        const insertAt = lastIdx === -1 ? questions.length : lastIdx + 1;
        const nextQuestions = [...questions.slice(0, insertAt), ...newQs, ...questions.slice(insertAt)];
        push(Object.assign(Object.assign({}, snapshot), { questions: nextQuestions })); // one undo step
        setPageMsg(null);
        setPagePasteOpen(false);
        setPagePasteManual(false);
        setPagePasteText("");
        return true;
    };
    const handlePasteFirstPageClick = () => {
        setPageMsg(null);
        setPagePasteText("");
        setPagePasteManual(true);
    };
    // ── page start indices ────────────────────────────────────────────────────────
    const pageCount = (p) => p.reduce((s, col) => s + col.length, 0); // total questions on a page (all columns)
    const pageStartIdx = pages.map((_, pi) => pages.slice(0, pi).reduce((s, p) => s + pageCount(p), 0));
    // Column-duplicate questions (pasted via "প্রথম কলাম পেস্ট করুন", Update 1) must
    // display the SAME number as the original question they were copied from,
    // never the next free serial (৯,১০,... would be wrong — see spec Update F).
    // They are excluded from the normal serial count below and instead resolved
    // in a second pass from their own displayNumberOverride (the original
    // question's serial index, captured at paste time). Every existing/normal
    // question is completely unaffected — this only special-cases the new
    // isColumnDuplicate flag.
    const questionIndexMap = useMemo(() => {
        const m = new Map();
        let serial = 0;
        for (const q of questions) {
            if (q.type === "section" || q.isColumnDuplicate || q.isPageDuplicate) continue;
            m.set(q.id, serial++);
        }
        for (const q of questions) {
            if (q.type === "section" || !(q.isColumnDuplicate || q.isPageDuplicate)) continue;
            m.set(q.id, q.displayNumberOverride != null ? q.displayNumberOverride : serial++);
        }
        return m;
    }, [questions]);
    // ── qheader rank map: maps question id → sequential qheader number ────────────
    const qheaderRankMap = useMemo(() => {
        const m = new Map();
        let cnt = 0;
        for (const q of questions) {
            if (q.type === "qheader" && !q.isPageDuplicate)
                m.set(q.id, ++cnt);
        }
        // first-page paste copies reuse their source heading's rank (no renumbering)
        for (const q of questions) {
            if (q.type === "qheader" && q.isPageDuplicate)
                m.set(q.id, m.has(q.duplicateOf) ? m.get(q.duplicateOf) : ++cnt);
        }
        return m;
    }, [questions]);
    return (React.createElement(QheaderRankContext.Provider, { value: qheaderRankMap },
        React.createElement(PreviewEditContext.Provider, { value: { editMode, onUpdateQ: updateQ } },
            React.createElement("div", { className: `print-app-shell h-screen flex flex-col bg-[hsl(var(--background))] overflow-hidden ${textStyle.subNumber && textStyle.subNumber.bold ? "tm-subnum-bold-on" : ""}`, style: Object.assign({}, BN, textStyleCssVars(textStyle)) },
                React.createElement("header", { className: "no-print shrink-0 bg-white border-b border-gray-200 shadow-sm z-40" },
                    React.createElement("div", { className: "px-3 h-12 flex items-center gap-2 border-b border-gray-100" },
                        React.createElement("div", { className: "top-toolbar-scroll flex items-center gap-1 min-w-0 flex-1 overflow-x-auto overscroll-x-contain" },
                                                        React.createElement("div", { className: "flex items-center gap-1 shrink-0", "aria-label": "Undo Redo" },
                                React.createElement("button", { onClick: ()=>{undo();window.setTimeout(()=>window.dispatchEvent(new Event("tm-force-sync")),0);}, disabled: !canUndo, title: "Undo", className: "tm-top-history-btn" }, "↶"),
                                React.createElement("button", { onClick: ()=>{redo();window.setTimeout(()=>window.dispatchEvent(new Event("tm-force-sync")),0);}, disabled: !canRedo, title: "Redo", className: "tm-top-history-btn" }, "↷")
                            ),
                            React.createElement("div", { className: "w-px h-5 bg-gray-200" }),
                            React.createElement("button", { type:"button", title:"ফন্ট ও লেখা", className:`tm-direct-btn ${showTextFormatting ? "active" : ""}`, onMouseDown:e=>e.preventDefault(), onClick:()=>setShowTextFormatting(v=>!v) }, "🔤"),
                            showTextFormatting && React.createElement(TextFormattingPanel, { textStyle:textStyle, headerLabels:headerLabels, onChange:updateTextStyle, onHeaderLabelsChange:updateHeaderLabels, onClose:()=>setShowTextFormatting(false), onSaveDefaults:saveTextStyleDefaults }),
                            React.createElement("div", { className: "w-px h-5 bg-gray-200" }),
                                React.createElement("button", { onClick: performSave, className: "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-blue-50 border border-blue-200 text-blue-700 hover:bg-blue-100 text-xs font-semibold transition-colors" },
                                React.createElement(Save, { className: "h-3.5 w-3.5" }),
                                React.createElement("span", { className: "top-toolbar-label" }, "\u09B8\u09C7\u09AD")),
                            React.createElement("div", { className: "w-px h-5 bg-gray-200 mx-0.5" }),
                            React.createElement("button", { onClick: newDoc, title: "\u09A8\u09A4\u09C1\u09A8 \u09AA\u09CD\u09B0\u09B6\u09CD\u09A8\u09AA\u09A4\u09CD\u09B0", className: "tm-toolbar-new-question flex items-center gap-1 px-2 py-1.5 rounded-lg hover:bg-gray-100 text-gray-600 text-xs font-medium transition-colors border border-gray-200" },
                                React.createElement(Plus, { className: "h-4 w-4" }),
                                React.createElement("span", { className: "top-toolbar-label" }, "\u09A8\u09A4\u09C1\u09A8")),
                            React.createElement("button", { onClick: () => setShowMyDocs(true), title: "\u0986\u09AE\u09BE\u09B0 \u09A1\u0995\u09C1\u09AE\u09C7\u09A8\u09CD\u099F", className: "flex items-center gap-1 px-2 py-1.5 rounded-lg hover:bg-gray-100 text-gray-600 text-xs font-medium transition-colors border border-gray-200" },
                                React.createElement(FolderOpen, { className: "h-4 w-4" }),
                                React.createElement("span", { className: "top-toolbar-label" }, "\u09A1\u0995\u09C1\u09AE\u09C7\u09A8\u09CD\u099F")),
                            React.createElement("div", { className: "w-px h-5 bg-gray-200 mx-0.5" }),
                            React.createElement("button", { onClick: () => setShowPageSetup(true), title: "পেজ সেটআপ", className: "flex items-center gap-1 px-2 py-1.5 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 text-xs font-medium transition-colors" },
                                React.createElement("span", { className: "text-base leading-none", "aria-hidden": "true" }, "⚙️"),
                                React.createElement("span", { className: "top-toolbar-label" }, "পেজ সেটআপ ▾")),
                            React.createElement("div", { className: "w-px h-5 bg-gray-200 mx-0.5" }),
                            React.createElement("button", { onClick: () => setShowTablePanel(true), title: "ভাসমান টেবিল যোগ ও কাস্টমাইজ করুন", className: "flex items-center gap-1 px-2 py-1.5 rounded-lg border border-blue-200 text-blue-700 hover:bg-blue-50 text-xs font-medium transition-colors" },
                                React.createElement(Grid3X3, { className: "h-4 w-4" }),
                                React.createElement("span", { className: "top-toolbar-label" }, "ভাসমান টেবিল ▾")),
                            React.createElement("div", { className: "w-px h-5 bg-gray-200 mx-0.5" }),
                            React.createElement("button", { onClick: () => { var _b; return (_b = floatImgInputRef.current) === null || _b === void 0 ? void 0 : _b.click(); }, title: "\u09AD\u09BE\u09B8\u09AE\u09BE\u09A8 \u099B\u09AC\u09BF \u09AF\u09CB\u0997 \u0995\u09B0\u09C1\u09A8 (\u09A1\u09CD\u09B0\u09CD\u09AF\u09BE\u0997/\u09B0\u09BF\u09B8\u09BE\u0987\u099C \u0995\u09B0\u09BE \u09AF\u09BE\u09AC\u09C7)", className: "flex items-center gap-1 px-2 py-1.5 rounded-lg border border-emerald-200 text-emerald-700 hover:bg-emerald-50 text-xs font-medium transition-colors" },
                                React.createElement(Layers, { className: "h-4 w-4" }),
                                React.createElement("span", { className: "top-toolbar-label" }, "\u09AD\u09BE\u09B8\u09AE\u09BE\u09A8 \u099B\u09AC\u09BF")),
                            React.createElement("div", { className: "w-px h-5 bg-gray-200 mx-0.5 hidden sm:block" }),
                            React.createElement("button", { onClick: () => setEditMode(v => !v), title: "\u09AA\u09CD\u09B0\u09BF\u09AD\u09BF\u0989\u09A4\u09C7 \u09B8\u09B0\u09BE\u09B8\u09B0\u09BF \u099F\u09C7\u0995\u09CD\u09B8\u099F \u098F\u09A1\u09BF\u099F \u0995\u09B0\u09C1\u09A8", className: `flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-medium border transition-colors ${editMode ? "bg-amber-50 border-amber-400 text-amber-700" : "border-gray-200 text-gray-600 hover:bg-gray-50"}` },
                                React.createElement(PencilLine, { className: "h-4 w-4 shrink-0" }),
                                React.createElement("span", { className: "top-toolbar-label" }, "\u09B8\u09AC\u0995\u09BF\u099B\u09C1 \u098F\u09A1\u09BF\u099F \u0995\u09B0\u09C1\u09A8")),
                            questions.some(q => q.type === "mcq") && (React.createElement("button", { onClick: () => setShowAnswerKey(v => !v), title: "MCQ \u0989\u09A4\u09CD\u09A4\u09B0\u09AA\u09A4\u09CD\u09B0 \u09A6\u09C7\u0996\u09BE\u09A8/\u09B2\u09C1\u0995\u09BE\u09A8", className: `flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-medium border transition-colors ${showAnswerKey ? "bg-green-50 border-green-400 text-green-700" : "border-gray-200 text-gray-600 hover:bg-gray-50"}` },
                                React.createElement(ClipboardCheck, { className: "h-4 w-4 shrink-0" }),
                                React.createElement("span", { className: "top-toolbar-label" }, "\u0989\u09A4\u09CD\u09A4\u09B0\u09AA\u09A4\u09CD\u09B0"))),
                            questions.some(q => q.type === "mcq") && (React.createElement("button", { onClick: () => setMcqTwoCol(!mcqTwoCol), title: mcqTwoCol ? "MCQ একক কলামে দেখান" : "MCQ দুই কলামে দেখান (বোর্ড স্টাইল)", className: `hidden sm:flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-medium border transition-colors ${mcqTwoCol ? "bg-indigo-50 border-indigo-400 text-indigo-700" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`, style: BN },
                                React.createElement("span", { className: "font-bold text-[11px] tracking-tighter leading-none" }, mcqTwoCol ? "│" : "‖"),
                                React.createElement("span", { className: "top-toolbar-label" }, mcqTwoCol ? "MCQ ১ কলাম" : "MCQ ২ কলাম"))),
                            React.createElement("button", { onClick: handlePrint, title: "\u09AA\u09CD\u09B0\u09BF\u09A8\u09CD\u099F", className: "hidden sm:flex items-center gap-1 px-2 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 text-xs font-medium transition-colors" },
                                React.createElement(Printer, { className: "h-4 w-4" }),
                                React.createElement("span", { className: "top-toolbar-label" }, "\u09AA\u09CD\u09B0\u09BF\u09A8\u09CD\u099F")),
                            React.createElement("div", { className: "w-px h-5 bg-gray-200 mx-0.5" }),
                            React.createElement("button", { onClick: handleOpenProjectClick, title: "আগের সংরক্ষিত JSON Project File খুলুন", className: "flex items-center gap-1 px-2 py-1.5 rounded-lg border border-blue-200 text-blue-700 hover:bg-blue-50 text-xs font-medium transition-colors" },
                                React.createElement("span", { className: "text-sm leading-none", "aria-hidden": "true" }, "📂"),
                                React.createElement("span", { className: "top-toolbar-label" }, "Open Project")),
                            React.createElement("button", { onClick: handleSaveProject, title: "বর্তমান প্রশ্নপত্র .json Project File হিসেবে সংরক্ষণ করুন", className: "flex items-center gap-1 px-2 py-1.5 rounded-lg border border-green-300 bg-green-50 text-green-700 hover:bg-green-100 text-xs font-medium transition-colors" },
                                React.createElement("span", { className: "text-sm leading-none", "aria-hidden": "true" }, "💾"),
                                React.createElement("span", { className: "top-toolbar-label" }, "Save Project")),
                            React.createElement("button", { onClick: handleDownloadPNG, disabled: !!dl, title: "PNG", className: "hidden md:flex items-center gap-1 px-2 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 text-xs font-medium disabled:opacity-50 transition-colors" },
                                React.createElement(FileImage, { className: "h-4 w-4" }),
                                React.createElement("span", { className: "top-toolbar-label" }, dl === "png" ? "..." : "PNG")),
                            React.createElement("button", { onClick: handleDownloadPDF, title: "PDF \u09B9\u09BF\u09B8\u09C7\u09AC\u09C7 \u09B8\u09C7\u09AD \u0995\u09B0\u09C1\u09A8 (\u09AD\u09C7\u0995\u09CD\u099F\u09B0)", className: "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-blue-700 text-white hover:bg-blue-800 text-xs font-semibold transition-colors" },
                                React.createElement(Download, { className: "h-4 w-4" }),
                                React.createElement("span", { className: "top-toolbar-label" }, "PDF")),
                            false && React.createElement("button", { type: "button", id: "tm-result-sheet-btn", onClick: () => { try { window.tmOpenResultSheetFlow && window.tmOpenResultSheetFlow(); } catch (_) {} }, title: "রেজাল্ট শীট তৈরি করুন", "aria-label": "রেজাল্ট শীট", className: "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-white text-xs font-bold shadow-sm border-0 hover:brightness-110 transition", style: { background: "linear-gradient(90deg,#8b5cf6 0%,#ec4899 55%,#f97316 100%)", color: "#fff" } },
                                React.createElement("span", { className: "text-sm leading-none", "aria-hidden": "true" }, "\uD83D\uDCCA"),
                                React.createElement("span", { className: "top-toolbar-label" }, "রেজাল্ট শীট")))),
                    React.createElement("div", { className: "px-3 py-1.5 flex items-center gap-2 overflow-x-auto" },
                        React.createElement("span", { className: "text-gray-400 shrink-0 text-xs hidden sm:block" }, "\uD83D\uDCCB"),
                        React.createElement(RichInlineField, { key: "institution", value: info.institution || "", placeholder: "🏫 প্রতিষ্ঠানের নাম", onChange: text => push(Object.assign(Object.assign({}, snapshot), { info: Object.assign(Object.assign({}, info), { institution: text }) })), className: "w-40 sm:w-48 shrink-0 px-2 py-1 rounded-md border border-gray-200 bg-gray-50 text-xs focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white", style: Object.assign({}, BN, { minHeight: "26px" }) }),
                        React.createElement(RichInlineField, { key: "exam", value: info.exam || "", placeholder: "📝 পরীক্ষার নাম", onChange: text => push(Object.assign(Object.assign({}, snapshot), { info: Object.assign(Object.assign({}, info), { exam: text }) })), className: "w-36 sm:w-44 shrink-0 px-2 py-1 rounded-md border border-gray-200 bg-gray-50 text-xs focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white", style: Object.assign({}, BN, { minHeight: "26px" }) }),
                        [
                            { key: "className", ph: "শ্রেণি", cls: "w-20" },
                            { key: "subject", ph: "বিষয়", cls: "w-28 sm:w-32" },
                            { key: "time", ph: "⏱ সময়", cls: "w-20 sm:w-24" },
                            { key: "fullMarks", ph: "পূর্ণমান", cls: "w-16 sm:w-20" },
                        ].map(({ key, ph, cls }) => (React.createElement("input", { key: key, type: "text", value: info[key], onChange: updateInfo(key), placeholder: ph, className: `${cls} shrink-0 px-2 py-1 rounded-md border border-gray-200 bg-gray-50 text-xs focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white placeholder-gray-400 transition-colors`, style: BN }))),
                        Number(effectivePageSetup.columns||1)===2 && effectivePageSetup.headerTwoColumn && React.createElement(React.Fragment,null,
                            React.createElement("span",{className:"text-[10px] font-bold text-blue-600 shrink-0"},"Header 2"),
                            React.createElement(RichInlineField,{key:"institution2",value:info2.institution||"",placeholder:"🏫 প্রতিষ্ঠানের নাম",onChange:text=>push(Object.assign(Object.assign({},snapshot),{info2:Object.assign(Object.assign({},info2),{institution:text})})),className:"w-40 sm:w-48 shrink-0 px-2 py-1 rounded-md border border-blue-200 bg-blue-50 text-xs",style:Object.assign({},BN,{minHeight:"26px"})}),
                            React.createElement(RichInlineField,{key:"exam2",value:info2.exam||"",placeholder:"📝 পরীক্ষার নাম",onChange:text=>push(Object.assign(Object.assign({},snapshot),{info2:Object.assign(Object.assign({},info2),{exam:text})})),className:"w-36 sm:w-44 shrink-0 px-2 py-1 rounded-md border border-blue-200 bg-blue-50 text-xs",style:Object.assign({},BN,{minHeight:"26px"})}),
                            [{key:"className",ph:"শ্রেণি",cls:"w-20"},{key:"subject",ph:"বিষয়",cls:"w-28 sm:w-32"},{key:"time",ph:"⏱ সময়",cls:"w-20 sm:w-24"},{key:"fullMarks",ph:"পূর্ণমান",cls:"w-16 sm:w-20"}].map(({key,ph,cls})=>React.createElement("input",{key:"2"+key,type:"text",value:info2[key]||"",onChange:e=>updateInfo2(key)(e),placeholder:ph,className:`${cls} shrink-0 px-2 py-1 rounded-md border border-blue-200 bg-blue-50 text-xs`,style:BN}))),
                        React.createElement(SaveBadge, { status: saveStatus, isDirty: isDirty }),
                        React.createElement("div", { className: "ml-auto flex items-center gap-1 shrink-0 sm:hidden" },
                            React.createElement("button", { onClick: handlePrint, className: "p-1.5 rounded border border-gray-200 text-gray-600" },
                                React.createElement(Printer, { className: "h-3.5 w-3.5" }))))),
                showPageSetup && React.createElement(PageSetupPanel, { config: effectivePageSetup, onChange: updatePageSetup, onClose: () => setShowPageSetup(false) }),
                colManualCopyOpen && React.createElement(MMManualCopyModal, { text: colCopyText, onClose: () => setColManualCopyOpen(false), onDone: () => { setColManualCopyOpen(false); setColCopyState("manual"); setColPasteOpen(true); setColMsg(null); } }),
                colPasteManual && React.createElement(MMColumnPasteModal, { value: colPasteText, onChange: v => { setColPasteText(v); if (colMsg) setColMsg(null); }, onApply: () => applyColumnPaste(colPasteText), onClose: () => { setColPasteManual(false); setColMsg(null); }, error: colMsg && colMsg.kind === "error" ? colMsg.text : null, hasLast: !!colCopyText, onUseLast: () => applyColumnPaste(colCopyText) }),
                pageManualCopyOpen && React.createElement(MMManualCopyModal, { title: "প্রথম পেজ — ম্যানুয়াল কপি", text: pageCopyText, onClose: () => setPageManualCopyOpen(false), onDone: () => { setPageManualCopyOpen(false); setPageCopyState("manual"); setPagePasteOpen(true); setPageMsg(null); } }),
                pagePasteManual && React.createElement(MMColumnPasteModal, { title: "প্রথম পেজ পেস্ট করুন", lastLabel: "সিস্টেম ক্লিপবোর্ড কাজ না করলে: সর্বশেষ কপি করা পেজটি বসান", value: pagePasteText, onChange: v => { setPagePasteText(v); if (pageMsg) setPageMsg(null); }, onApply: () => applyPagePaste(pagePasteText), onClose: () => { setPagePasteManual(false); setPageMsg(null); }, error: pageMsg && pageMsg.kind === "error" ? pageMsg.text : null, hasLast: !!pageCopyText, onUseLast: () => applyPagePaste(pageCopyText) }),
                showPngPagePicker && React.createElement(MMPngPagePicker, { pageCount: pages.length, busy: !!dl, onPick: downloadSinglePagePNG, onClose: () => setShowPngPagePicker(false) }),
                React.createElement(FloatingTextToolbar, { visible: tmFloatingVisible, textStyle: textStyle, onGlobalPatch: updateTextStyle, onUndo: undo, onRedo: redo }),
                React.createElement(HeaderCustomizationPanel, { headerConfig: headerConfig, headerConfig2: headerConfig2, onChange: updateHeaderConfig, onChange2: updateHeaderConfig2, twoColumn: Number(effectivePageSetup.columns||1)===2 && !!effectivePageSetup.headerTwoColumn }),
                React.createElement("div", { className: "flex-1 overflow-hidden flex flex-col md:flex-row print-outer" },
                    React.createElement("aside", { className: "no-print w-full md:w-80 lg:w-96 shrink-0 overflow-y-auto border-b md:border-b-0 md:border-r border-gray-200 bg-white", style: { maxHeight: "45vh" } },
                        React.createElement("style", null, `@media (min-width: 768px) { .editor-aside { max-height: none !important; } }`),
                        React.createElement("div", { className: "p-3 space-y-2.5" },
                            React.createElement("div", { className: "flex items-center justify-between pt-0.5" },
                                React.createElement("h2", { className: "text-xs font-bold text-gray-400 uppercase tracking-wider" }, "\u09AA\u09CD\u09B0\u09B6\u09CD\u09A8\u09B8\u09AE\u09C2\u09B9"),
                                React.createElement("span", { className: "text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full" },
                                    toBn(questions.length),
                                    "\u099F\u09BF")),
                            React.createElement("div", { className: "space-y-2" }, questions.map((q, i) => (React.createElement(QuestionCard, { key: q.id, q: q, index: i, total: questions.length, onChange: updateQ, onRemove: () => requestRemoveQ(q.id), onMove: d => moveQ(i, d), displayIndex: ((q.isColumnDuplicate || q.isPageDuplicate) && questionIndexMap.has(q.id)) ? questionIndexMap.get(q.id) : undefined })))),
                            React.createElement("button", { onClick: addQ, className: "w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border-2 border-dashed border-blue-300 text-blue-600 hover:bg-blue-50 hover:border-blue-400 text-sm font-semibold transition-colors" },
                                React.createElement(Plus, { className: "h-4 w-4" }),
                                "\u09AA\u09CD\u09B0\u09B6\u09CD\u09A8 \u09AF\u09CB\u0997 \u0995\u09B0\u09C1\u09A8"))),
                    React.createElement("main", { className: "flex-1 min-w-0 overflow-y-auto bg-[hsl(var(--background))] flex flex-col" },
                        React.createElement("div", { className: "no-print sticky top-0 z-20 bg-[hsl(var(--background))]/95 backdrop-blur-sm border-b border-gray-200 px-4 py-2 flex items-center gap-3 shrink-0 overflow-x-auto" },
                            React.createElement("span", { className: "text-xs font-bold text-gray-400 uppercase tracking-wider shrink-0" }, "\u09B2\u09BE\u0987\u09AD \u09AA\u09CD\u09B0\u09BF\u09AD\u09BF\u0989"),
                            React.createElement("span", { className: "text-xs text-blue-600 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full font-medium shrink-0" },
                                effectivePageSetup.size,
                                Number(effectivePageSetup.columns || 1) > 1 ? ` · ${toBn(Number(effectivePageSetup.columns))} কলাম` : ""),
                            pages.length > 1 && (React.createElement("span", { className: "text-xs text-gray-400 shrink-0" },
                                toBn(pages.length),
                                "\u099F\u09BF \u09AA\u09C3\u09B7\u09CD\u09A0\u09BE")),
                            // ── Update 1: first-column copy/paste controls (2-column mode only) ──
                            Number(effectivePageSetup.columns || 1) === 2 && firstColQuestions.length > 0 && React.createElement(React.Fragment, null,
                                React.createElement("button", { onClick: handleCopyFirstColumn, title: "প্রথম কলামের প্রশ্নগুলো কপি করুন", className: `shrink-0 flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] font-medium whitespace-nowrap transition-colors ${(colCopyState === "copied" || colCopyState === "manual") ? "bg-green-50 border-green-400 text-green-700" : "border-gray-200 text-gray-600 hover:bg-gray-50"}` }, colCopyState === "copied" ? "✓ প্রথম কলাম কপি হয়েছে" : colCopyState === "manual" ? "✓ প্রথম কলাম কপি (ম্যানুয়াল)" : "প্রথম কলাম কপি করুন"),
                                (colCopyState === "error" || colCopyState === "copied") && colCopyText && React.createElement("button", { onClick: () => setColManualCopyOpen(true), title: "JSON নিজে কপি করুন", className: "shrink-0 px-2 py-1 rounded-lg border border-gray-200 text-gray-500 text-[10px] whitespace-nowrap" }, colCopyState === "error" ? "ম্যানুয়াল কপি" : "JSON"),
                                colPasteOpen && React.createElement("button", { onClick: handlePasteFirstColumnClick, title: "কপি করা প্রশ্ন দ্বিতীয় কলামে বসান", className: "shrink-0 flex items-center gap-1 px-2 py-1 rounded-lg border border-blue-200 text-blue-700 hover:bg-blue-50 text-[11px] font-medium whitespace-nowrap transition-colors" }, "প্রথম কলাম পেস্ট করুন"),
                                colMsg && React.createElement("span", { className: `shrink-0 text-[10px] whitespace-nowrap ${colMsg.kind === "error" ? "text-red-600" : "text-gray-500"}` }, colMsg.text)),
                            // ── first-page copy/paste controls (additive; same scrollable toolbar) ──
                            firstPageHasQuestions && React.createElement(React.Fragment, null,
                                React.createElement("span", { className: "shrink-0 w-px h-4 bg-gray-200" }),
                                React.createElement("button", { onClick: handleCopyFirstPage, title: "প্রথম পেজের সব প্রশ্ন কপি করুন (হেডার বাদে)", className: `shrink-0 flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] font-medium whitespace-nowrap transition-colors ${(pageCopyState === "copied" || pageCopyState === "manual") ? "bg-green-50 border-green-400 text-green-700" : "bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100"}` }, pageCopyState === "copied" ? "✓ প্রথম পেজ কপি হয়েছে" : pageCopyState === "manual" ? "✓ প্রথম পেজ কপি (ম্যানুয়াল)" : "প্রথম পেজ কপি করুন"),
                                (pageCopyState === "error" || pageCopyState === "copied") && pageCopyText && React.createElement("button", { onClick: () => setPageManualCopyOpen(true), title: "JSON নিজে কপি করুন", className: "shrink-0 px-2 py-1 rounded-lg border border-gray-200 text-gray-500 text-[10px] whitespace-nowrap" }, pageCopyState === "error" ? "ম্যানুয়াল কপি" : "JSON"),
                                pagePasteOpen && React.createElement("button", { onClick: handlePasteFirstPageClick, title: "কপি করা পেজের প্রশ্নগুলো দ্বিতীয় পেজে বসান", className: "shrink-0 flex items-center gap-1 px-2 py-1 rounded-lg border border-teal-300 bg-teal-50 text-teal-700 hover:bg-teal-100 text-[11px] font-medium whitespace-nowrap transition-colors" }, "প্রথম পেজ পেস্ট করুন"),
                                pageMsg && React.createElement("span", { className: `shrink-0 text-[10px] whitespace-nowrap ${pageMsg.kind === "error" ? "text-red-600" : "text-gray-500"}` }, pageMsg.text)),
                            React.createElement("div", { className: "flex-1" }),
                            React.createElement("button", { onClick: handleDownloadPNG, disabled: !!dl, title: "PNG", className: "md:hidden flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#B8E7C2] bg-[#DFF5E3] text-[#166B34] hover:bg-[#C9EFCF] active:bg-[#B8E7C2] text-xs font-semibold disabled:opacity-50 transition-colors" },
                                React.createElement(FileImage, { className: "h-4 w-4" }),
                                React.createElement("span", null, "PNG"))),
                        React.createElement("input", { ref: floatImgInputRef, type: "file", accept: "image/*", multiple: true, className: "hidden", onChange: handleFloatImgUpload }),
                        React.createElement("input", { ref: projectFileInputRef, type: "file", accept: ".json,application/json", className: "hidden", onChange: handleProjectFileChange }),
                        React.createElement("div", { "aria-hidden": "true", style: { position: "fixed", left: "-9999px", top: 0, visibility: "hidden", pointerEvents: "none", zIndex: -999 } },
                            React.createElement("div", { ref: pageContentHRef, style: { height: `${Math.max(50, pageDims.h - effectivePageSetup.marginTop - effectivePageSetup.marginBottom)}mm`, width: "1px" } }),
                            React.createElement("div", { ref: measureContainerRef, className: "a4-measure", style: { width: `${headerTwoColActive ? measureColWidth : contentWidthMm}mm`, padding: 0 } },
                                // Header(s) measured at the width they really render at: full content
                                // width normally, one column's width in two-column-header mode (one
                                // header per column, each taking height from ITS column).
                                // display:flow-root (exact-fit mode) keeps the 3mm rule margin inside the
                                // measured height, as it is in the real layout.
                                React.createElement("div", { ref: headerMeasureRef, style: { fontFamily: "'Noto Serif Bengali',serif", color: "#111", lineHeight: 1.5, display: fillActiveMeasure ? "flow-root" : "block" } },
                                    React.createElement(PaperHeader, { info: info, headerConfig: headerConfig, headerLabels: headerLabels }),
                                    React.createElement("div", { style: { borderTop: "1px solid #111", marginBottom: "3mm" } })),
                                headerTwoColActive && React.createElement("div", { ref: headerMeasureRef2, style: { fontFamily: "'Noto Serif Bengali',serif", color: "#111", lineHeight: 1.5, display: fillActiveMeasure ? "flow-root" : "block" } },
                                    React.createElement(PaperHeader, { info: info2 || info, headerConfig: headerConfig2 || headerConfig, headerLabels: headerLabels }),
                                    React.createElement("div", { style: { borderTop: "1px solid #111", marginBottom: "3mm" } }))),
                            // Questions are measured at the real per-column width (see measureColWidth)
                            // inside the same <ol> structure PageContent uses, so wrapping, margins and
                            // gaps match the real render.
                            React.createElement("div", { className: "a4-measure", style: { width: `${measureColWidth}mm`, padding: 0, fontFamily: "'Noto Serif Bengali',serif", color: "#111", lineHeight: 1.5 } },
                                React.createElement("ol", { style: { margin: 0, padding: 0, listStyle: "none", minWidth: 0 } },
                                    paginationUnits.map((q, i) => (React.createElement("div", { key: q.__paginationKey || q.id, ref: el => {
                                            const k=q.__paginationKey || q.id;
                                            if (el) qMeasureRefs.current.set(k, el);
                                            else qMeasureRefs.current.delete(k);
                                        } }, renderQuestion(q, questionIndexMap.has(q.id) ? questionIndexMap.get(q.id) : i))))))),
                        React.createElement("div", { ref: landscapePreviewRef, className: "flex-1 px-4 py-4 overflow-x-hidden print-pages-scroll" },
                            React.createElement("div", { className: "space-y-6 pb-8 print-pages-list" }, pages.map((pageCols, pi) => (React.createElement("div", { key: pi, className: "print-page-unit" },
                                pi > 0 && (React.createElement("div", { className: "page-separator no-print flex items-center gap-3 mb-4" },
                                    React.createElement("div", { className: "flex-1 h-px bg-gray-300" }),
                                    React.createElement("span", { className: "text-xs text-gray-400 font-medium px-2" },
                                        "\u09AA\u09C3\u09B7\u09CD\u09A0\u09BE ",
                                        toBn(pi + 1)),
                                    React.createElement("div", { className: "flex-1 h-px bg-gray-300" }))),
                                React.createElement("div", { className: "a4-page-wrapper", style: { "--page-h": `${pageDims.h}mm`, "--page-w": `${pageDims.w}mm`, height: effectivePageSetup.orientation === "landscape" ? `${pageDims.h * landscapePreviewScale}mm` : undefined, overflow: effectivePageSetup.orientation === "landscape" ? "hidden" : undefined } },
                                    React.createElement("div", { ref: el => { pageRefs.current[pi] = el; }, className: "a4-paper", style: { fontFamily: "'Noto Serif Bengali',serif", width: `${pageDims.w}mm`, height: `${pageDims.h}mm`, padding: `${effectivePageSetup.marginTop}mm ${effectivePageSetup.marginRight}mm ${effectivePageSetup.marginBottom}mm ${effectivePageSetup.marginLeft}mm`, transform: effectivePageSetup.orientation === "landscape" ? `scale(${landscapePreviewScale})` : undefined, transformOrigin: effectivePageSetup.orientation === "landscape" ? "top center" : undefined, background: effectivePageSetup.background ? effectivePageSetup.backgroundColor : "#fff", border: effectivePageSetup.border ? `${effectivePageSetup.borderWidth}px ${effectivePageSetup.borderStyle} ${effectivePageSetup.borderColor}` : "none", WebkitPrintColorAdjust: effectivePageSetup.printBackground ? "exact" : "economy" } },
                                        React.createElement(PageContent, { info: info, info2: info2, headerConfig: headerConfig, headerConfig2: headerConfig2, headerLabels: headerLabels, headerTwoColumn: Number(effectivePageSetup.columns||1)===2 && !!effectivePageSetup.headerTwoColumn, boardHeaderActive: boardHeaderActive, columns: pageCols, startIndex: pageStartIdx[pi], questionIndexMap: questionIndexMap, showHeader: pi === 0 && effectivePageSetup.headerOn !== false, columnGap: effectivePageSetup.columnGap, columnPartition: !!effectivePageSetup.columnPartition, mcqTwoCol: mcqTwoCol, pageNumber: effectivePageSetup.pageNumbers ? { position: effectivePageSetup.pageNumberPosition, lang: effectivePageSetup.pageNumberLang, number: pi + 1 } : null }),
                                        floatingImages.filter(img => img.pageIndex === pi).map(img => (React.createElement(FloatingImgOverlay, { key: img.id, img: img, onUpdate: updateFloatingImg, onDelete: deleteFloatingImg }))),
                                        floatingTables.filter(t => t.pageIndex === pi).map(t => (React.createElement(FloatingTableOverlay, { key: t.id, table: t, onUpdate: (id,patch) => updateFloatingTable(id,patch), onDelete: deleteFloatingTable, onEdit: table => { editingTableRef.current = table; setShowTablePanel(true); } })))))))))))),
                showTablePanel && React.createElement(FloatingTableCustomization, { key: editingTableRef.current ? editingTableRef.current.id : "new", initialTable: editingTableRef.current, onAdd: addFloatingTable, onSave: patch => saveFloatingTableEdit(editingTableRef.current && editingTableRef.current.id, patch), onClose: () => { editingTableRef.current = null; setShowTablePanel(false); } }),
                showAnswerKey && (() => {
                    const mcqQs = questions
                        .map((q, gi) => ({ q, gi }))
                        .filter(({ q }) => q.type === "mcq");
                    // Map answerKeyFmt → mcqOptStyle-compatible key for reuse of mcqOptLabel
                    const fmtToStyle = {
                        "bn-alpha": "bn-alpha",
                        "bn-num": "bn-num",
                        "en-alpha": "en-alpha",
                        "en-num": "en-num",
                    };
                    const akLabel = (idx) => mcqOptLabel(fmtToStyle[answerKeyFmt], idx);
                    return (React.createElement("div", { className: "no-print fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4" },
                        React.createElement("div", { className: "bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] flex flex-col overflow-hidden" },
                            React.createElement("div", { className: "flex items-center justify-between px-5 py-3 border-b border-gray-100" },
                                React.createElement("h2", { className: "font-bold text-gray-800 text-base", style: BN }, "\uD83D\uDCCB MCQ \u0989\u09A4\u09CD\u09A4\u09B0\u09AA\u09A4\u09CD\u09B0"),
                                React.createElement("button", { onClick: () => setShowAnswerKey(false), className: "p-1.5 rounded hover:bg-gray-100 text-gray-500" },
                                    React.createElement(XIcon, { className: "h-4 w-4" }))),
                            React.createElement("div", { className: "flex items-center gap-2 flex-wrap px-5 py-2.5 border-b border-gray-100 bg-gray-50" },
                                React.createElement("span", { className: "text-xs text-gray-500 shrink-0", style: BN }, "\u09AC\u09BF\u09A8\u09CD\u09AF\u09BE\u09B8:"),
                                [
                                    { v: "bn-alpha", label: "ক) খ) গ) ঘ)" },
                                    { v: "bn-num", label: "১) ২) ৩) ৪)" },
                                    { v: "en-alpha", label: "A) B) C) D)" },
                                    { v: "en-num", label: "1) 2) 3) 4)" },
                                ].map(({ v, label }) => (React.createElement("button", { key: v, onClick: () => setAnswerKeyFmt(v), className: `px-2.5 py-1 rounded text-xs font-medium border transition-colors ${answerKeyFmt === v ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"}`, style: BN }, label)))),
                            React.createElement("div", { className: "flex-1 overflow-y-auto px-5 py-3" }, mcqQs.length === 0 ? (React.createElement("p", { className: "text-gray-400 text-sm text-center py-8", style: BN }, "\u0995\u09CB\u09A8\u09CB MCQ \u09AA\u09CD\u09B0\u09B6\u09CD\u09A8 \u09A8\u09C7\u0987\u0964")) : (React.createElement("div", { className: "grid grid-cols-2 gap-x-8 gap-y-2" }, mcqQs.map(({ q, gi }) => {
                                var _b, _c;
                                const idxs = mcqCorrectIndices(q);
                                const opts = (_b = q.mcqOptions) !== null && _b !== void 0 ? _b : [];
                                const labels = idxs.map(i => akLabel(i)).join(", ");
                                // Show option text only for single-answer
                                const ansText = !q.mcqMultiAnswer && ((_c = opts[idxs[0]]) === null || _c === void 0 ? void 0 : _c.text)
                                    ? opts[idxs[0]].text : "";
                                return (React.createElement("div", { key: q.id, className: "flex items-start gap-2 text-sm", style: BN },
                                    React.createElement("span", { className: "font-bold text-gray-700 min-w-[28px] shrink-0" },
                                        toBn(gi + 1),
                                        "."),
                                    React.createElement("div", { className: "flex flex-col gap-0.5 min-w-0" },
                                        React.createElement("span", { className: "font-semibold text-green-700" }, labels),
                                        ansText && React.createElement("span", { className: "text-gray-400 text-xs truncate" }, ansText))));
                            })))),
                            React.createElement("div", { className: "px-5 py-3 border-t border-gray-100 flex justify-between items-center" },
                                React.createElement("span", { className: "text-xs text-gray-400", style: BN },
                                    "\u09AE\u09CB\u099F ",
                                    mcqQs.length,
                                    "\u099F\u09BF MCQ \u09AA\u09CD\u09B0\u09B6\u09CD\u09A8"),
                                React.createElement("button", { onClick: () => setShowAnswerKey(false), className: "px-4 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700", style: BN }, "\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8")))));
                })(),
                recoveryDraft && (React.createElement(Dialog, { title: "\uD83D\uDCC4 \u0985\u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3 \u09A8\u09A5\u09BF \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u0997\u09C7\u099B\u09C7", body: `"${recoveryDraft.docName || "একটি প্রশ্নপত্র"}" — ${(_c = (_b = recoveryDraft.questions) === null || _b === void 0 ? void 0 : _b.length) !== null && _c !== void 0 ? _c : 0}টি প্রশ্ন। সম্পাদনা চালিয়ে যাবেন?`, actions: [
                        { label: "সম্পাদনা চালিয়ে যান", primary: true, onClick: handleRecoverYes },
                        { label: "নতুন নথি শুরু করুন", onClick: handleRecoverNo },
                    ] })),
                pendingDelete && (React.createElement(Dialog, { title: "\u26A0\uFE0F \u09AA\u09CD\u09B0\u09B6\u09CD\u09A8 \u09AE\u09C1\u099B\u09AC\u09C7\u09A8?", body: "\u098F\u0987 \u09AA\u09CD\u09B0\u09B6\u09CD\u09A8\u099F\u09BF \u09B8\u09CD\u09A5\u09BE\u09AF\u09BC\u09C0\u09AD\u09BE\u09AC\u09C7 \u09AE\u09C1\u099B\u09C7 \u09AF\u09BE\u09AC\u09C7\u0964 Undo \u09A6\u09BF\u09AF\u09BC\u09C7 \u09AB\u09BF\u09B0\u09BF\u09AF\u09BC\u09C7 \u0986\u09A8\u09BE \u09AF\u09BE\u09AC\u09C7\u0964", actions: [
                        { label: "হ্যাঁ, মুছুন", danger: true, onClick: confirmRemoveQ },
                        { label: "বাতিল", onClick: () => setPendingDelete(null) },
                    ] })),
                dirtyDialog && (React.createElement(Dialog, { title: "\u26A0\uFE0F \u0985\u09B8\u0982\u09B0\u0995\u09CD\u09B7\u09BF\u09A4 \u09AA\u09B0\u09BF\u09AC\u09B0\u09CD\u09A4\u09A8 \u09B0\u09AF\u09BC\u09C7\u099B\u09C7", body: "\u09AC\u09B0\u09CD\u09A4\u09AE\u09BE\u09A8 \u09AA\u09CD\u09B0\u09B6\u09CD\u09A8\u09AA\u09A4\u09CD\u09B0\u09C7 \u0985\u09B8\u0982\u09B0\u0995\u09CD\u09B7\u09BF\u09A4 \u09AA\u09B0\u09BF\u09AC\u09B0\u09CD\u09A4\u09A8 \u0986\u099B\u09C7\u0964 \u0995\u09C0 \u0995\u09B0\u09A4\u09C7 \u099A\u09BE\u09A8?", actions: [
                        { label: "সংরক্ষণ করে চালিয়ে যান", primary: true, onClick: () => { performSave(); dirtyDialog(); setDirtyDialog(null); } },
                        { label: "সংরক্ষণ ছাড়াই চালিয়ে যান", onClick: () => { dirtyDialog(); setDirtyDialog(null); } },
                        { label: "বাতিল", onClick: () => setDirtyDialog(null) },
                    ] })),
                showMyDocs && (React.createElement(MyDocsModal, { currentDocId: docId, onOpen: openDoc, onClose: () => setShowMyDocs(false) })),
                dl && (React.createElement("div", { className: "fixed bottom-4 right-4 z-50 bg-blue-700 text-white px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 text-sm font-semibold" },
                    React.createElement("div", { className: "h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" }),
                    "PNG \u09A4\u09C8\u09B0\u09BF \u09B9\u099A\u09CD\u099B\u09C7...")),
                projectMsg && (React.createElement("div", { className: `fixed bottom-4 left-4 z-50 px-4 py-2.5 rounded-xl shadow-lg text-sm font-semibold ${projectMsg.type === "error" ? "bg-red-600 text-white" : "bg-green-600 text-white"}` }, projectMsg.text))))));
}
function MMLoginScreen() { return null; }
function MMUpgradeModal() { return null; }
function MMAdminPanel() { return null; }

function Home() {
    return React.createElement(EditorApp, {
        firebaseUser: null,
        userProfile: { isSubscribed: true, subscriptionPlan: "unlimited", subscriptionExpiry: null, downloadCount: 0 },
        onLogout: null,
        onAdmin: null,
    });
}
ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(Home));

/* Text Formatting System helper: keyboard-aware floating toolbar + selection safety. */
(function(){
  function isEditable(t){
    if(!t)return false;
    if(t.closest&&t.closest('.tm-editable-text,.tm-question-editor'))return true;
    var tag=(t.tagName||'').toUpperCase();
    if(tag==='TEXTAREA')return true;
    if(tag==='INPUT'){var type=(t.getAttribute('type')||'text').toLowerCase();return ['text','search','email','url','tel','number'].includes(type);}
    return false;
  }
  function positionFloating(){
    var bar=document.querySelector('.tm-floating-text-toolbar'); if(!bar)return;
    var vv=window.visualViewport;
    var bottom=vv?(vv.offsetTop+vv.height):window.innerHeight;
    var keyboardOpen=!!(vv&&(window.innerHeight-vv.height>100));
    var h=bar.offsetHeight||46;
    var top=keyboardOpen?Math.max(4,bottom-h-8):Math.max(8,window.innerHeight-h-8);
    bar.style.top=top+'px';bar.style.bottom='auto';bar.style.left='6px';
    var r=bar.getBoundingClientRect();
    if(r.right>window.innerWidth-6)bar.style.left=Math.max(6,window.innerWidth-r.width-6)+'px';
  }
  function positionFormatPopup(){
    var btn=document.querySelector('.tm-direct-btn[title="ফন্ট ও লেখা"]');
    var pop=document.querySelector('.tm-format-popup');
    if(!btn||!pop)return;
    var r=btn.getBoundingClientRect();
    var w=pop.offsetWidth||250,h=pop.offsetHeight||300;
    var left=Math.min(Math.max(6,r.left),Math.max(6,window.innerWidth-w-6));
    var top=r.bottom+6;
    if(top+h>window.innerHeight-6) top=Math.max(6,r.top-h-6);
    pop.style.left=left+'px';pop.style.top=top+'px';
  }
  function syncSelection(){
    var active=document.activeElement;
    if(active&&isEditable(active)){
      window.__tmLastEditable=active.closest&&active.closest('.tm-editable-text,.tm-question-editor')||active;
    }
    var sel=window.getSelection&&window.getSelection();
    if(sel&&sel.rangeCount){
      var n=sel.anchorNode,p=n&&(n.nodeType===1?n:n.parentElement);
      var root=p&&p.closest&&p.closest('.tm-editable-text,.tm-question-editor');
      if(root){
        window.__tmLastEditable=root;
        try{window.__tmSavedRange=sel.getRangeAt(0).cloneRange();}catch(_){}
      }
    }
    if(window.__tmLastEditable&&isEditable(window.__tmLastEditable))window.dispatchEvent(new Event('tm-selection-updated'));
  }
  document.addEventListener('selectionchange',syncSelection,true);
  document.addEventListener('focusin',function(e){
    if(isEditable(e.target)){
      window.__tmLastEditable=e.target.closest('.tm-editable-text,.tm-question-editor')||e.target;
      window.dispatchEvent(new Event('tm-editor-focus'));
      requestAnimationFrame(positionFloating);
    }
  },true);
  document.addEventListener('focusout',function(){
    setTimeout(function(){
      var a=document.activeElement;
      if(a&&isEditable(a))return;
      if(a&&a.closest&&a.closest('.tm-floating-text-toolbar,.tm-format-popup'))return;
      window.dispatchEvent(new Event('tm-editor-blur'));
    },60);
  },true);
  if(window.visualViewport){
    visualViewport.addEventListener('resize',positionFloating,{passive:true});
    visualViewport.addEventListener('scroll',positionFloating,{passive:true});
  }
  window.addEventListener('resize',function(){positionFloating();positionFormatPopup();},{passive:true});
  window.addEventListener('scroll',function(){positionFloating();positionFormatPopup();},{passive:true});
  var mo=new MutationObserver(function(){
    if(document.querySelector('.tm-floating-text-toolbar'))requestAnimationFrame(positionFloating);
    if(document.querySelector('.tm-format-popup'))requestAnimationFrame(positionFormatPopup);
  });
  mo.observe(document.documentElement,{subtree:true,childList:true});
})();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", function() {
    navigator.serviceWorker.register("/sw.js").catch(function(err) {
      console.warn("Service Worker registration failed:", err);
    });
  });
}

(function(){
  window.mmRequirePremiumForResultSheet = async function(){
    return true;
  };
})();

(function(){
  var frameWrap=null, iframe=null;
  function el(tag,css,txt){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;return e;}
  function confirmBox(message,okLabel,cancelLabel,onOk){
    var ov=el('div','position:fixed;inset:0;z-index:2147483000;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:16px;font-family:"Noto Serif Bengali","Hind Siliguri",sans-serif;');
    ov.className='no-print';
    var box=el('div','background:#fff;border-radius:16px;max-width:380px;width:100%;padding:22px 20px 16px;box-shadow:0 20px 50px rgba(0,0,0,.35);text-align:center;');
    var icon=el('div','width:52px;height:52px;margin:0 auto 10px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:26px;background:linear-gradient(135deg,#8b5cf6,#ec4899 55%,#f97316);','\uD83D\uDCCA');
    var msg=el('div','font-size:16px;line-height:1.6;color:#1f2937;font-weight:600;margin-bottom:16px;',message);
    var row=el('div','display:flex;gap:10px;');
    var cancel=el('button','flex:1;height:42px;border-radius:10px;border:1px solid #d1d5db;background:#fff;color:#374151;font-size:15px;font-weight:600;cursor:pointer;',cancelLabel);
    var ok=el('button','flex:1;height:42px;border-radius:10px;border:0;background:linear-gradient(90deg,#8b5cf6,#ec4899 60%,#f97316);color:#fff;font-size:15px;font-weight:700;cursor:pointer;',okLabel);
    cancel.type='button';ok.type='button';
    function close(){if(ov.parentNode)ov.parentNode.removeChild(ov);}
    cancel.onclick=close;
    ok.onclick=function(){close();onOk();};
    ov.addEventListener('click',function(e){if(e.target===ov)close();});
    row.appendChild(cancel);row.appendChild(ok);
    box.appendChild(icon);box.appendChild(msg);box.appendChild(row);ov.appendChild(box);
    document.body.appendChild(ov);
  }
  function build(){
    frameWrap=el('div','position:fixed;inset:0;z-index:2147482000;background:#eef1ec;display:none;flex-direction:column;');
    frameWrap.className='no-print';
    var bar=el('div','flex:0 0 auto;height:40px;display:flex;align-items:center;gap:10px;padding:0 10px;background:linear-gradient(90deg,#8b5cf6,#ec4899 55%,#f97316);color:#fff;font-family:"Noto Serif Bengali","Hind Siliguri",sans-serif;');
    var back=el('button','height:30px;padding:0 12px;border-radius:8px;border:1px solid rgba(255,255,255,.55);background:rgba(255,255,255,.18);color:#fff;font-size:13px;font-weight:700;cursor:pointer;white-space:nowrap;','\u2190 \u09AA\u09CD\u09B0\u09B6\u09CD\u09A8\u09AA\u09A4\u09CD\u09B0\u09C7 \u09AB\u09BF\u09B0\u09C1\u09A8');
    back.type='button';
    var title=el('div','font-size:14px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;','\u09B0\u09C7\u099C\u09BE\u09B2\u09CD\u099F \u09B6\u09C0\u099F');
    bar.appendChild(back);bar.appendChild(title);
    iframe=document.createElement('iframe');
    iframe.title='\u09B0\u09C7\u099C\u09BE\u09B2\u09CD\u099F \u09B6\u09C0\u099F';
    iframe.setAttribute('allow','clipboard-read; clipboard-write; fullscreen');
    iframe.style.cssText='flex:1 1 auto;width:100%;border:0;background:#fff;min-height:0;';
    frameWrap.appendChild(bar);frameWrap.appendChild(iframe);
    document.body.appendChild(frameWrap);
    var src=JSON.parse(document.getElementById('tm-result-sheet-src').textContent);
    iframe.srcdoc=src;
    back.onclick=function(){
      confirmBox('\u0986\u09AA\u09A8\u09BF \u0995\u09BF \u09B0\u09C7\u099C\u09BE\u09B2\u09CD\u099F \u09B6\u09C0\u099F \u09A5\u09C7\u0995\u09C7 \u09AC\u09C7\u09B0 \u09B9\u09AF\u09BC\u09C7 \u09AA\u09CD\u09B0\u09B6\u09CD\u09A8 \u09AA\u09A4\u09CD\u09B0\u09C7 \u09AB\u09BF\u09B0\u09C7 \u09AF\u09C7\u09A4\u09C7 \u099A\u09BE\u09A8 ?','\u09B9\u09CD\u09AF\u09BE\u0981, \u09AB\u09BF\u09B0\u09C7 \u09AF\u09BE\u0987','\u09A5\u09BE\u0995\u09C1\u09A8',function(){
        frameWrap.style.display='none';
        document.documentElement.style.overflow=window.__tmPrevOverflow||'';
      });
    };
  }
  function show(){
    if(!frameWrap)build();
    window.__tmPrevOverflow=document.documentElement.style.overflow;
    document.documentElement.style.overflow='hidden';
    frameWrap.style.display='flex';
  }
  window.tmOpenResultSheetFlow=async function(){
    if(window.mmRequirePremiumForResultSheet){
      const allowed = await window.mmRequirePremiumForResultSheet();
      if(!allowed) return;
    }
    confirmBox('\u0986\u09AA\u09A8\u09BF \u0995\u09BF \u09AA\u09CD\u09B0\u09B6\u09CD\u09A8\u09AA\u09A4\u09CD\u09B0 \u0986\u09AA\u09BE\u09A4\u09A4 \u09AC\u09BE\u09A6 \u09A6\u09BF\u09AF\u09BC\u09C7 \u0995\u09BF \u09B0\u09C7\u099C\u09BE\u09B2\u09CD\u099F \u09B6\u09C0\u099F \u09A4\u09C8\u09B0\u09BF \u0995\u09B0\u09A4\u09C7 \u099A\u09BE\u099A\u09CD\u099B\u09C7\u09A8 ?','\u0993\u0995\u09C7','\u09AC\u09BE\u09A4\u09BF\u09B2',show);
  };
})();