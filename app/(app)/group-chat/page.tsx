"use client";

import { useState, useEffect, useRef } from "react";
import {
  Search, Pin, Bot, Shield, Clock, Users, Zap, Check,
  AlertCircle, DollarSign, ArrowRight, MessageCircle, FileText, Send,
} from "lucide-react";

// --- Mock Data ---
const groupList = [
  { id: 1, name: "支付业务部项目群", members: 28, unread: 3, pinned: true, active: true, avatar: "💼" },
  { id: 2, name: "前端技术交流群", members: 45, unread: 0, pinned: true, active: false, avatar: "⚡" },
  { id: 3, name: "产品需求评审群", members: 16, unread: 1, pinned: false, active: false, avatar: "📋" },
  { id: 4, name: "Q2 OKR对齐群", members: 12, unread: 0, pinned: false, active: false, avatar: "🎯" },
  { id: 5, name: "值班运维群", members: 8, unread: 5, pinned: false, active: false, avatar: "🛡️" },
  { id: 6, name: "新人入职交流群", members: 32, unread: 0, pinned: false, active: false, avatar: "🌟" },
];

const chatMessages = [
  { id: 1, sender: "系统通知", avatar: "📢", content: "欢迎加入「支付业务部项目群」，当前成员28人", time: "09:00", type: "system" },
  { id: 2, sender: "陈志远", avatar: "👨‍💼", role: "技术总监", content: "各位早上好，本周sprint review定在周四下午3点，请各组提前准备好演示内容。", time: "09:15", type: "normal" },
  { id: 3, sender: "林小燕", avatar: "👩‍💻", role: "产品经理", content: "收到，我这边会提前整理好需求验收清单。", time: "09:18", type: "normal" },
  { id: 4, sender: "王浩然", avatar: "👨‍💻", role: "前端开发", content: "好的，支付流程优化的demo我今天能跑通。", time: "09:20", type: "normal" },
  { id: 5, sender: "陈志远", avatar: "👨‍💼", role: "技术总监", content: "请大家周五18:00前更新周报。未完成自动贡献50元团建基金。", time: "09:32", type: "rule", isRule: true },
  { id: 6, sender: "张伟", avatar: "👨‍🔧", role: "后端开发", content: "收到，老规矩了 😄", time: "09:33", type: "normal" },
  { id: 7, sender: "林小燕", avatar: "👩‍💻", role: "产品经理", content: "好的，我设个闹钟提醒自己 ⏰", time: "09:34", type: "normal" },
];

const aiDetectedRule = {
  taskName: "周报更新",
  deadline: "周五 18:00",
  penalty: 50,
  targets: "项目组全体成员（28人）",
  checkMethod: "文档系统自动扫描",
  confidence: 96,
  sourceMessage: "请大家周五18:00前更新周报。未完成自动贡献50元团建基金。",
};

// --- Main Page Component ---
export default function GroupChatPage() {
  const [messages, setMessages] = useState<typeof chatMessages>([]);
  const [aiState, setAiState] = useState<"idle"|"detecting"|"analyzing"|"complete">("idle");
  const [showRuleCard, setShowRuleCard] = useState(false);
  const [aiProgress, setAiProgress] = useState(0);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let index = 0;
    let timer: NodeJS.Timeout;
    const showMessages = () => {
      if (index < chatMessages.length) {
        setMessages(prev => [...prev, chatMessages[index]]);
        index++;
        if (index === 5) {
          setTimeout(() => {
            setAiState("detecting");
            setTimeout(() => {
              setAiState("analyzing");
              let progress = 0;
              const progressTimer = setInterval(() => {
                progress += Math.random() * 15 + 5;
                if (progress >= 100) { progress = 100; clearInterval(progressTimer); setTimeout(() => { setAiState("complete"); setShowRuleCard(true); }, 500); }
                setAiProgress(Math.min(progress, 100));
              }, 200);
            }, 1500);
          }, 800);
        }
        timer = setTimeout(showMessages, index === 5 ? 1200 : 600 + Math.random() * 400);
      }
    };
    timer = setTimeout(showMessages, 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, aiState]);

  return (
    <div className="flex h-screen bg-[#0a0f1a] text-white overflow-hidden">
      {/* Left Sidebar - Group List */}
      <div className="w-72 border-r border-white/5 bg-[#0d1321] flex flex-col">
        <div className="p-4 border-b border-white/5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center"><Shield size={14} /></div>
              <span className="font-semibold text-sm">AI RulePay</span>
            </div>
            <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span><span className="text-xs text-emerald-400">在线</span></div>
          </div>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="搜索群组..." className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm placeholder:text-slate-500 focus:outline-none focus:border-blue-500/50" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto py-2">
          {groupList.map(group => (
            <div key={group.id} className={`flex items-center gap-3 px-4 py-3 mx-2 rounded-xl cursor-pointer transition-all ${group.active ? "bg-gradient-to-r from-blue-600/20 to-cyan-600/10 border border-blue-500/20" : "hover:bg-white/5 border border-transparent"}`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${group.active ? "bg-gradient-to-br from-blue-500 to-cyan-400" : "bg-white/10"}`}>{group.avatar}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">{group.pinned && <Pin size={12} className="text-blue-400" />}<span className="text-sm font-medium truncate">{group.name}</span></div>
                <span className="text-xs text-slate-400">{group.members}人</span>
              </div>
              {group.unread > 0 && <span className="w-5 h-5 rounded-full bg-red-500 text-[10px] font-bold flex items-center justify-center">{group.unread}</span>}
            </div>
          ))}
        </div>
        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gradient-to-r from-blue-600/10 to-purple-600/10 border border-blue-500/10">
            <Bot size={16} /><div className="flex-1"><div className="text-xs font-medium">AI 监听中</div><div className="text-[10px] text-slate-400">实时扫描规则消息</div></div><span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
          </div>
        </div>
      </div>

      {/* Right - Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="h-14 border-b border-white/5 bg-[#0d1321]/80 backdrop-blur-xl flex items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-sm">💼</div>
            <div><h2 className="text-sm font-semibold">支付业务部项目群</h2><div className="flex items-center gap-2 text-xs text-slate-400"><Users size={12} /> 28人 · <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block"></span> 12人在线</div></div>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs text-blue-400"><Shield size={14} /> AI RulePay 守护中</div>
        </div>

        {/* Chat + AI Panel */}
        <div className="flex-1 flex overflow-hidden">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map(msg => <MessageBubble key={msg.id} message={msg} />)}
            {aiState !== "idle" && (
              <div className="flex justify-center my-4">
                <div className={`inline-flex items-center gap-3 px-5 py-2.5 rounded-full border backdrop-blur-sm animate-fade-in ${aiState === "complete" ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" : "bg-blue-500/10 border-blue-500/30 text-blue-400"}`}>
                  {aiState === "complete" ? <Check size={14} /> : <span className="w-3 h-3 rounded-full border-2 border-blue-400 border-t-transparent animate-spin"></span>}
                  <span className="text-xs font-medium">
                    {aiState === "detecting" && "🤖 AI RulePay 检测到规则消息..."}
                    {aiState === "analyzing" && `🔍 正在解析规则结构... ${Math.round(aiProgress)}%`}
                    {aiState === "complete" && "✅ 规则识别完成，已生成 Rule Card"}
                  </span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* AI Panel */}
          <div className="w-80 border-l border-white/5 bg-[#0d1321]/50 flex flex-col overflow-y-auto">
            <div className="p-4 border-b border-white/5">
              <div className="flex items-center gap-2"><div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center"><Bot size={14} /></div><div><h3 className="text-sm font-semibold">AI 规则识别</h3><p className="text-[10px] text-slate-400">实时分析群消息中的规则</p></div></div>
            </div>
            <div className="flex-1 p-4 space-y-4">
              {aiState === "idle" && <div className="flex flex-col items-center justify-center h-full text-center opacity-50"><Bot size={32} className="mb-3" /><p className="text-sm text-slate-400">等待识别规则消息...</p></div>}
              {aiState === "detecting" && <div className="space-y-3 animate-fade-in"><div className="flex items-center gap-2 text-blue-400 text-sm"><span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>检测到疑似规则消息...</div><div className="p-3 rounded-xl bg-blue-500/5 border border-blue-500/20"><p className="text-xs text-slate-300 italic">&ldquo;{aiDetectedRule.sourceMessage}&rdquo;</p></div></div>}
              {(aiState === "analyzing" || aiState === "complete") && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-center gap-2 text-sm">{aiState === "complete" ? <><Check size={14} className="text-emerald-400" /><span className="text-emerald-400">规则识别完成</span></> : <><span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span><span className="text-amber-400">正在解析...</span></>}</div>
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10"><p className="text-[10px] text-slate-400 mb-1">原始消息</p><p className="text-xs text-slate-300">&ldquo;{aiDetectedRule.sourceMessage}&rdquo;</p></div>
                  {showRuleCard && <RuleCard rule={aiDetectedRule} />}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Input */}
        <div className="border-t border-white/5 bg-[#0d1321]/80 p-4">
          <div className="flex items-center gap-3">
            <input type="text" placeholder="输入消息...（Demo模式）" className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm placeholder:text-slate-500 focus:outline-none focus:border-blue-500/50" />
            <button className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/20"><Send size={16} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Sub Components ---
function MessageBubble({ message }: { message: typeof chatMessages[0] }) {
  if (message.type === "system") {
    return <div className="flex justify-center animate-fade-in"><div className="px-4 py-1.5 rounded-full bg-white/5 text-xs text-slate-400">{message.content}</div></div>;
  }
  const isRule = message.isRule;
  return (
    <div className="flex items-start gap-3 animate-fade-in">
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm flex-shrink-0 ${isRule ? "bg-gradient-to-br from-amber-500 to-orange-500" : "bg-white/10"}`}>{message.avatar}</div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-medium">{message.sender}</span>
          {message.role && <span className="px-1.5 py-0.5 rounded text-[10px] bg-white/5 text-slate-400">{message.role}</span>}
          <span className="text-[10px] text-slate-500">{message.time}</span>
        </div>
        <div className={`inline-block max-w-[520px] px-4 py-2.5 rounded-2xl rounded-tl-md text-sm leading-relaxed ${isRule ? "bg-gradient-to-r from-amber-500/10 to-red-500/10 border border-amber-500/30 text-amber-100" : "bg-white/5 border border-white/5 text-slate-200"}`}>
          {message.content}
          {isRule && <div className="flex items-center gap-1.5 mt-2 pt-2 border-t border-amber-500/20"><AlertCircle size={12} /><span className="text-[10px] text-amber-400">AI RulePay 已识别此规则</span></div>}
        </div>
      </div>
    </div>
  );
}

function RuleCard({ rule }: { rule: typeof aiDetectedRule }) {
  return (
    <div className="rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-purple-500/5 overflow-hidden animate-slide-up">
      <div className="px-4 py-3 bg-gradient-to-r from-blue-600/20 to-purple-600/20 border-b border-white/5">
        <div className="flex items-center justify-between"><div className="flex items-center gap-2"><FileText size={14} /><span className="text-sm font-semibold">Rule Card</span></div><span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] text-emerald-400">NEW</span></div>
      </div>
      <div className="p-4 space-y-3">
        <RuleField icon={<FileText size={14} />} label="任务名称" value={rule.taskName} highlight />
        <RuleField icon={<Clock size={14} />} label="截止时间" value={rule.deadline} />
        <RuleField icon={<DollarSign size={14} />} label="处罚金额" value={`¥${rule.penalty}.00`} danger />
        <RuleField icon={<Users size={14} />} label="检查对象" value={rule.targets} />
        <RuleField icon={<Zap size={14} />} label="检查方式" value={rule.checkMethod} />
        <div className="pt-2 border-t border-white/5">
          <div className="flex items-center justify-between text-xs mb-1.5"><span className="text-slate-400">AI 置信度</span><span className="text-emerald-400 font-semibold">{rule.confidence}%</span></div>
          <div className="h-1.5 rounded-full bg-white/5 overflow-hidden"><div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-400" style={{ width: `${rule.confidence}%` }} /></div>
        </div>
      </div>
      <div className="px-4 py-3 border-t border-white/5 flex items-center gap-2">
        <button className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 text-xs font-medium shadow-lg shadow-blue-500/20"><Check size={12} /> 确认生效</button>
        <button className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-300">查看详情 <ArrowRight size={12} /></button>
      </div>
    </div>
  );
}

function RuleField({ icon, label, value, highlight, danger }: { icon: React.ReactNode; label: string; value: string; highlight?: boolean; danger?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 flex-shrink-0">{icon}</div>
      <div className="flex-1 min-w-0"><div className="text-[10px] text-slate-500">{label}</div><div className={`text-sm font-medium ${danger ? "text-red-400" : highlight ? "text-blue-300" : "text-slate-200"}`}>{value}</div></div>
    </div>
  );
}
