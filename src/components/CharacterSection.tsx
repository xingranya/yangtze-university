"use client";

import Image from "next/image";
import { useState } from "react";

const characters = [
  {
    id: 1,
    name: "何明星",
    title: "【新锐风采】于平凡中坚守初心 在实干中彰显担当——记基本建设处规划设计科科长何明星",
    description: "何明星，男，1992年6月生，中共党员，基本建设处规划设计科科长，曾荣获校级优秀共产党员、消防工作先进个人等称号。在近十年的基建与后勤工作中，他始终扎根一线，以行动诠释责任，用实干书写担当。深耕...",
    image: "https://ext.same-assets.com/3837971547/4137018088.jpeg",
  },
  {
    id: 2,
    name: "张三",
    title: "【师者风范】三十年如一日坚守讲台——记优秀教师张三",
    description: "张三，男，1968年生，1986年入党，2008年12月任职，2017年3月获优秀教师称号，2022年12月获教学名师称号，2023年...",
    image: "https://ext.same-assets.com/3837971547/3587126172.jpeg",
  },
];

export default function CharacterSection() {
  const [currentChar, setCurrentChar] = useState(0);

  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="section-title">长大人</h2>
            <p className="section-subtitle">Character</p>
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

        {/* Character Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image */}
          <div className="relative h-[300px] lg:h-[400px] rounded-lg overflow-hidden">
            <Image
              src={characters[currentChar].image}
              alt={characters[currentChar].name}
              fill
              className="object-cover"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            <h3 className="text-xl font-bold text-gray-800 mb-4 line-clamp-2">
              {characters[currentChar].title}
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              {characters[currentChar].description}
            </p>
            <div className="flex gap-2">
              {characters.map((_, index) => (
                <button
                  type="button"
                  key={`char-${characters[index].id}`}
                  onClick={() => setCurrentChar(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentChar ? "bg-[#146d9d]" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
