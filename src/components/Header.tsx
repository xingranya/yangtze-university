"use client";

import Image from "next/image";
import { useState } from "react";

const navItems = [
  { name: "首页", href: "#" },
  {
    name: "学校概况",
    href: "#",
    children: ["学校简介", "历史沿革", "现任领导", "历任领导", "发展规划", "校区统计", "校园风光", "视觉识别"],
  },
  {
    name: "组织机构",
    href: "#",
    children: ["院部设置", "机关部门", "其他组织", "直属单位"],
  },
  {
    name: "师资队伍",
    href: "#",
    children: ["杰出人才", "教学名师", "人事人才", "人才招聘", "教师名录"],
  },
  {
    name: "学科建设",
    href: "#",
    children: ["重点学科", "本科专业", "硕士专业学位", "硕士学位授权", "博士学位授权"],
  },
  {
    name: "教育教学",
    href: "#",
    children: ["本科生教育", "研究生教育", "国际合作办学", "继续教育", "优良课程"],
  },
  {
    name: "科学研究",
    href: "#",
    children: ["科研机构", "科研院", "期刊中心"],
  },
  {
    name: "招生就业",
    href: "#",
    children: ["本科招生", "研究生招生", "留学生招生", "继续教育招生", "就业信息"],
  },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<number | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center">
            <Image
              src="https://ext.same-assets.com/3837971547/1700295179.png"
              alt="长江大学"
              width={180}
              height={50}
              className="h-12 w-auto"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item, index) => (
              <div
                key={item.name}
                className="relative group"
                onMouseEnter={() => setActiveSubmenu(index)}
                onMouseLeave={() => setActiveSubmenu(null)}
              >
                <a
                  href={item.href}
                  className="px-4 py-2 text-sm text-gray-700 hover:text-[#146d9d] transition-colors"
                >
                  {item.name}
                </a>
                {item.children && activeSubmenu === index && (
                  <div className="absolute top-full left-0 bg-white shadow-lg border border-gray-100 min-w-[140px] py-2 z-50">
                    {item.children.map((child) => (
                      <a
                        key={child}
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-600 hover:text-[#146d9d] hover:bg-gray-50"
                      >
                        {child}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right Side Links */}
          <div className="hidden md:flex items-center space-x-3 text-sm">
            <a href="#" className="text-gray-600 hover:text-[#146d9d]">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#146d9d] text-white text-xs">
                网
              </span>
            </a>
            <a href="#" className="text-gray-600 hover:text-[#146d9d]">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#146d9d] text-white text-xs">
                信
              </span>
            </a>
            <a href="#" className="text-gray-600 hover:text-[#146d9d]">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#146d9d] text-white text-xs">
                邮
              </span>
            </a>
            <a href="#" className="px-3 py-1 text-gray-600 hover:text-[#146d9d]">
              OA
            </a>
            <a href="#" className="px-3 py-1 text-gray-600 hover:text-[#146d9d]">
              English
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="lg:hidden p-2 text-gray-600"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100">
          <nav className="px-4 py-2">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block py-2 text-sm text-gray-700 hover:text-[#146d9d]"
              >
                {item.name}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
