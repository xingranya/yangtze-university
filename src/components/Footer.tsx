export default function Footer() {
  return (
    <footer className="bg-[#146d9d] text-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center text-sm space-y-2">
          <p>
            荆州校区：（东校区）湖北省荆州市荆州区学府路1号 （西校区）湖北省荆州市荆州区荆秘路88号
            武汉校区：湖北省武汉市蔡甸区大学路111号
          </p>
          <p>荆州校区邮编：434023 武汉校区邮编：430100</p>
          <p>
            联系电话：0716-8060001 招生咨询：0716-8060550 传真号码：0716-8060575
          </p>
          <div className="pt-4 border-t border-white/20 flex items-center justify-center gap-4 flex-wrap">
            <p>版权所有©长江大学</p>
            <p>鄂ICP备05003301号-1</p>
            <a href="http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=42100202000009" className="hover:text-yellow-300">
              公网安备42100202000009号
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
