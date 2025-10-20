"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import Cookie from "js-cookie";
export type Patient = {
  id: string;
  fullName: string;
  phone: string;
  address: string;
  nationalID: string;
};

type PatinetContextType = {
  patients: Patient[];
  selectedPatient: Patient | null;
  isLoading: boolean;
  isLogin: boolean;
  setSelectedPatient: (patient: Patient) => void;
  refreshPatients: () => Promise<void>;
};

const PatinetContext = createContext<PatinetContextType>({
  patients: [],
  selectedPatient: null,
  isLoading: true,
  isLogin: false,
  setSelectedPatient: () => {},
  refreshPatients: async () => {},
});

export const PatinetContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLogin, setIsLogin] = useState(false);

  // تابع برای مدیریت کوکی‌های احراز هویت
  const updateAuthCookies = (loginStatus: boolean) => {
    setIsLogin(loginStatus);
    if (loginStatus) {
      Cookie.set("isLogin", "true", { expires: 7 });
    } else {
      Cookie.remove("isLogin");
      Cookie.remove("selectedPatientId");
    }
  };

  const fetchPatients = async () => {
    // const res = await fetch("https://your-api.com/api/patients", {
    //   credentials: "include",
    // });
    // if (!res.ok) throw new Error("خطا در دیافت بیماران");
    // const data: Patient[] = await res.json();
    const data = [
      {
        id: "sdkjfh5",
        fullName: "سینا سعیدی فر",
        phone: "09133409988",
        address:
          "این یک نمونه است این یک نمونه است این یک نمونه است این یک نمونه است این یک نمونه است این یک نمونه است",
        nationalID: "2981140666",
      },
      {
        id: "werf3274ryuf983he",
        fullName: "سینا سعیدی فر 1 ",
        phone: "09133409999",
        address:
          "این یک نمونه است این یک نمونه است این یک نمونه است این یک نمونه است این یک نمونه است این یک نمونه است",
        nationalID: "2981140666",
      },
      {
        id: "39ruefihsdjz",
        fullName: "سینا سعیدی فر 2",
        phone: "09133409922",
        address:
          "این یک نمونه است این یک نمونه است این یک نمونه است این یک نمونه است این یک نمونه است این یک نمونه است",
        nationalID: "2981140666",
      },
    ];
    setPatients(data);
    return data;
  };

  const refreshPatients = async () => {
    // if (!isLogin) {
    //   setPatients([]);
    //   setSelectedPatient(null);
    //   return;
    // }

    // try {
    //   const data = await fetchPatients();
    //   const selectedId = Cookie.get("selectedPatientId");
    //   if (selectedId) {
    //     const found = data.find((p: Patient) => p.id === selectedId);
    //     if (found) {
    //       setSelectedPatient(found);
    //     }
    //      else {
    //       setSelectedPatient(data[0]);
    //       Cookie.set("selectedPatientId", data[0].id);
    //     }
    //   } else if (data.length == 1) {
    //     setSelectedPatient(data[0]);
    //     Cookie.set("selectedPatientId", data[0].id);
    //   }
    // } catch (err) {
    //   console.error("خطا در بروزرسانی بیماران:", err);
    // }
    //! just for test
    setPatients((prev) => [
      ...prev,
      {
        id: "39ruefihsdjdsfsdfdz",
        fullName: "علی زا",
        phone: "09133409922",
        address:
          "این یک نمونه است این یک نمونه است این یک نمونه است این یک نمونه است این یک نمونه است این یک نمونه است",
        nationalID: "333333333",
      },
    ]);
  };

  useEffect(() => {
    const init = async () => {
      try {
          // بررسی وضعیت احراز هویت از سرور
        // const res = await fetch("https://your-api.com/api/getme", {
        //   credentials: "include",
        // });
        // const isAuthenticated = res.ok;
         const isAuthenticated =true //! just for test
        updateAuthCookies(isAuthenticated);
        setIsLoading(true);
        if (!isAuthenticated) {
          setPatients([]);
          setSelectedPatient(null);
          return;
        }
               // دریافت بیماران
               const data = await fetchPatients();
               setPatients(data);
       
               // اگر کاربر لاگین است ولی بیمار ندارد
               if (data.length === 0) {
                 setSelectedPatient(null);
                 return;
               }
       
               // انتخاب بیمار
               const selectedId = Cookie.get("selectedPatientId");
               const found = selectedId 
                 ? data.find((p) => p.id === selectedId)
                 : null;
       
               if (found) {
                 setSelectedPatient(found);
               } else {
                 setSelectedPatient(data[0]);
                 Cookie.set("selectedPatientId", data[0].id);
               }
             } catch (err) {
               console.error("خطا در مقداردهی اولیه:", err);
               updateAuthCookies(false);
               setPatients([]);
               setSelectedPatient(null);
             } finally {
               setIsLoading(false);
             }
    };
    init();
  }, []);

  return (
    <PatinetContext.Provider
      value={{
        patients,
        selectedPatient,
        isLoading,
        setSelectedPatient,
        refreshPatients,
        isLogin
      }}
    >
      {children}
    </PatinetContext.Provider>
  );
};

export const usePatinetContext = () => useContext(PatinetContext);
