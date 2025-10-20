"use client";
import { useFilterContext } from "@/app/[locale]/context/appointementFilterContext";
import { useTranslations } from "next-intl";

export default function FilterList() {
  const { filters, setFilters } = useFilterContext();
const t=useTranslations("patient.appointment.FilterMenuBar")
  const removeFilter = (key, value?: string) => {
    setFilters((prev) => {
      if (
        key === "hasUrgentAppointment" ||
        key === "homeVisit" ||
        key === "minRating"
      ) {
        return { ...prev, [key]: key === "minRating" ? 0 : false };
      }

      if (Array.isArray(prev[key])) {
        const newArray = (prev[key] as any[]).filter((item) => item !== value);
        return { ...prev, [key]: newArray };
      }

      return { ...prev, [key]: "" };
    });
  };

  // بررسی وجود فیلترهای فعال
  const hasActiveFilters =
    filters.specialties.length > 0 ||
    filters.visitTypes.length > 0 ||
    filters.hasUrgentAppointment ||
    filters.location ||
    filters.homeVisit ||
    filters.services.length > 0 ||
    filters.minRating > 0 ||
    filters.languages.length > 0;

  if (!hasActiveFilters) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-2 p-4 ">
      {/* فیلترهای آرایه‌ای */}
      {filters.specialties.map((spec) => (
        <FilterBadge
          key={`specialty-${spec}`}
          label={spec}
          onRemove={() => removeFilter("specialties", spec)}
        />
      ))}

      {filters.visitTypes.map((type) => (
        <FilterBadge
          key={`visitType-${type}`}
          label={type}
          onRemove={() => removeFilter("visitTypes", type)}
        />
      ))}

      {filters.services.map((service) => (
        <FilterBadge
          key={`service-${service}`}
          label={service}
          onRemove={() => removeFilter("services", service)}
        />
      ))}

      {filters.languages.map((lang) => (
        <FilterBadge
          key={`language-${lang}`}
          label={lang}
          onRemove={() => removeFilter("languages", lang)}
        />
      ))}

      {/* فیلترهای بولین و تک مقداری */}
      {filters.hasUrgentAppointment && (
        <FilterBadge
          label={t("UrgentAppointments.title")}
          onRemove={() => removeFilter("hasUrgentAppointment")}
        />
      )}

      {filters.homeVisit && (
        <FilterBadge
        label={t("HomeVisitOption.title")}
          onRemove={() => removeFilter("homeVisit")}
        />
      )}

      {filters.minRating > 0 && (
        <FilterBadge
          label={`${filters.minRating}`}
          onRemove={() => removeFilter("minRating")}
        />
      )}

      {filters.location && (
        <FilterBadge
          label={` ${filters.location}`}
          onRemove={() => removeFilter("location")}
        />
      )}
    </div>
  );
}

const FilterBadge = ({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) => (
  <div className="flex items-center justify-between gap-3 rounded-xl  bg-oceanDepth px-3 py-1 text-sm text-white hover:bg-sky-900">
    <div onClick={onRemove} className="hover:cursor-pointer">
      {" "}
      <svg
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 0.705882C11.9998 0.511167 11.9292 0.34352 11.7882 0.202941C11.6535 0.0678538 11.4888 0.000206801 11.2941 0C11.0994 0.000206801 10.9318 0.0678538 10.7912 0.202941L6 5.00294L1.2 0.202941C1.0653 0.0678538 0.900597 0.000206801 0.705882 0C0.511167 0.000206801 0.34352 0.0678538 0.202941 0.202941C0.0678538 0.34352 0.000206801 0.511167 0 0.705882C0.000206801 0.900597 0.0678538 1.0653 0.202941 1.2L5.00294 6L0.202941 10.7912C0.0678538 10.9318 0.000206801 11.0994 0 11.2941C0.000206801 11.4888 0.0678538 11.6535 0.202941 11.7882C0.34352 11.9292 0.511167 11.9998 0.705882 12C0.900597 11.9998 1.0653 11.9292 1.2 11.7882L6 6.99706L10.7912 11.7882C10.9318 11.9292 11.0994 11.9998 11.2941 12C11.4888 11.9998 11.6535 11.9292 11.7882 11.7882C11.9292 11.6535 11.9998 11.4888 12 11.2941C11.9998 11.0994 11.9292 10.9318 11.7882 10.7912L6.99706 6L11.7882 1.2C11.9292 1.0653 11.9998 0.900597 12 0.705882Z"
          fill="white"
        />
      </svg>
    </div>
    <div>{label}</div>
  </div>
);
