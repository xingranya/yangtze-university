const quickNews = [
  {
    id: 1,
    title: "学校召开统一战线工作会暨\"十五五\"规划意...",
    date: "2026-03-13",
  },
  {
    id: 2,
    title: "省军区毛洪山一行检查指导我校征兵工作",
    date: "2026-03-13",
  },
  {
    id: 3,
    title: "锚定高质量就业目标 学校召开春季就业工作...",
    date: "2026-03-13",
  },
  {
    id: 4,
    title: "香辛园艺团队成果入选2025年湖北省实验室...",
    date: "2026-03-13",
  },
];

export default function QuickNews() {
  return (
    <section className="py-8 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="section-title">新闻速递</h2>
            <p className="section-subtitle">News</p>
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

        {/* News Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickNews.map((news) => (
            <a
              key={news.id}
              href="#"
              className="news-card group"
            >
              <h3 className="text-sm text-gray-800 group-hover:text-[#146d9d] mb-4 line-clamp-2 min-h-[40px] transition-colors">
                {news.title}
              </h3>
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span>{news.date}</span>
                <span className="text-[#146d9d]">查看更多</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
