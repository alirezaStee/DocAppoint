// app/page.tsx

import QueryProvider from "@/app/[locale]/components/doctor/QueryProvider/QueryProvider";
import UserList from "./components/UserList";

export default function HomePage() {
  return (
      <QueryProvider>
        <main>
          <h1 className="text-center text-2xl">به اپلیکیشن نوبت‌دهی خوش آمدید</h1>
          <UserList />
        </main>
      </QueryProvider>
  );
}
