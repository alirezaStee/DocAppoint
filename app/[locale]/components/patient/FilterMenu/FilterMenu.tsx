// "use client";
// import { provincesData } from "@/app/[locale]/components/patient/FilterMenu/provincesData";
// import Accordion from "@/app/[locale]/components/shared/Accordion/Accordion";
// import { useLocale, useTranslations } from "next-intl";
// import { useSearchParams, useRouter, usePathname } from "next/navigation";
// import { useState, useEffect, useMemo, useRef } from "react";

// // Helper functions
// const parseArrayParam = (param: string | null): string[] => {
//   return param ? param.split(",") : [];
// };

// const parseBooleanParam = (param: string | null): boolean => {
//   return param === "true";
// };

// const parseNumberParam = (param: string | null): number => {
//   if (param) {
//     const num = parseFloat(param);
//     return isNaN(num) ? 0 : num;
//   }
//   return 0;
// };

// const arrayToParam = (arr: string[]): string => {
//   return arr.join(",");
// };

// interface Filters {
//   specialties: string[];
//   visitTypes: string[];
//   hasUrgentAppointment: boolean;
//   location: string;
//   homeVisit: boolean;
//   services: string[];
//   minRating: number;
//   languages: string[];
// }

// const FilterMenu = () => {
//   const t = useTranslations("patient.appointment.FilterMenuBar");
//   const locale=useLocale()
//   const searchParams = useSearchParams();
//   const router = useRouter();
//   const pathname = usePathname();

//   const initialFilters: Filters = {
//     specialties: parseArrayParam(searchParams.get("specialties")),
//     visitTypes: parseArrayParam(searchParams.get("visitTypes")),
//     hasUrgentAppointment: parseBooleanParam(
//       searchParams.get("hasUrgentAppointment")
//     ),
//     location: searchParams.get("location") || "",
//     homeVisit: parseBooleanParam(searchParams.get("homeVisit")),
//     services: parseArrayParam(searchParams.get("services")),
//     minRating: parseNumberParam(searchParams.get("minRating")),
//     languages: parseArrayParam(searchParams.get("languages")),
//   };

//   const [filters, setFilters] = useState<Filters>(initialFilters);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [locationSearchTerm, setLocationSearchTerm] = useState("");
//   const [defaultValue, setDefaultValue] = useState<{
//     specialties: string[];
//     visitTypes: string[];
//     hasUrgentAppointment: boolean;
//     location: { id: number | string; name: string; cities: string[] }[];
//     homeVisit: boolean;
//     services: string[];
//     minRating: number;
//     languages: string[];
//   }>();

//     useEffect(() => {
//     const fetchData = async () => {
//       try {
   
//         // const endpoints = [
//         //   `/api/specialties?locale=${locale}`,
//         //   `/api/languages?locale=${locale}`,
//         //   `/api/services?locale=${locale}`,
//         //   `/api/provinces?locale=${locale}`
//         // ];

//         // const [specRes, langRes, servRes, provRes] = await Promise.all(
//         //   endpoints.map(endpoint => fetch(endpoint))
//         // );

//         // setSpecialties(await specRes.json());
//         // setLanguages(await langRes.json());
//         // setServices(await servRes.json());
//         // setProvinces(await provRes.json());

//         setSpecialties(
//           locale == "fa"
//             ? [
//                 { id: 1, name: "داخلی" },
//                 { id: 2, name: "قلب" },
//                 { id: 3, name: "مغز و اعصاب" },
//                 { id: 4, name: "ارتوپدی" },
//                 { id: 5, name: "پوست" },
//                 { id: 6, name: "اطفال" },
//                 { id: 7, name: "زنان" },
//                 { id: 8, name: "گوارش" },
//                 { id: 9, name: "اورولوژی" },
//                 { id: 10, name: "چشم" },
//                 { id: 11, name: "غدد" },
//                 { id: 12, name: "روانپزشکی" },
//                 { id: 13, name: "جراحی" },
//               ]
//             : locale == "ar"
//             ? [
//                 { id: 1, name: "الباطنية" },
//                 { id: 2, name: "القلب" },
//                 { id: 3, name: "الأعصاب" },
//                 { id: 4, name: "العظام" },
//                 { id: 5, name: "الجلدية" },
//                 { id: 6, name: "طب الأطفال" },
//                 { id: 7, name: "النساء والتوليد" },
//                 { id: 8, name: "الجهاز الهضمي" },
//                 { id: 9, name: "المسالك البولية" },
//                 { id: 10, name: "العيون" },
//                 { id: 11, name: "الغدد الصماء" },
//                 { id: 12, name: "الطب النفسي" },
//                 { id: 13, name: "الجراحة" },
//               ]
//             : [
//                 { id: 1, name: "Internal Medicine" },
//                 { id: 2, name: "Cardiology" },
//                 { id: 3, name: "Neurology" },
//                 { id: 4, name: "Orthopedics" },
//                 { id: 5, name: "Dermatology" },
//                 { id: 6, name: "Pediatrics" },
//                 { id: 7, name: "Gynecology" },
//                 { id: 8, name: "Gastroenterology" },
//                 { id: 9, name: "Urology" },
//                 { id: 10, name: "Ophthalmology" },
//                 { id: 11, name: "Endocrinology" },
//                 { id: 12, name: "Psychiatry" },
//                 { id: 13, name: "Surgery" },
//               ]
//         );
//         setLanguages(
//           locale == "fa"
//             ? [
//                 { id: 1, name: "فارسی" },
//                 { id: 2, name: "انگلیسی" },
//                 { id: 3, name: "عربی" },
//               ]
//             : locale == "ar"
//             ? [
//                 { id: 1, name: "الفارسية" },
//                 { id: 2, name: "الإنجليزية" },
//                 { id: 3, name: "العربية" },
//               ]
//             : [
//                 { id: 1, name: "Persian" },
//                 { id: 2, name: "English" },
//                 { id: 3, name: "Arabic" },
//               ]
//         );
//         setServices(
//           locale == "fa"
//             ? [
//                 { id: 1, name: "نوار قلب" },
//                 { id: 2, name: "سونوگرافی" },
//                 { id: 3, name: "آزمایش خون" },
//                 { id: 4, name: "فیزیوتراپی" },
//                 { id: 5, name: "تزریقات" },
//               ]
//             : locale == "ar"
//             ? [
//                 { id: 1, name: "تخطيط القلب" },
//                 { id: 2, name: "الموجات فوق الصوتية" },
//                 { id: 3, name: "فحص الدم" },
//                 { id: 4, name: "العلاج الطبيعي" },
//                 { id: 5, name: "الحقن" },
//               ]
//             : [
//                 { id: 1, name: "ECG" },
//                 { id: 2, name: "Ultrasound" },
//                 { id: 3, name: "Blood Test" },
//                 { id: 4, name: "Physiotherapy" },
//                 { id: 5, name: "Injections" },
//               ]
//         );
//         setProvinces(
//           locale == "fa"
//             ? [
//                 {
//                   id: 1,
//                   name: "تهران",
//                   cities: [
//                     { id: 101, name: "تهران" },
//                     { id: 102, name: "کرج" },
//                     { id: 103, name: "اسلامشهر" },
//                     { id: 104, name: "شهریار" },
//                   ],
//                 },
//                 {
//                   id: 2,
//                   name: "اصفهان",
//                   cities: [
//                     { id: 201, name: "اصفهان" },
//                     { id: 202, name: "کاشان" },
//                     { id: 203, name: "نجف آباد" },
//                   ],
//                 },
//                 {
//                   id: 3,
//                   name: "فارس",
//                   cities: [
//                     { id: 301, name: "شیراز" },
//                     { id: 302, name: "مرودشت" },
//                     { id: 303, name: "کازرون" },
//                   ],
//                 },
//                 {
//                   id: 4,
//                   name: "خراسان رضوی",
//                   cities: [
//                     { id: 401, name: "مشهد" },
//                     { id: 402, name: "نیشابور" },
//                     { id: 403, name: "سبزوار" },
//                   ],
//                 },
//                 {
//                   id: 5,
//                   name: "آذربایجان شرقی",
//                   cities: [
//                     { id: 501, name: "تبریز" },
//                     { id: 502, name: "مراغه" },
//                     { id: 503, name: "مرند" },
//                   ],
//                 },
//               ]
//             : locale == "ar"
//             ? [
//                 {
//                   id: 1,
//                   name: "طهران",
//                   cities: [
//                     { id: 101, name: "طهران" },
//                     { id: 102, name: "كرج" },
//                     { id: 103, name: "إسلام شهر" },
//                     { id: 104, name: "شهريار" },
//                   ],
//                 },
//                 {
//                   id: 2,
//                   name: "أصفهان",
//                   cities: [
//                     { id: 201, name: "أصفهان" },
//                     { id: 202, name: "كاشان" },
//                     { id: 203, name: "نجف آباد" },
//                   ],
//                 },
//                 {
//                   id: 3,
//                   name: "فارس",
//                   cities: [
//                     { id: 301, name: "شيراز" },
//                     { id: 302, name: "مرودشت" },
//                     { id: 303, name: "كازرون" },
//                   ],
//                 },
//                 {
//                   id: 4,
//                   name: "خراسان الرضوية",
//                   cities: [
//                     { id: 401, name: "مشهد" },
//                     { id: 402, name: "نيسابور" },
//                     { id: 403, name: "سبزوار" },
//                   ],
//                 },
//                 {
//                   id: 5,
//                   name: "أذربيجان الشرقية",
//                   cities: [
//                     { id: 501, name: "تبريز" },
//                     { id: 502, name: "مراغة" },
//                     { id: 503, name: "مرند" },
//                   ],
//                 },
//               ]
//             : [
//                 {
//                   id: 1,
//                   name: "Tehran",
//                   cities: [
//                     { id: 101, name: "Tehran" },
//                     { id: 102, name: "Karaj" },
//                     { id: 103, name: "Eslamshahr" },
//                     { id: 104, name: "Shahriar" },
//                   ],
//                 },
//                 {
//                   id: 2,
//                   name: "Isfahan",
//                   cities: [
//                     { id: 201, name: "Isfahan" },
//                     { id: 202, name: "Kashan" },
//                     { id: 203, name: "Najafabad" },
//                   ],
//                 },
//                 {
//                   id: 3,
//                   name: "Fars",
//                   cities: [
//                     { id: 301, name: "Shiraz" },
//                     { id: 302, name: "Marvdasht" },
//                     { id: 303, name: "Kazerun" },
//                   ],
//                 },
//                 {
//                   id: 4,
//                   name: "Razavi Khorasan",
//                   cities: [
//                     { id: 401, name: "Mashhad" },
//                     { id: 402, name: "Neyshabur" },
//                     { id: 403, name: "Sabzevar" },
//                   ],
//                 },
//                 {
//                   id: 5,
//                   name: "East Azerbaijan",
//                   cities: [
//                     { id: 501, name: "Tabriz" },
//                     { id: 502, name: "Maragheh" },
//                     { id: 503, name: "Marand" },
//                   ],
//                 },
//               ]
//         );
//       } catch (error) {
//         console.error("Failed to fetch filter data:", error);
//       } finally {
   
//       }
//     };

//     fetchData();
//   }, [locale]);

//   const isInitialMount = useRef(true);
//   const prevFiltersRef = useRef<Filters>(filters);

//   const allSpecialties = [
//     "داخلی",
//     "قلب",
//     "مغز و اعصاب",
//     "ارتوپدی",
//     "پوست",
//     "اطفال",
//     "زنان",
//     "گوارش",
//     "اورولوژی",
//     "چشم",
//     "غدد",
//     "روانپزشکی",
//     "جراحی",
//   ];

//   const languagesList = ["فارسی", "انگلیسی", "عربی"];
//   const servicesList = [
//     "نوار قلب",
//     "سونوگرافی",
//     "آزمایش خون",
//     "فیزیوتراپی",
//     "تزریقات",
//   ];

//   const filteredSpecialties = useMemo(() => {
//     return allSpecialties.filter((specialty) =>
//       specialty.toLowerCase().includes(searchTerm.toLowerCase())
//     );
//   }, [searchTerm]);

//   const filteredProvinces = useMemo(() => {
//     if (!locationSearchTerm.trim()) return provincesData;

//     const term = locationSearchTerm.trim().toLowerCase();
//     return provincesData
//       .map((province) => {
//         const provinceMatch = province.name.toLowerCase().includes(term);
//         const filteredCities = province.cities.filter((city) =>
//           city.toLowerCase().includes(term)
//         );

//         if (provinceMatch || filteredCities.length > 0) {
//           return {
//             ...province,
//             cities: provinceMatch ? province.cities : filteredCities,
//           };
//         }
//         return null;
//       })
//       .filter(Boolean);
//   }, [locationSearchTerm]);

//   useEffect(() => {
//     // Skip URL update on initial mount
//     if (isInitialMount.current) {
//       isInitialMount.current = false;
//       prevFiltersRef.current = filters;
//       return;
//     }

//     // Skip if filters haven't changed
//     if (JSON.stringify(filters) === JSON.stringify(prevFiltersRef.current)) {
//       return;
//     }

//     const params = new URLSearchParams(searchParams.toString());

//     const setParam = (key: string, value: string) => {
//       if (value) params.set(key, value);
//       else params.delete(key);
//     };

//     setParam("specialties", arrayToParam(filters.specialties));
//     setParam("visitTypes", arrayToParam(filters.visitTypes));
//     setParam("hasUrgentAppointment", String(filters.hasUrgentAppointment));
//     setParam("location", filters.location);
//     setParam("homeVisit", String(filters.homeVisit));
//     setParam("services", arrayToParam(filters.services));
//     setParam("minRating", String(filters.minRating));
//     setParam("languages", arrayToParam(filters.languages));

//     router.replace(`${pathname}?${params.toString()}`, { scroll: false });
//     prevFiltersRef.current = filters;
//   }, [filters, pathname, router, searchParams]);

//   const toggleFilter = <T,>(key: keyof Filters, value: T) => {
//     setFilters((prev) => {
//       const newFilters = { ...prev };

//       if (key === "hasUrgentAppointment" || key === "homeVisit") {
//         newFilters[key] =
//           (value as boolean) === newFilters[key] ? false : (value as boolean);
//       } else if (key === "minRating") {
//         newFilters[key] = newFilters[key] === value ? 0 : (value as number);
//       } else if (key === "location") {
//         newFilters[key] = newFilters[key] === value ? "" : (value as string);
//       } else {
//         const arr = [...newFilters[key]] as string[];
//         const index = arr.indexOf(value as string);

//         if (index > -1) {
//           arr.splice(index, 1);
//         } else {
//           arr.push(value as string);
//         }
//         newFilters[key] = arr as any;
//       }

//       return newFilters;
//     });
//   };

//   const resetAllFilters = () => {
//     const newFilters = {
//       specialties: [],
//       visitTypes: [],
//       hasUrgentAppointment: false,
//       location: "",
//       homeVisit: false,
//       services: [],
//       minRating: 0,
//       languages: [],
//     };

//     setFilters(newFilters);
//     setSearchTerm("");
//     setLocationSearchTerm("");
//   };

//   const accordionItems = [
//     {
//       label: "نوع تخصص",
//       id: "specialties",
//       content: (
//         <div className="px-2 ">
//           <div className="relative mb-3 ">
//             <input
//               type="text"
//               id="specialty-search-input"
//               name="specialty-search"
//               placeholder="جستجوی تخصص..."
//               className="w-full rounded-lg border border-gray-300 p-1 pr-10 outline-none focus:ring-2 focus:ring-blue-500"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//             <label htmlFor="specialty-search-input" className="sr-only">
//               جستجوی تخصص
//             </label>
//             <svg
//               className="absolute right-3 top-2 h-5 w-5 text-gray-400"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//               />
//             </svg>
//           </div>
//           <div className="custom-scrollbar max-h-36 overflow-y-auto">
//             {filteredSpecialties.map((specialty, index) => {
//               const id = `specialty-${index}-${specialty.replace(/\s+/g, "-")}`;
//               return (
//                 <div key={id} className="mb-2 flex items-center">
//                   <input
//                     type="checkbox"
//                     id={id}
//                     checked={filters.specialties.includes(specialty)}
//                     onChange={() => toggleFilter("specialties", specialty)}
//                     className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500"
//                   />
//                   <label htmlFor={id} className="rtl:mr-2  ltr:ml-2 text-gray-700">
//                     {specialty}
//                   </label>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       ),
//     },
//     {
//       label: "نوع ویزیت",
//       id: "visitTypes",
//       content: (
//         <div className="px-2">
//           {["حضوری", "آنلاین"].map((type, index) => {
//             const id = `visit-${index}-${type}`;
//             return (
//               <div key={id} className="mb-2 flex items-center">
//                 <input
//                   type="checkbox"
//                   id={id}
//                   checked={filters.visitTypes.includes(type)}
//                   onChange={() => toggleFilter("visitTypes", type)}
//                   className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500"
//                 />
//                 <label htmlFor={id} className="rtl:mr-2  ltr:ml-2 text-gray-700">
//                   {type}
//                 </label>
//               </div>
//             );
//           })}
//         </div>
//       ),
//     },
//     {
//       label: "دارای نوبت فوری",
//       id: "urgentAppointment",
//       content: (
//         <div className="px-2">
//           <div className="flex items-center">
//             <input
//               type="checkbox"
//               id="urgent-appointment-checkbox"
//               checked={filters.hasUrgentAppointment}
//               onChange={(e) =>
//                 toggleFilter("hasUrgentAppointment", e.target.checked)
//               }
//               className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500"
//             />
//             <label
//               htmlFor="urgent-appointment-checkbox"
//               className="rtl:mr-2  ltr:ml-2 text-gray-700"
//             >
//               نمایش پزشکان با نوبت فوری
//             </label>
//           </div>
//         </div>
//       ),
//     },
//     {
//       label: "موقعیت مکانی",
//       id: "location",
//       content: (
//         <div className="px-2">
//           <div className="relative mb-3">
//             <input
//               type="text"
//               id="location-search-input"
//               name="location-search"
//               placeholder="جستجوی استان یا شهر..."
//               className="w-full rounded-lg border border-gray-300 p-1 pr-10 outline-none focus:ring-2 focus:ring-blue-500"
//               value={locationSearchTerm}
//               onChange={(e) => setLocationSearchTerm(e.target.value)}
//             />
//             <label htmlFor="location-search-input" className="sr-only">
//               جستجوی استان یا شهر
//             </label>
//             <svg
//               className="absolute right-3 top-2 h-5 w-5 text-gray-400"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//               />
//             </svg>
//           </div>

//           {filters.location && (
//             <div className="mb-3 flex items-center justify-between rounded-lg bg-blue-50 p-2">
//               <span className="font-medium text-blue-700">
//                 {filters.location}
//               </span>
//               <button
//                 onClick={() => toggleFilter("location", filters.location)}
//                 className="text-red-500 hover:text-red-700"
//                 aria-label={`حذف موقعیت مکانی ${filters.location}`}
//               >
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   className="h-5 w-5"
//                   viewBox="0 0 20 20"
//                   fill="currentColor"
//                 >
//                   <path
//                     fillRule="evenodd"
//                     d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
//                     clipRule="evenodd"
//                   />
//                 </svg>
//               </button>
//             </div>
//           )}

//           <div className="custom-scrollbar max-h-36 overflow-y-auto p-1">
//             {filteredProvinces.map((province, index) => (
//               <Accordion
//                 variant="white"
//                 key={`province-${index}`}
//                 items={[
//                   {
//                     label: province?.name || "",
//                     content: (
//                       <div key={`province-${index}`} className="mb-4">
//                         <div className="grid grid-cols-2 gap-2">
//                           {province?.cities.map((city, cityIndex) => (
//                             <button
//                               key={`city-${cityIndex}`}
//                               type="button"
//                               aria-pressed={filters.location === city}
//                               className={`rounded-full px-3 py-1 text-sm transition-all ${
//                                 filters.location === city
//                                   ? "bg-blue-500 text-white shadow-md"
//                                   : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//                               }`}
//                               onClick={() => toggleFilter("location", city)}
//                             >
//                               {city}
//                             </button>
//                           ))}
//                         </div>
//                       </div>
//                     ),
//                   },
//                 ]}
//               />
//             ))}
//           </div>
//         </div>
//       ),
//     },
//     {
//       label: "امکان ویزیت در خانه",
//       id: "homeVisit",
//       content: (
//         <div className="px-2">
//           <div className="flex items-center">
//             <input
//               type="checkbox"
//               id="home-visit-checkbox"
//               checked={filters.homeVisit}
//               onChange={(e) => toggleFilter("homeVisit", e.target.checked)}
//               className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500"
//             />
//             <label htmlFor="home-visit-checkbox" className="rtl:mr-2  ltr:ml-2 text-gray-700">
//               نمایش پزشکان با امکان ویزیت در منزل
//             </label>
//           </div>
//         </div>
//       ),
//     },
//     {
//       label: "دارای خدمات جانبی",
//       id: "services",
//       content: (
//         <div className="px-2">
//           {servicesList.map((service, index) => {
//             const id = `service-${index}-${service.replace(/\s+/g, "-")}`;
//             return (
//               <div key={id} className="mb-2 flex items-center">
//                 <input
//                   type="checkbox"
//                   id={id}
//                   checked={filters.services.includes(service)}
//                   onChange={() => toggleFilter("services", service)}
//                   className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500"
//                 />
//                 <label htmlFor={id} className="rtl:mr-2  ltr:ml-2 text-gray-700">
//                   {service}
//                 </label>
//               </div>
//             );
//           })}
//         </div>
//       ),
//     },
//     {
//       label: "امتیاز کاربران",
//       id: "rating",
//       content: (
//         <div className="px-2">
//           {[4.5, 4, 3.5, 3].map((rating, index) => {
//             const id = `rating-${index}-${rating}`;
//             return (
//               <div key={id} className="mb-2 flex items-center">
//                 <input
//                   type="radio"
//                   name="minRating"
//                   id={id}
//                   checked={filters.minRating === rating}
//                   onChange={() => toggleFilter("minRating", rating)}
//                   className="h-4 w-4 text-blue-600 focus:ring-blue-500"
//                 />
//                 <label
//                   htmlFor={id}
//                   className="rtl:mr-2  ltr:ml-2 flex items-center text-gray-700"
//                 >
//                   <span className="mr-1">{rating}+</span>
//                 </label>
//               </div>
//             );
//           })}
//         </div>
//       ),
//     },
//     {
//       label: "زبان‌های پزشک",
//       id: "languages",
//       content: (
//         <div className="px-2 ">
//           {languagesList.map((language, index) => {
//             const id = `language-${index}-${language.replace(/\s+/g, "-")}`;
//             return (
//               <div key={id} className="mb-2 flex items-center">
//                 <input
//                   type="checkbox"
//                   id={id}
//                   checked={filters.languages.includes(language)}
//                   onChange={() => toggleFilter("languages", language)}
//                   className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500"
//                 />
//                 <label htmlFor={id} className="rtl:mr-2  ltr:ml-2 text-gray-700">
//                   {language}
//                 </label>
//               </div>
//             );
//           })}
//         </div>
//       ),
//     },
//   ];

//   return (
//     <div className="w-full rounded-lg bg-white p-4 shadow-lg">
//       <div className="mb-4 flex items-center justify-between">
//         <h2 className="text-lg font-bold text-gray-800">فیلترها</h2>
//         <button
//           onClick={resetAllFilters}
//           className="flex items-center text-sm text-red-500 hover:text-red-700"
//           aria-label="حذف همه فیلترها"
//         >
//           حذف همه فیلترها
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             className="mr-1 h-4 w-4"
//             viewBox="0 0 20 20"
//             fill="currentColor"
//           >
//             <path
//               fillRule="evenodd"
//               d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
//               clipRule="evenodd"
//             />
//           </svg>
//         </button>
//       </div>

//       <Accordion
//         items={accordionItems}
//         allowMultiple={true}
//         defaultOpenFirst={true}
//         variant="white"
//       />
//     </div>
//   );
// };

// export default FilterMenu;

// "use client";

// import { useState, useEffect, useMemo, useRef } from "react";
// import { useSearchParams, useRouter, usePathname } from "next/navigation";
// import { useTranslations, useLocale } from "next-intl";
// import Accordion from "@/app/[locale]/components/shared/Accordion/Accordion";

// import { useFilterContext } from "@/app/[locale]/context/appointementFilterContext";
// export interface FilterOption {
//   id: number | string;
//   name: string;
// }

// // Define the structure for a city
// export interface City {
//   id: number;
//   name: string;
// }

// // Define the structure for a province with its cities
// export interface Province {
//   id: number;
//   name: string;
//   cities: City[];
// }
// // Helper functions
// const parseArrayParam = (param: string | null): string[] =>
//   param ? param.split(",") : [];
// const parseBooleanParam = (param: string | null): boolean => param === "true";
// const parseNumberParam = (param: string | null): number =>
//   param ? parseFloat(param) || 0 : 0;

// const FilterMenu = () => {
//   const t = useTranslations("patient.appointment.FilterMenuBar");
//   const locale = useLocale();
//   const { filters, setFilters } = useFilterContext();
//   const searchParams = useSearchParams();
//   const router = useRouter();
//   const pathname = usePathname();

//   const [searchTerm, setSearchTerm] = useState("");
//   const [locationSearchTerm, setLocationSearchTerm] = useState("");
//   const [specialties, setSpecialties] = useState<FilterOption[]>([]);
//   const [languages, setLanguages] = useState<FilterOption[]>([]);
//   const [services, setServices] = useState<FilterOption[]>([]);
//   const [provinces, setProvinces] = useState<Province[]>([]);
//   const [loading, setLoading] = useState(true);

//   const isInitialMount = useRef(true);
//   const prevFiltersRef = useRef(filters);

//   // Fetch filter data
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);
//         // const endpoints = [
//         //   `/api/specialties?locale=${locale}`,
//         //   `/api/languages?locale=${locale}`,
//         //   `/api/services?locale=${locale}`,
//         //   `/api/provinces?locale=${locale}`
//         // ];

//         // const [specRes, langRes, servRes, provRes] = await Promise.all(
//         //   endpoints.map(endpoint => fetch(endpoint))
//         // );

//         // setSpecialties(await specRes.json());
//         // setLanguages(await langRes.json());
//         // setServices(await servRes.json());
//         // setProvinces(await provRes.json());

//         setSpecialties(
//           locale == "fa"
//             ? [
//                 { id: 1, name: "داخلی" },
//                 { id: 2, name: "قلب" },
//                 { id: 3, name: "مغز و اعصاب" },
//                 { id: 4, name: "ارتوپدی" },
//                 { id: 5, name: "پوست" },
//                 { id: 6, name: "اطفال" },
//                 { id: 7, name: "زنان" },
//                 { id: 8, name: "گوارش" },
//                 { id: 9, name: "اورولوژی" },
//                 { id: 10, name: "چشم" },
//                 { id: 11, name: "غدد" },
//                 { id: 12, name: "روانپزشکی" },
//                 { id: 13, name: "جراحی" },
//               ]
//             : locale == "ar"
//             ? [
//                 { id: 1, name: "الباطنية" },
//                 { id: 2, name: "القلب" },
//                 { id: 3, name: "الأعصاب" },
//                 { id: 4, name: "العظام" },
//                 { id: 5, name: "الجلدية" },
//                 { id: 6, name: "طب الأطفال" },
//                 { id: 7, name: "النساء والتوليد" },
//                 { id: 8, name: "الجهاز الهضمي" },
//                 { id: 9, name: "المسالك البولية" },
//                 { id: 10, name: "العيون" },
//                 { id: 11, name: "الغدد الصماء" },
//                 { id: 12, name: "الطب النفسي" },
//                 { id: 13, name: "الجراحة" },
//               ]
//             : [
//                 { id: 1, name: "Internal Medicine" },
//                 { id: 2, name: "Cardiology" },
//                 { id: 3, name: "Neurology" },
//                 { id: 4, name: "Orthopedics" },
//                 { id: 5, name: "Dermatology" },
//                 { id: 6, name: "Pediatrics" },
//                 { id: 7, name: "Gynecology" },
//                 { id: 8, name: "Gastroenterology" },
//                 { id: 9, name: "Urology" },
//                 { id: 10, name: "Ophthalmology" },
//                 { id: 11, name: "Endocrinology" },
//                 { id: 12, name: "Psychiatry" },
//                 { id: 13, name: "Surgery" },
//               ]
//         );
//         setLanguages(
//           locale == "fa"
//             ? [
//                 { id: 1, name: "فارسی" },
//                 { id: 2, name: "انگلیسی" },
//                 { id: 3, name: "عربی" },
//               ]
//             : locale == "ar"
//             ? [
//                 { id: 1, name: "الفارسية" },
//                 { id: 2, name: "الإنجليزية" },
//                 { id: 3, name: "العربية" },
//               ]
//             : [
//                 { id: 1, name: "Persian" },
//                 { id: 2, name: "English" },
//                 { id: 3, name: "Arabic" },
//               ]
//         );
//         setServices(
//           locale == "fa"
//             ? [
//                 { id: 1, name: "نوار قلب" },
//                 { id: 2, name: "سونوگرافی" },
//                 { id: 3, name: "آزمایش خون" },
//                 { id: 4, name: "فیزیوتراپی" },
//                 { id: 5, name: "تزریقات" },
//               ]
//             : locale == "ar"
//             ? [
//                 { id: 1, name: "تخطيط القلب" },
//                 { id: 2, name: "الموجات فوق الصوتية" },
//                 { id: 3, name: "فحص الدم" },
//                 { id: 4, name: "العلاج الطبيعي" },
//                 { id: 5, name: "الحقن" },
//               ]
//             : [
//                 { id: 1, name: "ECG" },
//                 { id: 2, name: "Ultrasound" },
//                 { id: 3, name: "Blood Test" },
//                 { id: 4, name: "Physiotherapy" },
//                 { id: 5, name: "Injections" },
//               ]
//         );
//         setProvinces(
//           locale == "fa"
//             ? [
//                 {
//                   id: 1,
//                   name: "تهران",
//                   cities: [
//                     { id: 101, name: "تهران" },
//                     { id: 102, name: "کرج" },
//                     { id: 103, name: "اسلامشهر" },
//                     { id: 104, name: "شهریار" },
//                   ],
//                 },
//                 {
//                   id: 2,
//                   name: "اصفهان",
//                   cities: [
//                     { id: 201, name: "اصفهان" },
//                     { id: 202, name: "کاشان" },
//                     { id: 203, name: "نجف آباد" },
//                   ],
//                 },
//                 {
//                   id: 3,
//                   name: "فارس",
//                   cities: [
//                     { id: 301, name: "شیراز" },
//                     { id: 302, name: "مرودشت" },
//                     { id: 303, name: "کازرون" },
//                   ],
//                 },
//                 {
//                   id: 4,
//                   name: "خراسان رضوی",
//                   cities: [
//                     { id: 401, name: "مشهد" },
//                     { id: 402, name: "نیشابور" },
//                     { id: 403, name: "سبزوار" },
//                   ],
//                 },
//                 {
//                   id: 5,
//                   name: "آذربایجان شرقی",
//                   cities: [
//                     { id: 501, name: "تبریز" },
//                     { id: 502, name: "مراغه" },
//                     { id: 503, name: "مرند" },
//                   ],
//                 },
//               ]
//             : locale == "ar"
//             ? [
//                 {
//                   id: 1,
//                   name: "طهران",
//                   cities: [
//                     { id: 101, name: "طهران" },
//                     { id: 102, name: "كرج" },
//                     { id: 103, name: "إسلام شهر" },
//                     { id: 104, name: "شهريار" },
//                   ],
//                 },
//                 {
//                   id: 2,
//                   name: "أصفهان",
//                   cities: [
//                     { id: 201, name: "أصفهان" },
//                     { id: 202, name: "كاشان" },
//                     { id: 203, name: "نجف آباد" },
//                   ],
//                 },
//                 {
//                   id: 3,
//                   name: "فارس",
//                   cities: [
//                     { id: 301, name: "شيراز" },
//                     { id: 302, name: "مرودشت" },
//                     { id: 303, name: "كازرون" },
//                   ],
//                 },
//                 {
//                   id: 4,
//                   name: "خراسان الرضوية",
//                   cities: [
//                     { id: 401, name: "مشهد" },
//                     { id: 402, name: "نيسابور" },
//                     { id: 403, name: "سبزوار" },
//                   ],
//                 },
//                 {
//                   id: 5,
//                   name: "أذربيجان الشرقية",
//                   cities: [
//                     { id: 501, name: "تبريز" },
//                     { id: 502, name: "مراغة" },
//                     { id: 503, name: "مرند" },
//                   ],
//                 },
//               ]
//             : [
//                 {
//                   id: 1,
//                   name: "Tehran",
//                   cities: [
//                     { id: 101, name: "Tehran" },
//                     { id: 102, name: "Karaj" },
//                     { id: 103, name: "Eslamshahr" },
//                     { id: 104, name: "Shahriar" },
//                   ],
//                 },
//                 {
//                   id: 2,
//                   name: "Isfahan",
//                   cities: [
//                     { id: 201, name: "Isfahan" },
//                     { id: 202, name: "Kashan" },
//                     { id: 203, name: "Najafabad" },
//                   ],
//                 },
//                 {
//                   id: 3,
//                   name: "Fars",
//                   cities: [
//                     { id: 301, name: "Shiraz" },
//                     { id: 302, name: "Marvdasht" },
//                     { id: 303, name: "Kazerun" },
//                   ],
//                 },
//                 {
//                   id: 4,
//                   name: "Razavi Khorasan",
//                   cities: [
//                     { id: 401, name: "Mashhad" },
//                     { id: 402, name: "Neyshabur" },
//                     { id: 403, name: "Sabzevar" },
//                   ],
//                 },
//                 {
//                   id: 5,
//                   name: "East Azerbaijan",
//                   cities: [
//                     { id: 501, name: "Tabriz" },
//                     { id: 502, name: "Maragheh" },
//                     { id: 503, name: "Marand" },
//                   ],
//                 },
//               ]
//         );
//       } catch (error) {
//         console.error("Failed to fetch filter data:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [locale]);

//   // Set initial filters from URL
//   useEffect(() => {
//     const initialFilters = {
//       specialties: parseArrayParam(searchParams.get("specialties")),
//       visitTypes: parseArrayParam(searchParams.get("visitTypes")),
//       hasUrgentAppointment: parseBooleanParam(
//         searchParams.get("hasUrgentAppointment")
//       ),
//       location: searchParams.get("location") || "",
//       homeVisit: parseBooleanParam(searchParams.get("homeVisit")),
//       services: parseArrayParam(searchParams.get("services")),
//       minRating: parseNumberParam(searchParams.get("minRating")),
//       languages: parseArrayParam(searchParams.get("languages")),
//     };

//     setFilters(initialFilters);
//   }, [searchParams, setFilters]);

//   // Update URL when filters change
//   useEffect(() => {
//     if (isInitialMount.current) {
//       isInitialMount.current = false;
//       prevFiltersRef.current = filters;
//       return;
//     }

//     if (JSON.stringify(filters) === JSON.stringify(prevFiltersRef.current))
//       return;

//     const params = new URLSearchParams(searchParams.toString());

//     const updateParam = (
//       key: string,
//       value: string | boolean | number | string[]
//     ) => {
//       const stringValue = Array.isArray(value)
//         ? value.join(",")
//         : value.toString();

//       stringValue ? params.set(key, stringValue) : params.delete(key);
//     };

//     updateParam("specialties", filters.specialties);
//     updateParam("visitTypes", filters.visitTypes);
//     updateParam("hasUrgentAppointment", filters.hasUrgentAppointment);
//     updateParam("location", filters.location);
//     updateParam("homeVisit", filters.homeVisit);
//     updateParam("services", filters.services);
//     updateParam("minRating", filters.minRating);
//     updateParam("languages", filters.languages);

//     router.replace(`${pathname}?${params.toString()}`, { scroll: false });
//     prevFiltersRef.current = filters;
//   }, [filters, pathname, router, searchParams]);

//   // Toggle filter values
//   const toggleFilter = (
//     key: keyof typeof filters,
//     value: string | boolean | number
//   ) => {
//     setFilters((prev) => {
//       const currentValue = prev[key];

//       if (typeof currentValue === "boolean") {
//         return { ...prev, [key]: value === currentValue ? false : value };
//       }

//       if (typeof currentValue === "number") {
//         return { ...prev, [key]: value === currentValue ? 0 : value };
//       }

//       if (key === "location") {
//         return { ...prev, [key]: value === currentValue ? "" : value };
//       }

//       // Handle array filters
//       const currentArray = [...currentValue] as string[];
//       const valueStr = value.toString();
//       const newArray = currentArray.includes(valueStr)
//         ? currentArray.filter((v) => v !== valueStr)
//         : [...currentArray, valueStr];

//       return { ...prev, [key]: newArray };
//     });
//   };

//   // Reset all filters
//   const resetAllFilters = () => {
//     setFilters({
//       specialties: [],
//       visitTypes: [],
//       hasUrgentAppointment: false,
//       location: "",
//       homeVisit: false,
//       services: [],
//       minRating: 0,
//       languages: [],
//     });
//     setSearchTerm("");
//     setLocationSearchTerm("");
//   };

//   // Filtered data
//   const filteredSpecialties = useMemo(
//     () =>
//       specialties.filter((s) =>
//         s.name.toLowerCase().includes(searchTerm.toLowerCase())
//       ),
//     [searchTerm, specialties]
//   );

//   const filteredProvinces = useMemo(() => {
//     if (!locationSearchTerm.trim()) return provinces;

//     const term = locationSearchTerm.trim().toLowerCase();
//     return provinces
//       .map((p) => ({
//         ...p,
//         cities: p.cities.filter(
//           (c) =>
//             c.name.toLowerCase().includes(term) ||
//             p.name.toLowerCase().includes(term)
//         ),
//       }))
//       .filter((p) => p.cities.length > 0);
//   }, [locationSearchTerm, provinces]);

//   // Accordion items
//   const accordionItems = [
//     {
//       label: t("SpecialtyType.title"),
//       id: "specialties",
//       content: (
//         <FilterSection
//           searchTerm={searchTerm}
//           setSearchTerm={setSearchTerm}
//           placeholder={t("searchPlaceholders.specialty")}
//           items={filteredSpecialties}
//           selectedItems={filters.specialties}
//           onToggle={(value) => toggleFilter("specialties", value)}
//           loading={loading}
//         />
//       ),
//     },
//     {
//       label: t("VisitType.title"),
//       id: "visitTypes",
//       content: (
//         <CheckboxList
//           items={[
//             { id: "in-person", name: t("visitTypes.inPerson") },
//             { id: "online", name: t("visitTypes.online") },
//           ]}
//           selectedItems={filters.visitTypes}
//           onToggle={(value) => toggleFilter("visitTypes", value)}
//         />
//       ),
//     },
//     {
//       label: t("UrgentAppointments.title"),
//       id: "urgentAppointment",
//       content: (
//         <SingleCheckbox
//           id="urgent-appointment"
//           label={t("labels.urgent")}
//           checked={filters.hasUrgentAppointment}
//           onChange={(checked) => toggleFilter("hasUrgentAppointment", checked)}
//         />
//       ),
//     },
//     {
//       label: t("Location.title"),
//       id: "location",
//       content: (
//         <LocationSection
//           location={filters.location}
//           searchTerm={locationSearchTerm}
//           setSearchTerm={setLocationSearchTerm}
//           placeholder={t("searchPlaceholders.location")}
//           provinces={filteredProvinces}
//           onSelect={(value) => toggleFilter("location", value)}
//           onClear={() => toggleFilter("location", filters.location)}
//           loading={loading}
//         />
//       ),
//     },
//     {
//       label: t("HomeVisitOption.title"),
//       id: "homeVisit",
//       content: (
//         <SingleCheckbox
//           id="home-visit"
//           label={t("labels.homeVisit")}
//           checked={filters.homeVisit}
//           onChange={(checked) => toggleFilter("homeVisit", checked)}
//         />
//       ),
//     },
//     {
//       label: t("HasAncillaryServices.title"),
//       id: "services",
//       content: (
//         <CheckboxList
//           items={services}
//           selectedItems={filters.services}
//           onToggle={(value) => toggleFilter("services", value)}
//           loading={loading}
//         />
//       ),
//     },
//     {
//       label: t("UserRating.title"),
//       id: "rating",
//       content: (
//         <RadioList
//           items={[4.5, 4, 3.5, 3].map((rating) => ({
//             id: `rating-${rating}`,
//             name: `${rating}+`,
//             value: rating,
//           }))}
//           selectedValue={filters.minRating}
//           onChange={(value) => toggleFilter("minRating", value)}
//         />
//       ),
//     },
//     {
//       label: t("LanguagesSpoken.title"),
//       id: "languages",
//       content: (
//         <CheckboxList
//           items={languages}
//           selectedItems={filters.languages}
//           onToggle={(value) => toggleFilter("languages", value)}
//           loading={loading}
//         />
//       ),
//     },
//   ];

//   return (
//     <div className="w-full rounded-lg bg-white p-4 shadow-lg">
//       <div className="mb-4 flex items-center justify-between">
//         <h2 className="text-lg font-bold text-gray-800">{t("FieldsetTitle")}</h2>
//         <button
//           onClick={resetAllFilters}
//           className="flex items-center text-sm text-red-500 hover:text-red-700"
//           aria-label={t("clearAll")}
//         >
//           {t("clearAll")}
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             className="mr-1 h-4 w-4"
//             viewBox="0 0 20 20"
//             fill="currentColor"
//           >
//             <path
//               fillRule="evenodd"
//               d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
//               clipRule="evenodd"
//             />
//           </svg>
//         </button>
//       </div>

//       <Accordion
//         items={accordionItems}
//         allowMultiple={true}
//         defaultOpenFirst={true}
//         variant="white"
//       />
//     </div>
//   );
// };

// // Sub-components for better organization
// const FilterSection = ({
//   searchTerm,
//   setSearchTerm,
//   placeholder,
//   items,
//   selectedItems,
//   onToggle,
//   loading,
// }: {
//   searchTerm: string;
//   setSearchTerm: (value: string) => void;
//   placeholder: string;
//   items: FilterOption[];
//   selectedItems: string[];
//   onToggle: (value: string) => void;
//   loading?: boolean;
// }) => (
//   <div className="px-2">
//     <SearchInput
//       value={searchTerm}
//       onChange={setSearchTerm}
//       placeholder={placeholder}
//     />

//     {loading ? (
//       <div className="py-4 text-center">{placeholder}...</div>
//     ) : (
//       <div className="custom-scrollbar max-h-36 overflow-y-auto">
//         {items.map((item) => (
//           <CheckboxItem
//             key={item.id}
//             id={`item-${item.id}`}
//             label={item.name}
//             checked={selectedItems.includes(item.name)}
//             onChange={() => onToggle(item.name)}
//           />
//         ))}
//       </div>
//     )}
//   </div>
// );

// const LocationSection = ({
//   location,
//   searchTerm,
//   setSearchTerm,
//   placeholder,
//   provinces,
//   onSelect,
//   onClear,
//   loading,
// }: {
//   location: string;
//   searchTerm: string;
//   setSearchTerm: (value: string) => void;
//   placeholder: string;
//   provinces: Province[];
//   onSelect: (value: string) => void;
//   onClear: () => void;
//   loading?: boolean;
// }) => (
//   <div className="px-2">
//     <SearchInput
//       value={searchTerm}
//       onChange={setSearchTerm}
//       placeholder={placeholder}
//     />

//     {location && (
//       <div className="mb-3 flex items-center justify-between rounded-lg bg-blue-50 p-2">
//         <span className="font-medium text-blue-700">{location}</span>
//         <button
//           onClick={onClear}
//           className="text-red-500 hover:text-red-700"
//           aria-label="Clear location"
//         >
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             className="h-5 w-5"
//             viewBox="0 0 20 20"
//             fill="currentColor"
//           >
//             <path
//               fillRule="evenodd"
//               d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
//               clipRule="evenodd"
//             />
//           </svg>
//         </button>
//       </div>
//     )}

//     {loading ? (
//       <div className="py-4 text-center">Loading locations...</div>
//     ) : (
//       <div className="custom-scrollbar max-h-36 overflow-y-auto p-1">
//         {provinces.map((province) => (
//           <Accordion
//             variant="white"
//             key={`province-${province.id}`}
//             items={[
//               {
//                 label: province.name,
//                 content: (
//                   <div className="grid grid-cols-2 gap-2">
//                     {province.cities.map((city) => (
//                       <LocationButton
//                         key={`city-${city.id}`}
//                         name={city.name}
//                         isSelected={location === city.name}
//                         onSelect={() => onSelect(city.name)}
//                       />
//                     ))}
//                   </div>
//                 ),
//               },
//             ]}
//           />
//         ))}
//       </div>
//     )}
//   </div>
// );

// const SearchInput = ({
//   value,
//   onChange,
//   placeholder,
// }: {
//   value: string;
//   onChange: (value: string) => void;
//   placeholder: string;
// }) => (
//   <div className="relative mb-3">
//     <input
//       type="text"
//       value={value}
//       onChange={(e) => onChange(e.target.value)}
//       placeholder={placeholder}
//       className="w-full rounded-lg border border-gray-300 p-1 pr-10 outline-none focus:ring-2 focus:ring-blue-500"
//     />
//     <svg
//       className="absolute right-3 top-2 h-5 w-5 text-gray-400"
//       fill="none"
//       viewBox="0 0 24 24"
//       stroke="currentColor"
//     >
//       <path
//         strokeLinecap="round"
//         strokeLinejoin="round"
//         strokeWidth={2}
//         d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//       />
//     </svg>
//   </div>
// );

// const CheckboxList = ({
//   items,
//   selectedItems,
//   onToggle,
//   loading,
// }: {
//   items: FilterOption[];
//   selectedItems: string[];
//   onToggle: (value: string) => void;
//   loading?: boolean;
// }) => (
//   <div className="px-2">
//     {loading ? (
//       <div className="py-4 text-center">Loading...</div>
//     ) : (
//       items.map((item) => (
//         <CheckboxItem
//           key={item.id}
//           id={`item-${item.id}`}
//           label={item.name}
//           checked={selectedItems.includes(item.name)}
//           onChange={() => onToggle(item.name)}
//         />
//       ))
//     )}
//   </div>
// );

// const CheckboxItem = ({
//   id,
//   label,
//   checked,
//   onChange,
// }: {
//   id: string;
//   label: string;
//   checked: boolean;
//   onChange: () => void;
// }) => (
//   <div className="mb-2 flex items-center">
//     <input
//       type="checkbox"
//       id={id}
//       checked={checked}
//       onChange={onChange}
//       className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500"
//     />
//     <label htmlFor={id} className="rtl:mr-2  ltr:ml-2 text-gray-700">
//       {label}
//     </label>
//   </div>
// );

// const SingleCheckbox = ({
//   id,
//   label,
//   checked,
//   onChange,
// }: {
//   id: string;
//   label: string;
//   checked: boolean;
//   onChange: (checked: boolean) => void;
// }) => (
//   <div className="flex items-center px-2">
//     <input
//       type="checkbox"
//       id={id}
//       checked={checked}
//       onChange={(e) => onChange(e.target.checked)}
//       className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500"
//     />
//     <label htmlFor={id} className="rtl:mr-2  ltr:ml-2 text-gray-700">
//       {label}
//     </label>
//   </div>
// );

// const RadioList = ({
//   items,
//   selectedValue,
//   onChange,
// }: {
//   items: { id: string; name: string; value: number }[];
//   selectedValue: number;
//   onChange: (value: number) => void;
// }) => (
//   <div className="px-2">
//     {items.map((item) => (
//       <div key={item.id} className="mb-2 flex items-center">
//         <input
//           type="radio"
//           name="minRating"
//           id={item.id}
//           checked={selectedValue === item.value}
//           onChange={() => onChange(item.value)}
//           className="h-4 w-4 text-blue-600 focus:ring-blue-500"
//         />
//         <label htmlFor={item.id} className="rtl:mr-2  ltr:ml-2 text-gray-700">
//           {item.name}
//         </label>
//       </div>
//     ))}
//   </div>
// );

// const LocationButton = ({
//   name,
//   isSelected,
//   onSelect,
// }: {
//   name: string;
//   isSelected: boolean;
//   onSelect: () => void;
// }) => (
//   <button
//     type="button"
//     onClick={onSelect}
//     className={`rounded-full px-3 py-1 text-sm transition-all ${
//       isSelected
//         ? "bg-blue-500 text-white shadow-md"
//         : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//     }`}
//   >
//     {name}
//   </button>
// );

// export default FilterMenu;


"use client";
import Accordion from "@/app/[locale]/components/shared/Accordion/Accordion";
import { useFilterContext } from "@/app/[locale]/context/appointementFilterContext";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useState, useEffect, useMemo, useRef } from "react";


// Define types for mock data
interface Specialty {
  id: number;
  name: string;
}

interface Language {
  id: number;
  name: string;
}

interface Service {
  id: number;
  name: string;
}

interface City {
  id: number;
  name: string;
}

interface Province {
  id: number;
  name: string;
  cities: City[];
}

// Mock data for specialties
const mockSpecialties: Record<string, Specialty[]> = {
  fa: [
    { id: 1, name: "داخلی" },
    { id: 2, name: "قلب" },
    { id: 3, name: "مغز و اعصاب" },
    { id: 4, name: "ارتوپدی" },
    { id: 5, name: "پوست" },
    { id: 6, name: "اطفال" },
    { id: 7, name: "زنان" },
    { id: 8, name: "گوارش" },
    { id: 9, name: "اورولوژی" },
    { id: 10, name: "چشم" },
    { id: 11, name: "غدد" },
    { id: 12, name: "روانپزشکی" },
    { id: 13, name: "جراحی" },
  ],
  ar: [
    { id: 1, name: "الباطنية" },
    { id: 2, name: "القلب" },
    { id: 3, name: "الأعصاب" },
    { id: 4, name: "العظام" },
    { id: 5, name: "الجلدية" },
    { id: 6, name: "طب الأطفال" },
    { id: 7, name: "النساء والتوليد" },
    { id: 8, name: "الجهاز الهضمي" },
    { id: 9, name: "المسالك البولية" },
    { id: 10, name: "العيون" },
    { id: 11, name: "الغدد الصماء" },
    { id: 12, name: "الطب النفسي" },
    { id: 13, name: "الجراحة" },
  ],
  en: [
    { id: 1, name: "Internal Medicine" },
    { id: 2, name: "Cardiology" },
    { id: 3, name: "Neurology" },
    { id: 4, name: "Orthopedics" },
    { id: 5, name: "Dermatology" },
    { id: 6, name: "Pediatrics" },
    { id: 7, name: "Gynecology" },
    { id: 8, name: "Gastroenterology" },
    { id: 9, name: "Urology" },
    { id: 10, name: "Ophthalmology" },
    { id: 11, name: "Endocrinology" },
    { id: 12, name: "Psychiatry" },
    { id: 13, name: "Surgery" },
  ],
};

// Mock data for languages
const mockLanguages: Record<string, Language[]> = {
  fa: [
    { id: 1, name: "فارسی" },
    { id: 2, name: "انگلیسی" },
    { id: 3, name: "عربی" },
  ],
  ar: [
    { id: 1, name: "الفارسية" },
    { id: 2, name: "الإنجليزية" },
    { id: 3, name: "العربية" },
  ],
  en: [
    { id: 1, name: "Persian" },
    { id: 2, name: "English" },
    { id: 3, name: "Arabic" },
  ],
};

// Mock data for services
const mockServices: Record<string, Service[]> = {
  fa: [
    { id: 1, name: "نوار قلب" },
    { id: 2, name: "سونوگرافی" },
    { id: 3, name: "آزمایش خون" },
    { id: 4, name: "فیزیوتراپی" },
    { id: 5, name: "تزریقات" },
  ],
  ar: [
    { id: 1, name: "تخطيط القلب" },
    { id: 2, name: "الموجات فوق الصوتية" },
    { id: 3, name: "فحص الدم" },
    { id: 4, name: "العلاج الطبيعي" },
    { id: 5, name: "الحقن" },
  ],
  en: [
    { id: 1, name: "ECG" },
    { id: 2, name: "Ultrasound" },
    { id: 3, name: "Blood Test" },
    { id: 4, name: "Physiotherapy" },
    { id: 5, name: "Injections" },
  ],
};

// Mock data for provinces
const mockProvinces: Record<string, Province[]> = {
  fa: [
    {
      id: 1,
      name: "تهران",
      cities: [
        { id: 101, name: "تهران" },
        { id: 102, name: "کرج" },
        { id: 103, name: "اسلامشهر" },
        { id: 104, name: "شهریار" },
      ],
    },
    {
      id: 2,
      name: "اصفهان",
      cities: [
        { id: 201, name: "اصفهان" },
        { id: 202, name: "کاشان" },
        { id: 203, name: "نجف آباد" },
      ],
    },
    {
      id: 3,
      name: "فارس",
      cities: [
        { id: 301, name: "شیراز" },
        { id: 302, name: "مرودشت" },
        { id: 303, name: "کازرون" },
      ],
    },
    {
      id: 4,
      name: "خراسان رضوی",
      cities: [
        { id: 401, name: "مشهد" },
        { id: 402, name: "نیشابور" },
        { id: 403, name: "سبزوار" },
      ],
    },
    {
      id: 5,
      name: "آذربایجان شرقی",
      cities: [
        { id: 501, name: "تبریز" },
        { id: 502, name: "مراغه" },
        { id: 503, name: "مرند" },
      ],
    },
  ],
  ar: [
    {
      id: 1,
      name: "طهران",
      cities: [
        { id: 101, name: "طهران" },
        { id: 102, name: "كرج" },
        { id: 103, name: "إسلام شهر" },
        { id: 104, name: "شهريار" },
      ],
    },
    {
      id: 2,
      name: "أصفهان",
      cities: [
        { id: 201, name: "أصفهان" },
        { id: 202, name: "كاشان" },
        { id: 203, name: "نجف آباد" },
      ],
    },
    {
      id: 3,
      name: "فارس",
      cities: [
        { id: 301, name: "شيراز" },
        { id: 302, name: "مرودشت" },
        { id: 303, name: "كازرون" },
      ],
    },
    {
      id: 4,
      name: "خراسان الرضوية",
      cities: [
        { id: 401, name: "مشهد" },
        { id: 402, name: "نيسابور" },
        { id: 403, name: "سبزوار" },
      ],
    },
    {
      id: 5,
      name: "أذربيجان الشرقية",
      cities: [
        { id: 501, name: "تبريز" },
        { id: 502, name: "مراغة" },
        { id: 503, name: "مرند" },
      ],
    },
  ],
  en: [
    {
      id: 1,
      name: "Tehran",
      cities: [
        { id: 101, name: "Tehran" },
        { id: 102, name: "Karaj" },
        { id: 103, name: "Eslamshahr" },
        { id: 104, name: "Shahriar" },
      ],
    },
    {
      id: 2,
      name: "Isfahan",
      cities: [
        { id: 201, name: "Isfahan" },
        { id: 202, name: "Kashan" },
        { id: 203, name: "Najafabad" },
      ],
    },
    {
      id: 3,
      name: "Fars",
      cities: [
        { id: 301, name: "Shiraz" },
        { id: 302, name: "Marvdasht" },
        { id: 303, name: "Kazerun" },
      ],
    },
    {
      id: 4,
      name: "Razavi Khorasan",
      cities: [
        { id: 401, name: "Mashhad" },
        { id: 402, name: "Neyshabur" },
        { id: 403, name: "Sabzevar" },
      ],
    },
    {
      id: 5,
      name: "East Azerbaijan",
      cities: [
        { id: 501, name: "Tabriz" },
        { id: 502, name: "Maragheh" },
        { id: 503, name: "Marand" },
      ],
    },
  ],
};
interface FilterMenuProps{
  defaultOpen?:boolean
}
const FilterMenu = ({defaultOpen=true}:FilterMenuProps) => {
  const t = useTranslations("patient.appointment.FilterMenuBar");
  const locale = useLocale();
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  
  // Use filter context
  const { filters, setFilters, resetAllFilters: resetAllContextFilters } = useFilterContext();
  const [searchTerm, setSearchTerm] = useState("");
  const [locationSearchTerm, setLocationSearchTerm] = useState("");

  // Get mock data based on locale
  const specialties = mockSpecialties[locale as keyof typeof mockSpecialties] || mockSpecialties.en;
  const languages = mockLanguages[locale as keyof typeof mockLanguages] || mockLanguages.en;
  const services = mockServices[locale as keyof typeof mockServices] || mockServices.en;
  const provinces = mockProvinces[locale as keyof typeof mockProvinces] || mockProvinces.en;

  const isInitialMount = useRef(true);
  const prevFiltersRef = useRef(filters);

  // Filter specialties based on search term
  const filteredSpecialties = useMemo(() => {
    return specialties.filter(specialty =>
      specialty.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [specialties, searchTerm]);

  // Filter provinces based on search term
  const filteredProvinces = useMemo(() => {
    if (!locationSearchTerm.trim()) return provinces;

    const term = locationSearchTerm.trim().toLowerCase();
    return provinces
      .map(province => {
        const provinceMatch = province.name.toLowerCase().includes(term);
        const filteredCities = province.cities.filter(city =>
          city.name.toLowerCase().includes(term)
        );

        if (provinceMatch || filteredCities.length > 0) {
          return {
            ...province,
            cities: provinceMatch ? province.cities : filteredCities,
          };
        }
        return null;
      })
      .filter(Boolean) as Province[];
  }, [provinces, locationSearchTerm]);

  // Update URL when filters change
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      prevFiltersRef.current = filters;
      return;
    }

    if (JSON.stringify(filters) === JSON.stringify(prevFiltersRef.current)) {
      return;
    }

    const params = new URLSearchParams(searchParams.toString());

    const setParam = (key: string, value: string) => {
      if (value) params.set(key, value);
      else params.delete(key);
    };

    setParam("specialties", arrayToParam(filters.specialties));
    setParam("visitTypes", arrayToParam(filters.visitTypes));
    setParam("hasUrgentAppointment", String(filters.hasUrgentAppointment));
    setParam("location", filters.location);
    setParam("homeVisit", String(filters.homeVisit));
    setParam("services", arrayToParam(filters.services));
    setParam("minRating", String(filters.minRating));
    setParam("languages", arrayToParam(filters.languages));

    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    prevFiltersRef.current = filters;
  }, [filters, pathname, router, searchParams]);

  // Helper functions
  const arrayToParam = (arr: string[]): string => {
    return arr.join(",");
  };

  const toggleFilter = <T,>(key: keyof typeof filters, value: T) => {
    setFilters(prev => {
      const newFilters = { ...prev };

      if (key === "hasUrgentAppointment" || key === "homeVisit") {
        newFilters[key] =
          (value as boolean) === newFilters[key] ? false : (value as boolean);
      } else if (key === "minRating") {
        newFilters[key] = newFilters[key] === value ? 0 : (value as number);
      } else if (key === "location") {
        newFilters[key] = newFilters[key] === value ? "" : (value as string);
      } else {
        const arr = [...newFilters[key]] as string[];
        const index = arr.indexOf(value as string);

        if (index > -1) {
          arr.splice(index, 1);
        } else {
          arr.push(value as string);
        }
        newFilters[key] = arr as any;
      }

      return newFilters;
    });
  };

  const resetAllFilters = () => {
    resetAllContextFilters();
    setSearchTerm("");
    setLocationSearchTerm("");
  };

  const accordionItems = [
    {
      label: t("SpecialtyType.title"),
      id: "specialties",
      content: (
        <div className="px-2 ">
          <div className="relative mb-3 ">
            <input
              type="text"
              placeholder={t("searchPlaceholders.specialty")}
              className="w-full rounded-lg border border-gray-300 p-1 pr-10 outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <svg
              className="absolute right-3 top-2 h-5 w-5 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <div className="custom-scrollbar max-h-36 overflow-y-auto">
            {filteredSpecialties.map((specialty) => {
              const id = `specialty-${specialty.id}`;
              return (
                <div key={id} className="mb-2 flex items-center">
                  <input
                    type="checkbox"
                    id={id}
                    checked={filters.specialties.includes(specialty.name)}
                    onChange={() => toggleFilter("specialties", specialty.name)}
                    className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500"
                  />
                  <label htmlFor={id} className="rtl:mr-2  ltr:ml-2 text-gray-700">
                    {specialty.name}
                  </label>
                </div>
              );
            })}
          </div>
        </div>
      ),
    },
    {
      label: t("VisitType.title"),
      id: "visitTypes",
      content: (
        <div className="px-2">
          {[t("VisitType.inPerson"), t("VisitType.online")].map((type, index) => {
            const id = `visit-${index}`;
            return (
              <div key={id} className="mb-2 flex items-center">
                <input
                  type="checkbox"
                  id={id}
                  checked={filters.visitTypes.includes(type)}
                  onChange={() => toggleFilter("visitTypes", type)}
                  className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor={id} className="rtl:mr-2  ltr:ml-2 text-gray-700">
                  {type}
                </label>
              </div>
            );
          })}
        </div>
      ),
    },
    {
      label: t("UrgentAppointments.title"),
      id: "urgentAppointment",
      content: (
        <div className="px-2">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="urgent-appointment-checkbox"
              checked={filters.hasUrgentAppointment}
              onChange={(e) =>
                toggleFilter("hasUrgentAppointment", e.target.checked)
              }
              className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500"
            />
            <label
              htmlFor="urgent-appointment-checkbox"
              className="rtl:mr-2  ltr:ml-2 text-gray-700"
            >
              {t("UrgentAppointments.subTitle")}
            </label>
          </div>
        </div>
      ),
    },
    {
      label: t("Location.title"),
      id: "location",
      content: (
        <div className="px-2">
          <div className="relative mb-3">
            <input
              type="text"
              placeholder={t("searchPlaceholders.province")}
              className="w-full rounded-lg border border-gray-300 p-1 pr-10 outline-none focus:ring-2 focus:ring-blue-500"
              value={locationSearchTerm}
              onChange={(e) => setLocationSearchTerm(e.target.value)}
            />
            <svg
              className="absolute right-3 top-2 h-5 w-5 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          {filters.location && (
            <div className="mb-3 flex items-center justify-between rounded-lg bg-blue-50 p-2">
              <span className="font-medium text-blue-700">
                {filters.location}
              </span>
              <button
                onClick={() => toggleFilter("location", filters.location)}
                className="text-red-500 hover:text-red-700"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>
          )}

          <div className="custom-scrollbar max-h-36 overflow-y-auto p-1">
            {filteredProvinces.map((province) => (
              <Accordion
                variant="white"
                key={`province-${province.id}`}
                items={[
                  {
                    label: province.name,
                    content: (
                      <div className="mb-4">
                        <div className="grid grid-cols-2 gap-2">
                          {province.cities.map((city) => (
                            <button
                              key={`city-${city.id}`}
                              type="button"
                              aria-pressed={filters.location === city.name}
                              className={`rounded-full px-3 py-1 text-sm transition-all ${
                                filters.location === city.name
                                  ? "bg-blue-500 text-white shadow-md"
                                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                              }`}
                              onClick={() => toggleFilter("location", city.name)}
                            >
                              {city.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    ),
                  },
                ]}
              />
            ))}
          </div>
        </div>
      ),
    },
    {
      label: t("HomeVisitOption.title"),
      id: "homeVisit",
      content: (
        <div className="px-2">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="home-visit-checkbox"
              checked={filters.homeVisit}
              onChange={(e) => toggleFilter("homeVisit", e.target.checked)}
              className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500"
            />
            <label htmlFor="home-visit-checkbox" className="rtl:mr-2  ltr:ml-2 text-gray-700">
              {t("HomeVisitOption.subTitle")}
            </label>
          </div>
        </div>
      ),
    },
    {
      label: t("HasAncillaryServices.title"),
      id: "services",
      content: (
        <div className="px-2">
          {services.map((service) => {
            const id = `service-${service.id}`;
            return (
              <div key={id} className="mb-2 flex items-center">
                <input
                  type="checkbox"
                  id={id}
                  checked={filters.services.includes(service.name)}
                  onChange={() => toggleFilter("services", service.name)}
                  className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor={id} className="rtl:mr-2  ltr:ml-2 text-gray-700">
                  {service.name}
                </label>
              </div>
            );
          })}
        </div>
      ),
    },
    {
      label:t("UserRating.title"),
      id: "rating",
      content: (
        <div className="px-2">
          <div className="grid grid-cols-2 gap-2">
            {[4.5, 4, 3.5, 3].map((rating) => {
              const isActive = filters.minRating === rating;
              return (
                <button
                  key={`rating-${rating}`}
                  type="button"
                  onClick={() => toggleFilter("minRating", rating)}
                  className={`rounded-full px-3 py-1 text-sm transition-all ${
                    isActive
                      ? "bg-blue-500 text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {rating}+
                </button>
              );
            })}
          </div>
        </div>
      ),
    },
    {
      label: t("LanguagesSpoken.title"),
      id: "languages",
      content: (
        <div className="px-2 ">
          {languages.map((language) => {
            const id = `language-${language.id}`;
            return (
              <div key={id} className="mb-2 flex items-center">
                <input
                  type="checkbox"
                  id={id}
                  checked={filters.languages.includes(language.name)}
                  onChange={() => toggleFilter("languages", language.name)}
                  className="h-4 w-4 rounded text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor={id} className="rtl:mr-2  ltr:ml-2 text-gray-700">
                  {language.name}
                </label>
              </div>
            );
          })}
        </div>
      ),
    },
  ];

  return (
    <div className="w-full rounded-lg bg-white p-4 shadow-lg">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-800">{t("FieldsetTitle")}</h2>
        <button
          onClick={resetAllFilters}
          className="flex items-center text-sm text-red-500 hover:text-red-700"
        >
          {t("clearAll")}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="mr-1 h-4 w-4"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>

      <Accordion
        items={accordionItems}
        allowMultiple={true}
        defaultOpenFirst={defaultOpen}
        variant="white"
      />
    </div>
  );
};

export default FilterMenu;