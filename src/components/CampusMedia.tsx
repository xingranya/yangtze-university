"use client";

import Image from "next/image";
import { useState } from "react";

const campusNews = [
  {
    id: 1,
    date: "2026-03-14",
    title: "从播种到收获 外院师生田间地头上劳动思...",
    summary: "新闻网讯（通讯员 吴优 魏宇萱）3月12日，第48个植树节，荆州晴空万里。我校外国语学院的师生们走进了一堂子，走进了一...",
    image: "https://ext.same-assets.com/3837971547/1201777577.jpeg",
  },
  {
    id: 2,
    date: "2026-03-13",
    title: "荆州市社科联、市图书馆一行来校调研",
    summary: "新闻网讯（通讯员 程晨 徐佳悦）一封红色书信，背后藏着怎样的信仰与深情？3月11日下午，荆州市社科联党组书记、主席肖俊杰，荆州...",
    image: "https://ext.same-assets.com/3837971547/2587238885.jpeg",
  },
];

const mediaNews = [
  { id: 1, title: "中国教育报：长江大学瞄准\"双碳\"战略开展科研攻关...", date: "2026-01-06" },
  { id: 2, title: "湖北省人民政府：世界排名公布！湖北11所高校上榜", date: "2025-08-16" },
  { id: 3, title: "极目新闻：历史性突破！长江大学自主培养人才首获国家A类奖项", date: "2025-08-05" },
  { id: 4, title: "学习强国：从\"抓\"到\"运\"再到\"用\" 看专家如何将二氧化碳...", date: "2026-03-11" },
  { id: 5, title: "荆楚网：低碳催化与二氧化碳利用全国重点实验室年度...", date: "2026-03-10" },
];

export default function CampusMedia() {
  const [currentCampus, setCurrentCampus] = useState(0);

  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Campus Highlights */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="section-title">校园看点</h2>
                <p className="section-subtitle">Campus</p>
              </div>
              <div className="flex items-center gap-4">
                <a href="#" className="text-sm text-gray-600 hover:text-[#146d9d]">
                  More
                </a>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setCurrentCampus(Math.max(0, currentCampus - 1))}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-[#146d9d] hover:text-[#146d9d] transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentCampus(Math.min(campusNews.length - 1, currentCampus + 1))}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-[#146d9d] hover:text-[#146d9d] transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Campus News Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {campusNews.map((news) => (
                <a
                  key={news.id}
                  href="#"
                  className="group"
                >
                  <div className="relative h-40 mb-3 overflow-hidden rounded">
                    <Image
                      src={news.image}
                      alt={news.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="bg-[#146d9d] text-white p-4 rounded">
                    <p className="text-xs text-gray-200 mb-1">{news.date}</p>
                    <h3 className="text-sm font-medium mb-2 line-clamp-2">{news.title}</h3>
                    <p className="text-xs text-gray-200 line-clamp-3">{news.summary}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Media Coverage */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="section-title">媒体长大</h2>
                <p className="section-subtitle">Media</p>
              </div>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-[#146d9d] transition-colors"
              >
                More
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#146d9d] text-white">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </a>
            </div>

            <div className="bg-[#146d9d] rounded p-6">
              <div className="space-y-4">
                {mediaNews.map((news) => (
                  <a
                    key={news.id}
                    href="#"
                    className="block group border-b border-white/20 pb-4 last:border-0 last:pb-0"
                  >
                    <h3 className="text-sm text-white group-hover:text-yellow-300 mb-1 line-clamp-2 transition-colors">
                      {news.title}
                    </h3>
                    <p className="text-xs text-white/60">— {news.date}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
