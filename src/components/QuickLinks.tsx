import Image from "next/image";

const quickLinks = [
  { id: 1, name: "一周安排", icon: "https://ext.same-assets.com/3837971547/1472294325.png" },
  { id: 2, name: "办事大厅", icon: "https://ext.same-assets.com/3837971547/121492411.png" },
  { id: 3, name: "信息公开", icon: "https://ext.same-assets.com/3837971547/3065607843.png" },
  { id: 4, name: "校友总会", icon: "https://ext.same-assets.com/3837971547/2149093370.png" },
  { id: 5, name: "教育发展基金会", icon: "https://ext.same-assets.com/3837971547/3567945804.png" },
  { id: 6, name: "图书馆", icon: "https://ext.same-assets.com/3837971547/2274607093.png" },
  { id: 7, name: "校外访问", icon: "https://ext.same-assets.com/3837971547/2755610615.png" },
  { id: 8, name: "招标采购", icon: "https://ext.same-assets.com/3837971547/581529996.png" },
  { id: 9, name: "期刊中心", icon: "https://ext.same-assets.com/3837971547/1859790555.png" },
  { id: 10, name: "科发院", icon: "https://ext.same-assets.com/3837971547/1143859274.png" },
  { id: 11, name: "继教学院", icon: "https://ext.same-assets.com/3837971547/3142829806.png" },
  { id: 12, name: "新闻网", icon: "https://ext.same-assets.com/3837971547/27149499.png" },
];

export default function QuickLinks() {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-6">
          <h2 className="section-title">快速通道</h2>
          <p className="section-subtitle">Fast</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {quickLinks.map((link) => (
            <a
              key={link.id}
              href="#"
              className="quick-link-card"
            >
              <div className="w-10 h-10 relative flex-shrink-0">
                <Image
                  src={link.icon}
                  alt={link.name}
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-sm text-gray-700">{link.name}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
