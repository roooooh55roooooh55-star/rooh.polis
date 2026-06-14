
import React, { useState, useEffect, useMemo } from 'react';
import { 
  ShieldCheck, 
  ChevronRight, 
  ChevronLeft, 
  Globe, 
  Database, 
  Share2, 
  Scale, 
  Download,
  CheckCircle2,
  Languages,
  Loader2,
  Megaphone,
  CreditCard,
  Baby,
  MapPin,
  UserCircle,
  Flag,
  Map,
  Building,
  Palmtree,
  Info,
  Fingerprint,
  Eye,
  Code2,
  LayoutGrid,
  Image as ImageIcon,
  FileText,
  FileDown,
  X,
  PlusCircle,
  MessageSquarePlus,
  MapIcon,
  AlertTriangle,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  Send,
  MessageCircle,
  Music2,
  Link2,
  Trash2,
  Share,
  RefreshCw,
  Target,
  SearchCheck,
  Award,
  Zap,
  Camera,
  Mic,
  Bluetooth,
  Bell,
  Mail,
  Star,
  Heart,
  User,
  Zap as Bot,
  CreditCard as Nfc
} from 'lucide-react';
import { 
  PolicyState, 
  WizardStep, 
  Language,
  Law,
  SocialLink
} from './types';
import { 
  LAWS, 
  DATA_CATEGORIES, 
  THIRD_PARTIES, 
  UI_STRINGS,
  APP_FEATURES,
  AUDIENCES,
  APP_CATEGORIES,
  DISCLAIMER_TYPES,
  SOCIAL_PLATFORMS
} from './constants';
import { generateSmartPolicy, auditPolicy } from './services/geminiService';

const iconMap: Record<string, any> = {
  Megaphone, CreditCard, Baby, MapPin, UserCircle, Flag, Map, Building, Palmtree, Fingerprint, ShieldCheck, Globe, Scale,
  Facebook, Instagram, Twitter, Linkedin, Youtube, Send, MessageCircle, Music2, LayoutGrid, Share2, Target, Link2, Database,
  RefreshCw, AlertTriangle, SearchCheck, Camera, Mic, Bluetooth, Bell, Mail, Star, Heart, User, Bot, Nfc
};

const App: React.FC = () => {
  const [step, setStep] = useState<WizardStep>(WizardStep.INFO);
  const [lang, setLang] = useState<Language>('ar');
  const [loading, setLoading] = useState(false);
  const [switchingLang, setSwitchingLang] = useState(false);
  const [showCopyModal, setShowCopyModal] = useState(false);
  
  const [generatedContents, setGeneratedContents] = useState<{ en?: string; ar?: string }>({});
  const [viewingLang, setViewingLang] = useState<Language>('ar');

  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);
  const [exportTab, setExportTab] = useState<'text' | 'html'>('text');
  const [activeLawInfo, setActiveLawInfo] = useState<Law | null>(null);
  const [showNoteInput, setShowNoteInput] = useState<string | null>(null);
  const [showCountryModal, setShowCountryModal] = useState(false);
  
  // Reward Ad & AI Audit states
  const [showRewardAd, setShowRewardAd] = useState(false);
  const [adTimer, setAdTimer] = useState(5);
  const [showAuditResult, setShowAuditResult] = useState(false);
  const [auditText, setAuditText] = useState('');
  const [auditing, setAuditing] = useState(false);

  const [state, setState] = useState<PolicyState>({
    appInfo: { name: '', website: '', email: '', entityType: 'Company', devName: '', category: 'general', logoUrl: '' },
    selectedFeatures: [],
    selectedAudiences: [],
    selectedData: [],
    selectedThirdParties: [],
    selectedLaws: [],
    selectedDisclaimers: [],
    socialLinks: [],
    language: 'ar',
    customNotes: {}
  });

  const t = UI_STRINGS[lang];
  const isRtl = lang === 'ar';
  const currentContent = generatedContents[viewingLang] || '';

  useEffect(() => {
    setState(prev => ({ ...prev, language: lang }));
    setViewingLang(lang);
  }, [lang]);

  useEffect(() => {
    let triggeredLaws = [...state.selectedLaws];
    [...state.selectedFeatures, ...state.selectedAudiences].forEach(id => {
      const item = [...APP_FEATURES, ...AUDIENCES].find(x => x.id === id);
      if (item?.triggers) triggeredLaws = Array.from(new Set([...triggeredLaws, ...item.triggers]));
    });
    state.selectedData.forEach(id => {
      const cat = DATA_CATEGORIES.find(x => x.id === id);
      if (cat?.autoTriggers) triggeredLaws = Array.from(new Set([...triggeredLaws, ...cat.autoTriggers]));
    });
    const selectedCategory = APP_CATEGORIES.find(c => c.id === state.appInfo.category);
    if (selectedCategory?.triggers) triggeredLaws = Array.from(new Set([...triggeredLaws, ...selectedCategory.triggers]));
    
    if (JSON.stringify(triggeredLaws.sort()) !== JSON.stringify(state.selectedLaws.sort())) {
      setState(prev => ({ ...prev, selectedLaws: triggeredLaws }));
    }
  }, [state.selectedFeatures, state.selectedAudiences, state.selectedData, state.appInfo.category]);

  const handleNext = async () => {
    if (step === WizardStep.DISCLAIMER) {
      setLoading(true);
      setStep(WizardStep.EXPORT);
      const content = await generateSmartPolicy(state);
      setGeneratedContents({ [state.language]: content });
      setViewingLang(state.language);
      setLoading(false);
    } else {
      setStep(prev => prev + 1);
    }
  };

  const handleBack = () => setStep(prev => prev - 1);

  const startAiAudit = () => {
    setShowRewardAd(true);
    setAdTimer(5);
    const timer = setInterval(() => {
      setAdTimer(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          runAuditProcess();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const runAuditProcess = async () => {
    setShowRewardAd(false);
    setAuditing(true);
    const result = await auditPolicy(state, currentContent);
    setAuditText(result);
    setAuditing(false);
    setShowAuditResult(true);
  };

  const handleLanguageToggle = async (targetLang: Language) => {
    if (targetLang === viewingLang) return;
    
    if (generatedContents[targetLang]) {
      setViewingLang(targetLang);
    } else {
      setSwitchingLang(true);
      const tempState = { ...state, language: targetLang };
      const content = await generateSmartPolicy(tempState);
      setGeneratedContents(prev => ({ ...prev, [targetLang]: content }));
      setViewingLang(targetLang);
      setSwitchingLang(false);
    }
  };

  const handleCopyTextAction = async (targetLang: Language) => {
    let contentToCopy = generatedContents[targetLang];
    if (!contentToCopy) {
      setSwitchingLang(true);
      contentToCopy = await generateSmartPolicy({ ...state, language: targetLang });
      setGeneratedContents(prev => ({ ...prev, [targetLang]: contentToCopy }));
      setSwitchingLang(false);
    }
    
    if (contentToCopy) {
      await navigator.clipboard.writeText(contentToCopy);
      setCopyFeedback('text');
      setShowCopyModal(false);
      setTimeout(() => setCopyFeedback(null), 2000);
    }
  };

  const toggleSelection = (list: string[], item: string, key: keyof PolicyState) => {
    const newList = list.includes(item) ? list.filter(i => i !== item) : [...list, item];
    setState(prev => ({ ...prev, [key]: newList }));
  };

  const updateCustomNote = (section: string, value: string) => {
    setState(prev => ({
      ...prev,
      customNotes: { ...prev.customNotes, [section]: value }
    }));
  };

  const addSocialLink = (platformId: string) => {
    if (state.socialLinks.some(l => l.platform === platformId)) return;
    setState(prev => ({
      ...prev,
      socialLinks: [...prev.socialLinks, { platform: platformId, url: '' }]
    }));
  };

  const removeSocialLink = (platformId: string) => {
    setState(prev => ({
      ...prev,
      socialLinks: prev.socialLinks.filter(l => l.platform !== platformId)
    }));
  };

  const updateSocialUrl = (platformId: string, url: string) => {
    setState(prev => ({
      ...prev,
      socialLinks: prev.socialLinks.map(l => l.platform === platformId ? { ...l, url } : l)
    }));
  };

  const getCurrentDateFormatted = (l: Language) => {
    return new Date().toLocaleDateString(l === 'ar' ? 'ar-EG' : 'en-US', {
      year: 'numeric', month: 'long', day: 'numeric'
    });
  };

  const renderBodyLines = (text: string) => {
    return text.split('\n').map(line => {
      const trimmed = line.trim();
      if (trimmed.startsWith('# ')) return `<h1 style="color:#00d2ff; text-shadow: 0 0 10px #00d2ff; margin-top:30px; border-bottom:2px solid #00d2ff; padding-bottom:12px; font-size:2rem; font-weight:bold; word-wrap: break-word;">${trimmed.replace(/^#\s/, '')}</h1>`;
      if (trimmed.startsWith('## ')) return `<h2 style="color:#39ff14; text-shadow: 0 0 8px #39ff14; margin-top:25px; font-size:1.6rem; font-weight:bold; word-wrap: break-word;">${trimmed.replace(/^##\s/, '')}</h2>`;
      if (trimmed.startsWith('### ')) return `<h3 style="color:#ff073a; text-shadow: 0 0 6px #ff073a; margin-top:20px; font-size:1.3rem; font-weight:bold; word-wrap: break-word;">${trimmed.replace(/^###\s/, '')}</h3>`;
      if (trimmed.startsWith('#### ')) return `<h4 style="color:#fff01f; text-shadow: 0 0 5px #fff01f; margin-top:15px; font-size:1.1rem; font-weight:bold; word-wrap: break-word;">${trimmed.replace(/^####\s/, '')}</h4>`;
      if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) return `<li style="margin-bottom:10px; color:#e2e8f0; list-style-type: square; margin-left: 25px; word-wrap: break-word;">${trimmed.replace(/^[*|-]\s/, '')}</li>`;
      if (trimmed.length > 0) return `<p style="margin-bottom:18px; line-height:1.8; color:#cbd5e1; font-size:1rem; word-wrap: break-word;">${trimmed}</p>`;
      return '';
    }).join('');
  };

  const generateHtmlPreview = (markdown: string, l: Language) => {
    const direction = l === 'ar' ? 'rtl' : 'ltr';
    const bodyHtml = renderBodyLines(markdown);
    
    return `
      <div style="direction: ${direction}; font-family: sans-serif; background: #0f172a; color: #cbd5e1; padding: 40px; border-radius: 24px; min-height: 100%;">
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;900&display=swap');
          * { font-family: 'Tajawal', sans-serif; box-sizing: border-box; }
        </style>
        ${bodyHtml}
      </div>
    `;
  };

  const copyHtmlAction = async () => {
    const htmlContent = generateHtmlPreview(currentContent, viewingLang);
    await navigator.clipboard.writeText(htmlContent);
    setCopyFeedback('html');
    setTimeout(() => setCopyFeedback(null), 2000);
  };

  const downloadPDF = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write('<html><head><title>Privacy Policy</title>');
      printWindow.document.write('</head><body style="margin:0;">');
      printWindow.document.write(generateHtmlPreview(currentContent, viewingLang));
      printWindow.document.write('</body></html>');
      printWindow.document.close();
      printWindow.focus();
      setTimeout(() => {
        printWindow.print();
        printWindow.close();
      }, 500);
    }
    setCopyFeedback('pdf');
    setTimeout(() => setCopyFeedback(null), 2000);
  };

  const renderCustomNoteInput = (sectionId: string) => {
    const isVisible = showNoteInput === sectionId;
    return (
      <div className={`mt-2 transition-all duration-300 overflow-hidden ${isVisible ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="p-4 bg-[#020617] rounded-2xl border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
          <label className="text-[10px] font-black uppercase text-blue-400 mb-2 block tracking-widest">
            {isRtl ? 'إضافة بند مخصص لهذا القسم' : 'Add custom clause for this section'}
          </label>
          <textarea 
            className="w-full bg-transparent border-none outline-none text-slate-300 text-sm font-medium resize-none ltr:placeholder:text-right"
            placeholder={isRtl ? 'اكتب النص الذي تريد دمجه هنا...' : 'Type your custom text to integrate...'}
            rows={3}
            value={state.customNotes[sectionId] || ''}
            onChange={(e) => updateCustomNote(sectionId, e.target.value)}
          />
        </div>
      </div>
    );
  };

  const thirdPartiesByCategory = useMemo(() => {
    return THIRD_PARTIES.reduce((acc, tp) => {
      if (!acc[tp.category]) acc[tp.category] = [];
      acc[tp.category].push(tp);
      return acc;
    }, {} as Record<string, typeof THIRD_PARTIES>);
  }, []);

  const lawsByCategory = useMemo(() => {
    return LAWS.reduce((acc, law) => {
      const catKey = lang === 'ar' ? law.categoryAr : law.categoryEn;
      if (!acc[catKey]) acc[catKey] = [];
      acc[catKey].push(law);
      return acc;
    }, {} as Record<string, Law[]>);
  }, [lang]);

  return (
    <div className={`min-h-screen bg-[#020617] text-slate-100 selection:bg-indigo-500/30 ${isRtl ? 'rtl' : 'ltr'} overflow-x-hidden w-full relative pb-[120px] sm:pb-[140px]`}>
      
      {/* Reward Ad Simulation Modal */}
      {showRewardAd && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/95 backdrop-blur-2xl">
          <div className="glass-card w-full max-w-lg rounded-[40px] border border-cyan-500/30 p-12 text-center space-y-8 animate-in zoom-in duration-300">
            <div className="relative mx-auto w-24 h-24">
              <Megaphone size={64} className="text-cyan-400 animate-bounce mx-auto" />
              <div className="absolute inset-0 bg-cyan-400/20 blur-3xl rounded-full" />
            </div>
            <h2 className="text-2xl font-black neon-blue uppercase tracking-widest">
              {isRtl ? 'جاري عرض الإعلان للحصول على الميزة' : 'Watching Ad for Reward'}
            </h2>
            <p className="text-slate-400 font-bold uppercase tracking-[0.2em]">
              {isRtl ? `سيتم فتح التدقيق خلال ${adTimer} ثوانٍ...` : `AI Audit opens in ${adTimer}s...`}
            </p>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
               <div className="h-full bg-cyan-500 transition-all duration-1000 ease-linear shadow-[0_0_15px_#06b6d4]" style={{ width: `${(adTimer / 5) * 100}%` }} />
            </div>
          </div>
        </div>
      )}

      {/* AI Audit Result Modal */}
      {showAuditResult && (
        <div className="fixed inset-0 z-[180] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl">
           <div className="glass-card w-full max-w-3xl rounded-[32px] overflow-hidden border border-indigo-500/40 shadow-[0_0_80px_rgba(99,102,241,0.2)] flex flex-col max-h-[80vh]">
              <div className="p-6 border-b border-white/5 flex justify-between items-center bg-indigo-500/10">
                <div className="flex items-center gap-3">
                  <SearchCheck className="text-indigo-400" size={24} />
                  <h3 className="text-xl font-black neon-blue uppercase tracking-widest">{isRtl ? 'تقرير تدقيق الذكاء الاصطناعي' : 'AI Compliance Audit Report'}</h3>
                </div>
                <button onClick={() => setShowAuditResult(false)} className="p-2 hover:bg-white/10 rounded-xl transition-colors text-slate-400"><X size={24} /></button>
              </div>
              <div className="p-8 overflow-y-auto custom-scrollbar flex-1">
                <div className="prose prose-invert max-w-none">
                   {auditText.split('\n').map((line, i) => (
                     <p key={i} className="text-slate-300 font-medium leading-relaxed mb-4 whitespace-pre-wrap">{line}</p>
                   ))}
                </div>
              </div>
              <div className="p-6 border-t border-white/5 bg-slate-900/50 flex justify-end">
                <button onClick={() => setShowAuditResult(false)} className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-black uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(99,102,241,0.4)]">{t.close}</button>
              </div>
           </div>
        </div>
      )}

      {/* activeLawInfo Modal */}
      {activeLawInfo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="glass-card w-full max-w-2xl rounded-[32px] overflow-hidden border border-blue-500/30 shadow-[0_0_50px_rgba(0,210,255,0.2)]">
            <div className="p-4 sm:p-8 space-y-6">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h3 className="text-xl sm:text-2xl font-black neon-blue">{lang === 'ar' ? activeLawInfo.nameAr : activeLawInfo.nameEn}</h3>
                  <div className="flex gap-2">
                    <span className="text-[10px] font-black uppercase px-2 py-1 bg-blue-500/20 text-blue-400 rounded-lg border border-blue-500/30 tracking-widest">{activeLawInfo.region}</span>
                    <span className="text-[10px] font-black uppercase px-2 py-1 bg-indigo-500/20 text-indigo-400 rounded-lg border border-indigo-500/30 tracking-widest">{t.simplifiedHeader}</span>
                  </div>
                </div>
                <button onClick={() => setActiveLawInfo(null)} className="p-2 hover:bg-white/10 rounded-xl transition-colors text-slate-400"><X size={24} /></button>
              </div>
              <div className="max-h-[300px] overflow-y-auto custom-scrollbar pr-4 border-t border-b border-white/5 py-6">
                <div className="space-y-6">
                  <div className="p-4 bg-blue-500/5 rounded-2xl border border-blue-500/10">
                    <h4 className="text-blue-400 font-black text-xs uppercase mb-2 tracking-widest">{t.simplifiedHeader}</h4>
                    <p className="text-slate-200 leading-relaxed font-bold text-sm sm:text-base italic">
                      "{lang === 'ar' ? activeLawInfo.simplifiedExplanationAr : activeLawInfo.simplifiedExplanationEn}"
                    </p>
                  </div>
                  <div>
                    <h4 className="text-slate-500 font-black text-[10px] uppercase mb-2 tracking-widest">{isRtl ? 'الوصف القانوني الكامل' : 'Full Legal Description'}</h4>
                    <p className="text-slate-400 leading-relaxed font-medium text-xs sm:text-sm">
                      {lang === 'ar' ? activeLawInfo.descriptionAr : activeLawInfo.descriptionEn}
                    </p>
                  </div>
                </div>
              </div>
              <button onClick={() => setActiveLawInfo(null)} className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(37,99,235,0.4)]">{t.close}</button>
            </div>
          </div>
        </div>
      )}

      <nav className="bg-[#0f172a]/80 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-600 to-cyan-400 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.4)]">
              <ShieldCheck className="text-white w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h1 className="text-sm sm:text-lg font-black tracking-tight neon-blue uppercase">{t.title}</h1>
              <p className="text-[7px] sm:text-[9px] text-slate-500 font-bold uppercase tracking-[0.2em]">{t.subtitle}</p>
            </div>
          </div>
          <button onClick={() => setLang(l => l === 'en' ? 'ar' : 'en')} className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl border border-white/10 transition-all text-[9px] sm:text-[10px] font-black">
            <Languages size={12} className="text-cyan-400" /> {lang === 'en' ? 'العربية' : 'English'}
          </button>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-2 sm:py-6 w-full box-border">
        {/* Progress Tracker */}
        <div className="mb-4 px-2 overflow-x-auto custom-scrollbar pb-2">
           <div className="flex justify-between mb-2 relative min-w-[650px]">
             {(Object.values(WizardStep).filter(v => typeof v === 'number') as WizardStep[]).map((s) => {
                const isActive = step >= s;
                return (
                  <div key={s} className="flex flex-col items-center z-10">
                    <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center border-2 transition-all duration-500 ${
                      isActive ? 'bg-blue-600 border-blue-400 text-white shadow-[0_0_15px_rgba(37,99,235,0.5)] scale-110' : 'bg-[#1e293b] border-slate-700 text-slate-500'
                    }`}>
                      {step > s ? <CheckCircle2 size={14} /> : (s + 1)}
                    </div>
                  </div>
                );
             })}
             <div className="absolute top-3.5 sm:top-4 left-0 w-full h-[1.5px] bg-slate-800 -z-0">
                <div className="h-full bg-blue-500 transition-all duration-700 shadow-[0_0_10px_#3b82f6]" style={{ width: `${(step / 9) * 100}%` }} />
             </div>
           </div>
        </div>

        <div className="glass-card rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-2xl transition-all duration-500 w-full min-h-[400px]">
          <div className="p-3 sm:p-6 md:p-8">
            
            {step === WizardStep.INFO && (
              <div className="space-y-4 animate-in fade-in duration-700">
                <div className="flex justify-between items-center gap-3">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-blue-500/20 text-blue-400 rounded-xl shadow-inner"><Info size={20} /></div>
                    <h2 className="text-lg sm:text-xl font-black neon-blue">{t.stepInfo}</h2>
                  </div>
                  <button onClick={() => setShowNoteInput(showNoteInput === 'info' ? null : 'info')} className="flex items-center justify-center gap-2 text-[9px] font-black uppercase text-blue-400 bg-blue-500/10 px-3 py-2 rounded-lg hover:bg-blue-500/20 transition-all border border-blue-500/20 whitespace-nowrap"><MessageSquarePlus size={12} /> {isRtl ? 'بند مخصص' : 'Clause'}</button>
                </div>
                {renderCustomNoteInput('info')}
                <div className="grid md:grid-cols-2 gap-4 sm:gap-6 pt-2">
                  {[
                    { label: t.appName, value: 'name', ph: 'e.g. MySmartApp' },
                    { label: t.appUrl, value: 'website', ph: 'https://example.com' },
                    { label: t.contactEmail, value: 'email', ph: 'privacy@app.com' },
                    { label: t.devName, value: 'devName', ph: 'Individual or Entity' },
                    { label: t.logoUrl, value: 'logoUrl', ph: 'URL for your logo', icon: ImageIcon },
                  ].map((field) => (
                    <div key={field.value} className="space-y-1.5">
                      <label className="text-[9px] font-black uppercase text-slate-500 tracking-widest pl-1">{field.label}</label>
                      <input type="text" placeholder={field.ph} className={`w-full px-4 py-3 rounded-xl bg-[#020617]/50 border border-slate-700 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-bold text-slate-200 text-xs sm:text-sm ${field.value === 'email' || field.value === 'website' ? 'ltr' : ''}`} value={(state.appInfo as any)[field.value]} onChange={e => setState(prev => ({ ...prev, appInfo: { ...prev.appInfo, [field.value]: e.target.value } }))} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === WizardStep.OBJECTIVE && (
              <div className="space-y-4 animate-in fade-in duration-700">
                <div className="flex justify-between items-center gap-3">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-blue-500/20 text-blue-400 rounded-xl shadow-inner"><Target size={20} /></div>
                    <h2 className="text-lg sm:text-xl font-black neon-blue">{t.appCategory}</h2>
                  </div>
                  <button onClick={() => setShowNoteInput(showNoteInput === 'objective' ? null : 'objective')} className="flex items-center justify-center gap-2 text-[9px] font-black uppercase text-blue-400 bg-blue-500/10 px-3 py-2 rounded-lg hover:bg-blue-500/20 transition-all border border-blue-500/20 whitespace-nowrap"><MessageSquarePlus size={12} /> {isRtl ? 'بند مخصص' : 'Clause'}</button>
                </div>
                {renderCustomNoteInput('objective')}
                <div className="h-[400px] overflow-y-auto pr-2 custom-scrollbar pt-2">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                    {APP_CATEGORIES.map(cat => {
                      const Icon = iconMap[cat.icon] || LayoutGrid;
                      const isSelected = state.appInfo.category === cat.id;
                      return (
                        <button key={cat.id} onClick={() => setState(prev => ({ ...prev, appInfo: { ...prev.appInfo, category: cat.id } }))} className={`p-4 sm:p-5 rounded-[20px] border-2 flex flex-col items-center gap-2 transition-all group ${isSelected ? 'bg-blue-600 border-blue-400 shadow-[0_0_20px_rgba(37,99,235,0.4)]' : 'bg-[#0f172a]/50 border-slate-800 text-slate-500 hover:border-blue-500/40'}`}>
                          <Icon size={20} className={isSelected ? 'text-white' : 'text-blue-400/60'} />
                          <span className={`text-[8px] sm:text-[10px] font-black uppercase tracking-wider text-center ${isSelected ? 'text-white' : ''}`}>{lang === 'ar' ? cat.labelAr : cat.labelEn}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {step === WizardStep.AUDIENCE && (
              <div className="space-y-4 animate-in fade-in duration-700">
                <div className="flex justify-between items-center gap-3">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-blue-500/20 text-blue-400 rounded-xl shadow-inner"><Flag size={20} /></div>
                    <h2 className="text-lg sm:text-xl font-black neon-blue">{t.audienceTitle}</h2>
                  </div>
                  <button onClick={() => setShowNoteInput(showNoteInput === 'audience' ? null : 'audience')} className="flex items-center justify-center gap-2 text-[9px] font-black uppercase text-blue-400 bg-blue-500/10 px-3 py-2 rounded-lg hover:bg-blue-500/20 transition-all border border-blue-500/20 whitespace-nowrap"><MessageSquarePlus size={12} /> {isRtl ? 'بند مخصص' : 'Clause'}</button>
                </div>
                {renderCustomNoteInput('audience')}
                <div className="h-[400px] overflow-y-auto pr-2 custom-scrollbar pt-2">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                    {AUDIENCES.map(aud => {
                      const Icon = iconMap[aud.icon] || Globe;
                      const isSelected = state.selectedAudiences.includes(aud.id);
                      const isGlobal = aud.id === 'global';
                      return (
                        <button 
                          key={aud.id} 
                          onClick={() => isGlobal ? setShowCountryModal(true) : toggleSelection(state.selectedAudiences, aud.id, 'selectedAudiences')} 
                          className={`p-4 sm:p-5 rounded-[20px] border-2 flex flex-col items-center gap-2 transition-all group ${
                            isSelected ? (isGlobal ? 'bg-cyan-600 border-cyan-400' : 'bg-blue-600 border-blue-400') : 'bg-[#0f172a]/50 border-slate-800'
                          } ${isSelected ? 'shadow-lg scale-[1.05]' : 'hover:border-blue-500/40'}`}
                        >
                          <Icon size={24} className={isSelected ? 'text-white' : (isGlobal ? 'text-cyan-400' : 'text-blue-400/60')} />
                          <span className={`text-[8px] sm:text-[10px] font-black uppercase tracking-wider text-center ${isSelected ? 'text-white' : 'text-slate-400'}`}>{lang === 'ar' ? aud.labelAr : aud.labelEn}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {step === WizardStep.FEATURES && (
              <div className="space-y-4 animate-in fade-in duration-700">
                <div className="flex justify-between items-center gap-3">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-indigo-500/20 text-indigo-400 rounded-xl shadow-inner"><PlusCircle size={20} /></div>
                    <h2 className="text-lg sm:text-xl font-black neon-blue">{t.featuresTitle}</h2>
                  </div>
                  <button onClick={() => setShowNoteInput(showNoteInput === 'features' ? null : 'features')} className="flex items-center justify-center gap-2 text-[9px] font-black uppercase text-blue-400 bg-blue-500/10 px-3 py-2 rounded-lg hover:bg-blue-500/20 transition-all border border-blue-500/20 whitespace-nowrap"><MessageSquarePlus size={12} /> {isRtl ? 'بند مخصص' : 'Clause'}</button>
                </div>
                {renderCustomNoteInput('features')}
                <div className="h-[450px] overflow-y-auto pr-2 custom-scrollbar pt-2">
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
                    {APP_FEATURES.map(feat => {
                      const Icon = iconMap[feat.icon] || ShieldCheck;
                      const isSelected = state.selectedFeatures.includes(feat.id);
                      return (
                        <button key={feat.id} onClick={() => toggleSelection(state.selectedFeatures, feat.id, 'selectedFeatures')} className={`p-4 sm:p-5 rounded-[20px] border-2 flex flex-col items-center gap-2 transition-all group ${isSelected ? 'bg-indigo-600 border-indigo-400 shadow-lg scale-[1.02]' : 'bg-[#0f172a]/50 border-slate-800 text-slate-500 hover:border-indigo-500/40'}`}>
                          <Icon size={20} className={isSelected ? 'text-white' : 'text-indigo-400/60'} />
                          <span className={`text-[8px] sm:text-[10px] font-black uppercase tracking-wider text-center leading-tight ${isSelected ? 'text-white' : ''}`}>{lang === 'ar' ? feat.labelAr : feat.labelEn}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {step === WizardStep.DATA && (
              <div className="space-y-4 animate-in fade-in duration-700">
                <div className="flex justify-between items-center gap-3">
                  <h2 className="text-lg sm:text-xl font-black neon-red flex items-center gap-2">
                    <Database className="text-red-500" size={20} /> {t.dataTypes}
                  </h2>
                  <button onClick={() => setShowNoteInput(showNoteInput === 'data' ? null : 'data')} className="flex items-center justify-center gap-2 text-[9px] font-black uppercase text-red-400 bg-red-500/10 px-3 py-2 rounded-lg hover:bg-red-500/20 transition-all border border-blue-500/20 whitespace-nowrap"><MessageSquarePlus size={12} /> {isRtl ? 'بند مخصص' : 'Clause'}</button>
                </div>
                {renderCustomNoteInput('data')}
                <div className="h-[400px] overflow-y-auto pr-2 custom-scrollbar pt-2">
                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    {DATA_CATEGORIES.map(cat => (
                      <button key={cat.id} onClick={() => toggleSelection(state.selectedData, cat.id, 'selectedData')} className={`p-4 sm:p-5 rounded-[20px] border-2 flex items-center justify-between transition-all group ${state.selectedData.includes(cat.id) ? 'border-red-500/50 bg-red-500/10 shadow-lg scale-[1.02]' : 'border-slate-800 bg-[#0f172a]/40 hover:border-red-500/40'}`}>
                        <div className="flex flex-col gap-1 items-start">
                          <span className={`font-black text-[10px] sm:text-xs leading-tight ${state.selectedData.includes(cat.id) ? 'neon-red' : 'text-slate-300'}`}>{lang === 'ar' ? cat.labelAr : cat.labelEn}</span>
                          <span className="text-[6px] font-black uppercase tracking-widest text-slate-500">{cat.id.split('_')[0]}</span>
                        </div>
                        <div className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center border-2 transition-all shrink-0 ${state.selectedData.includes(cat.id) ? 'bg-red-500 border-red-400 shadow-[0_0_10px_#ef4444]' : 'border-slate-700'}`}>{state.selectedData.includes(cat.id) && <CheckCircle2 size={12} className="text-white" />}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === WizardStep.THIRD_PARTY && (
              <div className="space-y-4 animate-in fade-in duration-700">
                <div className="flex justify-between items-center gap-3">
                  <h2 className="text-lg sm:text-xl font-black neon-blue flex items-center gap-2">
                    <Share2 className="text-cyan-400" size={20} /> {t.thirdParties}
                  </h2>
                  <button onClick={() => setShowNoteInput(showNoteInput === 'third_party' ? null : 'third_party')} className="flex items-center justify-center gap-2 text-[9px] font-black uppercase text-cyan-400 bg-cyan-500/10 px-3 py-2 rounded-lg hover:bg-cyan-500/20 transition-all border border-cyan-500/20 whitespace-nowrap"><MessageSquarePlus size={12} /> {isRtl ? 'بند مخصص' : 'Clause'}</button>
                </div>
                {renderCustomNoteInput('third_party')}
                
                <div className="h-[400px] overflow-y-auto pr-2 custom-scrollbar space-y-8 pt-2">
                  {(Object.entries(thirdPartiesByCategory) as [string, typeof THIRD_PARTIES][]).map(([category, items]) => (
                    <div key={category} className="space-y-3">
                      <h3 className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em] border-b border-white/5 pb-1">{category}</h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {items.map(tp => (
                          <button key={tp.id} onClick={() => toggleSelection(state.selectedThirdParties, tp.id, 'selectedThirdParties')} className={`p-4 rounded-[20px] border-2 flex items-center justify-between transition-all group ${state.selectedThirdParties.includes(tp.id) ? 'border-cyan-500/50 bg-cyan-500/10 shadow-lg scale-[1.02]' : 'border-slate-800 bg-[#0f172a]/40 hover:border-cyan-500/40'}`}>
                            <span className={`font-black text-[10px] sm:text-xs text-center flex-1 ${state.selectedThirdParties.includes(tp.id) ? 'text-cyan-400 text-shadow-[0_0_10px_#06b6d4]' : 'text-slate-400'}`}>{tp.name}</span>
                            <div className={`w-4 h-4 rounded-md border-2 transition-all shrink-0 ml-2 ${state.selectedThirdParties.includes(tp.id) ? 'bg-cyan-500 border-cyan-400' : 'border-slate-700'}`}>{state.selectedThirdParties.includes(tp.id) && <CheckCircle2 size={10} className="text-white" />}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === WizardStep.LAWS && (
              <div className="space-y-4 animate-in fade-in duration-700">
                <div className="flex justify-between items-center gap-3">
                  <h2 className="text-lg sm:text-xl font-black neon-blue flex items-center gap-2">
                    <Scale size={20} /> {t.selectLaws}
                  </h2>
                  <button onClick={() => setShowNoteInput(showNoteInput === 'laws' ? null : 'laws')} className="flex items-center justify-center gap-2 text-[9px] font-black uppercase text-blue-400 bg-blue-500/10 px-3 py-2 rounded-lg hover:bg-blue-500/20 transition-all border border-blue-500/20 whitespace-nowrap"><MessageSquarePlus size={12} /> {isRtl ? 'بند مخصص' : 'Clause'}</button>
                </div>
                {renderCustomNoteInput('laws')}
                <div className="h-[350px] sm:h-[450px] overflow-y-auto pr-2 custom-scrollbar space-y-6 pt-2">
                  {(Object.entries(lawsByCategory) as [string, Law[]][]).map(([category, laws]) => (
                    <div key={category}>
                      <h3 className="text-[9px] font-black uppercase text-slate-600 tracking-[0.2em] mb-3 border-b border-white/5 pb-1">{category}</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {laws.map(law => (
                          <div key={law.id} className="relative group">
                            <button onClick={() => toggleSelection(state.selectedLaws, law.id, 'selectedLaws')} className={`w-full p-4 rounded-[20px] border-2 text-left transition-all relative h-full flex flex-col justify-between ${state.selectedLaws.includes(law.id) ? `border-blue-500/50 bg-blue-500/10 shadow-lg` : 'border-slate-800 bg-[#0f172a]/30 hover:border-slate-600'}`}>
                              <div className="space-y-1.5 mb-3">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className={`text-xs sm:text-sm font-black ${state.selectedLaws.includes(law.id) ? 'neon-blue' : 'text-slate-400'}`}>
                                    {lang === 'ar' ? law.nameAr : law.nameEn}
                                  </span>
                                  <span className="text-[6px] font-black uppercase px-1.5 py-0.5 bg-slate-800 text-slate-500 rounded border border-white/5">{law.region}</span>
                                </div>
                                <p className="text-[8px] text-slate-500 font-bold leading-tight line-clamp-2">
                                  {lang === 'ar' ? law.descriptionAr : law.descriptionEn}
                                </p>
                              </div>
                              <div className="flex justify-between items-center mt-auto pt-2 border-t border-white/5">
                                 <div className="flex items-center gap-2">
                                   <div className={`w-5 h-5 rounded-full flex items-center justify-center border-2 transition-all ${state.selectedLaws.includes(law.id) ? 'bg-blue-600 border-blue-400 shadow-[0_0_10px_#3b82f6]' : 'border-slate-700'}`}>{state.selectedLaws.includes(law.id) && <CheckCircle2 size={10} className="text-white" />}</div>
                                   <button onClick={(e) => { e.stopPropagation(); setActiveLawInfo(law); }} className="p-1 bg-blue-500/10 text-blue-400 rounded-lg hover:bg-blue-500/40 transition-colors border border-blue-500/20"><Eye size={12} /></button>
                                 </div>
                              </div>
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === WizardStep.SOCIAL && (
              <div className="space-y-4 animate-in fade-in duration-700">
                <div className="flex justify-between items-center gap-3">
                  <h2 className="text-lg sm:text-xl font-black neon-blue flex items-center gap-2">
                    <Share className="text-cyan-400" size={20} /> {t.socialTitle}
                  </h2>
                  <button onClick={() => setShowNoteInput(showNoteInput === 'social' ? null : 'social')} className="flex items-center justify-center gap-2 text-[9px] font-black uppercase text-blue-400 bg-blue-500/10 px-3 py-2 rounded-lg hover:bg-blue-500/20 transition-all border border-blue-500/20 whitespace-nowrap"><MessageSquarePlus size={12} /> {isRtl ? 'بند مخصص' : 'Clause'}</button>
                </div>
                {renderCustomNoteInput('social')}
                
                <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-3xl mx-auto pt-2">
                  {SOCIAL_PLATFORMS.map(platform => {
                    const Icon = iconMap[platform.icon];
                    const isAdded = state.socialLinks.some(l => l.platform === platform.id);
                    return (
                      <button key={platform.id} onClick={() => addSocialLink(platform.id)} className={`p-4 sm:p-5 rounded-[24px] border-2 transition-all flex flex-col items-center gap-2 ${isAdded ? 'bg-cyan-500/20 border-cyan-400 shadow-lg' : 'bg-[#0f172a]/40 border-slate-800 text-slate-500 hover:border-cyan-500/40'}`}>
                        <Icon size={20} className={isAdded ? 'text-cyan-400' : ''} />
                        <span className="text-[7px] sm:text-[9px] font-black uppercase tracking-tight text-center">{platform.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-3 pt-4 border-t border-white/5">
                  {state.socialLinks.map(link => {
                    const platform = SOCIAL_PLATFORMS.find(p => p.id === link.platform);
                    const Icon = iconMap[platform?.icon || 'Globe'];
                    return (
                      <div key={link.platform} className="flex flex-col sm:flex-row items-center gap-3 p-4 bg-[#0f172a]/60 rounded-[20px] border border-white/5 animate-in slide-in-from-right-2">
                        <div className="flex items-center gap-3 w-full sm:w-1/3">
                          <div className="p-2 bg-cyan-500/20 text-cyan-400 rounded-lg shadow-inner"><Icon size={16} /></div>
                          <span className="font-black text-[10px] sm:text-xs uppercase neon-blue tracking-widest">{platform?.label}</span>
                        </div>
                        <div className="relative flex-1 w-full">
                          <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600" size={14} />
                          <input type="text" placeholder="https://..." className="w-full bg-[#020617]/50 border border-slate-800 focus:border-cyan-500/50 rounded-lg py-3 ltr outline-none transition-all pl-10 pr-4 text-[10px] font-bold shadow-inner" value={link.url} onChange={(e) => updateSocialUrl(link.platform, e.target.value)} />
                        </div>
                        <button onClick={() => removeSocialLink(link.platform)} className="p-2.5 text-red-500 hover:bg-red-500/10 rounded-lg transition-all"><Trash2 size={16} /></button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {step === WizardStep.DISCLAIMER && (
              <div className="space-y-4 animate-in fade-in duration-700">
                <div className="flex justify-between items-center gap-3">
                  <h2 className="text-lg sm:text-xl font-black neon-yellow flex items-center gap-2">
                    <AlertTriangle className="text-yellow-400" size={20} /> {t.disclaimerTitle}
                  </h2>
                  <button onClick={() => setShowNoteInput(showNoteInput === 'disclaimer' ? null : 'disclaimer')} className="flex items-center justify-center gap-2 text-[9px] font-black uppercase text-yellow-400 bg-yellow-500/10 px-3 py-2 rounded-lg hover:bg-yellow-500/20 transition-all border border-yellow-500/20 whitespace-nowrap"><MessageSquarePlus size={12} /> {isRtl ? 'بند مخصص' : 'Clause'}</button>
                </div>
                {renderCustomNoteInput('disclaimer')}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
                  {DISCLAIMER_TYPES.map(disc => {
                    const Icon = iconMap[disc.icon] || ShieldCheck;
                    const isSelected = state.selectedDisclaimers.includes(disc.id);
                    return (
                      <button key={disc.id} onClick={() => toggleSelection(state.selectedDisclaimers, disc.id, 'selectedDisclaimers')} className={`p-5 rounded-[20px] border-2 text-left transition-all relative group flex flex-col gap-3 ${isSelected ? `border-yellow-500/50 bg-yellow-500/10 shadow-lg` : 'border-slate-800 bg-[#0f172a]/30 hover:border-slate-600'}`}>
                        <div className="flex justify-between items-start">
                          <div className={`p-2.5 rounded-lg ${isSelected ? 'bg-yellow-500 text-white' : 'bg-yellow-500/10 text-yellow-400'}`}><Icon size={16} /></div>
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center border-2 transition-all ${isSelected ? 'bg-yellow-500 border-yellow-400 shadow-[0_0_10px_#eab308]' : 'border-slate-700'}`}>{isSelected && <CheckCircle2 size={10} className="text-white" />}</div>
                        </div>
                        <div>
                          <h4 className={`text-xs sm:text-sm font-black ${isSelected ? 'neon-yellow' : 'text-slate-300'}`}>{lang === 'ar' ? disc.labelAr : disc.labelEn}</h4>
                          <p className="text-[7px] text-slate-500 font-bold mt-1.5 leading-tight">{lang === 'ar' ? disc.descAr : disc.descEn}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === WizardStep.EXPORT && (
              <div className="space-y-6 animate-in fade-in duration-1000 w-full overflow-hidden">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <h2 className="text-lg sm:text-xl font-black neon-green flex items-center gap-3"><Download className="text-green-500" /> {t.results}</h2>
                  <button 
                    onClick={startAiAudit}
                    className="flex items-center gap-3 px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-cyan-600 rounded-xl border border-white/10 font-black uppercase text-[10px] tracking-widest shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:scale-105 transition-all group"
                  >
                    <Zap size={14} className="group-hover:animate-pulse" />
                    {isRtl ? 'تقييم وتحسين بالذكاء الاصطناعي' : 'AI Audit & Optimization'}
                    <Award size={14} className="text-yellow-400" />
                  </button>
                </div>
                {loading || auditing ? (
                  <div className="flex flex-col items-center justify-center py-12 gap-6">
                    <div className="relative">
                      <div className="absolute inset-0 bg-blue-500/20 blur-[60px] rounded-full animate-pulse" />
                      <Loader2 className="w-12 h-12 sm:w-20 sm:h-20 text-blue-400 animate-spin" />
                      <ShieldCheck className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-cyan-400 w-6 h-6 sm:w-10 sm:h-10" />
                    </div>
                    <p className="text-sm sm:text-lg font-black neon-blue animate-pulse tracking-[0.2em] uppercase text-center">
                      {auditing ? (isRtl ? 'جاري فحص الثغرات القانونية...' : 'Scanning Legal Gaps...') : (lang === 'ar' ? 'جاري نسج كود السياسة المتوهج...' : 'Weaving neon legal modules...')}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6 w-full">
                    <div className="flex flex-col gap-4 w-full">
                        <div className="flex flex-col lg:flex-row justify-between items-center gap-4 w-full">
                           <div className="flex gap-2 p-1 bg-slate-900/50 rounded-xl border border-white/5 w-full sm:w-auto overflow-x-auto shadow-inner">
                            <button onClick={() => setExportTab('text')} className={`whitespace-nowrap flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-black text-[9px] uppercase tracking-[0.1em] transition-all ${exportTab === 'text' ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-slate-300'}`}><Eye size={12} /> {lang === 'ar' ? 'معاينة النص' : 'Text View'}</button>
                            <button onClick={() => setExportTab('html')} className={`whitespace-nowrap flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-black text-[9px] uppercase tracking-[0.1em] transition-all ${exportTab === 'html' ? 'bg-green-600 text-white' : 'text-slate-500 hover:text-slate-300'}`}><Code2 size={12} /> {lang === 'ar' ? 'معاينة HTML' : 'HTML Code'}</button>
                          </div>
                          <div className="flex flex-wrap justify-center gap-2 w-full sm:w-auto">
                             <button onClick={() => setShowCopyModal(true)} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-blue-600/20 hover:bg-blue-600 text-blue-400 hover:text-white px-4 py-2 rounded-lg border border-blue-500/30 transition-all text-[9px] font-black uppercase">{copyFeedback === 'text' ? <CheckCircle2 size={12} /> : <FileText size={12} />} {t.copyText}</button>
                             <button onClick={copyHtmlAction} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-yellow-600/20 hover:bg-yellow-500 text-yellow-400 hover:text-white px-4 py-2 rounded-lg border border-blue-500/30 transition-all text-[9px] font-black uppercase">{copyFeedback === 'html' ? <CheckCircle2 size={12} /> : <Code2 size={12} />} {t.copyHtml}</button>
                             <button onClick={downloadPDF} className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white px-4 py-2 rounded-lg border border-red-500/30 transition-all text-[9px] font-black uppercase">{copyFeedback === 'pdf' ? <CheckCircle2 size={12} /> : <FileDown size={12} />} {lang === 'ar' ? 'تحميل PDF' : 'PDF Export'}</button>
                          </div>
                        </div>
                        <div id="policy-preview-container" className="relative rounded-[24px] border border-white/5 shadow-[inset_0_0_50px_rgba(0,0,0,0.4)] h-[500px] overflow-y-auto overflow-x-hidden custom-scrollbar transition-all w-full box-border bg-[#0f172a]">
                          <div className="sticky top-4 left-4 z-20 pointer-events-none">
                            <div className="pointer-events-auto inline-flex p-0.5 bg-black/60 backdrop-blur-2xl border border-white/10 rounded-lg ml-4">
                              <button onClick={() => handleLanguageToggle('en')} disabled={switchingLang} className={`px-3 py-1.5 rounded-md text-[9px] font-black uppercase transition-all ${viewingLang === 'en' ? 'bg-blue-600 text-white' : 'text-slate-500'}`}>EN</button>
                              <button onClick={() => handleLanguageToggle('ar')} disabled={switchingLang} className={`px-3 py-1.5 rounded-md text-[9px] font-black uppercase transition-all ${viewingLang === 'ar' ? 'bg-blue-600 text-white' : 'text-slate-500'}`}>AR</button>
                            </div>
                          </div>
                          {switchingLang ? (
                             <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#020617]/60 backdrop-blur-md gap-3 animate-in fade-in"><Loader2 size={30} className="text-blue-500 animate-spin" /><span className="text-[8px] font-black uppercase tracking-[0.2em] neon-blue animate-pulse">Architecting Translation...</span></div>
                          ) : null}
                          <div className={exportTab === 'text' ? 'p-6 sm:p-12' : ''}>
                            {exportTab === 'text' ? (
                              <div className="space-y-6 w-full overflow-hidden animate-in fade-in">
                                {state.appInfo.logoUrl && (<div className="flex justify-center mb-6"><img src={state.appInfo.logoUrl} alt="Logo" className="max-w-full h-auto max-h-16 object-contain filter drop-shadow-[0_0_20px_rgba(0,210,255,0.4)]" /></div>)}
                                <div className="text-center border-b border-white/10 pb-6 mb-6"><h1 className="text-xl sm:text-2xl font-black neon-blue tracking-tight uppercase leading-tight">{state.appInfo.name}</h1><p className="text-[8px] sm:text-[10px] font-black neon-green mt-3 uppercase tracking-[0.2em] opacity-80">{viewingLang === 'ar' ? 'آخر تحديث' : 'Last Updated'}: {getCurrentDateFormatted(viewingLang)}</p></div>
                                <pre className="whitespace-pre-wrap font-mono text-[10px] sm:text-xs leading-relaxed text-slate-300 word-wrap break-word max-w-full">{currentContent}</pre>
                              </div>
                            ) : (
                              <div id="policy-preview-content" className="p-0 sm:p-2 w-full box-border"><div className="w-full overflow-hidden" dangerouslySetInnerHTML={{ __html: generateHtmlPreview(currentContent, viewingLang) }} /></div>
                            )}
                          </div>
                        </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Floating Bottom Navigation & Ad Space */}
      <div className="fixed bottom-0 left-0 w-full z-[100] flex flex-col bg-[#0f172a]/95 backdrop-blur-2xl border-t border-white/10 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
        <div className="max-w-5xl mx-auto w-full px-4 sm:px-10 py-3 flex justify-between items-center gap-3">
          <button onClick={handleBack} disabled={step === WizardStep.INFO || loading} className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-black text-[9px] uppercase tracking-[0.1em] transition-all shadow-inner ${step === WizardStep.INFO ? 'opacity-0 pointer-events-none' : 'text-slate-500 hover:text-white hover:bg-white/10 border border-white/5'}`}>{isRtl ? <ChevronRight size={14} /> : <ChevronLeft size={14} />} {t.back}</button>
          <button onClick={handleNext} disabled={loading} className={`flex items-center justify-center gap-3 px-6 sm:px-12 py-2.5 sm:py-3.5 bg-gradient-to-br from-blue-600 via-indigo-600 to-blue-700 text-white rounded-xl font-black text-[9px] uppercase tracking-[0.1em] transition-all shadow-xl active:scale-95 flex-1 sm:flex-none border border-white/10`}>{step === WizardStep.DISCLAIMER ? t.generate : t.next} {step !== WizardStep.DISCLAIMER && (isRtl ? <ChevronLeft size={14} /> : <ChevronRight size={14} />)}</button>
        </div>
        <div className="w-full h-[50px] sm:h-[60px] bg-black/40 border-t border-white/5 flex items-center justify-center overflow-hidden">
          <div className="text-[8px] font-black uppercase text-slate-700 tracking-[0.5em] animate-pulse">
            {isRtl ? 'مساحة إعلانية' : 'ADVERTISING SPACE'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
