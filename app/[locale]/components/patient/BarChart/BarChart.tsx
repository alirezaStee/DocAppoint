"use client";
import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type BarChartComponentProps = {
  data: any[];
  dataKey: string | string[];
  colors?: string | string[];
};

export default function BarChartComponent({
  data,
  dataKey,
  colors,
}: BarChartComponentProps) {
  const [displayedData, setDisplayedData] = useState<any[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
    
    // تعیین وضعیت بر اساس عرض پنجره
    const handleResize = () => {
      const isXl = window.innerWidth >= 1200;
      setDisplayedData(isXl ? data : data.slice(0, 6));
    };

    // فراخوانی اولیه
    handleResize();
    
    // افزودن شنونده برای تغییر اندازه پنجره
    window.addEventListener("resize", handleResize);
    
    // پاکسازی شنونده
    return () => window.removeEventListener("resize", handleResize);
  }, [data]);

  if (!hydrated) {
    return null;
  }

  const defaultColors = ["#215B86", "#4CAF50", "#FFC107", "#E91E63", "#9C27B0"];

  const getColor = (index: number): string => {
    if (colors) {
      if (Array.isArray(colors)) {
        return colors[index] || defaultColors[index % defaultColors.length];
      } else {
        return colors;
      }
    }
    return defaultColors[index % defaultColors.length];
  };

  const formatYAxis = (value: number) => {
    if (value >= 1e9) {
      return (value / 1e9).toFixed(1) + "B";
    } else if (value >= 1e6) {
      return (value / 1e6).toFixed(1) + "M";
    } else if (value >= 1e3) {
      return (value / 1e3).toFixed(1) + "K";
    }
    return value.toString();
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={displayedData}
        margin={{
          top: 0,
          right: 0,
          left: 0,
          bottom: 0,
        }}
      >
        <YAxis
          stroke="#8B8B8B"
          tick={{ fontSize: 10 }}
          tickFormatter={formatYAxis}
        />
        <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="#8B8B8B" />
        <Tooltip cursor={false} />
        {Array.isArray(dataKey) ? (
          dataKey.map((key, index) => (
            <Bar
              key={index}
              dataKey={key}
              fill={getColor(index)}
              radius={[4, 4, 4, 4]}
            />
          ))
        ) : (
          <Bar dataKey={dataKey} fill={getColor(0)} radius={[4, 4, 4, 4]} />
        )}
      </BarChart>
    </ResponsiveContainer>
  );
}