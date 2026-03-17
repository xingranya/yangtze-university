"use client";

import Image from "next/image";
import { useState } from "react";

const mainNews = [
  {
    id: 1,
    title: "学校召开教育教学大会",
    date: "2026-01-17",
    image: "https://ext.same-assets.com/3837971547/3144366198.jpeg",
    summary: "新闻网讯（记者 吴亮/文 刘建 李胜杰/摄）1月16日至17日，长江大学教育教学大会在东校区求实报告厅召开...",
  },
  {
    id: 2,
    title: "2025年度学校工作总结大会",
    date: "2026-03-06",
    image: "https://ext.same-assets.com/3837971547/4281751551.jpeg",
    summary: "3月2日，2025年度学校工作总结大会在东校区求实报告厅召开...",
  },
];

const newsList = [
  {
    id: 1,
    title: "【长江讲坛】第85讲：林间院士解析深海科技发展与海洋强国建设",
    date: "2026-03-14",
  },
  {
    id: 2,
    title: "【奋进的足迹！我们这五年】抓牢质量 彰显特色 以内涵式发展驱动育人质量跃升",
    date: "2026-03-12",
  },
  {
    id: 3,
    title: "【决胜一流】聚焦\"双碳\"战略 低碳催化与二氧化碳利用全国重点实验室年度工作会议暨2026...",
    date: "2026-03-09",
  },
  {
    id: 4,
    title: "【决胜一流】楚天都市报：从\"抓\"到\"运\"再到\"用\" 看专家如何将二氧化碳\"点废成金\"",
    date: "2026-03-10",
  },
  {
    id: 5,
    title: "学校党委召开二届七次全体会议",
    date: "2026-03-06",
  },
  {
    id: 6,
    title: "唯一高校 杨冬教授团队成果入选2025年度湖北省市州十大科技创新成果",
    date: "2026-03-07",
  },
];

export default function NewsSection() {
  const [currentNews, setCurrentNews] = useState(0);

  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="section-title">长大要闻</h2>
            <p className="section-subtitle">News</p>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#146d9d] text-white text-sm rounded hover:bg-[#0a5a82] transition-colors"
          >
            进入新闻网
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* News Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Featured News Carousel */}
          <div className="relative">
            <div className="relative h-[350px] overflow-hidden rounded-lg">
              {mainNews.map((news, index) => (
                <div
                  key={news.id}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    index === currentNews ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image
                    src={news.image}
                    alt={news.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-xl font-bold mb-2">{news.title}</h3>
                    <p className="text-sm text-gray-300 mb-2">{news.date}</p>
                    <p className="text-sm text-gray-200 line-clamp-2">{news.summary}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Carousel Indicators */}
            <div className="absolute bottom-20 right-6 flex space-x-2">
              {mainNews.map((_, index) => (
                <button
                  type="button"
                  key={`news-${mainNews[index].id}`}
                  onClick={() => setCurrentNews(index)}
                  className={`w-8 h-2 rounded-full transition-all ${
                    index === currentNews ? "bg-white" : "bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* News List */}
          <div className="space-y-4">
            {newsList.map((news) => (
              <a
                key={news.id}
                href="#"
                className="flex items-start gap-3 group hover:bg-gray-50 p-2 -mx-2 rounded transition-colors"
              >
                <span className="text-[#146d9d] mt-1">
                  <svg className="w-2 h-2" fill="currentColor" viewBox="0 0 8 8">
                    <circle cx="4" cy="4" r="4" />
                  </svg>
                </span>
                <div className="flex-1">
                  <h4 className="text-sm text-gray-800 group-hover:text-[#146d9d] line-clamp-2 transition-colors">
                    {news.title}
                  </h4>
                </div>
                <span className="text-xs text-gray-400 whitespace-nowrap">{news.date}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
