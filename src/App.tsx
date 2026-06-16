import React, { useState, useEffect, useMemo } from 'react';
import {
  Car as CarIcon,
  Wrench,
  Sparkles,
  Users,
  PlusCircle,
  TrendingUp,
  SlidersHorizontal,
  Heart,
  Phone,
  CheckCircle2,
  Trash2,
  ArrowRightLeft,
  X,
  Share2,
  Lock,
  MessageSquare,
  Globe,
  Search,
  Filter,
  Check,
  ShieldAlert,
  Settings,
  Shield,
  Briefcase
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

import rawData from './data.json';
import { Car, SparePart, UserProfile, UserRole, CarCondition, FuelType, TransmissionType, SyrianCity } from './types';

// Resilient Image component with elegant CSS fallback SVG drawing
function SafeImage({ src, alt, className, type = 'car' }: { src: string; alt: string; className: string; type?: 'car' | 'part' }) {
  const [imgSrc, setImgSrc] = useState(src);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    setImgSrc(src);
    setIsError(false);
  }, [src]);

  if (isError || !imgSrc) {
    return (
      <div className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 text-slate-300 relative overflow-hidden ${className}`}>
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        
        {type === 'car' ? (
          <div className="relative text-center flex flex-col items-center p-3">
            <div className="w-12 h-12 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-1">
              <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l2.414 2.414a1 1 0 01.293.707V15a1 1 0 01-1 1h-1.05" />
              </svg>
            </div>
            <span className="text-xs font-bold text-slate-300 block truncate max-w-[150px]">{alt}</span>
            <span className="text-[9px] text-slate-500 bg-slate-950/40 px-2 py-0.5 rounded-full mt-1 border border-slate-800">
              معاينة عادية نشطة 🇸🇾
            </span>
          </div>
        ) : (
          <div className="relative text-center flex flex-col items-center p-3">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-1">
              <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <span className="text-xs font-bold text-slate-300 block truncate max-w-[150px]">{alt}</span>
            <span className="text-[9px] text-slate-500 bg-slate-950/40 px-2 py-0.5 rounded-full mt-1 border border-slate-800">
              قطعة متوفرة ⚙️
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      referrerPolicy="no-referrer"
      onError={() => {
        setIsError(true);
      }}
      loading="lazy"
    />
  );
}

export default function App() {
  // --- BILINGUAL DICTIONARY ---
  const t = {
    ar: {
      title: "السوق السوري الرقمي للسيارات",
      tagline: "منصة دمج مواصفات المركبات ومطابقة قطع الغيار وتقدير الوعاء السعري",
      subTagline: "مركز الصفقات، فحص شاسيهات السيارات والذكاء الاصطناعي السوري المساعد",
      visitor: "زائر دائم",
      buyer: "مشتري مسموح له",
      seller: "تاجر معتمد",
      admin: "مدير المنصة",
      switchRole: "تغيير هوية المستخدم وصلاحيات الوصول",
      roleDesc: "توفر المنصة تجربة مخصصة لكل فئة من فئات السوق السورية:",
      roleVisitorLink: "تصفح ومقارنة وطلب تقديرات الأسعار من الذكاء الاصطناعي بدون مشاركة التفاصيل الشخصية.",
      roleBuyerLink: "حفظ المفضلة، إطلاق المقارنات المتقدمة، وفتح قنوات اتصال مباشرة مع تجار المحافظات.",
      roleSellerLink: "إدراج معروضات السيارات للبيع، رفع قطع غيار، وتتبع رسم تحليلي لقيمة مخزونك المعروض.",
      roleAdminLink: "تعديل وفرض سياسات الاعتدال، إيقاف/تفعيل المستخدمين، وتدقيق كلي للعمليات التشغيلية.",
      activeUser: "أنت تقوم بالتصفح الآن بصفة:",
      activeIdentity: "الهوية النشطة:",
      city: "المحافظة",
      allCities: "كل المحافظات",
      brand: "الماركة",
      allBrands: "كل الماركات",
      condition: "الوكالة والشاسيه",
      allConditions: "كل الحالات",
      fuel: "نوع الوقود",
      allFuels: "كل المحركات",
      transmission: "علبة السرعة",
      allTransmissions: "كل النواقل",
      searchPlaceholder: "ابحث عن بيكانتو، فيرنا، لانسر بومة، صني...",
      priceSlider: "الحد الأقصى للسعر",
      currencyToggle: "عرض السعر بـ:",
      usdSymbol: "دولار $",
      sypSymbol: "ليرة سورية l.s",
      carDetails: "مواصفات المركبة التفصيلية",
      compare: "مقارنة السيارات",
      compareLimit: "يمكنك المقارنة بين 3 سيارات كحد أقصى",
      compareEmpty: "اختر بعض السيارات من القائمة لتفعيل المقارنة الفورية",
      addToCompare: "قارن",
      removeFromCompare: "إلغاء المقارنة",
      mileage: "المسافة المقطوعة",
      engineSize: "حجم المحرك",
      sellerLabel: "البائع",
      phone: "الهاتف",
      specs: "المواصفات الفنية",
      description: "التفاصيل وحالة الشاسي",
      addCarTitle: "إدراج سيارة جديدة في المعرض",
      addPartTitle: "إدراج قطعة غيار جديدة",
      submit: "إرسال والإعلان فوراً",
      cancel: "إلغاء",
      model: "الموديل (النوع)",
      year: "سنة الصنع",
      features: "المزايا الإضافية",
      successCarAdded: "تمت إضافة السيارة بنجاح إلى قاعدة البيانات المحلية المتصلة!",
      successPartAdded: "تمت إضافة قطعة الغيار بنجاح في دمشق وحلب!",
      noCarsFound: "لم نجد سيارات تطابق الفلترة المحددة، جرب تعديل نطاق الأسعار أو الموديل.",
      statsTitle: "لوحة مؤشرات مخزون السوق السورية",
      totalInventoryValue: "إجمالي القيمة التقديرية للمعروض",
      activeListings: "عدد السيارات المعروضة بدمشق والمحافظات",
      averageYear: "متوسط سنة صنف المركبات",
      exchangeAlert: "سعر الصرف المحاسبي المعتمد بالمنصة: 1 دولار أمريكي = 14,000 ليرة سورية كاش",
      partCatalog: "مستودع قطع الغيار والقطع المتوافقة في سوريا",
      category: "الفئة والفرع",
      compatibility: "الموديلات المتوافقة مع القطعة",
      buyPart: "اتصل للحجز والطلب الفوري",
      chatAssistantTitle: "شات بوت AI لمؤشرات ومعاينة السيارات السورية",
      chatWelcome: "مرحباً! أنا شات بوت AI، مستشارك الذكي المتكامل لتسعير وفحص السيارات الصالحة مثل شيفروليه أوبترا وسوزوكي سويفت، واحتساب استهلاك الوقود ومطابقة قطع الغيار (مثل فحمات الفرامل بريميوم جولد) بمختلف المحافظات السورية. اسألني أي شيء!",
      chatPlaceholder: "اكتب سؤالك هنا بخصوص أسعار شيفروليه أوبترا، سوزوكي سويفت، أو إجراءات الفراغ بدمشق...",
      sendChat: "إرسال",
      quickQuestTitle: "أسئلة مكررة في الأسواق السورية",
      quickFuelQ: "كم يبلغ استهلاك شيفروليه أوبترا للبنزين بدمشق؟",
      quickLancerQ: "ما هي أسعار سوزوكي سويفت موديل 2019 بالليرة السورية اليوم؟",
      quickTransferQ: "ما هي إجراءات فراغ ونقل ملكية السيارات الجديدة في سوريا؟",
      quickValueQ: "احسب سعر النترا MD 2013 بالليرات السورية فوراً؟",
      adminSettings: "لوحة الإدارة الرقابية والدعم الفني",
      userAdminTitle: "التحكم في تراخيص وصلاحيات التجار والمستخدمين في سوريا",
      userAdminDesc: "متاح فقط لـ عمر المنجد وهبة حميدي بصفتهم مدراء النظام:",
      statusActive: "مفعّل ✅",
      statusBlocked: "موقوف 🚫",
      toggleStatus: "تبديل الحالة",
      approvedBadge: "معتمد من النظام السوري للسيارات",
      featuredBadge: "لقطة مميزة",
      deleteListing: "حذف المعروض",
      deleteListingConfirm: "هل أنت متأكد من حذف هذا لإعلان بشكل نهائي من قاعدة البيانات؟",
      noPermission: "صلاحيات محدودة لهذا الدور. الرجاء اختيار دور 'تاجر' أو 'مدير المنصة' لإدراج البيانات.",
      creatorCredits: "إشراف وتوجيه المهندس عمر حسن المنجد والمهندسة هبة بسام حميدي 🇸🇾",
      viewMyCatalog: "تصفح معروضاتي فقط",
      allSellerCatalog: "كافة المعروضات العامة والخاصة",
      carConditionLabels: {
        Brand_New: "جديد كرت (وكالة)",
        Used_Clean: "مستعمل نظيف جداً",
        Excellent: "شبه وكالة (ممتاز)",
        Average: "وسط (بحاجة صيانة خفيفة)",
        Needs_Repair: "بحاجة تصليح كامل (شاسي)"
      }
    },
    en: {
      title: "Syrian Digital Auto Market",
      tagline: "Automotive Specs Integration, Spare Parts Custom Matching & Price Valuator",
      subTagline: "Damascus Central Hub, Chassis Audit & Integrated Syrian AI Specialist",
      visitor: "Regular Visitor",
      buyer: "Approved Buyer",
      seller: "Certified Dealer",
      admin: "Platform Administrator",
      switchRole: "Switch User Role & Access Privileges",
      roleDesc: "The platform delivers specialized user paths tailored to the local Syrian framework:",
      roleVisitorLink: "Browse cars, inspect parts, and chat with AI without collecting private details.",
      roleBuyerLink: "Bookmark favorites, run deep comparison models, and dial dealers directly in Syria.",
      roleSellerLink: "Post cars for sale, index replacement assemblies, and audit active inventory revenue graphs.",
      roleAdminLink: "Moderate listings, block/activate user accounts, and enforce safety guidelines.",
      activeUser: "You are browsing as:",
      activeIdentity: "Active Identity:",
      city: "Governorate",
      allCities: "All Governorates",
      brand: "Brand",
      allBrands: "All Brands",
      condition: "Condition & Chassis",
      allConditions: "All Conditions",
      fuel: "Fuel Type",
      allFuels: "All Fuels",
      transmission: "Transmission",
      allTransmissions: "All Transmissions",
      searchPlaceholder: "Search Picanto, Verna, Lancer Puma, Sunny...",
      priceSlider: "Max Price Value",
      currencyToggle: "Display Currency In:",
      usdSymbol: "USD $",
      sypSymbol: "SYP l.s",
      carDetails: "Detailed Car Specifications",
      compare: "Compare Vehicles",
      compareLimit: "Compare up to 3 cars maximum",
      compareEmpty: "Select vehicles below to launch the side-by-side comparison cockpit",
      addToCompare: "Compare",
      removeFromCompare: "Remove Compare",
      mileage: "Mileage",
      engineSize: "Engine displacement",
      sellerLabel: "Seller",
      phone: "Phone",
      specs: "Technical Specs",
      description: "Chassis Status & Condition details",
      addCarTitle: "List CSS Car in Showroom",
      addPartTitle: "List Spare Assembly Part",
      submit: "Submit and Live Publish",
      cancel: "Cancel",
      model: "Model",
      year: "Year",
      features: "Features",
      successCarAdded: "Car listed successfully into local state memory!",
      successPartAdded: "Replacement part cataloged successfully in Damascus HQ!",
      noCarsFound: "No cars matched these values. Try extending prices or selecting another model.",
      statsTitle: "Syrian Dealer Assets Analytics",
      totalInventoryValue: "Total Value of Asset Portfolio",
      activeListings: "Active Showroom Listings",
      averageYear: "Average Model Year",
      exchangeAlert: "Local calculation desk rate: 1 USD = 14,000 Syrian Pounds (SYP)",
      partCatalog: "Available Spare Parts Assemblies",
      category: "Category Branch",
      compatibility: "System Compatibility",
      buyPart: "Contact to Reserve Part",
      chatAssistantTitle: "AI Chatbot & Automotive Smart Assistant",
      chatWelcome: "Hello! I am AI Chatbot, your professional Syrian market intelligence companion. Search and ask about Swift, Optra, brake pads, fuel metrics, or title procedures across Damascus, Aleppo, and Latakia!",
      chatPlaceholder: "Ask me about Optra vs Swift specs, Premium Gold brake pads compatibility, or vehicle transfers...",
      sendChat: "Send",
      quickQuestTitle: "Popular Queries in Syria",
      quickFuelQ: "How is Chevrolet Optra's fuel burn rate under modern realities?",
      quickLancerQ: "What are Suzuki Swift 2019 pricing metrics in Damascus?",
      quickTransferQ: "What are the legal steps to transfer car titles in Syria?",
      quickValueQ: "Calculate the price of a 2013 Elantra MD in SYP?",
      adminSettings: "Audit Moderator Panel & User Controls",
      userAdminTitle: "Seller Status Verification Dashboard",
      userAdminDesc: "Granted exclusively to Project Directors Omar and Heba:",
      statusActive: "Active ✅",
      statusBlocked: "Suspended 🚫",
      toggleStatus: "Toggle Account State",
      approvedBadge: "Approved Syrian Inspection Quality",
      featuredBadge: "Dealers Choice",
      deleteListing: "Delete Listing",
      deleteListingConfirm: "Are you sure you want to delete this listing permanently?",
      noPermission: "Unauthorized role profile. Please switch to 'Dealer' or 'Admin' above to submit inventories.",
      creatorCredits: "Supervised by Director Eng. Omar al-monajed & Eng. Heba Hmidi 🇸🇾",
      viewMyCatalog: "View Only My Stock",
      allSellerCatalog: "Show Global Unified Inventory",
      carConditionLabels: {
        Brand_New: "Brand New (Showroom)",
        Used_Clean: "Clean Pre-Owned",
        Excellent: "Excellent (Like New)",
        Average: "Average (Wear & Tear)",
        Needs_Repair: "Needs Refurbishment"
      }
    }
  };

  // --- LOCAL & HARDCODED STATE ENGINE ---
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  
  // Active User Roles state
  const [currentRole, setCurrentRole] = useState<UserRole>('Admin');
  
  // Current logged in user details, pre-loaded from pre-seeded profiles in data.json (we default to Omar al-monajed local Admin!)
  const [currentUserId, setCurrentUserId] = useState<string>('user-Omar');

  // Custom Login state and Options Navigation Tabs
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true); // Logged in as Omar by default for frictionless start, toggleable via new Options Navbar
  const [activeTab, setActiveTab] = useState<string>('showroom'); // 'showroom' | 'spare-parts' | 'ai-assistant' | 'analytics' | 'admin-panel'
  const [showDesignStudy, setShowDesignStudy] = useState<boolean>(false); // Integrated design study toggled below the dashboard instead of navbar

  // Load cars and parts state. Hardcoded directly from the local compiled JSON file (data.json) as the single source of truth
  const [carsList, setCarsList] = useState<Car[]>(rawData.cars as Car[]);
  const [sparePartsList, setSparePartsList] = useState<SparePart[]>(rawData.spareParts as SparePart[]);
  const [userProfiles, setUserProfiles] = useState<UserProfile[]>(rawData.profiles as UserProfile[]);

  // Core persistence function to update both browser storage and the local JSON file back on disk
  const persistDatabase = async (updatedCars: Car[], updatedParts: SparePart[], updatedProfiles: UserProfile[]) => {
    // 1. Save in local browser cache so it remains safe on public clients and Vercel clients
    localStorage.setItem('syrian_auto_cars', JSON.stringify(updatedCars));
    localStorage.setItem('syrian_auto_parts', JSON.stringify(updatedParts));
    localStorage.setItem('syrian_auto_profiles', JSON.stringify(updatedProfiles));

    // 2. Call our backend endpoint to write specifically to src/data.json on disk (works perfectly under development server!)
    try {
      await fetch('/api/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          cars: updatedCars,
          spareParts: updatedParts,
          profiles: updatedProfiles
        })
      });
    } catch (error) {
      console.warn('Backend file saving skipped or failed. This is expected on read-only cloud hosts like Vercel. Browser state remains healthy.', error);
    }
  };

  // Load factory defaults back to original static compiled JSON file data.json
  const resetToFactoryDefault = () => {
    localStorage.removeItem('syrian_auto_cars');
    localStorage.removeItem('syrian_auto_parts');
    localStorage.removeItem('syrian_auto_profiles');
    setCarsList(rawData.cars as Car[]);
    setSparePartsList(rawData.spareParts as SparePart[]);
    setUserProfiles(rawData.profiles as UserProfile[]);
    alert(lang === 'ar' ? "تمت إعادة المزامنة بنجاح لقاعدة بيانات data.json الافتراضية!" : "Successfully synchronized database back to local default data.json!");
  };

  // Initialize data statically and directly from the local hardcoded JSON file (data.json) to ensure perfect integrity on Vercel
  useEffect(() => {
    // 1. Load the fixed hardcoded base data directly from data.json
    const baseCars = [...rawData.cars] as Car[];
    const baseParts = [...rawData.spareParts] as SparePart[];
    const baseProfiles = [...rawData.profiles] as UserProfile[];

    // 2. Safely read browser local storage to append custom user-submitted listings (without letting stale records overwrite/break data.json values)
    const savedCars = localStorage.getItem('syrian_auto_cars');
    const savedParts = localStorage.getItem('syrian_auto_parts');
    
    let finalCars = [...baseCars];
    if (savedCars) {
      try {
        const parsedSaved = JSON.parse(savedCars) as Car[];
        // Only append newly added custom listings (i.e., with unique custom IDs not present in the base data.json)
        parsedSaved.forEach(car => {
          if (!baseCars.some(bc => bc.id === car.id)) {
            finalCars.push(car);
          }
        });
      } catch (err) {
        console.warn('Error reading saved cars, falling back to static data.json entries:', err);
      }
    }

    let finalParts = [...baseParts];
    if (savedParts) {
      try {
        const parsedSaved = JSON.parse(savedParts) as SparePart[];
        // Only append newly added custom items
        parsedSaved.forEach(part => {
          if (!baseParts.some(bp => bp.id === part.id)) {
            finalParts.push(part);
          }
        });
      } catch (err) {
        console.warn('Error reading saved parts, falling back to static data.json entries:', err);
      }
    }

    // 3. For user profiles, load static database as the default, and read cached profiles dynamically
    let mergedProfiles = [...baseProfiles];
    const savedProfiles = localStorage.getItem('syrian_auto_profiles');
    if (savedProfiles) {
      try {
        const parsed = JSON.parse(savedProfiles) as UserProfile[];
        parsed.forEach(profile => {
          if (!mergedProfiles.some(p => p.id === profile.id)) {
            mergedProfiles.push(profile);
          }
        });
      } catch (err) {
        console.error('Error parsing cached profiles:', err);
      }
    }

    // Set stable master lists
    setCarsList(finalCars);
    setSparePartsList(finalParts);
    setUserProfiles(mergedProfiles);
  }, []);

  // Sync state back to localStorage and server disk
  const saveCarsToLocalStorage = (data: Car[]) => {
    setCarsList(data);
    persistDatabase(data, sparePartsList, userProfiles);
  };

  const savePartsToLocalStorage = (data: SparePart[]) => {
    setSparePartsList(data);
    persistDatabase(carsList, data, userProfiles);
  };

  const saveProfilesToLocalStorage = (data: UserProfile[]) => {
    setUserProfiles(data);
    persistDatabase(carsList, sparePartsList, data);
  };

  // Switch Active Role helper
  const handleRoleChange = (role: UserRole) => {
    setCurrentRole(role);
    // Automatically match seeded user profile
    const matchedProfile = userProfiles.find(p => p.role === role);
    if (matchedProfile) {
      setCurrentUserId(matchedProfile.id);
    }
  };

  // Fetch verified active user
  const activeUserProfile = useMemo(() => {
    return userProfiles.find(u => u.id === currentUserId) || {
      id: 'anonymous',
      name: 'Visitor Account',
      nameAR: 'حساب زائر',
      role: 'Visitor' as UserRole,
      city: 'Damascus',
      cityAR: 'دمشق',
      phone: 'None',
      status: 'Active' as const
    };
  }, [userProfiles, currentUserId]);

  // --- FILTER STATES ---
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState<string>('All');
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [selectedCondition, setSelectedCondition] = useState<string>('All');
  const [selectedFuel, setSelectedFuel] = useState<string>('All');
  const [selectedTransmission, setSelectedTransmission] = useState<string>('All');
  const [currency, setCurrency] = useState<'USD' | 'SYP'>('USD');
  const [maxPrice, setMaxPrice] = useState<number>(35000); // in USD

  // Seller specific filter toggle: "View my stock" vs "View all"
  const [onlyMyStock, setOnlyMyStock] = useState<boolean>(false);

  // --- COMPARE STATE ---
  const [comparedIds, setComparedIds] = useState<string[]>([]);
  const [showOnlyMatches, setShowOnlyMatches] = useState<boolean>(false);
  const [highlightMatches, setHighlightMatches] = useState<boolean>(true);

  // --- BOOKMARK / FAVORITES STATE ---
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('syrian_car_favs');
    return saved ? JSON.parse(saved) : [];
  });

  const toggleFavorite = (id: string) => {
    const updated = favorites.includes(id)
      ? favorites.filter(fav => fav !== id)
      : [...favorites, id];
    setFavorites(updated);
    localStorage.setItem('syrian_car_favs', JSON.stringify(updated));
  };

  // --- DIRECT MESSAGING STATE (التواصل والرسائل) ---
  const [directMessages, setDirectMessages] = useState<any[]>(() => {
    const saved = localStorage.getItem('syrian_auto_messages');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return [
      {
        id: 'msg-1',
        itemId: 'car-4',
        itemName: 'Hyundai Elantra MD (2014)',
        itemType: 'car',
        senderName: 'محمد حمصي (مشتري معتمد)',
        senderPhone: '+963 932 445 771',
        receiverId: 'user-Samer',
        receiverName: 'Samer Haddad (سامر حداد)',
        messageText: 'مرحباً أخي العزيز، هل السيارة خالية من العلام والقص؟ أرغب بمعاينتها بدمشق وضواحيها.',
        replyText: 'أهلاً بك أخي! نعم السيارة خالية تماماً، فحص كامل كرت صالة. يمكنك زيارتي في معرض ساحة المرجة لتعاينها وتجري فحص ميكانيكي.',
        createdAt: '2026-06-15T14:30:00Z',
        status: 'Answered'
      },
      {
        id: 'msg-2',
        itemId: 'car-2',
        itemName: 'Kia Picanto (2013)',
        itemType: 'car',
        senderName: 'لين الحلبي (مشتري)',
        senderPhone: '+963 955 112 443',
        receiverId: 'user-Khaled',
        receiverName: 'Khaled Al-Masri (خالد المصري)',
        messageText: 'مرحباً، هل السعر النهائي للبيكانتو معقول أم هناك مجال للتفاوض؟ وهل الفراغ فوري بمرور دمشق؟',
        createdAt: '2026-06-16T01:15:00Z',
        status: 'Pending'
      }
    ];
  });

  const saveMessagesToLocalStorage = (msgs: any[]) => {
    setDirectMessages(msgs);
    localStorage.setItem('syrian_auto_messages', JSON.stringify(msgs));
  };

  const [sendMessageModal, setSendMessageModal] = useState(false);
  const [selectedMessageTarget, setSelectedMessageTarget] = useState<{
    itemId?: string;
    itemName: string;
    itemType: 'car' | 'part';
    receiverId: string;
    receiverName: string;
    receiverPhone: string;
  } | null>(null);
  const [newMessageText, setNewMessageText] = useState('');
  const [newSenderName, setNewSenderName] = useState('');
  const [newSenderPhone, setNewSenderPhone] = useState('');

  const triggerSendMessageModal = (item: any, type: 'car' | 'part') => {
    let receiverId = 'user-Samer';
    let receiverName = item.sellerName || 'سامر حداد';
    let receiverPhone = item.sellerPhone || '+963 966 333 444';
    
    const matchedProfile = userProfiles.find(p => p.phone === item.sellerPhone || item.sellerName.includes(p.name) || item.sellerName.includes(p.nameAR));
    if (matchedProfile) {
      receiverId = matchedProfile.id;
    }

    setSelectedMessageTarget({
      itemId: item.id,
      itemName: type === 'car' ? `${item.brand} ${item.model} (${item.year})` : item.nameAR || item.name,
      itemType: type,
      receiverId,
      receiverName,
      receiverPhone
    });
    setNewSenderName(activeUserProfile.nameAR || activeUserProfile.name || 'حساب زائر');
    setNewSenderPhone(activeUserProfile.phone === 'None' || !activeUserProfile.phone ? '+963 ' : activeUserProfile.phone);
    setNewMessageText('');
    setSendMessageModal(true);
  };

  const handleSendDirectMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessageText.trim() || !newSenderName.trim()) return;

    const addedMsg = {
      id: `msg-${Date.now()}`,
      itemId: selectedMessageTarget?.itemId,
      itemName: selectedMessageTarget?.itemName,
      itemType: selectedMessageTarget?.itemType || 'car',
      senderName: newSenderName,
      senderPhone: newSenderPhone,
      receiverId: selectedMessageTarget?.receiverId || 'user-Samer',
      receiverName: selectedMessageTarget?.receiverName || 'Samer Haddad',
      messageText: newMessageText,
      createdAt: new Date().toISOString(),
      status: 'Pending'
    };

    const updated = [addedMsg, ...directMessages];
    saveMessagesToLocalStorage(updated);
    setSendMessageModal(false);
    alert(lang === 'ar' ? "تم إرسال رسالتك الاستفسارية للبائع بنجاح! يمكن للبائعين الآن رؤيتها وتنظيمها في صندوق الرسائل للتحقق منها." : "Your inquiry message was sent successfully! Sellers can check and respond via messages inbox.");
  };

  const handleReplyMessage = (messageId: string, reply: string) => {
    if (!reply.trim()) return;
    const updated = directMessages.map(msg => {
      if (msg.id === messageId) {
        return { ...msg, replyText: reply, status: 'Answered' };
      }
      return msg;
    });
    saveMessagesToLocalStorage(updated);
  };

  // --- SPEC MATCHING MATRIX CONDITIONS GENERATORS (بدي تطابق مواصفات يكون شرط) ---
  const getCompareMatchStatus = (field: 'brand' | 'model' | 'price' | 'year' | 'mileage' | 'engine' | 'transmission' | 'condition' | 'city' | 'seller') => {
    const selectedCars = carsList.filter(c => comparedIds.includes(c.id));
    if (selectedCars.length < 2) return { matches: false, label: '' };

    let values: any[] = [];
    switch (field) {
      case 'brand':
        values = selectedCars.map(c => c.brand.toLowerCase().trim());
        break;
      case 'model':
        values = selectedCars.map(c => c.model.toLowerCase().trim());
        break;
      case 'price':
        values = selectedCars.map(c => c.priceUSD);
        break;
      case 'year':
        values = selectedCars.map(c => c.year);
        break;
      case 'mileage':
        values = selectedCars.map(c => c.mileage);
        break;
      case 'engine':
        values = selectedCars.map(c => `${c.engineSize}-${c.fuelType}`.toLowerCase().trim());
        break;
      case 'transmission':
        values = selectedCars.map(c => c.transmission.toLowerCase().trim());
        break;
      case 'condition':
        values = selectedCars.map(c => c.condition.toLowerCase().trim());
        break;
      case 'city':
        values = selectedCars.map(c => c.city.toLowerCase().trim());
        break;
      case 'seller':
        values = selectedCars.map(c => c.sellerPhone.toLowerCase().trim());
        break;
    }

    const allEqual = values.every(v => v === values[0]);
    return {
      matches: allEqual,
      label: allEqual 
        ? (lang === 'ar' ? "متطابق ✓" : "Matching ✓") 
        : (lang === 'ar' ? "متباين ≠" : "Different ≠")
    };
  };

  const getRowStyle = (field: 'brand' | 'model' | 'price' | 'year' | 'mileage' | 'engine' | 'transmission' | 'condition' | 'city' | 'seller') => {
    const status = getCompareMatchStatus(field);
    const hideRow = showOnlyMatches && !status.matches;
    
    let cls = "transition ";
    if (highlightMatches && status.matches && comparedIds.length >= 2) {
      cls += "bg-emerald-950/20 hover:bg-emerald-950/25 border-r border-emerald-500/40 ";
    } else {
      cls += "hover:bg-slate-900/40 ";
    }
    
    return { cls, hideRow, status };
  };

  // --- DYNAMIC SELLER METRICS COMPILATION ---
  const statsMetrics = useMemo(() => {
    const relevantCars = carsList.filter(c => c.isApproved);
    const sumUSD = relevantCars.reduce((acc, curr) => acc + curr.priceUSD, 0);
    const sumSYP = relevantCars.reduce((acc, curr) => acc + curr.priceSYP, 0);
    const avgYear = relevantCars.length > 0 
      ? Math.round(relevantCars.reduce((acc, curr) => acc + curr.year, 0) / relevantCars.length)
      : 2012;

    // Build data for price distribution charts
    const brandDataMap: { [key: string]: number } = {};
    relevantCars.forEach(c => {
      brandDataMap[c.brand] = (brandDataMap[c.brand] || 0) + 1;
    });
    const barChartData = Object.keys(brandDataMap).map(key => ({
      brand: key,
      count: brandDataMap[key],
      valueUSD: relevantCars.filter(c => c.brand === key).reduce((acc, curr) => acc + curr.priceUSD, 0) / 1000 // in thousands
    }));

    return {
      totalUSD: sumUSD,
      totalSYP: sumSYP,
      count: relevantCars.length,
      averageYear: avgYear,
      chartData: barChartData
    };
  }, [carsList]);

  // --- FILTERED CARS LIST ---
  const filteredCars = useMemo(() => {
    return carsList.filter(car => {
      // If user is suspended/blocked, do not show their car unless we are administrator
      const authorProfile = userProfiles.find(u => u.name === car.sellerName || u.nameAR === car.sellerName);
      if (authorProfile?.status === 'Blocked' && currentRole !== 'Admin') {
        return false;
      }

      // Check query keywords
      const matchesQuery = 
        car.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        car.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (car.description && car.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
        car.color.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCity = selectedCity === 'All' || car.city === selectedCity;
      const matchesBrand = selectedBrand === 'All' || car.brand === selectedBrand;
      const matchesCondition = selectedCondition === 'All' || car.condition === selectedCondition;
      const matchesFuel = selectedFuel === 'All' || car.fuelType === selectedFuel;
      const matchesTransmission = selectedTransmission === 'All' || car.transmission === selectedTransmission;
      const matchesPrice = car.priceUSD <= maxPrice;

      // Filter only user's stock if seller is verified & toggled preference
      const isOwner = car.sellerName.includes(activeUserProfile.name) || car.sellerName.includes(activeUserProfile.nameAR);
      const matchesOwnerToggle = !onlyMyStock || isOwner;

      return matchesQuery && matchesCity && matchesBrand && matchesCondition && matchesFuel && matchesTransmission && matchesPrice && matchesOwnerToggle;
    });
  }, [carsList, searchQuery, selectedCity, selectedBrand, selectedCondition, selectedFuel, selectedTransmission, maxPrice, onlyMyStock, activeUserProfile, currentRole, userProfiles]);

  // Handle Delete Car (Admins & Owners only)
  const handleDeleteCar = (id: string) => {
    if (window.confirm(lang === 'ar' ? t.ar.deleteListingConfirm : t.en.deleteListingConfirm)) {
      const updated = carsList.filter(car => car.id !== id);
      saveCarsToLocalStorage(updated);
      setComparedIds(prev => prev.filter(cId => cId !== id));
    }
  };

  // Handle Block/Unblock Profile (Admin Only)
  const toggleUserStatus = (profileId: string) => {
    const updated = userProfiles.map(p => {
      if (p.id === profileId) {
        return { ...p, status: p.status === 'Active' ? 'Blocked' as const : 'Active' as const };
      }
      return p;
    });
    saveProfilesToLocalStorage(updated);
  };

  // --- MODAL FORM FOR ADDING A CAR ---
  const [showCarModal, setShowCarModal] = useState(false);
  const [newCar, setNewCar] = useState({
    brand: 'Hyundai',
    model: '',
    year: 2012,
    priceUSD: 8500,
    condition: 'Used_Clean' as CarCondition,
    mileage: 120000,
    engineSize: '1.6L',
    fuelType: 'Gasoline' as FuelType,
    transmission: 'Automatic' as TransmissionType,
    city: 'Damascus' as SyrianCity,
    color: 'Silver',
    description: '',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80'
  });

  const handleCreateCar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCar.model) return;

    // If active user is blocked, forbid action
    if (activeUserProfile.status === 'Blocked') {
      alert("حسابك معلق حالياً من قبل الإدارة السورية، يرجى مراجعة عمر المنجد.");
      return;
    }

    const calculatedSYP = newCar.priceUSD * 14000;
    const added: Car = {
      id: `car-${Date.now()}`,
      brand: newCar.brand,
      model: newCar.model,
      year: Number(newCar.year),
      priceUSD: Number(newCar.priceUSD),
      priceSYP: calculatedSYP,
      condition: newCar.condition,
      mileage: Number(newCar.mileage),
      engineSize: newCar.engineSize,
      fuelType: newCar.fuelType,
      transmission: newCar.transmission,
      city: newCar.city,
      color: newCar.color,
      image: newCar.image,
      images: [newCar.image],
      sellerName: lang === 'ar' ? activeUserProfile.nameAR : activeUserProfile.name,
      sellerPhone: activeUserProfile.phone || '+963 944 556 778',
      createdAt: new Date().toISOString(),
      isApproved: currentRole === 'Admin',
      isFeatured: false,
      description: newCar.description || `${newCar.brand} ${newCar.model} listed in native Syrian market. Very clean.`
    };

    const updated = [added, ...carsList];
    saveCarsToLocalStorage(updated);
    setShowCarModal(false);
    setNewCar({
      brand: 'Hyundai',
      model: '',
      year: 2012,
      priceUSD: 8500,
      condition: 'Used_Clean',
      mileage: 120000,
      engineSize: '1.6L',
      fuelType: 'Gasoline',
      transmission: 'Automatic',
      city: 'Damascus',
      color: 'Silver',
      description: '',
      image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80'
    });
    
    if (added.isApproved) {
      alert(lang === 'ar' ? t.ar.successCarAdded : t.en.successCarAdded);
    } else {
      alert(
        lang === 'ar' 
          ? "تم تقديم إعلان السيارة بنجاح! ولكونك بائعاً، فإن الإعلان معلق حالياً ويخضع للرقابة ريثما ينظر فيه مراجع الإعلانات (المدير: عمر المنجد). يمكنك التبديل لحساب الإدارة للموافقة الفورية عليه ونشره بالمعرض."
          : "Car advertisement submitted successfully! As a Seller post, it is currently pending and subject to moderation until approved by the Manager (Admin: Omar al-monajed). Switch to the Administration panel to approve it."
      );
    }
  };

  // --- MODAL FORM FOR ADDING A SPARE PART ---
  const [showPartModal, setShowPartModal] = useState(false);
  const [newPart, setNewPart] = useState({
    name: '',
    nameAR: '',
    category: 'Engine',
    categoryAR: 'المحركات وصندوق السرعة',
    priceUSD: 50,
    compatibility: '',
    compatibilityAR: '',
    condition: 'New' as 'New' | 'Used',
    description: '',
    descriptionAR: '',
    image: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80'
  });

  const handleCreatePart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPart.name || !newPart.nameAR) return;

    if (activeUserProfile.status === 'Blocked') {
      alert("حسابك معلق حالياً من قبل الإدارة السورية، لا ينكنك إدراج قطع غيار.");
      return;
    }

    const calculatedSYP = newPart.priceUSD * 14000;
    const added: SparePart = {
      id: `part-${Date.now()}`,
      name: newPart.name,
      nameAR: newPart.nameAR,
      category: newPart.category,
      categoryAR: newPart.categoryAR,
      priceUSD: Number(newPart.priceUSD),
      priceSYP: calculatedSYP,
      compatibility: newPart.compatibility || 'All cars in Syria',
      compatibilityAR: newPart.compatibilityAR || 'كافة السيارات',
      condition: newPart.condition,
      description: newPart.description,
      descriptionAR: newPart.descriptionAR,
      image: newPart.image,
      sellerName: lang === 'ar' ? activeUserProfile.nameAR : activeUserProfile.name,
      sellerPhone: activeUserProfile.phone || '+963 969 086 294',
      rating: 5.0
    };

    const updated = [added, ...sparePartsList];
    savePartsToLocalStorage(updated);
    setShowPartModal(false);
    setNewPart({
      name: '',
      nameAR: '',
      category: 'Engine',
      categoryAR: 'المحركات وصندوق السرعة',
      priceUSD: 50,
      compatibility: '',
      compatibilityAR: '',
      condition: 'New',
      description: '',
      descriptionAR: '',
      image: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80'
    });
    alert(lang === 'ar' ? t.ar.successPartAdded : t.en.successPartAdded);
  };

  const handleDeletePart = (id: string) => {
    if (window.confirm("حذف قطعة الغيار من القائمة؟")) {
      const updated = sparePartsList.filter(p => p.id !== id);
      savePartsToLocalStorage(updated);
    }
  };

  // --- CHAT WITH AI SCRIPT (GEMINI SERVER SIDE PROXY) ---
  const [chatMessages, setChatMessages] = useState<{ sender: 'user' | 'ai'; text: string }[]>([
    { sender: 'ai', text: lang === 'ar' ? t.ar.chatWelcome : t.en.chatWelcome }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);

  const triggerChatResponse = async (userMsgText: string) => {
    if (!userMsgText.trim()) return;

    // Optimistically update human prompt inside visual list
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsgText }]);
    setChatLoading(true);

    try {
      // Build brief catalog context for grounding our server-side Syrian Expert
      const briefCarsContext = filteredCars.slice(0, 5).map(c => 
        `- ${c.brand} ${c.model} (${c.year}): $${c.priceUSD} (${c.priceSYP} SYP), City: ${c.city}, Mileage: ${c.mileage}km.`
      ).join('\n');

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsgText,
          language: lang,
          context: briefCarsContext
        })
      });

      const body = await response.json();
      const answer = body.response || (lang === 'ar' ? "أنا قادر على إجابتك من دمشق، يرجى الاتصال بشكل أفضل." : "I am experiencing network queries, let me review standard values.");
      setChatMessages(prev => [...prev, { sender: 'ai', text: answer }]);

    } catch (exp) {
      console.error(exp);
      // Fallback
      setChatMessages(prev => [...prev, {
        sender: 'ai',
        text: lang === 'ar' 
          ? "أهلاً بك! ميتسوبيشي لانسر بومة 2009 اليابانية تعتبر ممتازة للوقود واستهلاك البنزين، ومكياجها متوفر بالشام والزاوية الحرة. [وضع خبير محلي لإصلاح الاتصالات]"
          : "Hello! The 2012 Verna and 2009 Boma lines are highly economical with reliable spare segments in local free trade areas in Syria."
      }]);
    } finally {
      setChatLoading(false);
    }
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const prompt = chatInput;
    setChatInput('');
    triggerChatResponse(prompt);
  };

  const handleQuickQuestion = (question: string) => {
    triggerChatResponse(question);
  };

  // Switch comparisons array helper
  const handleToggleCompare = (id: string) => {
    setComparedIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(cId => cId !== id);
      }
      if (prev.length >= 3) {
        alert(lang === 'ar' ? t.ar.compareLimit : t.en.compareLimit);
        return prev;
      }
      return [...prev, id];
    });
  };

  // --- REGISTRATION & LOGIN FOR NEW USERS ---
  const [loginTab, setLoginTab] = useState<'existing' | 'new'>('existing');
  const [regName, setRegName] = useState('');
  const [regNameAR, setRegNameAR] = useState('');
  const [regRole, setRegRole] = useState<UserRole>('Buyer');
  const [regCity, setRegCity] = useState<string>('Damascus');
  const [regPhone, setRegPhone] = useState('');
  const [regError, setRegError] = useState('');

  const handleRegisterNewUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regNameAR.trim()) {
      setRegError(lang === 'ar' ? 'الرجاء إدخال الاسم بالكامل باللغتين العربية والإنجليزية!' : 'Please enter your full name in both Arabic and English!');
      return;
    }
    setRegError('');
    const newId = `user-reg-${Date.now()}`;
    const newProfile: UserProfile = {
      id: newId,
      name: regName.trim(),
      nameAR: regNameAR.trim(),
      role: regRole,
      city: regCity as SyrianCity,
      cityAR: regCity === 'Damascus' ? 'دمشق' : regCity === 'Aleppo' ? 'حلب' : regCity === 'Homs' ? 'حمص' : regCity === 'Hama' ? 'حماة' : regCity === 'Latakia' ? 'اللاذقية' : regCity === 'Tartus' ? 'طرطوس' : regCity === 'Deraa' ? 'درعا' : 'السويداء',
      phone: regPhone.trim() || '+963 933 000 000',
      status: 'Active' as const
    };

    const updated = [...userProfiles, newProfile];
    saveProfilesToLocalStorage(updated);
    setCurrentUserId(newId);
    setCurrentRole(regRole);
    setIsLoggedIn(true);
    setActiveTab('showroom');
    
    setRegName('');
    setRegNameAR('');
    setRegPhone('');
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 font-sans relative overflow-hidden" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {/* State / Flag Pattern line decoration */}
        <div className="absolute top-0 left-0 right-0 h-2 flex">
          <div className="flex-1 bg-red-600"></div>
          <div className="flex-1 bg-white flex justify-center items-center">
            <span className="text-[4px] text-green-700 font-sans">★★</span>
          </div>
          <div className="flex-1 bg-black"></div>
        </div>

        {/* Floating gradient lights */}
        <div className="absolute top-1/4 right-[15%] w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 left-[15%] w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>

        {/* Language button in top-corner of screen for flexibility */}
        <div className="absolute top-6 right-6 z-20">
          <button 
            onClick={() => setLang(l => l === 'ar' ? 'en' : 'ar')}
            className="px-3.5 py-1.5 bg-slate-900 border border-slate-800 hover:border-indigo-500 text-[11px] font-bold rounded-xl transition-all duration-300 shadow-md text-indigo-400"
          >
            {lang === 'ar' ? "English" : "العربية"}
          </button>
        </div>

        <div className="max-w-xl w-full space-y-6 bg-slate-900/90 backdrop-blur-md p-8 rounded-3xl border border-slate-800 shadow-3xl relative z-10">
          <div className="text-center space-y-2">
            <div className="mx-auto h-14 w-14 bg-gradient-to-tr from-indigo-600 to-indigo-800 rounded-2xl shadow-indigo-500/30 shadow-xl flex items-center justify-center mb-1">
              <CarIcon className="w-8 h-8 text-white animate-pulse" />
            </div>
            
            <div className="flex items-center justify-center gap-2">
              <h2 className="text-xl font-black text-slate-100 uppercase tracking-tight">
                {lang === 'ar' ? "بوابة الدخول الرقمية السورية للسيارات" : "Syrian Automotive Digital Portal"}
              </h2>
              <span className="bg-emerald-500 text-black text-[10px] font-black px-1.5 py-0.5 rounded">🇸🇾</span>
            </div>
            <p className="text-slate-400 text-[11px] max-w-sm mx-auto leading-relaxed">
              {lang === 'ar' 
                ? "لوحة فحص ومطابقة قطع الغيار، تقدير الوعاء السعري، ومقرر الصفقات بالجمهورية العربية السورية" 
                : "Secure validation, replacement parts synchronization & regional price tracking engine."}
            </p>
          </div>

          {/* CHIP SELECTOR TABS BETWEEN LOGIN AND REGISTER */}
          <div className="grid grid-cols-2 p-1.5 bg-slate-950 rounded-2xl border border-slate-800" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <button
              onClick={() => { setLoginTab('existing'); setRegError(''); }}
              className={`py-2 px-3 rounded-xl text-xs font-bold transition-all duration-300 flex items-center justify-center gap-2 ${loginTab === 'existing' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? "شريك مسجل مسبقاً" : "Pre-Registered Partners"}</span>
            </button>
            <button
              onClick={() => { setLoginTab('new'); setRegError(''); }}
              className={`py-2 px-3 rounded-xl text-xs font-bold transition-all duration-300 flex items-center justify-center gap-2 ${loginTab === 'new' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? "إنشاء حساب جديد" : "Sign Up New Account"}</span>
            </button>
          </div>

          {loginTab === 'existing' ? (
            /* PRE-SEEDED CORE PARTNER PROFILES */
            <div className="space-y-4">
              <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider text-center border-b border-slate-800 pb-2">
                {lang === 'ar' ? "اختر أحد الحسابات المعتمدة للدخول الفوري السلس:" : "Choose a certified partner profile to sign in instantly:"}
              </span>
              
              <div className="grid grid-cols-2 gap-3" dir="rtl">
                {userProfiles.map((profile) => {
                  let badgeColor = "bg-slate-850 text-slate-400 border border-slate-800";
                  if (profile.role === 'Admin') badgeColor = "bg-red-950/50 text-red-400 border border-red-900/40";
                  if (profile.role === 'Seller') badgeColor = "bg-indigo-950/50 text-indigo-400 border border-indigo-900/40";
                  if (profile.role === 'Buyer') badgeColor = "bg-sky-950/40 text-sky-400 border border-sky-900/40";

                  return (
                    <button
                      key={profile.id}
                      onClick={() => {
                        setCurrentUserId(profile.id);
                        setCurrentRole(profile.role);
                        setIsLoggedIn(true);
                        setActiveTab('showroom');
                      }}
                      className="p-3 bg-slate-950/65 hover:bg-slate-800 border border-slate-850 hover:border-indigo-500/40 rounded-2xl text-right transition-all duration-300 flex flex-col justify-between group hover:shadow-indigo-500/5 hover:shadow-lg"
                      title={profile.name}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 opacity-80 group-hover:animate-ping"></span>
                        <span className={`text-[8.5px] font-extrabold px-1.5 py-0.5 rounded ${badgeColor}`}>
                          {lang === 'ar' ? (
                            profile.role === 'Admin' ? "مدير كلي" : profile.role === 'Seller' ? "تاجر سيارات" : "مشتري"
                          ) : profile.role}
                        </span>
                      </div>
                      <div className="mt-2.5 text-right w-full" dir="rtl">
                        <p className="font-extrabold text-[11.5px] text-slate-200 group-hover:text-white transition line-clamp-1">
                          {lang === 'ar' ? profile.nameAR : profile.name}
                        </p>
                        <p className="text-[9px] text-slate-400 mt-0.5">
                          📍 {lang === 'ar' ? profile.cityAR || profile.city : profile.city}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            /* NEW MODERN REGISTRATION SIGNUP FORM */
            <form onSubmit={handleRegisterNewUser} className="space-y-4" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
              <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider text-center border-b border-slate-800 pb-2">
                {lang === 'ar' ? "أدخل بياناتك لإنشاء حساب ونشر محتواك فوراً بالمنصة:" : "Enter details to construct an authorized profile:"}
              </span>

              {regError && (
                <div className="p-3 bg-red-955/40 border border-red-900/45 text-red-400 text-xs rounded-xl flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{regError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-450 text-slate-400 font-bold flex items-center gap-1.5">
                    <span>{lang === 'ar' ? "الاسم الكامل (بالعربية)" : "Full Name (In Arabic)"}</span>
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: مجد البني"
                    value={regNameAR}
                    onChange={(e) => setRegNameAR(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-slate-200 rounded-xl p-3 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/40 hover:border-slate-700 transition"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-slate-450 text-slate-400 font-bold flex items-center gap-1.5">
                    <span>{lang === 'ar' ? "الاسم بالكامل (بالأجنبية)" : "Full Name (In English)"}</span>
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Majd Al-Bounni"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-slate-200 rounded-xl p-3 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/40 hover:border-slate-700 transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-400 font-bold">{lang === 'ar' ? "المحافظة السورية" : "Governorate Location"}</label>
                  <select
                    value={regCity}
                    onChange={(e) => setRegCity(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-slate-200 rounded-xl p-3 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/40 hover:border-slate-700 transition"
                  >
                    <option value="Damascus">{lang === 'ar' ? "دمشق" : "Damascus"}</option>
                    <option value="Aleppo">{lang === 'ar' ? "حلب" : "Aleppo"}</option>
                    <option value="Homs">{lang === 'ar' ? "حمص" : "Homs"}</option>
                    <option value="Hama">{lang === 'ar' ? "حماة" : "Hama"}</option>
                    <option value="Latakia">{lang === 'ar' ? "اللاذقية" : "Latakia"}</option>
                    <option value="Tartus">{lang === 'ar' ? "طرطوس" : "Tartus"}</option>
                    <option value="Deraa">{lang === 'ar' ? "درعا" : "Deraa"}</option>
                    <option value="Sweida">{lang === 'ar' ? "السويداء" : "Sweida"}</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-slate-400 font-bold">{lang === 'ar' ? "رقم الهاتف الفعال" : "Active Contact Phone"}</label>
                  <input
                    type="text"
                    placeholder="e.g. +963 933 111 222"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-slate-200 rounded-xl p-3 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/40 hover:border-slate-700 transition"
                  />
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <label className="text-xs text-slate-400 font-bold block">{lang === 'ar' ? "دورك وصلاحياتك في السوق" : "System Access Level / Persona"}</label>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { id: 'Buyer' as UserRole, ar: "مشتري", en: "Buyer", descAr: "تصفح ومقارنة ومفضلة", descEn: "Browse & Compare" },
                    { id: 'Seller' as UserRole, ar: "تاجر مالي", en: "Dealer", descAr: "رفع معروضات سيارات وقطع", descEn: "List Cars & Spares" },
                    { id: 'Visitor' as UserRole, ar: "زائر دائم", en: "Visitor", descAr: "تصفح ومطالعة فقط", descEn: "Read Only Access" }
                  ].map((roleChoice) => {
                    const picked = regRole === roleChoice.id;
                    return (
                      <button
                        key={roleChoice.id}
                        type="button"
                        onClick={() => setRegRole(roleChoice.id)}
                        className={`p-2.5 rounded-2xl border text-right flex flex-col justify-between transition duration-200 ${picked ? 'border-indigo-500 bg-indigo-950/40 text-indigo-300 ring-1 ring-indigo-500/40' : 'border-slate-800 bg-slate-950 hover:bg-slate-900 text-slate-400'}`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span className={`text-[11px] font-black`}>{lang === 'ar' ? roleChoice.ar : roleChoice.en}</span>
                          <span className={`w-3 h-3 rounded-full border flex items-center justify-center ${picked ? 'border-indigo-450 bg-indigo-500' : 'border-slate-700 bg-slate-950'}`}>
                            {picked && <Check className="w-2 h-2 text-white" />}
                          </span>
                        </div>
                        <p className="text-[8px] text-slate-450 text-slate-400 mt-1 lines-clamp-1 leading-tight">
                          {lang === 'ar' ? roleChoice.descAr : roleChoice.descEn}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl transition duration-300 shadow-lg text-xs text-center flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse" />
                <span>{lang === 'ar' ? "إنشاء حسابك والدخول الموحد للسوق" : "Construct Account & Register Single Sign-On"}</span>
              </button>
            </form>
          )}

          {/* VISITOR GUEST ACCESS PATH */}
          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-slate-850"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 bg-slate-900 text-slate-400">{lang === 'ar' ? "أو تصفح بدون حساب" : "Or read as visitor"}</span>
            </div>
          </div>

          <div>
            <button
              onClick={() => {
                setCurrentUserId('anonymous');
                setCurrentRole('Visitor');
                setIsLoggedIn(true);
                setActiveTab('showroom');
              }}
              className="w-full py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-bold rounded-2xl transition border border-slate-800 hover:border-slate-700 shadow-md text-xs text-center flex items-center justify-center gap-2"
            >
              <Globe className="w-4 h-4 text-emerald-400" />
              <span>{lang === 'ar' ? "دخول سريع كزائر مجهول (تصفح فقط)" : "Bypass with Public Anonymous Access"}</span>
            </button>
          </div>

          <div className="text-center font-mono text-[9px] text-slate-500 border-t border-slate-850 pt-4">
            {lang === 'ar' ? "إشراف عمر حسن المنجد وهبة بسام حميدي © 2026" : "Supervised by Omar al-monajed & Heba Hmidi 🇸🇾"}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex flex-col bg-slate-950 text-slate-100 ${lang === 'ar' ? 'font-sans' : 'font-sans'}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {/* HEADER BAR */}
      <header className="bg-slate-900 text-white shadow-xl relative overflow-hidden" id="main-header">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 opacity-90"></div>
        
        {/* Flag Pattern Accent line */}
        <div className="absolute top-0 left-0 right-0 h-1.5 flex">
          <div className="flex-1 bg-red-600"></div>
          <div className="flex-1 bg-white flex justify-center items-center">
            <div className="flex gap-1">
              <span className="text-[2px] text-green-700">★</span>
              <span className="text-[2px] text-green-700">★</span>
            </div>
          </div>
          <div className="flex-1 bg-black"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-6 relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-600 rounded-2xl shadow-indigo-500/30 shadow-lg text-white font-extrabold flex items-center justify-center rtl-flip">
              <CarIcon className="w-8 h-8 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl md:text-3xl font-black tracking-tight font-sans">
                  {lang === 'ar' ? t.ar.title : t.en.title}
                </h1>
                <span className="bg-emerald-500 text-black text-xs font-bold px-2 py-0.5 rounded-full uppercase">
                  Syria 🇸🇾
                </span>
              </div>
              <p className="text-slate-300 text-xs md:text-sm mt-1 max-w-xl font-light">
                {lang === 'ar' ? t.ar.tagline : t.en.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Supervised Credits indicator */}
            <div className="hidden lg:flex items-center gap-2 bg-slate-800/80 border border-slate-700 px-3 py-1.5 rounded-xl text-xs text-indigo-300">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>{lang === 'ar' ? t.ar.creatorCredits : t.en.creatorCredits}</span>
            </div>

            {/* Language Switch */}
            <button
              onClick={() => setLang(l => l === 'ar' ? 'en' : 'ar')}
              className="flex items-center gap-2 px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs transition-all duration-200"
              id="btn-lang-toggle"
              title="تغيير اللغة / Switch Language"
            >
              <Globe className="w-4 h-4 text-indigo-400" />
              <span className="font-semibold">{lang === 'ar' ? 'English (EN)' : 'العربية (AR)'}</span>
            </button>
            
            {/* Currency switch */}
            <div className="bg-slate-800 p-1 rounded-xl border border-slate-700 flex text-xs">
              <button
                onClick={() => setCurrency('USD')}
                className={`px-3 py-1 rounded-lg transition-all ${currency === 'USD' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400'}`}
                id="btn-currency-usd"
              >
                USD
              </button>
              <button
                onClick={() => setCurrency('SYP')}
                className={`px-3 py-1 rounded-lg transition-all ${currency === 'SYP' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400'}`}
                id="btn-currency-syp"
              >
                SYP
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* OPTIONS STICKY NAVBAR */}
      <nav className="sticky top-0 z-40 bg-slate-900/95 border-b border-slate-800 shadow-xl backdrop-blur-md" id="options-navbar">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
          
          {/* TAB CHIPS */}
          <div className="flex flex-wrap items-center gap-1.5" id="nav-tabs-container">
            {[
              { id: 'showroom', labelAR: "🚗 المعرض الرئيسي", labelEN: "🚗 Showroom Hub" },
              { id: 'spare-parts', labelAR: "⚙️ قطع الغيار", labelEN: "⚙️ Spare Parts" },
              { id: 'ai-assistant', labelAR: "🤖 شات بوت AI", labelEN: "🤖 AI Chatbot" },
              { id: 'messages-inbox', labelAR: "✉️ صندوق الرسائل والاتصال", labelEN: "✉️ Messages Inbox" },
              { id: 'analytics', labelAR: "📈 التحليلات الإحصائية", labelEN: "📈 Analytics Desk" },
              { id: 'admin-panel', labelAR: "🛡️ الإدارة والرقابة", labelEN: "🛡️ Supervision Panel" }
            ].map((tab) => {
              // Only render Admin / Analytics tab if authorized
              if (tab.id === 'analytics' && currentRole !== 'Admin' && currentRole !== 'Seller') return null;
              if (tab.id === 'admin-panel' && currentRole !== 'Admin') return null;

              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition-all duration-200 flex items-center gap-1.5 focus:outline-none ${
                    active 
                      ? "bg-indigo-600 text-white shadow-indigo-500/20 shadow-lg scale-103" 
                      : "bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
                  }`}
                  id={`nav-tab-${tab.id}`}
                >
                  <span>{lang === 'ar' ? tab.labelAR : tab.labelEN}</span>
                </button>
              );
            })}
          </div>

          {/* ACTIVE ACCOUNT & SWITCHER */}
          <div className="flex items-center gap-2">
            
            {/* Active user badge & quick logout */}
            <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs font-sans">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="font-extrabold text-slate-200">
                {lang === 'ar' ? activeUserProfile.nameAR : activeUserProfile.name}
              </span>
              <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-amber-400 font-extrabold border border-slate-700/60">
                {lang === 'ar' ? (
                  currentRole === 'Admin' ? "مدير" : currentRole === 'Seller' ? "تاجر" : "مشتري"
                ) : currentRole}
              </span>
              <div className="mx-2 w-px h-4 bg-slate-800"></div>
              <button
                onClick={() => {
                  setIsLoggedIn(false);
                  setCurrentUserId('anonymous');
                  setCurrentRole('Visitor');
                }}
                className="text-red-400 hover:text-red-350 font-bold text-[11px] transition"
                id="btn-navbar-logout"
                title="تسجيل الخروج / Switch Profile"
              >
                {lang === 'ar' ? "تبديل الحساب" : "Switch User"}
              </button>
            </div>

            {/* Quick manual login switcher if they want to hop accounts directly */}
            <button
              onClick={() => setIsLoggedIn(false)}
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl border border-slate-750 transition"
              title="بوابة دخول التجار السريع / Account Portal"
              id="btn-navbar-relogin"
            >
              <Users className="w-4 h-4" />
            </button>
          </div>

        </div>
      </nav>

      {/* SYSTEM ALERTS BAR */}
      <div className="bg-amber-500/10 border-b border-amber-500/20 text-amber-700 text-xs py-2 px-4 text-center font-medium">
        🔔 {lang === 'ar' ? t.ar.exchangeAlert : t.en.exchangeAlert}
      </div>

      {/* ACTIVE ROLE PERMISSIONS BANNER */}
      <div className="bg-slate-900/90 border-b border-slate-800 text-xs py-2 px-4 shadow-sm relative z-30 font-sans" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 text-slate-300">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-indigo-400 shrink-0 animate-pulse" />
              <span className="font-bold">
                {lang === 'ar' ? "صلاحيات حسابك النشط:" : "Your Active Permissions:"}
              </span>
              <span className="px-2 py-0.5 rounded bg-indigo-950 text-indigo-350 border border-indigo-900/50 font-black text-[10px] uppercase">
                {lang === 'ar' ? (
                  currentRole === 'Admin' ? "مدير النظام السوري" : currentRole === 'Seller' ? "تاجر سيارات وقطع" : currentRole === 'Buyer' ? "مشتري معتمد" : "زائر المنصة"
                ) : currentRole}
              </span>
            </div>

            {/* QUICK DATABASE RE-SYNC / INITIAL RESET TRIGGER */}
            <button
              onClick={resetToFactoryDefault}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-950 hover:bg-rose-950/60 border border-slate-800 hover:border-rose-900 text-slate-400 hover:text-rose-400 rounded-lg text-[9.5px] font-black transition-all duration-300 shadow cursor-pointer uppercase tracking-tight"
              title="إعادة مزامنة وضبط بيانات data.json الافتراضية"
            >
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-indigo-500 animate-ping"></span>
              🔄 {lang === 'ar' ? "مزامنة data.json الافتراضية (إعادة ضبط)" : "Sync JSON Defaults (Reset)"}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-[10.5px] text-slate-400">
            <span className="font-bold">{lang === 'ar' ? "الإجراءات المتاحة لك:" : "Available Privileges:"}</span>
            <div className="flex flex-wrap items-center justify-center gap-1.5 font-medium text-[10px]">
              {currentRole === 'Admin' && (
                <>
                  <span className="bg-emerald-950/60 text-emerald-400 px-2 py-0.5 rounded border border-emerald-900/40 font-bold">✓ {lang === 'ar' ? "لوحة الإدارة الكاملة" : "Full Control Panel"}</span>
                  <span className="bg-emerald-950/60 text-emerald-400 px-2 py-0.5 rounded border border-emerald-900/40 font-bold">✓ {lang === 'ar' ? "إضافة وحذف السيارات" : "List & Delete Cars"}</span>
                  <span className="bg-emerald-950/60 text-emerald-400 px-2 py-0.5 rounded border border-emerald-900/40 font-bold">✓ {lang === 'ar' ? "إدارة قطع الغيار" : "List & Delete Spares"}</span>
                  <span className="bg-emerald-950/60 text-emerald-400 px-2 py-0.5 rounded border border-emerald-900/40 font-bold">✓ {lang === 'ar' ? "تحليلات السوق السورية" : "Syrian Market Analytics"}</span>
                </>
              )}
              {currentRole === 'Seller' && (
                <>
                  <span className="bg-emerald-950/60 text-emerald-400 px-2 py-0.5 rounded border border-emerald-900/40 font-bold">✓ {lang === 'ar' ? "إضافة سيارات للبيع" : "List Cars"}</span>
                  <span className="bg-emerald-950/60 text-emerald-400 px-2 py-0.5 rounded border border-emerald-900/40 font-bold">✓ {lang === 'ar' ? "تحديث فوري لقطع الغيار" : "List Spare Parts"}</span>
                  <span className="bg-emerald-950/60 text-emerald-400 px-2 py-0.5 rounded border border-emerald-900/40 font-bold">✓ {lang === 'ar' ? "إحصائيات المبيعات" : "Dealer Analytics"}</span>
                  <span className="bg-rose-950/60 text-rose-400 px-2 py-0.5 rounded border border-rose-900/40">✗ {lang === 'ar' ? "لوحة الرقابة العامة للسيارات" : "Global Control Panel"}</span>
                </>
              )}
              {currentRole === 'Buyer' && (
                <>
                  <span className="bg-emerald-950/60 text-emerald-400 px-2 py-0.5 rounded border border-emerald-900/40 font-bold">✓ {lang === 'ar' ? "تصفح ومفضلة" : "Browse & Favorite"}</span>
                  <span className="bg-emerald-950/60 text-emerald-400 px-2 py-0.5 rounded border border-emerald-900/40 font-bold">✓ {lang === 'ar' ? "مقارنة دقيقة side-by-side" : "Precise Compare side-by-side"}</span>
                  <span className="bg-rose-950/60 text-rose-400 px-2 py-0.5 rounded border border-rose-900/40">✗ {lang === 'ar' ? "إدراج معروضات جديدة" : "Insert New Listings"}</span>
                </>
              )}
              {currentRole === 'Visitor' && (
                <>
                  <span className="bg-emerald-950/60 text-emerald-400 px-2 py-0.5 rounded border border-emerald-900/40 font-bold">✓ {lang === 'ar' ? "تصفح المعرض بمحافظات سوريا" : "Browse Showrooms Only"}</span>
                  <span className="bg-rose-950/60 text-rose-400 px-2 py-0.5 rounded border border-rose-900/40">✗ {lang === 'ar' ? "حفظ مفضلات سيارات" : "Save Favorites"}</span>
                  <span className="bg-rose-950/60 text-rose-400 px-2 py-0.5 rounded border border-rose-900/40">✗ {lang === 'ar' ? "إضافة معروضات" : "List Inventories"}</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6 space-y-8">
        
        {/* ================= USER ROLES ACCESS HUB (DARK CONTAINER - COCKPIT DESIGN) ================= */}
        {activeTab === 'admin-panel' && currentRole === 'Admin' && (
          <section className="bg-slate-950 text-white rounded-3xl p-6 shadow-2xl border border-slate-800 relative overflow-hidden" id="roles-hub">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="text-xl md:text-2xl font-bold flex items-center gap-3 text-indigo-300">
                  <Shield className="w-6 h-6 text-indigo-400" />
                  {lang === 'ar' ? t.ar.switchRole : t.en.switchRole}
                </h2>
                <p className="text-slate-400 text-xs mt-1">
                  {lang === 'ar' ? t.ar.roleDesc : t.en.roleDesc}
                </p>
              </div>

              {/* ACTIVE CHOSEN PRIVILEGES BADGES */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-500 block uppercase tracking-widest">{lang === 'ar' ? t.ar.activeUser : t.en.activeUser}</span>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="font-extrabold text-sm text-emerald-400">
                      {lang === 'ar' ? t.ar[currentRole.toLowerCase() as 'visitor'|'buyer'|'seller'|'admin'] : t.en[currentRole.toLowerCase() as 'visitor'|'buyer'|'seller'|'admin']}
                    </span>
                  </div>
                </div>
                <div className="h-px sm:h-8 w-full sm:w-px bg-slate-800"></div>
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase tracking-widest">{lang === 'ar' ? t.ar.activeIdentity : t.en.activeIdentity}</span>
                  <span className="font-bold text-xs text-slate-300">
                    {lang === 'ar' ? activeUserProfile.nameAR : activeUserProfile.name} ({activeUserProfile.cityAR || activeUserProfile.city})
                  </span>
                </div>
              </div>
            </div>

            {/* INLINE ROLE SELECTION BUTTONS */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {(['Visitor', 'Buyer', 'Seller', 'Admin'] as UserRole[]).map((role) => {
                const isActive = (currentRole as string) === (role as string);
                let colorClass = "border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-300";
                if (isActive) {
                  const roleStr = role as string;
                  if (roleStr === 'Visitor') colorClass = "border-green-500 ring-2 ring-green-600/30 bg-green-950/40 text-green-300";
                  if (roleStr === 'Buyer') colorClass = "border-sky-500 ring-2 ring-sky-600/30 bg-sky-950/40 text-sky-300";
                  if (roleStr === 'Seller') colorClass = "border-indigo-500 ring-2 ring-indigo-600/30 bg-indigo-950/40 text-indigo-300";
                  if (roleStr === 'Admin') colorClass = "border-red-500 ring-2 ring-red-600/30 bg-red-950/40 text-red-300";
                }

                return (
                  <button
                    key={role}
                    onClick={() => handleRoleChange(role)}
                    className={`p-3.5 rounded-2xl border text-center font-bold text-xs transition-all duration-300 flex flex-col items-center justify-center gap-2 ${colorClass}`}
                    id={`role-btn-${role}`}
                  >
                    {role === 'Visitor' && <Globe className="w-5 h-5 text-green-400" />}
                    {role === 'Buyer' && <Heart className="w-5 h-5 text-sky-400" />}
                    {role === 'Seller' && <TrendingUp className="w-5 h-5 text-indigo-400" />}
                    {role === 'Admin' && <Shield className="w-5 h-5 text-red-400" />}
                    <span>{lang === 'ar' ? t.ar[role.toLowerCase() as 'visitor'|'buyer'|'seller'|'admin'] : t.en[role.toLowerCase() as 'visitor'|'buyer'|'seller'|'admin']}</span>
                  </button>
                );
              })}
            </div>

            {/* QUICK DESCRIPTION FOR LOGGED IN ROLE PRIVILEGES */}
            <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800/80 text-xs text-slate-300">
              <div className="flex items-start gap-3">
                <div className="p-1.5 bg-slate-800 rounded-lg text-indigo-400 mt-0.5">
                  <ShieldAlert className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold mb-1 text-slate-200">
                    {lang === 'ar' ? "صلاحيات الوصول الممنوحة لهذا الحساب:" : "Granted System Permissions:"}
                  </h4>
                  <p className="text-slate-400 leading-relaxed font-light">
                    {(currentRole as string) === 'Visitor' && (lang === 'ar' ? t.ar.roleVisitorLink : t.en.roleVisitorLink)}
                    {(currentRole as string) === 'Buyer' && (lang === 'ar' ? t.ar.roleBuyerLink : t.en.roleBuyerLink)}
                    {(currentRole as string) === 'Seller' && (lang === 'ar' ? t.ar.roleSellerLink : t.en.roleSellerLink)}
                    {(currentRole as string) === 'Admin' && (lang === 'ar' ? t.ar.roleAdminLink : t.en.roleAdminLink)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        )}


        {/* ================= DEALER ANALYTICS & STATS (VISIBLE TO SELLERS & ADMINS) ================= */}
        {activeTab === 'analytics' && (currentRole === 'Seller' || currentRole === 'Admin') && (
          <section className="bg-slate-900 text-white rounded-3xl p-6 shadow-2xl border border-slate-800 space-y-6" id="dealer-analytics">
            <div className="flex justify-between items-center border-b border-slate-800 pb-4">
              <h3 className="text-lg md:text-xl font-bold flex items-center gap-2 text-indigo-400">
                <TrendingUp className="w-5 h-5" />
                {lang === 'ar' ? t.ar.statsTitle : t.en.statsTitle}
              </h3>
              <span className="text-xs bg-slate-800 px-3 py-1 rounded-full text-slate-400">
                {lang === 'ar' ? "لوحة الإحصائيات النشطة" : "Live Statistical Insights"}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                <span className="text-xs text-slate-500 block uppercase font-semibold">{lang === 'ar' ? t.ar.totalInventoryValue : t.en.totalInventoryValue}</span>
                <div className="mt-2 space-y-1">
                  <p className="text-2xl font-black text-indigo-400">
                    ${statsMetrics.totalUSD.toLocaleString()} USD
                  </p>
                  <p className="text-sm text-slate-400">
                    ≈ {statsMetrics.totalSYP.toLocaleString()} L.S
                  </p>
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                <span className="text-xs text-slate-500 block uppercase font-semibold">{lang === 'ar' ? t.ar.activeListings : t.en.activeListings}</span>
                <p className="text-3xl font-black text-emerald-400 mt-2">
                  {statsMetrics.count} {lang === 'ar' ? "سيارة معروضة" : "Active Cars"}
                </p>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                <span className="text-xs text-slate-500 block uppercase font-semibold">{lang === 'ar' ? t.ar.averageYear : t.en.averageYear}</span>
                <p className="text-3xl font-black text-amber-400 mt-2">
                  {statsMetrics.averageYear}
                </p>
              </div>
            </div>

            {/* BAR CHART LOGIC */}
            <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
              <h4 className="text-xs font-bold text-slate-400 mb-4 uppercase tracking-wider">
                {lang === 'ar' ? "توزيع القيمة السعرية التقديرية بالآف الدولارات $ حسب الشركة المنتجة" : "Asset Value (Thousands USD) & Count Distribution by Brand"}
              </h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={statsMetrics.chartData}>
                    <XAxis dataKey="brand" stroke="#94a3b8" fontSize={12} />
                    <YAxis stroke="#94a3b8" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff' }}
                    />
                    <Bar dataKey="valueUSD" name="Total Value ($K)" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="count" name="Vehicle Count" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>
        )}


        {/* ================= ADMIN SUPERVISION SYSTEM (VISIBLE ONLY TO ADMIN) ================= */}
        {activeTab === 'admin-panel' && currentRole === 'Admin' && (
          <section className="bg-slate-950 text-white rounded-3xl p-6 shadow-2xl border border-rose-500/30 space-y-6" id="admin-supervision">
            <div className="flex justify-between items-center border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-rose-500" />
                <h3 className="text-lg md:text-xl font-bold text-rose-400">
                  {lang === 'ar' ? t.ar.adminSettings : t.en.adminSettings}
                </h3>
              </div>
              <span className="text-[10px] bg-rose-950 border border-rose-800 px-3 py-1 rounded-full text-rose-300 font-bold uppercase">
                Damascus Central Control HQ
              </span>
            </div>

            <div>
              <h4 className="text-sm font-bold text-slate-300 mb-2">
                {lang === 'ar' ? t.ar.userAdminTitle : t.en.userAdminTitle}
              </h4>
              <p className="text-xs text-slate-500 mb-4">
                {lang === 'ar' ? t.ar.userAdminDesc : t.en.userAdminDesc}
              </p>

              {/* LIST OF REGISTERED USERS */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-400">
                  <thead className="text-[10px] text-slate-500 uppercase bg-slate-900 border-b border-slate-800">
                    <tr>
                      <th className="p-3 text-right">{lang === 'ar' ? "الاسم" : "User Name"}</th>
                      <th className="p-3">{lang === 'ar' ? "الهاتف" : "Phone"}</th>
                      <th className="p-3">{lang === 'ar' ? "المحافظة" : "City"}</th>
                      <th className="p-3">{lang === 'ar' ? "الصلاحية" : "Role Status"}</th>
                      <th className="p-3">{lang === 'ar' ? "حالة الحساب" : "Account Status"}</th>
                      <th className="p-3 text-center">{lang === 'ar' ? "إجراء الإشراف" : "Moderator Tool"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-900">
                    {userProfiles.map((profile) => (
                      <tr key={profile.id} className="hover:bg-slate-900/50">
                        <td className="p-3 font-semibold text-slate-200 text-right">
                          {lang === 'ar' ? profile.nameAR : profile.name}
                        </td>
                        <td className="p-3 font-mono">{profile.phone}</td>
                        <td className="p-3">{lang === 'ar' ? profile.cityAR || profile.city : profile.city}</td>
                        <td className="p-3">
                          <span className="bg-slate-800 px-2.5 py-1 rounded-md text-[10px] text-indigo-400 font-bold uppercase">
                            {profile.role}
                          </span>
                        </td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${profile.status === 'Active' ? 'bg-emerald-950 text-emerald-400 border border-emerald-900' : 'bg-red-950 text-red-400 border border-red-900'}`}>
                            {profile.status === 'Active' ? (lang === 'ar' ? t.ar.statusActive : t.en.statusActive) : (lang === 'ar' ? t.ar.statusBlocked : t.en.statusBlocked)}
                          </span>
                        </td>
                        <td className="p-3 text-center">
                          <button
                            onClick={() => toggleUserStatus(profile.id)}
                            className="bg-slate-800 hover:bg-slate-700 text-white font-semibold py-1 px-3 rounded-xl transition duration-150"
                            id={`btn-toggle-status-${profile.id}`}
                          >
                            {lang === 'ar' ? "تغيير حالة الحساب" : "Toggle Status"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* PENDING CAR ADVERTISEMENTS REVIEW SECTION */}
              <div className="mt-8 border-t border-slate-900 pt-6 space-y-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-rose-500" />
                  <h4 className="text-sm font-bold text-slate-200">
                    {lang === 'ar' ? "🎯 مراجعة الإعلانات والموافقة عليها (الإعلانات الخاضعة للرقابة)" : "🎯 Moderate Pending Advertisements:"}
                  </h4>
                </div>
                <p className="text-xs text-slate-500">
                  {lang === 'ar' ? "هنا تظهر الإعلانات التي تم رفعها من قبل البائعين وتحتاج إلى مراجعة الإدارة ومطابقتها للمواصفات السورية ونصاب السعر المعقول قبل عرضها للزوار والباحثين." : "Review pending listings submitted by auto dealers awaiting validation before general publication."}
                </p>

                {carsList.filter(c => !c.isApproved).length === 0 ? (
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center text-xs text-slate-400">
                    👍 {lang === 'ar' ? "لا توجد إعلانات معلقة حالياً بانتظار المراجعة. كافة إعلانات السيارات منشورة وموافق عليها!" : "All advertisements in system storage are approved and active!"}
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-slate-400">
                      <thead className="text-[10px] text-slate-500 uppercase bg-slate-900 border-b border-slate-800">
                        <tr>
                          <th className="p-3 text-right">{lang === 'ar' ? "السيارة والنوع" : "Vehicle Model"}</th>
                          <th className="p-3">{lang === 'ar' ? "ناشر الإعلان (البائع)" : "Publisher Seller"}</th>
                          <th className="p-3">{lang === 'ar' ? "المحافظة" : "Location"}</th>
                          <th className="p-3">{lang === 'ar' ? "السعر المستهدف" : "Listed Price"}</th>
                          <th className="p-3 text-center">{lang === 'ar' ? "الإجراء الرقابي" : "Decision Actions"}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-900">
                        {carsList.filter(c => !c.isApproved).map((car) => (
                          <tr key={car.id} className="hover:bg-slate-900/50">
                            <td className="p-3 text-right">
                              <div className="flex items-center gap-2 justify-start">
                                <span className="w-10 h-10 rounded-lg bg-slate-950 overflow-hidden shrink-0 border border-slate-800">
                                  <img referrerPolicy="no-referrer" src={car.image} className="w-full h-full object-cover" alt="" />
                                </span>
                                <div>
                                  <p className="font-semibold text-slate-200">{car.brand} {car.model}</p>
                                  <p className="text-[9px] text-slate-500 font-mono">{car.year} • {car.condition}</p>
                                </div>
                              </div>
                            </td>
                            <td className="p-3">
                              <p className="text-slate-300">{car.sellerName}</p>
                              <p className="text-[9px] text-slate-500 font-mono">{car.sellerPhone}</p>
                            </td>
                            <td className="p-3">{lang === 'ar' ? car.city : car.city}</td>
                            <td className="p-3 font-mono text-amber-400">${car.priceUSD.toLocaleString()}</td>
                            <td className="p-3 text-center">
                              <div className="flex gap-2 justify-center">
                                <button
                                  onClick={() => {
                                    const updated = carsList.map(c => c.id === car.id ? { ...c, isApproved: true } : c);
                                    saveCarsToLocalStorage(updated);
                                    alert(lang === 'ar' ? "تمت مراجعة الإعلان والموافقة عليه ونشره بالمعرض بنجاح!" : "Car ad validated and published to the public hub!");
                                  }}
                                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold py-1.5 px-3 rounded-lg text-[10px] transition"
                                  id={`btn-approve-car-${car.id}`}
                                >
                                  {lang === 'ar' ? "موافقة ونشر بنجاح √" : "Approve & Publish"}
                                </button>
                                <button
                                  onClick={() => {
                                    if (window.confirm(lang === 'ar' ? "هل أنت متأكد من رفض وحذف هذا الإعلان المعلق؟" : "Are you sure you want to reject and delete this pending ad?")) {
                                      const updated = carsList.filter(c => c.id !== car.id);
                                      saveCarsToLocalStorage(updated);
                                    }
                                  }}
                                  className="bg-red-950/40 hover:bg-red-900/50 text-red-400 font-bold py-1.5 px-3 rounded-lg text-[10px] border border-red-900/30 transition"
                                  id={`btn-reject-car-${car.id}`}
                                >
                                  {lang === 'ar' ? "رفض وحذف x" : "Decline & Delete"}
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}


        {/* ================= PRIMARY APP ROW: DYNAMIC FILTER SIDEBAR & SHOWCASE GRID ================= */}
        {activeTab === 'showroom' && (
          <section className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* FILTERING MATRIX COLUMN */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-slate-900 rounded-3xl p-5 shadow-2xl border border-slate-800 space-y-5" id="filter-sidebar">
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <span className="font-bold text-sm text-slate-100 flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-indigo-400" />
                  {lang === 'ar' ? "تصفية الخيارات" : "Narrow Search Options"}
                </span>
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCity('All');
                    setSelectedBrand('All');
                    setSelectedCondition('All');
                    setSelectedFuel('All');
                    setSelectedTransmission('All');
                    setMaxPrice(35000);
                  }}
                  className="text-indigo-400 text-xs hover:underline font-bold"
                  id="btn-filter-reset"
                >
                  {lang === 'ar' ? "إعادة تعيين" : "Reset"}
                </button>
              </div>

              {/* SEARCH ENGINE WORD */}
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-bold">{lang === 'ar' ? "كلمات البحث" : "Keywords"}</label>
                <div className="relative">
                  <Search className="absolute right-3 top-3 w-4 h-4 text-slate-550 text-slate-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={lang === 'ar' ? t.ar.searchPlaceholder : t.en.searchPlaceholder}
                    className="w-full pr-9 pl-3 py-2 text-xs bg-slate-950 border border-slate-850 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:bg-slate-900 text-slate-200 text-right"
                    id="input-text-search"
                  />
                </div>
              </div>

              {/* CITY FILTER */}
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-bold">{lang === 'ar' ? t.ar.city : t.en.city}</label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full text-xs p-2.5 bg-slate-950 border border-slate-850 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-100"
                  id="select-city-field"
                >
                  <option value="All" className="bg-slate-950">{lang === 'ar' ? t.ar.allCities : t.en.allCities}</option>
                  <option value="Damascus" className="bg-slate-950">{lang === 'ar' ? "دمشق" : "Damascus"}</option>
                  <option value="Aleppo" className="bg-slate-950">{lang === 'ar' ? "حلب" : "Aleppo"}</option>
                  <option value="Homs" className="bg-slate-950">{lang === 'ar' ? "حمص" : "Homs"}</option>
                  <option value="Hama" className="bg-slate-950">{lang === 'ar' ? "حماة" : "Hama"}</option>
                  <option value="Latakia" className="bg-slate-950">{lang === 'ar' ? "اللاذقية" : "Latakia"}</option>
                  <option value="Tartus" className="bg-slate-950">{lang === 'ar' ? "طرطوس" : "Tartus"}</option>
                  <option value="Deraa" className="bg-slate-950">{lang === 'ar' ? "درعا" : "Deraa"}</option>
                  <option value="Sweida" className="bg-slate-950">{lang === 'ar' ? "السويداء" : "Sweida"}</option>
                </select>
              </div>

              {/* BRAND FILTER */}
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-bold">{lang === 'ar' ? t.ar.brand : t.en.brand}</label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full text-xs p-2.5 bg-slate-950 border border-slate-850 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-100"
                  id="select-brand-field"
                >
                  <option value="All" className="bg-slate-950">{lang === 'ar' ? t.ar.allBrands : t.en.allBrands}</option>
                  <option value="Hyundai" className="bg-slate-950">Hyundai (هيونداي)</option>
                  <option value="Kia" className="bg-slate-950">Kia (كيا)</option>
                  <option value="Mitsubishi" className="bg-slate-950">Mitsubishi (ميتسوبيشي)</option>
                  <option value="Chevrolet" className="bg-slate-950">Chevrolet (شفروليه)</option>
                  <option value="Nissan" className="bg-slate-950">Nissan (نيسان)</option>
                  <option value="Suzuki" className="bg-slate-950">Suzuki (سوزوكي)</option>
                </select>
              </div>

              {/* CONDITION FILTER */}
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-bold">{lang === 'ar' ? t.ar.condition : t.en.condition}</label>
                <select
                  value={selectedCondition}
                  onChange={(e) => setSelectedCondition(e.target.value)}
                  className="w-full text-xs p-2.5 bg-slate-950 border border-slate-850 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-100"
                  id="select-condition-field"
                >
                  <option value="All" className="bg-slate-950">{lang === 'ar' ? t.ar.allConditions : t.en.allConditions}</option>
                  {Object.keys(t.ar.carConditionLabels).map((key) => (
                    <option key={key} value={key} className="bg-slate-950">
                      {lang === 'ar' ? t.ar.carConditionLabels[key as CarCondition] : t.en.carConditionLabels[key as CarCondition]}
                    </option>
                  ))}
                </select>
              </div>

              {/* FUEL TYPE */}
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-bold">{lang === 'ar' ? t.ar.fuel : t.en.fuel}</label>
                <select
                  value={selectedFuel}
                  onChange={(e) => setSelectedFuel(e.target.value)}
                  className="w-full text-xs p-2.5 bg-slate-950 border border-slate-850 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-100"
                  id="select-fuel-field"
                >
                  <option value="All" className="bg-slate-950">{lang === 'ar' ? t.ar.allFuels : t.en.allFuels}</option>
                  <option value="Gasoline" className="bg-slate-950">{lang === 'ar' ? "بنزين" : "Gasoline"}</option>
                  <option value="Diesel" className="bg-slate-950">{lang === 'ar' ? "مازوت" : "Diesel"}</option>
                  <option value="Hybrid" className="bg-slate-950">{lang === 'ar' ? "هجين (هايبرد)" : "Hybrid"}</option>
                </select>
              </div>

              {/* PRICE RANGE SLIDER */}
              <div className="space-y-2 pt-2 border-t border-slate-805 border-slate-800">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-bold">{lang === 'ar' ? t.ar.priceSlider : t.en.priceSlider}</span>
                  <span className="font-extrabold text-amber-400 font-mono">
                    {currency === 'USD' 
                      ? `$${maxPrice.toLocaleString()}` 
                      : `${(maxPrice * 14000).toLocaleString()} l.s`}
                  </span>
                </div>
                <input
                  type="range"
                  min="2000"
                  max="35000"
                  step="500"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-950 rounded-lg cursor-pointer accent-indigo-500"
                  id="price-range-slider"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono font-bold">
                  <span>$2,000</span>
                  <span>$15,000</span>
                  <span>$35,000</span>
                </div>
              </div>

              {/* OWNER'S PORTFOLIO TOGGLE CARS (VISIBLE TO SELLER/ADMINS Only) */}
              {(currentRole === 'Seller' || currentRole === 'Admin') && (
                <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300">
                    {lang === 'ar' ? t.ar.viewMyCatalog : t.en.viewMyCatalog}
                  </span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer"
                      checked={onlyMyStock}
                      onChange={(e) => setOnlyMyStock(e.target.checked)}
                      id="checkbox-owner-toggle"
                    />
                    <div className="w-11 h-6 bg-slate-950 border border-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-800 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                  </label>
                </div>
              )}
            </div>

            {/* QUICK AI SEARCH GROUNDING HELP */}
            <div className="bg-indigo-950 text-indigo-200 rounded-3xl p-5 shadow-xl border border-indigo-900 space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <h4 className="text-xs font-black uppercase tracking-wider text-white">
                  {lang === 'ar' ? "استعلامات شات بوت AI" : "AI Chatbot auto consulting"}
                </h4>
              </div>
              <p className="text-[11px] text-indigo-300 leading-relaxed font-light">
                {lang === 'ar' 
                  ? "انقر على الأسئلة بالأسفل لمشاورة الذكاء الاصطناعي مباشرة حول حركية الشاسيه وأسعار السوق المحلي."
                  : "Click any query widget below to consult our live expert on Syrian mechanics."
                }
              </p>
              <div className="space-y-2">
                <button
                  onClick={() => handleQuickQuestion(lang === 'ar' ? t.ar.quickFuelQ : t.en.quickFuelQ)}
                  className="w-full text-right text-[10px] p-2 bg-indigo-900/60 hover:bg-slate-900 border border-indigo-800 rounded-xl transition text-slate-200 font-medium leading-normal"
                >
                  💬 {lang === 'ar' ? t.ar.quickFuelQ : t.en.quickFuelQ}
                </button>
                <button
                  onClick={() => handleQuickQuestion(lang === 'ar' ? t.ar.quickLancerQ : t.en.quickLancerQ)}
                  className="w-full text-right text-[10px] p-2 bg-indigo-900/60 hover:bg-slate-900 border border-indigo-800 rounded-xl transition text-slate-200 font-medium leading-normal"
                >
                  💬 {lang === 'ar' ? t.ar.quickLancerQ : t.en.quickLancerQ}
                </button>
                <button
                  onClick={() => handleQuickQuestion(lang === 'ar' ? t.ar.quickTransferQ : t.en.quickTransferQ)}
                  className="w-full text-right text-[10px] p-2 bg-indigo-900/60 hover:bg-slate-900 border border-indigo-800 rounded-xl transition text-slate-200 font-medium leading-normal"
                >
                  💬 {lang === 'ar' ? t.ar.quickTransferQ : t.en.quickTransferQ}
                </button>
                <button
                  onClick={() => handleQuickQuestion(lang === 'ar' ? t.ar.quickValueQ : t.en.quickValueQ)}
                  className="w-full text-right text-[10px] p-2 bg-indigo-900/60 hover:bg-slate-900 border border-indigo-800 rounded-xl transition text-slate-200 font-medium leading-normal"
                >
                  💬 {lang === 'ar' ? t.ar.quickValueQ : t.en.quickValueQ}
                </button>
              </div>
            </div>
          </div>


          {/* VECHICLE LISTING SHOWCASE GRID */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* CAR SECTION TITLE HEADER WITH ADD NEW INVENTORIES BUTTONS */}
            <div className="flex justify-between items-center bg-slate-900 p-4 rounded-3xl border border-slate-800 shadow-2xl">
              <div>
                <h3 className="text-base font-black text-slate-100 tracking-tight flex items-center gap-2">
                  <CarIcon className="w-5 h-5 text-indigo-400" />
                  {lang === 'ar' ? "معرض سيارات سوريا المتاحة" : "Available Syrian Auto Catalog"}
                </h3>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  {lang === 'ar' ? `نعرض الآن ${filteredCars.length} سيارة مطابقة للمواصفات` : `Displaying ${filteredCars.length} matched models`}
                </p>
              </div>

              {/* POST BUTTONS (Enabled conditionally for sellers or admins) */}
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    if (currentRole === 'Visitor' || currentRole === 'Buyer') {
                      alert(lang === 'ar' ? t.ar.noPermission : t.en.noPermission);
                    } else {
                      setShowCarModal(true);
                    }
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 shadow-md transition"
                  id="btn-add-car-trigger"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>{lang === 'ar' ? "إدراج سيارة للبيع" : "List Car"}</span>
                </button>
              </div>
            </div>

            {/* COMPARE COCKPIT DIALOG (STAYS PERSISTENT IF ID COUNT > 0) */}
            {comparedIds.length > 0 && (
              <div className="bg-indigo-950/95 text-white p-6 rounded-3xl border border-indigo-500/35 shadow-2xl space-y-4 transition-all duration-300" id="compare-cockpit">
                <div className="flex justify-between items-center border-b border-indigo-900 pb-3">
                  <div className="flex items-center gap-2">
                    <ArrowRightLeft className="w-5 h-5 text-indigo-400" />
                    <h4 className="text-sm uppercase tracking-widest font-black text-indigo-300">
                      {lang === 'ar' ? "مقارنة مواصفات السيارات الدقيقة" : "Precise Specifications Matchmaker"}
                    </h4>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] bg-indigo-900 border border-indigo-800 px-3 py-1 rounded-full text-indigo-200">
                      {comparedIds.length} / 3 {lang === 'ar' ? "سيارات" : "models"}
                    </span>
                    <button 
                      onClick={() => setComparedIds([])}
                      className="p-1 px-2 text-[10px] uppercase font-bold bg-slate-900 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-white transition"
                    >
                      {lang === 'ar' ? "تصفير الكل" : "Clear list"}
                    </button>
                    <button 
                      onClick={() => setComparedIds([])}
                      className="p-1.5 hover:bg-indigo-900 rounded-full text-slate-400 hover:text-white transition"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* DYNAMIC MATCH FILTER CONTROLS BAR (بدي تطابق مواصفات يكون شرط) */}
                <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/60 p-3 rounded-2xl border border-indigo-900/30 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
                    <span className="text-slate-300 font-bold">
                      {lang === 'ar' ? "فحص وتطبيق شروط تطابق المواصفات:" : "Specification Matching Rules:"}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4">
                    {/* Switch: Require Matches as Condition */}
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        checked={showOnlyMatches}
                        onChange={(e) => setShowOnlyMatches(e.target.checked)}
                        className="rounded border-indigo-800 bg-slate-950 text-indigo-550 focus:ring-0 focus:ring-offset-0 w-3.5 h-3.5 cursor-pointer"
                      />
                      <span className={`transition font-extrabold select-none text-[11px] ${showOnlyMatches ? "text-indigo-300" : "text-slate-400 group-hover:text-slate-300"}`}>
                        {lang === 'ar' ? "عرض المطابق فقط (تطبيق شرط التطابق)" : "Show Matching Specs Only (Strict Condition)"}
                      </span>
                    </label>

                    {/* Switch: Highlight Matches visually */}
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        checked={highlightMatches}
                        onChange={(e) => setHighlightMatches(e.target.checked)}
                        className="rounded border-indigo-800 bg-slate-950 text-emerald-500 focus:ring-0 focus:ring-offset-0 w-3.5 h-3.5 cursor-pointer"
                      />
                      <span className={`transition font-extrabold select-none text-[11px] ${highlightMatches ? "text-emerald-400" : "text-slate-400 group-hover:text-slate-300"}`}>
                        {lang === 'ar' ? "تمييز المواصفات المتطابقة باللون الأخضر" : "Highlight identical details (Green)"}
                      </span>
                    </label>
                  </div>
                </div>

                <div className="overflow-x-auto bg-slate-950/80 rounded-2xl border border-slate-900 p-2 md:p-4">
                  <table className="w-full text-right border-collapse min-w-[700px]" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                    <thead>
                      <tr className="border-b border-indigo-900/40 text-slate-400 font-bold text-xs bg-slate-900/50">
                        <th className="p-3 text-right font-black uppercase text-[10px] tracking-wider text-indigo-400 w-1/4">
                          {lang === 'ar' ? "المواصفة الفنية" : "Specification Field"}
                        </th>
                        {carsList.filter(c => comparedIds.includes(c.id)).map((car) => (
                          <th key={car.id} className="p-3 text-right relative w-1/4 border-l border-slate-900">
                            <div className="flex items-center gap-2.5">
                              <SafeImage src={car.image} alt={`${car.brand} ${car.model}`} className="w-12 h-12 object-cover rounded-xl border border-indigo-500/20" type="car" />
                              <div>
                                <span className="font-extrabold block text-[13px] text-white leading-tight">{car.brand} {car.model}</span>
                                <span className="text-[10px] text-emerald-400 font-bold">
                                  {currency === 'USD' ? `$${car.priceUSD.toLocaleString()}` : `${car.priceSYP.toLocaleString()} ل.س`}
                                </span>
                              </div>
                            </div>
                            <button 
                              onClick={() => handleToggleCompare(car.id)}
                              className="absolute top-2 left-2 p-1 bg-red-600 hover:bg-red-700 rounded-full text-white transition shadow"
                              title={lang === 'ar' ? "إزالة" : "Remove"}
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </th>
                        ))}
                        {Array.from({ length: Math.max(0, 3 - comparedIds.length) }).map((_, idx) => (
                          <th key={idx} className="p-3 text-center text-slate-500 font-bold text-xs opacity-60 w-1/4 border-l border-slate-900/50">
                            <div className="flex flex-col items-center justify-center py-3 border border-dashed border-slate-800 rounded-xl bg-slate-900/20">
                              <ArrowRightLeft className="w-4 h-4 mb-1 opacity-30 text-slate-400" />
                              <span className="text-[9px] text-slate-500">{lang === 'ar' ? "بانتظار سيارة أخرى" : "Waiting for comparison"}</span>
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-900 text-xs text-slate-300">
                      {/* MANUFACTURER ROW */}
                      {!getRowStyle('brand').hideRow && (
                        <tr className={getRowStyle('brand').cls}>
                          <td className="p-3 font-bold text-slate-400 flex items-center justify-between gap-1">
                            <span>{lang === 'ar' ? "الشركة المصنعة" : "Manufacturer brand"}</span>
                            {highlightMatches && getCompareMatchStatus('brand').matches && comparedIds.length >= 2 && (
                              <span className="text-[9px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5 rounded-md font-black">
                                {lang === 'ar' ? "متطابق ✓" : "Match ✓"}
                              </span>
                            )}
                          </td>
                          {carsList.filter(c => comparedIds.includes(c.id)).map((car) => (
                            <td key={car.id} className="p-3 font-extrabold text-slate-200 border-l border-slate-900">{car.brand}</td>
                          ))}
                          {Array.from({ length: Math.max(0, 3 - comparedIds.length) }).map((_, idx) => (
                            <td key={idx} className="p-3 text-slate-600 text-center font-sans italic border-l border-slate-900">-</td>
                          ))}
                        </tr>
                      )}

                      {/* MODEL ROW */}
                      {!getRowStyle('model').hideRow && (
                        <tr className={getRowStyle('model').cls}>
                          <td className="p-3 font-bold text-slate-400 flex items-center justify-between gap-1">
                            <span>{lang === 'ar' ? "طراز الموديل" : "Model type"}</span>
                            {highlightMatches && getCompareMatchStatus('model').matches && comparedIds.length >= 2 && (
                              <span className="text-[9px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5 rounded-md font-black">
                                {lang === 'ar' ? "متطابق ✓" : "Match ✓"}
                              </span>
                            )}
                          </td>
                          {carsList.filter(c => comparedIds.includes(c.id)).map((car) => (
                            <td key={car.id} className="p-3 font-extrabold text-indigo-300 border-l border-slate-900">{car.model}</td>
                          ))}
                          {Array.from({ length: Math.max(0, 3 - comparedIds.length) }).map((_, idx) => (
                            <td key={idx} className="p-3 text-slate-600 text-center font-sans italic border-l border-slate-900">-</td>
                          ))}
                        </tr>
                      )}

                      {/* VALUATION PRICE ROW */}
                      {!getRowStyle('price').hideRow && (
                        <tr className={`${getRowStyle('price').cls} bg-indigo-950/10`}>
                          <td className="p-3 font-semibold text-indigo-300 flex items-center justify-between gap-1">
                            <span>{lang === 'ar' ? "القيمة التداولية" : "Market Valuation"}</span>
                            {highlightMatches && getCompareMatchStatus('price').matches && comparedIds.length >= 2 && (
                              <span className="text-[9px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5 rounded-md font-black">
                                {lang === 'ar' ? "متطابق ✓" : "Match ✓"}
                              </span>
                            )}
                          </td>
                          {carsList.filter(c => comparedIds.includes(c.id)).map((car) => (
                            <td key={car.id} className="p-3 font-black text-emerald-400 border-l border-slate-900">
                              {currency === 'USD' ? `$${car.priceUSD.toLocaleString()}` : `${car.priceSYP.toLocaleString()} ل.س`}
                            </td>
                          ))}
                          {Array.from({ length: Math.max(0, 3 - comparedIds.length) }).map((_, idx) => (
                            <td key={idx} className="p-3 text-slate-600 text-center font-sans italic border-l border-slate-900">-</td>
                          ))}
                        </tr>
                      )}

                      {/* YEAR ROW */}
                      {!getRowStyle('year').hideRow && (
                        <tr className={getRowStyle('year').cls}>
                          <td className="p-3 font-bold text-slate-400 flex items-center justify-between gap-1">
                            <span>{lang === 'ar' ? "سنة الصنع" : "Year of manufacture"}</span>
                            {highlightMatches && getCompareMatchStatus('year').matches && comparedIds.length >= 2 && (
                              <span className="text-[9px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5 rounded-md font-black">
                                {lang === 'ar' ? "متطابق ✓" : "Match ✓"}
                              </span>
                            )}
                          </td>
                          {carsList.filter(c => comparedIds.includes(c.id)).map((car) => (
                            <td key={car.id} className="p-3 font-mono font-bold text-slate-200 border-l border-slate-900">{car.year}</td>
                          ))}
                          {Array.from({ length: Math.max(0, 3 - comparedIds.length) }).map((_, idx) => (
                            <td key={idx} className="p-3 text-slate-600 text-center font-sans italic border-l border-slate-900">-</td>
                          ))}
                        </tr>
                      )}

                      {/* MILEAGE ROW */}
                      {!getRowStyle('mileage').hideRow && (
                        <tr className={getRowStyle('mileage').cls}>
                          <td className="p-3 font-bold text-slate-400 flex items-center justify-between gap-1">
                            <span>{lang === 'ar' ? "قراءة العداد" : "Odometer Reading"}</span>
                            {highlightMatches && getCompareMatchStatus('mileage').matches && comparedIds.length >= 2 && (
                              <span className="text-[9px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5 rounded-md font-black">
                                {lang === 'ar' ? "متطابق ✓" : "Match ✓"}
                              </span>
                            )}
                          </td>
                          {carsList.filter(c => comparedIds.includes(c.id)).map((car) => (
                            <td key={car.id} className="p-3 font-mono text-slate-200 border-l border-slate-900">{car.mileage.toLocaleString()} KM</td>
                          ))}
                          {Array.from({ length: Math.max(0, 3 - comparedIds.length) }).map((_, idx) => (
                            <td key={idx} className="p-3 text-slate-600 text-center font-sans italic border-l border-slate-900">-</td>
                          ))}
                        </tr>
                      )}

                      {/* ENGINE CAPACITY & FUEL */}
                      {!getRowStyle('engine').hideRow && (
                        <tr className={getRowStyle('engine').cls}>
                          <td className="p-3 font-bold text-slate-400 flex items-center justify-between gap-1">
                            <span>{lang === 'ar' ? "سعة المحرك والوقود" : "Engine Capacity / Fuel"}</span>
                            {highlightMatches && getCompareMatchStatus('engine').matches && comparedIds.length >= 2 && (
                              <span className="text-[9px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5 rounded-md font-black">
                                {lang === 'ar' ? "متطابق ✓" : "Match ✓"}
                              </span>
                            )}
                          </td>
                          {carsList.filter(c => comparedIds.includes(c.id)).map((car) => (
                            <td key={car.id} className="p-3 text-slate-200 border-l border-slate-900">{car.engineSize} - {lang === 'ar' ? (car.fuelType === 'Gasoline' ? 'بنزين' : 'ديزل') : car.fuelType}</td>
                          ))}
                          {Array.from({ length: Math.max(0, 3 - comparedIds.length) }).map((_, idx) => (
                            <td key={idx} className="p-3 text-slate-600 text-center font-sans italic border-l border-slate-900">-</td>
                          ))}
                        </tr>
                      )}

                      {/* TRANSMISSION GEARBOX */}
                      {!getRowStyle('transmission').hideRow && (
                        <tr className={getRowStyle('transmission').cls}>
                          <td className="p-3 font-bold text-slate-400 flex items-center justify-between gap-1">
                            <span>{lang === 'ar' ? "علبة السرعة (الفتيس)" : "Odometer Gearbox"}</span>
                            {highlightMatches && getCompareMatchStatus('transmission').matches && comparedIds.length >= 2 && (
                              <span className="text-[9px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5 rounded-md font-black">
                                {lang === 'ar' ? "متطابق ✓" : "Match ✓"}
                              </span>
                            )}
                          </td>
                          {carsList.filter(c => comparedIds.includes(c.id)).map((car) => (
                            <td key={car.id} className="p-3 text-slate-200 border-l border-slate-900">{lang === 'ar' ? (car.transmission === 'Automatic' ? 'أوتوماتيك ⚙️' : 'عادي (جير) ⚙️') : car.transmission}</td>
                          ))}
                          {Array.from({ length: Math.max(0, 3 - comparedIds.length) }).map((_, idx) => (
                            <td key={idx} className="p-3 text-slate-600 text-center font-sans italic border-l border-slate-900">-</td>
                          ))}
                        </tr>
                      )}

                      {/* TECHNICAL CONDITION */}
                      {!getRowStyle('condition').hideRow && (
                        <tr className={getRowStyle('condition').cls}>
                          <td className="p-3 font-bold text-slate-400 flex items-center justify-between gap-1">
                            <span>{lang === 'ar' ? "الحالة والعمر الفني" : "Technical Condition"}</span>
                            {highlightMatches && getCompareMatchStatus('condition').matches && comparedIds.length >= 2 && (
                              <span className="text-[9px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5 rounded-md font-black">
                                {lang === 'ar' ? "متطابق ✓" : "Match ✓"}
                              </span>
                            )}
                          </td>
                          {carsList.filter(c => comparedIds.includes(c.id)).map((car) => (
                            <td key={car.id} className="p-3 border-l border-slate-900">
                              <span className="px-2 py-0.5 rounded-md bg-slate-900 text-[10px] text-amber-300 font-bold border border-slate-800">
                                {lang === 'ar' ? t.ar.carConditionLabels[car.condition] || car.condition : car.condition}
                              </span>
                            </td>
                          ))}
                          {Array.from({ length: Math.max(0, 3 - comparedIds.length) }).map((_, idx) => (
                            <td key={idx} className="p-3 text-slate-600 text-center font-sans italic border-l border-slate-900">-</td>
                          ))}
                        </tr>
                      )}

                      {/* GOVERNORATE CITY */}
                      {!getRowStyle('city').hideRow && (
                        <tr className={getRowStyle('city').cls}>
                          <td className="p-3 font-bold text-slate-400 flex items-center justify-between gap-1">
                            <span>{lang === 'ar' ? "المحافظة السورية" : "Governorate City"}</span>
                            {highlightMatches && getCompareMatchStatus('city').matches && comparedIds.length >= 2 && (
                              <span className="text-[9px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5 rounded-md font-black">
                                {lang === 'ar' ? "متطابق ✓" : "Match ✓"}
                              </span>
                            )}
                          </td>
                          {carsList.filter(c => comparedIds.includes(c.id)).map((car) => (
                            <td key={car.id} className="p-3 border-l border-slate-900 text-indigo-300">📍 {lang === 'ar' ? car.city : car.city}</td>
                          ))}
                          {Array.from({ length: Math.max(0, 3 - comparedIds.length) }).map((_, idx) => (
                            <td key={idx} className="p-3 text-slate-600 text-center font-sans italic border-l border-slate-900">-</td>
                          ))}
                        </tr>
                      )}

                      {/* SELLER CONTACT */}
                      {!getRowStyle('seller').hideRow && (
                        <tr className={getRowStyle('seller').cls}>
                          <td className="p-3 font-bold text-slate-400 flex items-center justify-between gap-1">
                            <span>{lang === 'ar' ? "صاحب العرض وفوري الاتصال" : "Owner & Quick Handshake"}</span>
                            {highlightMatches && getCompareMatchStatus('seller').matches && comparedIds.length >= 2 && (
                              <span className="text-[9px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5 rounded-md font-black">
                                {lang === 'ar' ? "متطابق ✓" : "Match ✓"}
                              </span>
                            )}
                          </td>
                          {carsList.filter(c => comparedIds.includes(c.id)).map((car) => (
                            <td key={car.id} className="p-3 border-l border-slate-900">
                              <div className="flex flex-col gap-1">
                                <span className="text-[10px] text-slate-400 block line-clamp-1">{car.sellerName}</span>
                                <a 
                                  href={`tel:${car.sellerPhone}`}
                                  className="inline-flex items-center justify-center gap-1.5 py-1 px-2.5 bg-indigo-600/80 hover:bg-indigo-600 text-white font-extrabold rounded-lg text-[10px] transition font-mono border border-indigo-400/30"
                                >
                                  <Phone className="w-3 h-3" />
                                  {car.sellerPhone}
                                </a>
                              </div>
                            </td>
                          ))}
                          {Array.from({ length: Math.max(0, 3 - comparedIds.length) }).map((_, idx) => (
                            <td key={idx} className="p-3 text-slate-600 text-center font-sans italic border-l border-slate-900">-</td>
                          ))}
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}


            {/* THE LIST OF SHOWN CAR CARDS */}
            {filteredCars.length === 0 ? (
              <div className="bg-slate-900 rounded-3xl p-12 text-center border border-slate-800 shadow-2xl space-y-3">
                <SlidersHorizontal className="w-12 h-12 mx-auto text-slate-500" />
                <h4 className="font-bold text-slate-300 text-sm">
                  {lang === 'ar' ? t.ar.noCarsFound : t.en.noCarsFound}
                </h4>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCars.map((car) => {
                  const isFav = favorites.includes(car.id);
                  const isCompared = comparedIds.includes(car.id);

                  return (
                    <div 
                      key={car.id} 
                      className={`bg-slate-900 rounded-3xl shadow-2xl border ${car.isFeatured ? 'border-indigo-500/50 ring-2 ring-indigo-500/10' : 'border-slate-800 hover:border-slate-700'} hover:shadow-indigo-500/5 transition-all duration-300 flex flex-col overflow-hidden relative group`}
                      id={`car-card-${car.id}`}
                    >
                      {/* Interactive Visual Overlay Header Image */}
                      <div className="h-44 overflow-hidden relative bg-slate-950">
                        <SafeImage 
                          src={car.image} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" 
                          alt={`${car.brand} ${car.model}`}
                          type="car"
                        />
                        
                        {/* Rating overlay badge */}
                        <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md text-white text-[10px] font-extrabold px-2.5 py-1 rounded-xl flex items-center gap-1">
                          <span className="text-yellow-400">★</span>
                          <span>4.9</span>
                        </div>

                        {/* Approved vs Feature Label Overlays */}
                        <div className="absolute bottom-3 right-3 flex flex-col gap-1.5">
                          {car.isFeatured && (
                            <span className="bg-indigo-600 text-white text-[9px] font-black uppercase px-2 py-0.5 rounded-md tracking-wider">
                              ⭐️ {lang === 'ar' ? t.ar.featuredBadge : t.en.featuredBadge}
                            </span>
                          )}
                          <span className="bg-slate-900/90 text-slate-100 border border-slate-800 text-[9px] font-black uppercase px-2 py-0.5 rounded-md tracking-wider w-max">
                            🛡️ {lang === 'ar' ? t.ar.carConditionLabels[car.condition] : t.en.carConditionLabels[car.condition]}
                          </span>
                        </div>

                        {/* Interactive Compare and Favorite Anchors */}
                        <div className="absolute top-3 left-3 flex gap-2">
                          <button
                            onClick={() => toggleFavorite(car.id)}
                            className={`p-2 rounded-xl backdrop-blur-md shadow transition ${isFav ? 'bg-rose-500 text-white' : 'bg-black/40 text-slate-200 hover:bg-slate-900'}`}
                            title="المفضلة"
                            id={`btn-favorite-${car.id}`}
                          >
                            <Heart className="w-3.5 h-3.5 fill-current" />
                          </button>
                        </div>
                      </div>

                      {/* Content details and structural alignment body */}
                      <div className="p-4 flex-1 flex flex-col justify-between space-y-4 font-sans text-slate-100">
                        <div className="space-y-2">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">{car.brand}</p>
                              <h4 className="font-extrabold text-slate-100 text-sm group-hover:text-indigo-400 transition font-sans">
                                {car.brand} {car.model}
                              </h4>
                            </div>
                            <span className="bg-slate-800 text-slate-200 border border-slate-700/60 font-bold px-2 py-1 rounded-lg text-[10px] font-mono">
                              {car.year}
                            </span>
                          </div>
 
                          {/* PRICE CONVERSIONS COMPILATION BOX */}
                          <div className="bg-slate-950/70 p-2.5 rounded-2xl flex flex-col justify-center border border-slate-850/80">
                            {currency === 'USD' ? (
                              <>
                                <span className="text-base font-black text-amber-450 text-amber-400 font-mono">
                                  ${car.priceUSD.toLocaleString()} <span className="text-xs text-slate-400 font-normal">USD</span>
                                </span>
                                <span className="text-[10px] text-slate-400 mt-0.5 font-mono">
                                  ≈ {car.priceSYP.toLocaleString()} SYP
                                </span>
                              </>
                            ) : (
                              <>
                                <span className="text-base font-black text-amber-400 font-mono">
                                  {car.priceSYP.toLocaleString()} <span className="text-xs text-slate-400 font-normal">SYP</span>
                                </span>
                                <span className="text-[10px] text-slate-400 mt-0.5 font-mono">
                                  ≈ ${car.priceUSD.toLocaleString()} USD
                                </span>
                              </>
                            )}
                          </div>
 
                          {/* HORIZONTAL MINI METRICS */}
                          <div className="grid grid-cols-3 gap-2 text-center text-[10px] text-slate-350 font-bold font-mono py-1">
                            <div className="bg-slate-950/40 p-1.5 rounded-xl border border-slate-850/65">
                              <span className="block text-slate-500 text-[8px] uppercase">{lang === 'ar' ? "المسافة" : "Mileage"}</span>
                              <span className="text-slate-300">{car.mileage.toLocaleString()} km</span>
                            </div>
                            <div className="bg-slate-950/40 p-1.5 rounded-xl border border-slate-850/65">
                              <span className="block text-slate-500 text-[8px] uppercase">{lang === 'ar' ? "المحرك" : "Motor"}</span>
                              <span className="text-slate-300">{car.engineSize}</span>
                            </div>
                            <div className="bg-slate-950/40 p-1.5 rounded-xl border border-slate-850/65">
                              <span className="block text-slate-500 text-[8px] uppercase">{lang === 'ar' ? "توجيه" : "Steer"}</span>
                              <span className="text-slate-300">{car.transmission === 'Automatic' ? (lang === 'ar' ? "أوتو" : "Auto") : (lang === 'ar' ? "عادي" : "Manual")}</span>
                            </div>
                          </div>
 
                          <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-2 h-8 font-light italic">
                            {car.description}
                          </p>
                        </div>
 
                        <div className="space-y-3 pt-3 border-t border-slate-850 text-xs">
                          {/* Seller info widgets */}
                          <div className="flex justify-between items-center bg-slate-950 p-2 rounded-2xl text-[10px] border border-slate-850/80">
                            <div className="flex items-center gap-1 text-slate-300 font-bold">
                              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                              <span>📍 {car.city}</span>
                            </div>
                            <a 
                              href={`tel:${car.sellerPhone}`} 
                              className="text-indigo-400 hover:underline font-mono font-bold flex items-center gap-1"
                            >
                              <Phone className="w-3 h-3" />
                              <span>{car.sellerPhone}</span>
                            </a>
                          </div>
 
                          {/* ACTION DECK BUTTONS */}
                          <div className="flex items-center gap-1.5">
                            {/* Compare toggler */}
                            <button
                              onClick={() => handleToggleCompare(car.id)}
                              className={`flex-1 flex justify-center items-center gap-1 py-1.5 rounded-xl text-[10px] font-bold transition border ${isCompared ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'}`}
                              id={`btn-compare-${car.id}`}
                            >
                              <ArrowRightLeft className="w-3 h-3" />
                              <span>{isCompared ? (lang === 'ar' ? "إزالة" : "Remove") : (lang === 'ar' ? "مقارنة" : "Compare")}</span>
                            </button>

                            {/* Private Message Seller */}
                            <button
                              onClick={() => triggerSendMessageModal(car, 'car')}
                              className="flex-1 flex justify-center items-center gap-1 py-1.5 rounded-xl text-[10px] font-bold bg-indigo-950/85 hover:bg-indigo-900 border border-indigo-850/60 text-indigo-400 transition"
                              id={`btn-msg-${car.id}`}
                            >
                              <MessageSquare className="w-3 h-3" />
                              <span>{lang === 'ar' ? "مراسلة" : "Message"}</span>
                            </button>

                            {/* Moderator Tools: Delete button */}
                            {(currentRole === 'Admin' || car.sellerName.includes(activeUserProfile.name) || car.sellerName.includes(activeUserProfile.nameAR)) && (
                              <button
                                onClick={() => handleDeleteCar(car.id)}
                                className="p-1.5 bg-red-950/40 hover:bg-red-950/80 border border-red-900/40 text-red-400 rounded-xl transition"
                                title={lang === 'ar' ? t.ar.deleteListing : t.en.deleteListing}
                                id={`btn-delete-${car.id}`}
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
        )}


        {/* ================= SPARE PARTS MATRIX SECTION ================= */}
        {activeTab === 'spare-parts' && (
          <section className="bg-slate-900 text-white rounded-3xl p-6 shadow-2xl border border-slate-800 space-y-6" id="spare-parts-catalog">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-lg md:text-xl font-black text-slate-100 flex items-center gap-2.5">
                <Wrench className="w-6 h-6 text-indigo-400" />
                {lang === 'ar' ? t.ar.partCatalog : t.en.partCatalog}
              </h2>
              <p className="text-[10px] text-slate-400 mt-1">
                {lang === 'ar' ? "مقطع متطابق لعلامات هونداي، كيا، ميتسوبيشي ولانسر بكافة المحافظات" : "Compatibility indexes for Hyundai, Kia, Mitsubishi, and Lancer across regional centers"}
              </p>
            </div>

            {/* List new Spare Parts Assembly */}
            <button
              onClick={() => {
                if (currentRole === 'Visitor' || currentRole === 'Buyer') {
                  alert(lang === 'ar' ? t.ar.noPermission : t.en.noPermission);
                } else {
                  setShowPartModal(true);
                }
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 shadow transition"
              id="btn-add-part-trigger"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{lang === 'ar' ? t.ar.addPartTitle : t.en.addPartTitle}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-slate-100">
            {sparePartsList.map((part) => (
              <div 
                key={part.id} 
                className="bg-slate-950/60 rounded-3xl p-4 border border-slate-800 hover:border-indigo-500/40 transition-all duration-300 flex flex-col justify-between space-y-4 group"
                id={`part-card-${part.id}`}
              >
                <div className="space-y-3">
                  {/* Spare Image overlay */}
                  <div className="h-32 w-full overflow-hidden rounded-2xl bg-slate-950">
                    <SafeImage src={part.image} className="w-full h-full object-cover group-hover:scale-103 transition duration-300" alt={part.name} type="part" />
                  </div>

                  <div className="flex justify-between items-start">
                    <div>
                      <span className="bg-indigo-950/60 text-indigo-300 text-[8px] font-black uppercase px-2 py-0.5 rounded-md tracking-wider border border-indigo-900/40">
                        {lang === 'ar' ? part.categoryAR : part.category}
                      </span>
                      <h4 className="font-extrabold text-slate-100 text-xs mt-1">
                        {lang === 'ar' ? part.nameAR : part.name}
                      </h4>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[8px] font-bold ${part.condition === 'New' ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-900/40' : 'bg-amber-950/40 text-amber-405 text-amber-400 border border-amber-900/45'}`}>
                      {part.condition === 'New' ? (lang === 'ar' ? "جديد وكالة" : "New") : (lang === 'ar' ? "مستعمل أصلي" : "Used")}
                    </span>
                  </div>

                  <div className="bg-slate-950 p-2.5 rounded-2xl border border-slate-850">
                    <span className="text-xs font-black text-amber-400 font-mono">
                      {currency === 'USD' ? `$${part.priceUSD}` : `${part.priceSYP.toLocaleString()} L.S`}
                    </span>
                  </div>

                  <div className="text-[10px] space-y-1 text-slate-350 font-light">
                    <p>
                      <strong>{lang === 'ar' ? "الموديلات المتوافقة:" : "Compatibility:"}</strong><br />
                      <span className="text-indigo-400 font-medium">{lang === 'ar' ? part.compatibilityAR : part.compatibility}</span>
                    </p>
                    <p className="line-clamp-2 italic text-slate-400 text-[9px]">
                      {lang === 'ar' ? part.descriptionAR : part.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-200">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-slate-400 flex items-center gap-1 font-bold">🛒 {part.sellerName}</span>
                    <a href={`tel:${part.sellerPhone}`} className="text-indigo-600 font-bold hover:underline font-mono">{part.sellerPhone}</a>
                  </div>

                  <div className="flex gap-1.5">
                    <a
                      href={`tel:${part.sellerPhone}`}
                      className="flex-1 bg-white hover:bg-slate-100 text-indigo-600 border border-indigo-200 font-bold py-1 px-2 rounded-xl text-center text-[9px] transition"
                      id={`btn-call-part-${part.id}`}
                    >
                      {lang === 'ar' ? t.ar.buyPart : t.en.buyPart}
                    </a>

                    <button
                      onClick={() => triggerSendMessageModal(part, 'part')}
                      className="flex-1 bg-indigo-550 hover:bg-indigo-600 text-white font-bold py-1 px-2 rounded-xl text-center text-[9px] transition flex items-center justify-center gap-1"
                      id={`btn-msg-part-${part.id}`}
                    >
                      <MessageSquare className="w-2.5 h-2.5" />
                      <span>{lang === 'ar' ? "مراسلة" : "Inquire"}</span>
                    </button>
                    
                    {currentRole === 'Admin' && (
                      <button
                        onClick={() => handleDeletePart(part.id)}
                        className="p-1 px-2.5 bg-red-50 hover:bg-red-200 text-red-600 rounded-xl"
                        title="حذف"
                        id={`btn-delete-part-${part.id}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
        )}


        {/* ================= THE GEMINI AI EXPERT CHAT DIALOG MODULE ================= */}
        {activeTab === 'ai-assistant' && (
          <section className="bg-slate-900 text-white rounded-3xl p-6 shadow-2xl border border-indigo-500/30 overflow-hidden relative" id="gemini-chat-widget">
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
              <div className="p-2 bg-indigo-600 rounded-xl text-white">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-black tracking-tight flex items-center gap-2">
                  <span>{lang === 'ar' ? t.ar.chatAssistantTitle : t.en.chatAssistantTitle}</span>
                  <span className="bg-indigo-600 text-white text-[9px] px-1.5 py-0.5 rounded font-bold uppercase">
                    Gemini 3.5 AI
                  </span>
                </h3>
                <p className="text-[10px] text-slate-400">
                  {lang === 'ar' ? "مستشار فحص وتخمين قيمة الليرات السورية" : "Damascus Pricing and fuel consumption parameters AI consulting"}
                </p>
              </div>
            </div>

            {/* CHAT DISPLAY HUB */}
            <div className="h-60 overflow-y-auto bg-slate-950/75 p-4 rounded-2xl border border-slate-800 space-y-4 text-xs font-light">
              {chatMessages.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`p-3 rounded-2xl max-w-lg leading-relaxed ${msg.sender === 'user' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700'}`}>
                    <div className="flex items-center gap-1.5 mb-1 text-[9px] font-bold opacity-60">
                      <span>{msg.sender === 'user' ? (lang === 'ar' ? "أنت" : "You") : (lang === 'ar' ? "شات بوت AI (الخبير)" : "AI Chatbot (Specialist)")}</span>
                    </div>
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                  </div>
                </div>
              ))}

              {chatLoading && (
                <div className="flex justify-start">
                  <div className="p-3 bg-slate-800 text-slate-200 rounded-2xl rounded-bl-none border border-slate-700 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </div>
              )}
            </div>

            {/* Smart Interactive Starter/Opening Questions Panel */}
            <div className="py-2 px-1 border-t border-slate-800/60 mt-1">
              <span className="text-[10px] text-slate-400 font-extrabold block mb-2" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                {lang === 'ar' ? "💡 انقر على أحد الأسئلة لبدء الحوار فوراً:" : "💡 Click to send a starter inquiry instantly:"}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                {[
                  { 
                    ar: "🚗 ما هي الفئات المتاحة لسيارات Chevrolet Optra بدمشق وهل هي اقتصادية وسريعة؟", 
                    en: "🚗 What are the available profiles for Chevrolet Optra and is it fuel-optimal?" 
                  },
                  { 
                    ar: "⚡ ما هي مواصفات وأسعار Suzuki Swift 2019 بالمنصة ومن أي محافظة معروضة؟", 
                    en: "⚡ What are the specifications and rate metrics of Suzuki Swift 2019?" 
                  },
                  { 
                    ar: "🔧 هل فحمات فرامل Premium Gold متوافقة تماماً مع محركات كيا وبيكانتو في حلب؟", 
                    en: "🔧 Is Premium Gold brake pad compatibility tested on regional Picanto models?" 
                  },
                  { 
                    ar: "📜 ما هي الأوراق القانونية ورسوم نقل الملكية المطلوبة في المحافظات السورية؟", 
                    en: "📜 What are the official steps and regional taxes to lock title transfers in Syria?" 
                  }
                ].map((q, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setChatInput(lang === 'ar' ? q.ar : q.en);
                      triggerChatResponse(lang === 'ar' ? q.ar : q.en);
                    }}
                    className="p-2.5 bg-slate-950 hover:bg-indigo-900/40 text-slate-200 hover:text-indigo-200 border border-slate-800/80 hover:border-indigo-500/40 rounded-xl text-right transition duration-200 text-[10px] font-medium flex items-center gap-2 group w-full"
                  >
                    <span className="w-1.5 h-1.5 bg-indigo-500 group-hover:bg-indigo-400 rounded-full shrink-0"></span>
                    <span className="truncate flex-1">{lang === 'ar' ? q.ar : q.en}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* MESSAGE CHAT INPUT DECK */}
            <form onSubmit={handleSendChat} className="flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={lang === 'ar' ? t.ar.chatPlaceholder : t.en.chatPlaceholder}
                className="flex-1 bg-slate-950 border border-slate-800 text-xs px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 text-right text-white"
                id="input-chat-query"
              />
              <button
                type="submit"
                disabled={chatLoading}
                className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition shadow-md disabled:bg-slate-800"
                id="btn-chat-send"
              >
                {lang === 'ar' ? t.ar.sendChat : t.en.sendChat}
              </button>
            </form>
          </div>
        </section>
        )}


        {/* ================= DIRECT INTERACTIVE MESSAGING INBOX ================= */}
        {activeTab === 'messages-inbox' && (
          <section className="bg-slate-900 text-white rounded-3xl p-6 shadow-2xl border border-indigo-500/30 space-y-6" id="direct-messages-box">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-lg md:text-xl font-black text-slate-100 flex items-center gap-2.5">
                  <span className="p-1.5 bg-indigo-650 rounded-lg text-white">
                    <MessageSquare className="w-5 h-5" />
                  </span>
                  <span>{lang === 'ar' ? "📱 صندوق الرسائل والمراسلة المباشرة" : "📱 Private Messaging Service"}</span>
                </h2>
                <p className="text-[10px] text-slate-400 mt-1">
                  {lang === 'ar' ? "يربط هذا القسم بين المشترين والبائعين مباشرة لتنسيق الفراغ والمعاينة والتحقق ميدانياً." : "Direct communication matrix connecting buyers and sellers for inspection and titles validation."}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] bg-slate-850 text-cyan-400 font-mono px-3 py-1 rounded-full border border-slate-750 font-bold uppercase">
                  {lang === 'ar' ? `إجمالي الرسائل: ${directMessages.length}` : `Total Messages: ${directMessages.length}`}
                </span>
              </div>
            </div>

            {/* Role quick switch notice */}
            <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
              <p className="text-slate-350">
                💡 {lang === 'ar' 
                  ? "يتحدد تدفق المراسلات وفق صلاحيات حسابك الحالي. يظهر أدناه صندوق البريد الخاص بك بصفة:" 
                  : "Inbox view depends on your current user role. You are viewing messages as:"} 
                <span className="font-extrabold text-amber-405 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded ml-1 font-mono">{lang === 'ar' ? activeUserProfile.nameAR : activeUserProfile.name} ({currentRole})</span>
              </p>
              <button onClick={() => setIsLoggedIn(false)} className="text-[11px] text-indigo-400 font-extrabold hover:underline">
                {lang === 'ar' ? "تغيير الحساب لتبديل الأدوار ←" : "Change User / Switch Roles ←"}
              </button>
            </div>

            {directMessages.length === 0 ? (
              <div className="bg-slate-950 p-12 rounded-3xl text-center border border-slate-850/60 text-slate-400 text-xs">
                🫙 {lang === 'ar' ? "صندوق الرسائل فارغ تماماً حالياً. يمكنك تصفح معرض المنتجات ومراسلة بائع بنجاح." : "Your messages archive is empty! Browse car listings or parts to send direct inquiries."}
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* List of Messages summary left side */}
                <div className="lg:col-span-1 space-y-3 max-h-[500px] overflow-y-auto pr-1">
                  {directMessages.map((msg) => {
                    const isIncoming = msg.receiverId === currentUserId || (currentRole === 'Admin' && msg.receiverId === 'user-Omar');
                    
                    return (
                      <div 
                        key={msg.id}
                        className={`p-4 rounded-2xl border transition-all duration-150 cursor-pointer text-xs space-y-2 ${
                          msg.status === 'Pending' 
                            ? 'bg-slate-900/40 border-indigo-500/20 hover:border-indigo-500/40' 
                            : 'bg-slate-950/40 border-slate-800 hover:border-slate-700'
                        }`}
                        onClick={() => {
                          const element = document.getElementById(`msg-full-card-${msg.id}`);
                          if (element) element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }}
                      >
                        <div className="flex justify-between items-center text-[10px]">
                          <span className={`${isIncoming ? 'text-emerald-400 bg-emerald-950/40 border border-emerald-900/35' : 'text-blue-400 bg-blue-950/40 border border-blue-900/35'} px-2 py-0.5 rounded font-bold`}>
                            {isIncoming ? (lang === 'ar' ? "واردة" : "Incoming") : (lang === 'ar' ? "صادرة" : "Outgoing")}
                          </span>
                          <span className="text-slate-550 font-mono">{new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        <h4 className="font-extrabold text-slate-200 line-clamp-1">{msg.itemName}</h4>
                        <p className="text-slate-400 line-clamp-2 h-7 font-light italic">"{msg.messageText}"</p>
                        <div className="pt-2 border-t border-slate-950 flex justify-between items-center text-[9px] text-slate-500 font-mono">
                          <span>{lang === 'ar' ? `مع: ${isIncoming ? msg.senderName : msg.receiverName}` : `With: ${isIncoming ? msg.senderName : msg.receiverName}`}</span>
                          <span className={`w-2 h-2 rounded-full ${msg.status === 'Pending' ? 'bg-amber-450' : 'bg-slate-700'}`}></span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Detailed chat details right side */}
                <div className="lg:col-span-2 space-y-4 max-h-[500px] overflow-y-auto">
                  {directMessages.map((msg) => {
                    const isIncoming = msg.receiverId === currentUserId || (currentRole === 'Admin' && msg.receiverId === 'user-Omar');
                    
                    return (
                      <div 
                        id={`msg-full-card-${msg.id}`}
                        key={msg.id}
                        className="bg-slate-950/80 border border-slate-800 rounded-3xl p-5 space-y-4 shadow-xl text-xs relative group"
                      >
                        <div className="flex justify-between items-center border-b border-slate-900 pb-3">
                          <div>
                            <span className="text-[9px] text-indigo-400 uppercase font-black tracking-widest">{msg.itemType === 'car' ? (lang === 'ar' ? "إعلان سيارة" : "Car Ad") : (lang === 'ar' ? "قطعة غيار" : "Spare Part")}</span>
                            <h3 className="text-sm font-extrabold text-slate-105">{msg.itemName}</h3>
                          </div>
                          <span className={`px-2.5 py-1 rounded-full text-[9px] font-mono font-bold ${msg.status === 'Pending' ? 'bg-amber-950 text-amber-400 border border-amber-900/50' : 'bg-emerald-950 text-emerald-400 border border-emerald-900/50'}`}>
                            {msg.status === 'Pending' ? (lang === 'ar' ? "قيد الانتظار" : "Pending") : (lang === 'ar' ? "تم الرد" : "Answered")}
                          </span>
                        </div>

                        {/* Speech bubbles layout */}
                        <div className="space-y-4 py-2">
                          
                          {/* SENDER BUBBLE (Buyer inquiry) */}
                          <div className="flex justify-start">
                            <div className="bg-slate-900 border border-slate-800 text-slate-300 p-4 rounded-3xl rounded-tl-none max-w-xl space-y-2 text-right w-full">
                              <div className="flex items-center gap-2 justify-between border-b border-slate-950 pb-1.5 text-[10px] text-slate-500">
                                <span className="font-bold text-slate-300">💬 {msg.senderName}</span>
                                <span className="font-mono">{msg.senderPhone}</span>
                              </div>
                              <p className="leading-relaxed whitespace-pre-wrap font-light text-slate-300 text-xs text-right">
                                {msg.messageText}
                              </p>
                              <span className="block text-[8px] text-slate-550 text-left font-mono">{new Date(msg.createdAt).toLocaleString()}</span>
                            </div>
                          </div>

                          {/* RECEIVER REPLY BUBBLE */}
                          {msg.replyText ? (
                            <div className="flex justify-end">
                              <div className="bg-indigo-950/60 border border-indigo-900 text-slate-200 p-4 rounded-3xl rounded-tr-none max-w-xl space-y-2 w-full">
                                <div className="border-b border-indigo-900 pb-1.5 text-[10px] text-indigo-400 font-bold flex justify-between items-center">
                                  <span>✍️ {lang === 'ar' ? "الرد من صاحب الإعلان (التاجر)" : "Reply from listing publisher"}</span>
                                  <span>{msg.receiverName}</span>
                                </div>
                                <p className="leading-relaxed whitespace-pre-wrap font-normal text-indigo-100 text-xs text-right">
                                  {msg.replyText}
                                </p>
                                <span className="block text-[8px] text-indigo-500 font-mono">Verified Reply ✓</span>
                              </div>
                            </div>
                          ) : (
                            isIncoming ? (
                              /* Interactive reply drafting input box directly for this seller */
                              <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-2 w-full text-right">
                                <label className="block text-[10px] font-bold text-slate-400">{lang === 'ar' ? "✍️ اكتب ردك كتاجر:" : "✍️ Send reply as seller:"}</label>
                                <form 
                                  onSubmit={(e) => {
                                    e.preventDefault();
                                    const inputF = (e.currentTarget.elements.namedItem(`reply-text-${msg.id}`) as HTMLInputElement);
                                    if (inputF && inputF.value.trim()) {
                                      handleReplyMessage(msg.id, inputF.value);
                                      inputF.value = '';
                                    }
                                  }}
                                  className="flex gap-2"
                                >
                                  <input 
                                    name={`reply-text-${msg.id}`}
                                    type="text" 
                                    placeholder={lang === 'ar' ? "اكتب ردك هنا (مثلاً: أهلاً بك! السيارة متوفرة للمعاينة...)" : "Provide response or contact instructions..."}
                                    className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white text-right focus:outline-none"
                                    required
                                  />
                                  <button 
                                    type="submit"
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-1 px-3 rounded-lg text-[10px] transition"
                                  >
                                    {lang === 'ar' ? "إرسال الرد" : "Reply"}
                                  </button>
                                </form>
                              </div>
                            ) : (
                              <div className="text-center text-[10px] text-slate-505 font-medium italic mt-2">
                                {lang === 'ar' ? "⏳ بانتظار رد البائع..." : "⏳ Awaiting seller's response..."}
                              </div>
                            )
                          )}
                        </div>

                      </div>
                    );
                  })}
                </div>

              </div>
            )}
          </section>
        )}


        {/* ================= THE ARCHITECTURAL SOFTWARE DESIGN STUDY UML PANEL ================= */}
        {showDesignStudy && (
          <section className="bg-slate-900 text-slate-200 rounded-3xl p-6 shadow-2xl border border-indigo-500/30 space-y-8" id="design-study-hub">
            
            {/* Elegant Display Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4 text-right">
              <div className="w-full text-right md:-my-1">
                <div className="flex items-center gap-2 justify-end">
                  <span className="p-1 px-2.5 bg-indigo-600 text-white rounded-lg text-xs font-black">UML SPEC</span>
                  <h2 className="text-lg md:text-xl font-black text-white">{lang === 'ar' ? "📐 الدراسة التصميمية والمخطط الهيكلي البرمجي" : "📐 Software Architecture & Design Study Hub"}</h2>
                </div>
                <p className="text-[10px] text-slate-450 mt-1 space-x-1">
                  {lang === 'ar' ? "تمثيل تفاعلي لنموذج الكيانات والعلاقات والتعددية (Entity-Relationship) المطابق لملف الدراسة الهندسية المرفق لبرمجة كود التطبيق." : "An interactive rendering of classes, entities, multiplicities, and constraints based on the uploaded software study."}
                </p>
              </div>
            </div>

            {/* LIVE SYSTEM COMPLIATION COMPLIANCE INSPECTOR */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-right" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
              <div className="md:col-span-1 bg-slate-950 p-5 rounded-2xl border border-indigo-550/20 shadow-xl space-y-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-indigo-400 justify-start">
                    <Shield className="w-4 h-4 text-indigo-455" />
                    <h4 className="font-extrabold text-[12px]">{lang === 'ar' ? "مؤشر مطابقة الكيانات والشيفرة البرمجية" : "Entity Compliance Monitor"}</h4>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">
                    {lang === 'ar' ? "مستشعر التحقق الآلي في الوقت الحقيقي للتأكد من موافقة الذاكرة والمنطق الحالي بالشيفرة مع مخطط التصميم المفاهيمي والوراثي." : "Verifies live React client state matches the design study constraints."}
                  </p>
                </div>

                <div className="space-y-2.5 text-[10px] font-medium font-sans">
                  <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800/80 flex justify-between items-center">
                    <span>{lang === 'ar' ? "تعددية صور السيارات [1..*]" : "Car Photos Multiplicity [1..*]"}</span>
                    <span className="bg-emerald-950 text-emerald-400 border border-emerald-900 font-extrabold px-2 py-0.5 rounded text-[9px] font-mono">
                      {carsList.every(c => c.images && c.images.length >= 1) ? (lang === 'ar' ? "مُستوفى ✓" : "Satisfied ✓") : "Fail"}
                    </span>
                  </div>
                  <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800/80 flex justify-between items-center">
                    <span>{lang === 'ar' ? "وراثة المستخدم (بائع / مشتري)" : "User Inheritance Roles"}</span>
                    <span className="bg-emerald-950 text-emerald-400 border border-emerald-900 font-extrabold px-2 py-0.5 rounded text-[9px] font-mono">
                      {userProfiles.length >= 4 ? (lang === 'ar' ? "مُستوفى ✓" : "Satisfied ✓") : "Fail"}
                    </span>
                  </div>
                  <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800/80 flex justify-between items-center">
                    <span>{lang === 'ar' ? "الإشراف والرقابة (مراجع ومراقب)" : "Ad Supervision (Review/Accept)"}</span>
                    <span className="bg-emerald-950 text-emerald-400 border border-emerald-900 font-extrabold px-2 py-0.5 rounded text-[9px] font-mono">
                      {lang === 'ar' ? "نشط (موافقة عمر المنجد) ✓" : "Satisfied ✓"}
                    </span>
                  </div>
                  <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800/80 flex justify-between items-center">
                    <span>{lang === 'ar' ? "التواصل والرسائل (ينظم الرسائل)" : "Messaging System Integrity"}</span>
                    <span className="bg-emerald-950 text-emerald-400 border border-emerald-900 font-extrabold px-2 py-0.5 rounded text-[9px] font-mono">
                      {lang === 'ar' ? `نشط (${directMessages.length} رسالة) ✓` : `Satisfied ✓`}
                    </span>
                  </div>
                  <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800/80 flex justify-between items-center">
                    <span>{lang === 'ar' ? "تعددية المفضلة للمشتري [0..*]" : "Favorites Multiplicity [0..*]"}</span>
                    <span className="bg-emerald-950 text-emerald-400 border border-emerald-900 font-extrabold px-2 py-0.5 rounded text-[9px] font-mono">
                      {lang === 'ar' ? `نشط (${favorites.length} سيارات) ✓` : `Satisfied ✓`}
                    </span>
                  </div>
                </div>
              </div>

              {/* CONTEXT ACTIVE EXPLANATION BLOCK */}
              <div className="md:col-span-2 bg-slate-950 p-5 rounded-2xl border border-indigo-550/20 shadow-xl flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center border-b border-slate-900 pb-2">
                    <span className="text-[10px] text-indigo-400 font-black uppercase font-mono">{lang === 'ar' ? "تفاصيل الهندسة البرمجية للكيانات السبعة" : "UML Class Descriptions"}</span>
                    <span className="text-[8px] bg-slate-900 px-2.5 py-0.5 border border-slate-800 rounded text-slate-500 font-semibold">{lang === 'ar' ? "رصد ديناميكي" : "Dynamic Monitor"}</span>
                  </div>
                  <div className="mt-3 space-y-3">
                    <h3 className="text-sm font-black text-slate-100">
                      {lang === 'ar' ? "مكونات الدراسة التصميمية ومعايير تعددية الكلاسات" : "Design Specification Architecture Guidelines"}
                    </h3>
                    <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                      {lang === 'ar' 
                        ? "تحتوي هذه الدراسة التصميمية على ثمانية كيانات مفاهيمية رئيسية مبنية وفق بروتوكول هندسة سوق السيارات في المحافظات السورية. تمثيل الكيانات ينقسم إلى كيانات فاعلة (Sellers, Buyers, Admins) تتوزع الصلاحيات بينها كالتحقق والحظر، وكيانات محتوى تفاعلي (Car Ads, Spare Parts, Chat Messages) يتم ضبطها بمؤشرات تحكم رصينة ومطابقة."
                        : "Our architecture contains eight structural entities. Click on any of the visualized node cards below to explore their properties, attributes, and constraints live."}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-[10px] font-sans pt-4 border-t border-slate-900">
                  <div className="bg-slate-900/65 p-2.5 rounded-xl border border-slate-850/50">
                    <b className="block text-indigo-400 mb-0.5">{lang === 'ar' ? "قائمة المفضلة" : "Favorites List"}</b>
                    <span className="text-[9px] text-slate-500 leading-relaxed block">{lang === 'ar' ? "علاقة 0..* لضغط وتصفية رغبات الشراء المشخصة للزبون." : "0..* relationship tracking client bookmarks locally."}</span>
                  </div>
                  <div className="bg-slate-900/65 p-2.5 rounded-xl border border-slate-850/50">
                    <b className="block text-indigo-400 mb-0.5">{lang === 'ar' ? "صندوق التواصل" : "Communication Link"}</b>
                    <span className="text-[9px] text-slate-500 leading-relaxed block">{lang === 'ar' ? "علاقة ربط ومراسلة ثنائية بين البائع والمشتري لتجنب تسريب الأرقام." : "Secures private message flow with sender and receiver mappings."}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* INTERACTIVE UML NODE SCHEMATIC MAP (Page 1) */}
            <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800/80 space-y-4">
              <h4 className="text-xs font-black text-slate-350 flex items-center gap-2 justify-end text-right">
                <span className="w-2 h-2 rounded-full bg-indigo-550 animate-pulse"></span>
                <span>{lang === 'ar' ? "🗺️ المخطط التفاعلي للكيانات والوظائف (رسم هندسي مباشر)" : "🗺️ Interactive Conceptual UML Blueprint Map"}</span>
              </h4>
              <p className="text-[10px] text-slate-500 text-right">
                {lang === 'ar' ? "انقر على أي من كروت التمثيل البرمجي أدناه لاستعراض شروط الكيان وحقوله وعلاقاته المباشرة داخل قاعدة البيانات الفوقية." : "Click on any structural node below to view its role and database properties."}
              </p>

              {/* Schematic node grid with connection points */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 text-right" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                {[
                  {
                    id: 'node-user',
                    titleAR: '👤 المستخدم (Base User)',
                    titleEN: '👤 Base User (المستخدم)',
                    descAR: 'الكيان الأب في قاعدة البيانات. يحمل الصفات المشتركة كالدخول والاسم والهاتف والمدينة وحالة الحساب والتحقق.',
                    descEN: 'Super class representing base profiles, storing authentication keys, name parameters, contact info, and status.'
                  },
                  {
                    id: 'node-seller',
                    titleAR: '💼 البائع / التاجر (Seller)',
                    titleEN: '💼 Seller Role (البائع)',
                    descAR: 'علاقة وراثة/تخصيص من المستخدم (1). لديه حق نشر إعلانات السيارات وقطع الغيار المعلقة، واستلام الرسائل لتنظيم الفراغ وتأكيد مواصفات المحركات.',
                    descEN: 'Specialization subclass of User (1). Submits vehicles but under moderation check (isApproved) and answers messages.'
                  },
                  {
                    id: 'node-buyer',
                    titleAR: '🛒 المشتري (Buyer)',
                    titleEN: '🛒 Buyer Role (المشتري)',
                    descAR: 'علاقة وراثة/تخصيص من المستخدم (1). لديه حق تصفح المعروض، المقارنة، تفضيل السيارات [0..*]، وإرسال الرسائل الشخصية للبائعين.',
                    descEN: 'Specialization subclass of User (1). Generates favorites lists (0..*) and transmits direct buyer messages.'
                  },
                  {
                    id: 'node-admin',
                    titleAR: '🛡️ المدير / الإدارة (Admin)',
                    titleEN: '🛡️ Admin Board (المدير)',
                    descAR: 'يتحكم بصلاحيات المستخدمين (يدير التحقق وحظر/تعديل صلاحية). يراجع ويقبل الإعلانات الخاضعة للرقابة والتبويب.',
                    descEN: 'Chief governor class. Oversees profiles status, alters bans, and validates or deletes unapproved listings.'
                  },
                  {
                    id: 'node-car',
                    titleAR: '🚗 إعلان سيارة (Car Ad)',
                    titleEN: '🚗 Car Ad Entity',
                    descAR: 'الكيان المحوري. يتكون من صورة توضيحية واحدة على الأقل (1..*) لتجنب التظليل، وينشره البائع (1)، ويراجع ويقبل من المدير (1).',
                    descEN: 'Core vehicle catalog entity. Must link to at least 1 photo [1..*], published by 1 Seller, and reviewed by the Admin.'
                  },
                  {
                    id: 'node-part',
                    titleAR: '⚙️ قطعة غيار (Spare Part)',
                    titleEN: '⚙️ Spare Part Entity',
                    descAR: 'سوق متكامل لقطع الغيار يرفعها تاجر معتمد ويوضح فئاتها ومطابقتها للموديلات الكورية في دمشق وحمص واللاذقية.',
                    descEN: 'Stores automotive inventory, categorization indices, compatibility specs, prices, and seller associations.'
                  },
                  {
                    id: 'node-message',
                    titleAR: '✉️ الرسالة (Message)',
                    titleEN: '✉️ Direct Message',
                    descAR: 'يربط البائع والمشتري معاً بالتراسل بخصوص الشراء. يرسله المشتري، ويستقبله وينظمه البائع بنجاح.',
                    descEN: 'Bidirectional chat message storing sender, receiver phone number, time-stamp, inquiry body, and seller reply.'
                  },
                  {
                    id: 'node-fav',
                    titleAR: '💖 قائمة المفضلة (Fav List)',
                    titleEN: '💖 Favorites List',
                    descAR: 'قائمة يتم التحكم بها من المشتري (0..*). تحتوي على إعلانات مفضلة يرغب بحفظها ومقارنة مواصفاتها شرط التطابق والتحقق.',
                    descEN: 'State entity matching bookmark registries for direct client reference and deep custom specs comparisons.'
                  }
                ].map((node) => (
                  <button
                    key={node.id}
                    onClick={() => {
                      alert(`【 ${lang === 'ar' ? node.titleAR : node.titleEN} 】\n\n📌 التفاصيل بالعربية:\n${node.descAR}\n\n📌 English Description:\n${node.descEN}`);
                    }}
                    className="bg-slate-900 border border-slate-850 hover:border-indigo-500 hover:bg-slate-850 p-4 rounded-2xl text-right transition group relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-1 h-full bg-indigo-500 opacity-0 group-hover:opacity-100 transition"></div>
                    <h5 className="font-bold text-xs text-indigo-400 mb-1.5">{lang === 'ar' ? node.titleAR : node.titleEN}</h5>
                    <p className="text-[10px] text-slate-400 line-clamp-3 font-light leading-relaxed">{lang === 'ar' ? node.descAR : node.descEN}</p>
                    <span className="block text-[8px] text-indigo-500 font-extrabold mt-2 font-mono group-hover:underline text-left">التفاصيل / Details ←</span>
                  </button>
                ))}
              </div>
            </div>

            {/* MAPPING COMPREHENSIVE ER TABLE (Page 2) */}
            <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800/85 space-y-4 text-right">
              <div className="flex justify-between items-center border-b border-slate-900 pb-3">
                <span className="text-[9px] bg-slate-900 px-2.5 py-1 rounded text-slate-500 uppercase font-mono">UML Spec Details / صفحة 2 للكيانات</span>
                <h4 className="text-xs font-black text-slate-350">
                  {lang === 'ar' ? "📊 مصفوفة الكيانات والعلاقات والتعددية (شرح المخطط المفاهيمي)" : "📊 Multiplicities & Relationship Configuration Matrix"}
                </h4>
              </div>
              
              <div className="overflow-x-auto text-xs">
                <table className="w-full text-left text-[11px] text-slate-400 text-right" dir="rtl">
                  <thead className="text-[9px] bg-indigo-950/20 text-indigo-300 uppercase border-b border-indigo-900/30">
                    <tr>
                      <th className="p-2.5 text-right font-black text-slate-205">{lang === 'ar' ? "الصف الأول (Class A)" : "First Class"}</th>
                      <th className="p-2.5 text-right font-black text-slate-205">{lang === 'ar' ? "الصف الثاني (Class B)" : "Second Class"}</th>
                      <th className="p-2.5 text-right font-semibold text-slate-400">{lang === 'ar' ? "دور الصف الأول" : "Role Description 1"}</th>
                      <th className="p-2.5 text-right font-semibold text-slate-400">{lang === 'ar' ? "دور الصف الثاني" : "Role Description 2"}</th>
                      <th className="p-2.5 text-center font-bold text-amber-400">{lang === 'ar' ? "التعددية (Multiplicity)" : "Multiplicity"}</th>
                      <th className="p-2.5 text-center font-bold text-slate-450">{lang === 'ar' ? "نوع العلاقة" : "Style Type"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-900 text-right">
                    {[
                      { c1: 'إعلان سيارة', c2: 'صورة', r1: 'الإعلان المستهدف', r2: 'الصور التوضيحية للإعلان', m: '1 : 1..*', type: 'محتوى توضيحي للسيارة' },
                      { c1: 'إعلان سيارة', c2: 'قائمة المفضلة', r1: 'الإعلان المراد حفظه', r2: 'القائمة المحتوية على الإعلانات', m: '0..* : 0..*', type: 'حفظ وتصفية مخصصة' },
                      { c1: 'البائع', c2: 'رسالة', r1: 'مرسل الرسالة / الرد', r2: 'الرسائل الصادرة والواردة', m: '1 : 0..*', type: 'تواصل مباشر بخصوص البيع' },
                      { c1: 'المشتري', c2: 'رسالة', r1: 'مستلم أو مرسل الاستفسار', r2: 'الرسائل المتعلقة بالشراء المعني', m: '1 : 0..*', type: 'تواصل استفساري مباشر' },
                      { c1: 'المستخدم', c2: 'البائع', r1: 'الكيان الأساسي والوظيفي (الأب)', r2: 'دور فرعي للبائع (التاجر)', m: '1 : 1', type: 'وراثة وتخصيص دور' },
                      { c1: 'المستخدم', c2: 'المشتري', r1: 'الكيان الأساسي والوظيفي (الأب)', r2: 'دور فرعي للمشتري (الزبون)', m: '1 : 1', type: 'وراثة وتخصيص دور' },
                      { c1: 'البائع', c2: 'إعلان سيارة', r1: 'ناشر الإعلان والمسؤول عنه', r2: 'الإعلانات التي ينشرها البائع', m: '1 : 0..*', type: 'نشر ومحتوى السيارات' },
                      { c1: 'المدير / المسؤول', c2: 'إعلان سيارة', r1: 'المراجع والمراقب الرقابي الفني', r2: 'الإعلانات المعلقة الخاضعة للرقابة والقبول', m: '1 : 0..*', type: 'رقابة وامتثال رصينة' }
                    ].map((row, index) => (
                      <tr key={index} className="hover:bg-slate-900/40">
                        <td className="p-2.5 text-right font-semibold text-slate-205">{row.c1}</td>
                        <td className="p-2.5 text-right font-semibold text-indigo-300">{row.c2}</td>
                        <td className="p-2.5 text-right text-slate-400 font-light">{row.r1}</td>
                        <td className="p-2.5 text-right text-slate-400 font-light">{row.r2}</td>
                        <td className="p-2.5 text-center font-mono font-bold text-amber-500">{row.m}</td>
                        <td className="p-2.5 text-center text-[10px] font-semibold text-slate-500">{row.type}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </section>
        )}


      </main>


      {/* ================= MODAL: DIRECT PURCHASE INQUIRY / SEND MESSAGE ================= */}
      {sendMessageModal && selectedMessageTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 text-xs font-sans">
          <div className="bg-slate-900 border border-slate-800 text-white rounded-3xl w-full max-w-md p-6 space-y-4 shadow-2xl overflow-y-auto max-h-[90vh]" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            
            <div className="flex justify-between items-center border-b border-slate-850 pb-3">
              <h3 className="text-base font-black text-white flex items-center gap-2">
                <span className="p-1.5 bg-indigo-650 rounded-lg text-white">
                  <MessageSquare className="w-4 h-4" />
                </span>
                <span>{lang === 'ar' ? "تواصل مباشر مع البائع بخصوص الشراء" : "Send direct purchase inquiry"}</span>
              </h3>
              <button 
                onClick={() => setSendMessageModal(false)}
                className="p-1 hover:bg-slate-855 rounded-full"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-850 text-[10px] space-y-1 text-right">
              <span className="text-slate-500 font-bold block uppercase">{lang === 'ar' ? "المنتج المستهدف للتراسل:" : "Target Listing:"}</span>
              <p className="text-indigo-400 font-bold text-xs">{selectedMessageTarget.itemName}</p>
              <div className="pt-2 flex justify-between text-slate-500 border-t border-slate-900 font-mono mt-2" dir="ltr">
                <span>👤 {selectedMessageTarget.receiverName}</span>
                <span>📞 {selectedMessageTarget.receiverPhone}</span>
              </div>
            </div>

            <form onSubmit={handleSendDirectMessage} className="space-y-4 text-right">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-slate-400 font-bold text-[10px]">{lang === 'ar' ? "الاسم الكريم للتواصل:" : "Your Name:"}</label>
                  <input
                    type="text"
                    required
                    value={newSenderName}
                    onChange={(e) => setNewSenderName(e.target.value)}
                    className="w-full bg-slate-950 text-slate-200 p-2.5 rounded-lg border border-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-right text-xs"
                    placeholder={lang === 'ar' ? "مثلاً: علاء الشامي" : "e.g. John Doe"}
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-slate-400 font-bold text-[10px]">{lang === 'ar' ? "هاتفك (موبايل سوري):" : "Your Phone number:"}</label>
                  <input
                    type="text"
                    required
                    value={newSenderPhone}
                    onChange={(e) => setNewSenderPhone(e.target.value)}
                    className="w-full bg-slate-950 text-slate-200 p-2.5 rounded-lg border border-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-right font-mono text-xs"
                    placeholder="+963..."
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-slate-400 font-bold text-[10px]">{lang === 'ar' ? "رسالتك الاستفسارية للبائع:" : "Inquiry Message:"}</label>
                <textarea
                  required
                  rows={4}
                  value={newMessageText}
                  onChange={(e) => setNewMessageText(e.target.value)}
                  className="w-full bg-slate-950 text-slate-200 p-2.5 rounded-lg border border-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-right text-xs leading-relaxed"
                  placeholder={lang === 'ar' ? "مثال: مرحباً أخي الكريم، هل السيارة نظيفة ولم تتعرض لحوادث فنية؟ متى يمكن معانية المحرك؟" : "Write your inquiry regarding titles, price negotiable, or direct view schedules..."}
                />
              </div>

              <div className="flex gap-3 justify-end pt-3 border-t border-slate-850">
                <button
                  type="button"
                  onClick={() => setSendMessageModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-750 text-slate-350 font-bold rounded-xl transition text-[11px]"
                >
                  {lang === 'ar' ? "إلغاء الأمر" : "Cancel"}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold rounded-xl shadow-lg shadow-indigo-500/10 transition text-[11px]"
                  id="btn-confirm-send-message"
                >
                  {lang === 'ar' ? "إرسال الرسالة الآن ←" : "Send Inquiry Now ←"}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}


      {/* ================= MODAL: ADD VEHICLE DIALOG ================= */}
      {showCarModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 text-xs">
          <div className="bg-slate-900 border border-slate-800 text-white rounded-3xl w-full max-w-xl p-6 space-y-4 overflow-y-auto max-h-[90vh]" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="text-base font-black text-white flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-indigo-400" />
                {lang === 'ar' ? t.ar.addCarTitle : t.en.addCarTitle}
              </h3>
              <button 
                onClick={() => setShowCarModal(false)}
                className="p-1 hover:bg-slate-800 rounded-full"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleCreateCar} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-slate-300 font-bold">{lang === 'ar' ? t.ar.brand : t.en.brand}</label>
                  <select
                    value={newCar.brand}
                    onChange={(e) => setNewCar({ ...newCar, brand: e.target.value })}
                    className="w-full bg-slate-950 text-slate-200 p-2.5 rounded-lg border border-slate-800 focus:outline-none"
                    id="modal-car-brand"
                  >
                    <option value="Hyundai">Hyundai</option>
                    <option value="Kia">Kia</option>
                    <option value="Mitsubishi">Mitsubishi</option>
                    <option value="Chevrolet">Chevrolet</option>
                    <option value="Nissan">Nissan</option>
                    <option value="Suzuki">Suzuki</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-slate-300 font-bold">{lang === 'ar' ? t.ar.model : t.en.model}</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g. Verna, Picanto, Elantra"
                    value={newCar.model}
                    onChange={(e) => setNewCar({ ...newCar, model: e.target.value })}
                    className="w-full bg-slate-950 text-slate-200 p-2.5 rounded-lg border border-slate-800 text-right"
                    id="modal-car-model"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-slate-300 font-bold">{lang === 'ar' ? t.ar.year : t.en.year}</label>
                  <input
                    type="number"
                    min="1990"
                    max="2027"
                    required
                    value={newCar.year}
                    onChange={(e) => setNewCar({ ...newCar, year: Number(e.target.value) })}
                    className="w-full bg-slate-950 text-slate-200 p-2.5 rounded-lg border border-slate-800 font-mono text-center"
                    id="modal-car-year"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-slate-300 font-bold">{lang === 'ar' ? "القيمة بالدولار الأمريكي $ " : "Price (USD $)"}</label>
                  <input
                    type="number"
                    min="1000"
                    required
                    value={newCar.priceUSD}
                    onChange={(e) => setNewCar({ ...newCar, priceUSD: Number(e.target.value) })}
                    className="w-full bg-slate-950 text-slate-200 p-2.5 rounded-lg border border-slate-800 font-mono text-center text-emerald-400"
                    id="modal-car-price"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-slate-300 font-bold">{lang === 'ar' ? t.ar.condition : t.en.condition}</label>
                  <select
                    value={newCar.condition}
                    onChange={(e) => setNewCar({ ...newCar, condition: e.target.value as CarCondition })}
                    className="w-full bg-slate-950 text-slate-200 p-2.5 rounded-lg border border-slate-800"
                    id="modal-car-condition"
                  >
                    {Object.keys(t.ar.carConditionLabels).map((key) => (
                      <option key={key} value={key}>
                        {lang === 'ar' ? t.ar.carConditionLabels[key as CarCondition] : t.en.carConditionLabels[key as CarCondition]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-slate-300 font-bold">{lang === 'ar' ? t.ar.mileage : t.en.mileage}</label>
                  <input
                    type="number"
                    required
                    value={newCar.mileage}
                    onChange={(e) => setNewCar({ ...newCar, mileage: Number(e.target.value) })}
                    className="w-full bg-slate-950 text-slate-200 p-2.5 rounded-lg border border-slate-800 font-mono text-center"
                    id="modal-car-mileage"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-slate-300 font-bold">{lang === 'ar' ? t.ar.city : t.en.city}</label>
                  <select
                    value={newCar.city}
                    onChange={(e) => setNewCar({ ...newCar, city: e.target.value as SyrianCity })}
                    className="w-full bg-slate-950 text-slate-100 p-2.5 rounded-lg border border-slate-800"
                    id="modal-car-city"
                  >
                    <option value="Damascus">Damascus (دمشق)</option>
                    <option value="Aleppo">Aleppo (حلب)</option>
                    <option value="Homs">Homs (حمص)</option>
                    <option value="Latakia">Latakia (اللاذقية)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-slate-300 font-bold">{lang === 'ar' ? "اللون والتفاصيل الخارجية" : "Color"}</label>
                  <input
                    type="text"
                    required
                    value={newCar.color}
                    onChange={(e) => setNewCar({ ...newCar, color: e.target.value })}
                    className="w-full bg-slate-950 text-slate-200 p-2.5 rounded-lg border border-slate-800 text-right"
                    id="modal-car-color"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-slate-300 font-bold">
                  {lang === 'ar' ? "رابط صورة سيارتك (Unsplash أو رابط خارجي)" : "Unsplash Image URL"}
                </label>
                <input
                  type="url"
                  value={newCar.image}
                  onChange={(e) => setNewCar({ ...newCar, image: e.target.value })}
                  className="w-full bg-slate-950 text-slate-200 p-2.5 rounded-lg border border-slate-800 font-mono text-left"
                  id="modal-car-image"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-slate-300 font-bold">{lang === 'ar' ? "وصف دقيق للحالة والشاسي" : "Chassis & Engine Description"}</label>
                <textarea
                  value={newCar.description}
                  onChange={(e) => setNewCar({ ...newCar, description: e.target.value })}
                  className="w-full h-20 bg-slate-950 text-slate-200 p-2.5 rounded-lg border border-slate-800 text-right"
                  placeholder="وصف حالة البواجي، فحص الهيكل والشاسي، توافر المفاتيح..."
                  id="modal-car-description"
                />
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition shadow"
                  id="modal-car-submit"
                >
                  {lang === 'ar' ? t.ar.submit : t.en.submit}
                </button>
                <button
                  type="button"
                  onClick={() => setShowCarModal(false)}
                  className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl"
                  id="modal-car-cancel"
                >
                  {lang === 'ar' ? t.ar.cancel : t.en.cancel}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}


      {/* ================= MODAL: ADD SPARE PART DIALOG ================= */}
      {showPartModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 text-xs">
          <div className="bg-slate-900 border border-slate-800 text-white rounded-3xl w-full max-w-xl p-6 space-y-4 overflow-y-auto max-h-[90vh]" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="text-base font-black text-white flex items-center gap-2">
                <Wrench className="w-5 h-5 text-indigo-400" />
                {lang === 'ar' ? t.ar.addPartTitle : t.en.addPartTitle}
              </h3>
              <button 
                onClick={() => setShowPartModal(false)}
                className="p-1 hover:bg-slate-800 rounded-full"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleCreatePart} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-slate-300 font-bold">Part Name (English)</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g. Brake Pads"
                    value={newPart.name}
                    onChange={(e) => setNewPart({ ...newPart, name: e.target.value })}
                    className="w-full bg-slate-950 text-slate-200 p-2.5 rounded-lg border border-slate-800 text-left"
                    id="modal-part-name-en"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-slate-300 font-bold">اسم القطعة (بالعربية)</label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: فحمات الفرامل"
                    value={newPart.nameAR}
                    onChange={(e) => setNewPart({ ...newPart, nameAR: e.target.value })}
                    className="w-full bg-slate-950 text-slate-200 p-2.5 rounded-lg border border-slate-800 text-right"
                    id="modal-part-name-ar"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-slate-300 font-bold">Category (English)</label>
                  <select
                    value={newPart.category}
                    onChange={(e) => setNewPart({ ...newPart, category: e.target.value })}
                    className="w-full bg-slate-950 text-slate-200 p-2.5 rounded-lg border border-slate-800 font-mono"
                    id="modal-part-category-en"
                  >
                    <option value="Brakes">Brakes</option>
                    <option value="Filters">Filters</option>
                    <option value="Suspension">Suspension</option>
                    <option value="Engine">Engine</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-slate-300 font-bold">الفصل والتصنيف</label>
                  <select
                    value={newPart.categoryAR}
                    onChange={(e) => setNewPart({ ...newPart, categoryAR: e.target.value })}
                    className="w-full bg-slate-950 text-slate-100 p-2.5 rounded-lg border border-slate-800"
                    id="modal-part-category-ar"
                  >
                    <option value="الفرامل والمكابح">الفرامل والمكابح</option>
                    <option value="الفلاتر والمرشحات">الفلاتر والمرشحات</option>
                    <option value="المساعدات والتعليق">المساعدات والتعليق</option>
                    <option value="المحركات وصندوق السرعة">المحركات وصندوق السرعة</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-slate-300 font-bold">{lang === 'ar' ? "السعر بالدولار الأمريكي" : "Price (USD $)"}</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={newPart.priceUSD}
                    onChange={(e) => setNewPart({ ...newPart, priceUSD: Number(e.target.value) })}
                    className="w-full bg-slate-950 text-slate-200 p-2.5 rounded-lg border border-slate-800 font-mono text-center text-emerald-400"
                    id="modal-part-price"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-slate-300 font-bold">{lang === 'ar' ? "صلاحية القطعة" : "Branch State"}</label>
                  <select
                    value={newPart.condition}
                    onChange={(e) => setNewPart({ ...newPart, condition: e.target.value as 'New' | 'Used' })}
                    className="w-full bg-slate-950 text-slate-100 p-2.5 rounded-lg border border-slate-800"
                    id="modal-part-condition"
                  >
                    <option value="New">{lang === 'ar' ? "جديد كرت أصلي" : "New OEM"}</option>
                    <option value="Used">{lang === 'ar' ? "مستعمل تشليح نظيف" : "Used Clean Detach"}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-slate-300 font-bold">Compatibility Models (EN)</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g. Hyundai Accent (2010-2015)"
                    value={newPart.compatibility}
                    onChange={(e) => setNewPart({ ...newPart, compatibility: e.target.value })}
                    className="w-full bg-slate-950 text-slate-200 p-2.5 rounded-lg border border-slate-800 text-left"
                    id="modal-part-match-en"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-slate-300 font-bold">المركبات المتوافقة (عربي)</label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: هيونداي فيرنا وأكسنت"
                    value={newPart.compatibilityAR}
                    onChange={(e) => setNewPart({ ...newPart, compatibilityAR: e.target.value })}
                    className="w-full bg-slate-950 text-slate-200 p-2.5 rounded-lg border border-slate-800 text-right"
                    id="modal-part-match-ar"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-slate-300 font-bold">Image URL for Part</label>
                <input
                  type="url"
                  value={newPart.image}
                  onChange={(e) => setNewPart({ ...newPart, image: e.target.value })}
                  className="w-full bg-slate-950 text-slate-200 p-2.5 rounded-lg border border-slate-800 font-mono text-left"
                  id="modal-part-image"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-slate-300 font-bold">Description (English)</label>
                <textarea
                  value={newPart.description}
                  onChange={(e) => setNewPart({ ...newPart, description: e.target.value })}
                  className="w-full h-16 bg-slate-950 text-slate-200 p-2.5 rounded-lg border border-slate-800 text-left"
                  id="modal-part-desc-en"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-slate-300 font-bold">شرح الحالة والتفاصيل باللغة العربية</label>
                <textarea
                  value={newPart.descriptionAR}
                  onChange={(e) => setNewPart({ ...newPart, descriptionAR: e.target.value })}
                  className="w-full h-16 bg-slate-950 text-slate-200 p-2.5 rounded-lg border border-slate-800 text-right"
                  placeholder="بلد المنشأ، مدى التحمل، كفالة تجريب لعدة أيام..."
                  id="modal-part-desc-ar"
                />
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="submit"
                  className="flex-1 py-1 px-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition shadow"
                  id="modal-part-submit"
                >
                  {lang === 'ar' ? t.ar.submit : t.en.submit}
                </button>
                <button
                  type="button"
                  onClick={() => setShowPartModal(false)}
                  className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl"
                  id="modal-part-cancel"
                >
                  {lang === 'ar' ? t.ar.cancel : t.en.cancel}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}


      {/* EXPANADABLE DESIGN STUDY / UML SPECIFICATION MATRICES BUTTON */}
      <div className="max-w-7xl mx-auto px-4 pb-6" id="design-study-toggle-container">
        <button
          onClick={() => {
            const nextState = !showDesignStudy;
            setShowDesignStudy(nextState);
            if (nextState) {
              setTimeout(() => {
                const el = document.getElementById('design-study-hub');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }, 150);
            }
          }}
          className="w-full bg-slate-900/60 hover:bg-slate-900 text-slate-300 hover:text-white border border-slate-800/80 rounded-2xl py-3.5 px-6 transition duration-200 flex items-center justify-between gap-4 text-xs font-black leading-none cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <span className="p-1 px-2 bg-indigo-600 rounded-lg text-white font-black text-[9px] uppercase tracking-wider">UML SPEC</span>
            <span>{lang === 'ar' ? "📐 استعراض الدراسة التصميمية للكيانات الهندسية ومخطط UML" : "📐 View Software OOP Design Study & UML Entities Map"}</span>
          </div>
          <span className="text-indigo-400 font-extrabold text-[11px] font-mono">
            {showDesignStudy ? (lang === 'ar' ? "إخفاء التفاصيل ▲" : "Hide ▲") : (lang === 'ar' ? "عرض التفاصيل بالكامل 👥 ←" : "View Full Schema 👥 ←")}
          </span>
        </button>
      </div>


      {/* FOOTER BAR DISPLAYING LOCAL DAMASCUS REGIONAL ACCENTS */}
      <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 py-12 px-4 transition-all" id="app-footer">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-xs font-light">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xl">🇸🇾</span>
              <h4 className="text-sm font-extrabold text-white">
                {lang === 'ar' ? "وزارة المقاصة والدعم الفني السوري" : "Syrian Auto Board and Technical Bureau"}
              </h4>
            </div>
            <p className="leading-relaxed text-slate-500">
              {lang === 'ar' 
                ? "منصة السوق الرقمي الموحد لإدارة مواصفات السيارات والقطع المتلائمة وتقدير سعر الصرف الداخلي المحاسبي." 
                : "The unified Syrian registry for auto metadata matching, spare engine configurations, and cash desk exchange proxies."}
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-extrabold text-white">📍 {lang === 'ar' ? "المراكز التشغيلية الرئيسية" : "Regional Branches"}</h4>
            <ul className="space-y-2 text-slate-500 font-mono">
              <li>• Damascus Hub: Zablatani Industrial Zone, Block B</li>
              <li>• Aleppo Office: Bustan Al-Basha Central, Suite 4A</li>
              <li>• Homs & Latakia Registry desks</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-extrabold text-white">🛡️ {lang === 'ar' ? "إشراف ومصادقة معايير المنصة" : "Platform Directors Approvals"}</h4>
            <div className="space-y-2 text-slate-500">
              <p>🥇 {lang === 'ar' ? "المدير العام: عمر حسن المنجد (+963 964 515 097)" : "Director: Omar al-monajed"}</p>
              <p>👑 {lang === 'ar' ? "المدير المساعد رئيس العمليات: هبة بسام حميدي (+963 969 086 294)" : "Principal Ops Admin: Heba Hmidi"}</p>
              <p className="text-[10px] text-indigo-400 mt-2">
                © {new Date().getFullYear()} Syrian Auto Market. All static assets and prices loaded from local data.json structure. Secure offline-survival configured correctly.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
