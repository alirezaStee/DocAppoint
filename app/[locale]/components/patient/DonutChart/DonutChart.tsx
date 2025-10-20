"use client";
import { toFarsiNumber } from "@/app/[locale]/utils/number";
import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Layer,
  Sector,
} from "recharts";

interface Entry {
  name: string;
  value: number;
  color: string;
}

interface DonutChartProps {
  data: Entry[];
  innerRadius?: number;
  outerRadius?: number;
}

const COLORS = ["#31BB80", "#ED893E", "#FF6B6B", "#215B86", "#4B99D3"];

export default function DonutChart({
  data,
  innerRadius = 40,
  outerRadius = 70,
}: DonutChartProps) {
  const RADIAN = Math.PI / 180;
const renderActiveShape = (props) => {
    const RADIAN = Math.PI / 180;
    const { cx, cy, midAngle, innerRadius, outerRadius, startAngle, endAngle,
      fill, payload, percent, value,name } = props;
    const sin = Math.sin(-RADIAN * midAngle);
    const cos = Math.cos(-RADIAN * midAngle);
    const sx = cx + (outerRadius + 10) * cos;
    const sy = cy + (outerRadius + 10) * sin;
    const mx = cx + (outerRadius + 30) * cos;
    const my = cy + (outerRadius + 30) * sin;
    const ex = mx + (cos >= 0 ? 1 : -1) * 10;
    const ey = my;
    const textAnchor = cos >= 0 ? 'start' : 'end';
  
    return (
      <g>
        <Sector
          cx={cx}
          cy={cy}
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          startAngle={startAngle}
          endAngle={endAngle}
          fill={fill}
          cornerRadius={10}
        />
        <path d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`} stroke={fill} fill="none"/>
        <circle cx={ex} cy={ey} r={2} fill={fill} stroke="none"/>
        <text  x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey} dy={18} textAnchor={textAnchor} fill={"#333"} className="text-xs">{`${name}`}</text>
        <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey} textAnchor={textAnchor} fill={fill}>
          {`${toFarsiNumber((percent * 100))}%`}
        </text>
      </g>
    );
  };
  return (

      <ResponsiveContainer width="100%" height="100%">
        <PieChart width={100} height={100}>
          <g filter="url(#shadow)">
            <circle cx={"50%"} cy={"50%"} r={75} fill="#FFFFFF" />
          </g>
          <defs>
            <filter id="shadow" height="150%">
              <feDropShadow
                dx="0"
                dy="4"
                stdDeviation="4"
                floodColor="rgba(0,0,0,0.2)"
              />
            </filter>
          </defs>

          {/* ۳. خود نمودار دونات */}
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            paddingAngle={5}
            labelLine={true}
            label={renderActiveShape}
            filter="url(#shadow)"
            isAnimationActive={true}
            cornerRadius={10}
          >
            {data.map((entry, index) => (
              <Cell key={index}  fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
  );
}
