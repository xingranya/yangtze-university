"use client";

import { useState } from "react";

const academicNews = [
  { id: 1, day: "16", month: "2026-03", title: "农学院2026年学术报告（二）：赤霉病成灾机制及其生物防治研究" },
  { id: 2, day: "13", month: "2026-03", title: "\"长江讲坛\"第87讲：全球找矿成果与勘查新技术发展趋势" },
  { id: 3, day: "13", month: "2026-03", title: "\"长江讲坛\"第86讲：中国测井从容应对大国博弈的一张过硬底牌" },
  { id: 4, day: "10", month: "2026-03", title: "\"长江讲坛\"第85讲：迎接深海时代——引领科技前沿突破与未来人..." },
  { id: 5, day: "05", month: "2026-03", title: "关于举办低碳催化与二氧化碳利用全国重点实验室年度工作会议暨..." },
  { id: 6, day: "27", month: "2026-02", title: "\"长江讲坛\"第84讲：热液矿床三分法和油气成因归属及侧向源" },
];

const notices = [
  { id: 1, day: "02", month: "2026-03", title: "长江大学2026年公开招聘公告" },
  { id: 2, day: "10", month: "2026-02", title: "关于开展2026年研究生科研创新基金项目申报..." },
  { id: 3, day: "21", month: "2026-01", title: "关于2025-2026学年寒假放假安排的通知" },
  { id: 4, day: "20", month: "2026-01", title: "学校办公室关于做好2026年寒假期间值班工作的通知" },
  { id: 5, day: "05", month: "2026-01", title: "关于开展2024-2025学年优秀学生表彰的通知" },
  { id: 6, day: "05", month: "2026-01", title: "关于做好2024年度教职工年度考核工作的通知" },
];

export default function AcademicNotice() {
  const [activeTab, setActiveTab] = useState<"academic" | "notice">("academic");

  return (
    <section className="py-10 bg-[#f4f7f9]">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header with Tabs */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setActiveTab("academic")}
              className={`text-2xl font-bold transition-colors ${
                activeTab === "academic" ? "text-[#146d9d]" : "text-gray-400"
              }`}
            >
              学术动态
              {activeTab === "academic" && (
                <p className="section-subtitle text-sm font-normal">Academic</p>
              )}
            </button>
            <div className="w-px h-8 bg-gray-300" />
            <button
              type="button"
              onClick={() => setActiveTab("notice")}
              className={`text-2xl font-bold transition-colors ${
                activeTab === "notice" ? "text-[#146d9d]" : "text-gray-400"
              }`}
            >
              通知公告
              {activeTab === "notice" && (
                <p className="section-subtitle text-sm font-normal">Notice</p>
              )}
            </button>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-[#146d9d] transition-colors"
          >
            More
          </a>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {(activeTab === "academic" ? academicNews : notices).map((item) => (
            <a
              key={item.id}
              href="#"
              className="flex items-start gap-4 bg-white p-4 rounded hover:shadow-md transition-shadow group"
            >
              <div className="date-badge flex-shrink-0">
                <div className="date-badge-day">{item.day}</div>
                <div className="date-badge-month">{item.month}</div>
              </div>
              <h3 className="text-sm text-gray-700 group-hover:text-[#146d9d] line-clamp-2 transition-colors">
                {item.title}
              </h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
