import React, { useState } from 'react';
import { Clock, Users, Gift, Music, CheckCircle2, AlertCircle, Calendar, MapPin, Sparkles, FileText, Coffee } from 'lucide-react';

const WeddingItinerary = () => {
  const [activeTab, setActiveTab] = useState('timeline');

  const weddingInfo = {
    title: "游府文定暨午宴",
    date: "115 年 06 月 14 日 (日) 午宴",
    location: "新天地國際實業 - 三樓 百合廳",
    groom: "林家駿 (0935-358425)",
    bride: "游勻茜 (0963-823039)",
    planner: "張伊漩 Wendy",
    sales: "陳存慧 Mia 副理",
    floorManager: "賴凱鄰 經理",
    photographer: "Evan Chen",
    coordinator: "游云茱小姐 (新娘姐姐)"
  };

  const teaCeremonyOrder = [
    { role: "新郎阿嬤", note: "第一位奉茶，請特別留意長輩行動安全" },
    { role: "新郎媽媽", note: "第二位奉茶" },
    { role: "叔公", note: "第三位奉茶" },
    { role: "嬸婆", note: "第四位奉茶" },
    { role: "便媒人", note: "第五位奉茶" },
    { role: "新郎", note: "最後一位奉茶" }
  ];

  const timelineEvents = [
    {
      time: "10:00 ~ 11:00",
      title: "前置作業 & 20分鐘最終測片",
      desc: "婚企影片/音樂測試、桌卡、場地圖確認擺放。放大照、相簿、謝卡等佈置品確認。新人當天進行20分鐘影片/照片最終確認播放。",
      icon: "Clock",
      badge: "前置",
      color: "bg-pink-50 text-pink-700 border-pink-200"
    },
    {
      time: "10:30 ~ 10:45",
      title: "入座準備",
      desc: "邀請雙方主婚人、奉茶長輩（共6位）及觀禮人員入座。安排男方親友依長幼順序入座。",
      icon: "Users",
      badge: "準備",
      color: "bg-blue-50 text-blue-700 border-blue-200"
    },
    {
      time: "10:45 ~ 11:15",
      title: "文定儀式 (藍色禮服)",
      desc: "1. 奉甜茶（順序：阿嬤 → 媽媽 → 叔公 → 嬸婆 → 便媒人 → 新郎）。\n2. 壓茶甌（收紅包與祝福）。\n3. 戴戒指（高腳椅、小圓凳，金戒指）。\n4. 鉤親（雙方媽媽互戴見面禮）。\n5. 下聘（新郎媽交聘金給新娘媽）。\n6. 大合照留念。",
      icon: "Sparkles",
      badge: "儀式",
      color: "bg-red-50 text-red-700 border-red-200"
    },
    {
      time: "11:15 ~ 11:30",
      title: "彩排 & 新娘換裝準備",
      desc: "一進人員（主婚人、新郎、新娘）彩排。彩排後新娘至休息室整理造型（維持藍色禮服，準備一進）。",
      icon: "Clock",
      badge: "彩排",
      color: "bg-purple-50 text-purple-700 border-purple-200"
    },
    {
      time: "11:30 ~ 12:10",
      title: "迎賓 & 新人用餐",
      desc: "11:30 提供精緻新人餐點與工作人員便當1個(葷)送至新娘休息室。賓客陸續入席（喜帖時間11:30入席）。播放迎賓照片1。",
      icon: "Coffee",
      badge: "迎賓",
      color: "bg-amber-50 text-amber-700 border-amber-200"
    },
    {
      time: "12:10 ~ 12:15",
      title: "預告開場",
      desc: "主持人預告開場，賓客就座（12:00開席）。",
      icon: "Clock",
      badge: "預告",
      color: "bg-gray-50 text-gray-700 border-gray-200"
    },
    {
      time: "12:15 ~ 12:20",
      title: "開場影片",
      desc: "主持人開場 → 播放開場影片（約2分鐘，已完成試播）。",
      icon: "Music",
      badge: "開場",
      color: "bg-indigo-50 text-indigo-700 border-indigo-200"
    },
    {
      time: "12:20 ~ 12:30",
      title: "第一次進場 (藍色禮服 + 捧花)",
      desc: "1. 女方主婚人進場入席。\n2. 新郎 + 新郎媽媽進場至走道中間 → 媽媽入席 → 新郎向後轉。\n3. 新娘手持捧花進場 → 新人會合、上台。",
      icon: "Users",
      badge: "一進",
      color: "bg-rose-50 text-rose-700 border-rose-200"
    },
    {
      time: "12:30 ~ 12:35",
      title: "台上舉杯 (取消致詞)",
      desc: "邀請雙方主婚人上台。不安排致詞，直接進行舉杯儀式（新天地備柳橙汁杯x6），隨後入席用餐。背景音樂由餐廳安排。",
      icon: "Sparkles",
      badge: "舉杯",
      color: "bg-yellow-50 text-yellow-700 border-yellow-200"
    },
    {
      time: "12:35 ~ 13:15",
      title: "喜宴用餐 & 新娘二換 (藍 → 粉)",
      desc: "喜宴用餐時間，現場發放刮刮樂卡片。\n※ 12:40 請新娘離席換裝（換穿第二套：粉色禮服）+ 類婚紗拍攝（約20-25分鐘）。",
      icon: "Coffee",
      badge: "用餐",
      color: "bg-emerald-50 text-emerald-700 border-emerald-200"
    },
    {
      time: "13:15 ~ 13:20",
      title: "二進影片",
      desc: "主持人開場 → 播放成長/愛情影片（2分49秒，已完成試播）。",
      icon: "Music",
      badge: "影片",
      color: "bg-indigo-50 text-indigo-700 border-indigo-200"
    },
    {
      time: "13:20 ~ 13:30",
      title: "第二次進場 (粉色禮服 - 敲敲杯)",
      desc: "新人從大門進行「敲敲杯進場」（新天地備蔓越莓酒杯x2），沿路與賓客敲杯互動並上台。",
      icon: "Users",
      badge: "二進",
      color: "bg-rose-50 text-rose-700 border-rose-200"
    },
    {
      time: "13:30 ~ 13:45",
      title: "二進活動：刮刮樂抽茶葉禮盒",
      desc: "刮刮樂活動（每桌1位中獎，含主桌）。\n邀請賓客刮開刮刮卡，刮出「三個戒指」即為中獎。邀請中獎親友上台領取【茶葉禮盒】並與新人合照。背景播放餐廳音樂。",
      icon: "Gift",
      badge: "活動",
      color: "bg-amber-50 text-amber-700 border-amber-200"
    },
    {
      time: "13:45 ~ 13:50",
      title: "逐桌敬酒",
      desc: "新人與雙方主婚人逐桌敬酒（新天地備柳橙汁杯x6）。背景播放餐廳音樂。",
      icon: "Users",
      badge: "敬酒",
      color: "bg-teal-50 text-teal-700 border-teal-200"
    },
    {
      time: "13:50 ~ 14:05",
      title: "自由活動 & 新娘三換 (粉 → 香檳旗袍)",
      desc: "新人自由活動/與親友互動時間。\n※ 14:05 請新娘離席換裝（換穿第三套：香檳旗袍，約20-25分鐘），準備送客造型。",
      icon: "Clock",
      badge: "補妝",
      color: "bg-purple-50 text-purple-700 border-purple-200"
    },
    {
      time: "14:30 ~",
      title: "送客 (香檳旗袍)",
      desc: "新人至迎賓入口處送客。新天地備：喜糖籃、喜糖（當天無限量供應）。播放餐廳送客音樂。",
      icon: "Gift",
      badge: "送客",
      color: "bg-pink-50 text-pink-700 border-pink-200"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 rounded-xl shadow-lg border border-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-800 to-indigo-700 text-white p-6 rounded-t-xl">
        <div className="flex justify-between items-start">
          <div>
            <span className="bg-white/20 text-xs px-3 py-1 rounded-full font-medium backdrop-blur-sm">最終確認版流程 (依 6/9 最新圖檔修正)</span>
            <h1 className="text-2xl font-bold mt-2">{weddingInfo.title}</h1>
            <p className="text-sm opacity-90 mt-1 flex items-center gap-1">
              <Calendar className="w-4 h-4" /> {weddingInfo.date}
            </p>
            <p className="text-sm opacity-90 mt-1 flex items-center gap-1">
              <MapPin className="w-4 h-4" /> {weddingInfo.location}
            </p>
          </div>
          <div className="text-right text-xs opacity-80 hidden md:block">
            <p>新郎：{weddingInfo.groom.split(' ')[0]}</p>
            <p>新娘：{weddingInfo.bride.split(' ')[0]}</p>
            <p>總代：{weddingInfo.coordinator}</p>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-gray-200 bg-white px-4">
        <button
          onClick={() => setActiveTab('timeline')}
          className={`py-3 px-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'timeline' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
        >
          宴客當天流程 (13:00後更新)
        </button>
        <button
          onClick={() => setActiveTab('ceremony')}
          className={`py-3 px-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'ceremony' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
        >
          文定儀式 (藍色禮服)
        </button>
        <button
          onClick={() => setActiveTab('todo')}
          className={`py-3 px-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'todo' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
        >
          物資與人員確認
        </button>
      </div>

      {/* Content Area */}
      <div className="p-6 bg-white rounded-b-xl">
        
        {/* TAB 1: TIMELINE */}
        {activeTab === 'timeline' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between bg-blue-50 border border-blue-200 p-3 rounded-lg text-blue-800 text-xs">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-blue-600 shrink-0" />
                <span><strong>重要更新：</strong>下午流程已全面提早。新娘換裝時間改為 <strong>12:40</strong> 及 <strong>14:05</strong>。二進影片 <strong>13:15</strong> 播放。</span>
              </div>
            </div>

            <div className="relative border-l-2 border-gray-100 ml-4 pl-6 space-y-6">
              {timelineEvents.map((event, index) => (
                <div key={index} className="relative">
                  {/* Timeline Dot */}
                  <span className="absolute -left-[31px] top-1 bg-white border-2 border-indigo-500 rounded-full p-1 text-indigo-500">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                  </span>
                  
                  <div className="bg-gray-50 hover:bg-gray-100/70 p-4 rounded-lg border border-gray-100 transition-all">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-sm font-bold text-indigo-700 flex items-center gap-1">
                        <Clock className="w-4 h-4" /> {event.time}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-md border ${event.color} font-medium`}>
                        {event.badge}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-gray-800">{event.title}</h3>
                    <p className="text-sm text-gray-600 mt-1 whitespace-pre-line leading-relaxed">{event.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: CEREMONY */}
        {activeTab === 'ceremony' && (
          <div className="space-y-6">
            <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg">
              <h3 className="text-blue-800 font-bold text-sm mb-2 flex items-center gap-1">
                <Sparkles className="w-4 h-4" /> 文定儀式核心資訊 (新娘穿著：藍色禮服)
              </h3>
              <ul className="text-xs text-blue-700 space-y-1">
                <li>• <strong>新人自備：</strong>金戒指、女方首飾（耳環/項鍊/手鍊）、新郎項鍊、6-12禮、聘金。</li>
                <li>• <strong>新天地備：</strong>高腳椅、甜茶、托盤、甜圓湯1鍋、長桌*2、儀式司儀。</li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-1">
                <Users className="w-4 h-4 text-indigo-600" /> 奉茶順序 (共 6 位)
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {teaCeremonyOrder.map((person, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
                    <span className="w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-gray-800">{person.role}</p>
                      <p className="text-xs text-gray-500">{person.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: TODO LIST */}
        {activeTab === 'todo' && (
          <div className="space-y-6">
            {/* 宴客基本資料 */}
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <h3 className="text-sm font-bold text-gray-800 mb-3 border-b pb-1">📋 宴客合約與物資確認</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="mb-1"><strong>主桌人數：</strong> 10 位</p>
                  <p className="mb-1"><strong>收禮方式：</strong> 女方收禮 / 一起結帳 (負責人：新娘媽媽)</p>
                  <p className="mb-1"><strong>喜餅代收：</strong> 6/13 伊莎貝爾 <span className="text-red-600 font-bold">40 盒</span> (已更新)</p>
                  <p className="mb-1"><strong>酒水提供：</strong> 否 (僅柳橙汁暢飲+紅酒每桌1瓶)</p>
                </div>
                <div>
                  <p className="mb-1"><strong>外聘廠商：</strong> 攝影 Evan Chen</p>
                  <p className="mb-1"><strong>工作人員便當：</strong> <span className="text-red-600 font-bold">1 個 (葷)</span> (已確認)</p>
                  <p className="mb-1"><strong>總招待：</strong> 游云茱小姐 (新娘姐姐)</p>
                  <p className="mb-1"><strong>新娘禮服順序：</strong> <span className="text-blue-600 font-bold">藍色</span> (文定/一進) → <span className="text-pink-600 font-bold">粉色</span> (二進) → <span className="text-amber-600 font-bold">香檳旗袍</span> (送客)</p>
                </div>
              </div>
            </div>

            {/* 6/13 前一天 */}
            <div>
              <h3 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2 border-b pb-1">
                <span className="bg-gray-800 text-white text-xs px-2 py-0.5 rounded">6/13 (六)</span>
                <span>前一天準備清單</span>
              </h3>
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                  <span><strong>前一天置物：</strong>禮服、相簿、謝卡、放大照送至餐廳。</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                  <span><strong>喜餅代收：</strong>伊莎貝爾 40 盒送達，由新娘媽媽/姐姐協助點收。</span>
                </div>
              </div>
            </div>

            {/* 6/14 當天 */}
            <div>
              <h3 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2 border-b pb-1">
                <span className="bg-indigo-600 text-white text-xs px-2 py-0.5 rounded">6/14 (日)</span>
                <span>當天關鍵提醒</span>
              </h3>
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                  <span><strong>10:00 抵達與測片：</strong>當天抵達後有20分鐘做最終播片確認（自備筆電、滑鼠、充電器）。</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                  <span><strong>刮刮樂卡片與獎品：</strong>確認刮刮卡已發放（每桌1位中獎），中獎者得【茶葉禮盒】。</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                  <span><strong>工作人員便當：</strong>1個(葷) 於 11:30 送至新娘休息室。</span>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Footer */}
      <div className="bg-gray-100 p-4 rounded-b-xl text-center text-xs text-gray-500 border-t border-gray-200">
        新天地國際實業股份有限公司 © 115年6月14日 游府文定流程最終確認
      </div>
    </div>
  );
};

export default WeddingItinerary;