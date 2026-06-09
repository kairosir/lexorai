"use client";

import { useMemo, useState } from "react";
import {
  Archive,
  ArrowRight,
  Bell,
  BookOpen,
  Bot,
  CheckCircle2,
  ChevronRight,
  Cloud,
  Command,
  Database,
  FileArchive,
  FileSearch,
  Files,
  FolderKanban,
  Globe2,
  Grid2X2,
  HardDrive,
  History,
  Home,
  Inbox,
  Library,
  Link2,
  ListFilter,
  LogOut,
  Menu,
  MessageSquareText,
  Mic,
  Moon,
  MoreHorizontal,
  Paperclip,
  Plus,
  Presentation,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Upload,
  UserRound,
  Users,
  X
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

type AppView =
  | "dashboard"
  | "chat"
  | "library"
  | "spaces"
  | "integrations"
  | "settings";

const navItems = [
  { id: "dashboard", label: "Дашборд", icon: Home },
  { id: "chat", label: "Чат с ИИ", icon: MessageSquareText, featured: true },
  { id: "library", label: "Библиотека", icon: Library },
  { id: "spaces", label: "Пространства", icon: Globe2 },
  { id: "integrations", label: "Интеграции", icon: Link2 },
  { id: "settings", label: "Настройки", icon: Settings }
] satisfies Array<{
  id: AppView;
  label: string;
  icon: typeof Home;
  featured?: boolean;
}>;

const stats = [
  { label: "Файлов", value: "12 480", hint: "+216 сегодня", icon: Files },
  { label: "Объём", value: "184 ГБ", hint: "из 500 ГБ", icon: HardDrive },
  { label: "Индекс", value: "91%", hint: "готово к поиску", icon: CheckCircle2 },
  { label: "Чаты", value: "38", hint: "активных тем", icon: MessageSquareText }
];

const suggestions = [
  "Найди все документы по аттестации за 2024-2026 годы",
  "Сделай презентацию для родительского собрания",
  "Собери краткую справку из PDF и Word-файлов",
  "Проверь, какие архивы ещё не распакованы",
  "Сравни отчёты и покажи расхождения"
];

const recentFiles = [
  { name: "План методической недели.docx", type: "Word", size: "1.8 МБ", status: "Готов", time: "8 мин назад" },
  { name: "Отчёт по 7Б классу.pdf", type: "PDF", size: "12.4 МБ", status: "Индексируется", time: "22 мин назад" },
  { name: "Родительское собрание.pptx", type: "PPTX", size: "28 МБ", status: "Готов", time: "1 час назад" },
  { name: "Архив договоров 2025.zip", type: "ZIP", size: "4.2 ГБ", status: "OCR", time: "3 часа назад" }
];

const chatHistory = [
  "Отчёт по классу за май",
  "Договоры с истекающим сроком",
  "Презентация для педсовета",
  "Справка по аттестации",
  "Поиск приказов за 2025"
];

const spaces = [
  { name: "Школа №24", members: 18, files: "8 240", accent: "from-cyan-400 to-indigo-500" },
  { name: "7Б класс", members: 5, files: "1 120", accent: "from-emerald-400 to-cyan-500" },
  { name: "Юридический архив", members: 3, files: "3 110", accent: "from-indigo-400 to-fuchsia-500" },
  { name: "Личные документы", members: 1, files: "940", accent: "from-sky-400 to-violet-500" }
];

const integrations = [
  { name: "Google Drive", description: "Импорт папок и синхронизация документов", status: "Подключить", icon: Cloud },
  { name: "Yandex Disk", description: "Облачные архивы и школьные материалы", status: "Подключить", icon: Database },
  { name: "S3 Storage", description: "Yandex Object Storage для больших файлов", status: "Настроено", icon: Archive }
];

export default function Home() {
  const [activeView, setActiveView] = useState<AppView>("dashboard");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isOnboarding, setIsOnboarding] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const title = useMemo(
    () => navItems.find((item) => item.id === activeView)?.label ?? "АрхивИИ",
    [activeView]
  );

  if (!isAuthenticated) {
    return (
      <AuthLanding
        onLogin={() => {
          setIsAuthenticated(true);
          setIsOnboarding(true);
        }}
      />
    );
  }

  if (isOnboarding) {
    return <Onboarding onFinish={() => setIsOnboarding(false)} />;
  }

  return (
    <main className="min-h-screen bg-[#0f0f12] text-slate-100">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.16),transparent_32%),radial-gradient(circle_at_top_right,rgba(99,102,241,0.14),transparent_30%)]" />

      <button
        className="fixed left-4 top-4 z-50 flex size-11 items-center justify-center rounded-xl border border-white/10 bg-[#1a1a21]/90 text-slate-100 shadow-sm backdrop-blur lg:hidden"
        onClick={() => setIsMobileOpen(true)}
        aria-label="Открыть меню"
      >
        <Menu className="size-5" />
      </button>

      <Sidebar
        activeView={activeView}
        isCollapsed={isCollapsed}
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
        onCollapse={() => setIsCollapsed((value) => !value)}
        onNavigate={(view) => {
          setActiveView(view);
          setIsMobileOpen(false);
        }}
      />

      <section
        className={`min-h-screen transition-[padding] duration-300 ${
          isCollapsed ? "lg:pl-[92px]" : "lg:pl-[280px]"
        }`}
      >
        <Header title={title} />
        <div className="mx-auto w-full max-w-[1500px] px-4 py-5 sm:px-6 lg:px-8">
          {activeView === "dashboard" && <Dashboard onOpenChat={() => setActiveView("chat")} />}
          {activeView === "chat" && <ChatView />}
          {activeView === "library" && <LibraryView />}
          {activeView === "spaces" && <SpacesView />}
          {activeView === "integrations" && <IntegrationsView />}
          {activeView === "settings" && <SettingsView />}
        </div>
      </section>
    </main>
  );
}

function AuthLanding({ onLogin }: { onLogin: () => void }) {
  return (
    <main className="min-h-screen bg-[#0f0f12] text-slate-100">
      <div className="mx-auto grid min-h-screen max-w-7xl gap-10 px-5 py-6 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:px-8">
        <section className="flex min-h-[620px] flex-col justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-cyan-400 text-slate-950">
              <BookOpen className="size-5" />
            </div>
            <div>
              <p className="text-lg font-semibold">АрхивИИ</p>
              <p className="text-xs text-slate-400">Ваш второй мозг</p>
            </div>
          </div>

          <div className="max-w-3xl py-16">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm text-cyan-200">
              <Sparkles className="size-4" />
              AI-помощник для больших архивов документов
            </div>
            <h1 className="text-5xl font-semibold leading-tight tracking-tight text-white md:text-7xl">
              Все ваши файлы становятся понятным разговором.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Загружайте папки, архивы, PDF, Word, Excel и презентации. АрхивИИ распознаёт,
              индексирует, цитирует источники и помогает создавать новые документы.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button className="h-12 rounded-xl bg-cyan-400 px-6 text-slate-950 hover:bg-cyan-300" onClick={onLogin}>
                Начать работу
                <ArrowRight className="size-4" />
              </Button>
              <Button variant="outline" className="h-12 rounded-xl border-white/10 bg-white/[0.03] px-6 text-slate-100 hover:bg-white/[0.08]">
                Посмотреть демо
              </Button>
            </div>
          </div>

          <div className="grid gap-3 text-sm text-slate-300 sm:grid-cols-3">
            {["RAG по вашим данным", "Интернет при необходимости", "DOCX, PDF, PPTX, Excel"].map((item) => (
              <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4" key={item}>
                <ShieldCheck className="mb-3 size-5 text-cyan-300" />
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[28px] border border-white/10 bg-[#1a1a21]/80 p-4 shadow-2xl shadow-black/30 backdrop-blur">
          <div className="rounded-3xl border border-white/10 bg-[#111116] p-6">
            <div className="mb-8">
              <h2 className="text-2xl font-semibold">Войти в АрхивИИ</h2>
              <p className="mt-2 text-sm text-slate-400">Единый кабинет для документов, чатов и рабочих пространств.</p>
            </div>
            <div className="grid gap-3">
              <button className="flex h-12 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] text-sm font-medium hover:bg-white/[0.08]">
                <Globe2 className="size-4 text-cyan-300" />
                Продолжить с Google
              </button>
              <button className="flex h-12 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] text-sm font-medium hover:bg-white/[0.08]">
                <Cloud className="size-4 text-indigo-300" />
                Продолжить с Yandex
              </button>
            </div>
            <div className="my-6 flex items-center gap-3 text-xs text-slate-500">
              <div className="h-px flex-1 bg-white/10" />
              или через email
              <div className="h-px flex-1 bg-white/10" />
            </div>
            <div className="grid gap-4">
              <label className="grid gap-2 text-sm text-slate-300">
                Email
                <input className="h-12 rounded-xl border border-white/10 bg-white/[0.04] px-4 outline-none ring-cyan-400/30 transition focus:ring-4" placeholder="name@school.kz" />
              </label>
              <label className="grid gap-2 text-sm text-slate-300">
                Пароль
                <input className="h-12 rounded-xl border border-white/10 bg-white/[0.04] px-4 outline-none ring-cyan-400/30 transition focus:ring-4" placeholder="••••••••" type="password" />
              </label>
              <Button className="h-12 rounded-xl bg-cyan-400 text-slate-950 hover:bg-cyan-300" onClick={onLogin}>
                Войти
              </Button>
            </div>
            <p className="mt-6 text-center text-sm text-slate-500">
              Новым пользователям откроется короткий onboarding.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

function Onboarding({ onFinish }: { onFinish: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0f0f12] px-5 text-slate-100">
      <section className="w-full max-w-4xl rounded-[28px] border border-white/10 bg-[#1a1a21] p-6 shadow-2xl shadow-black/30 md:p-8">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-cyan-300">Первый запуск</p>
            <h1 className="mt-2 text-3xl font-semibold">Загрузите первые файлы или подключите диск</h1>
          </div>
          <div className="hidden rounded-full border border-white/10 px-3 py-1 text-sm text-slate-400 sm:block">
            2 минуты
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { title: "Загрузить архив", text: "ZIP, RAR, 7z и большие папки", icon: FileArchive },
            { title: "Подключить диск", text: "Google Drive или Yandex Disk", icon: Cloud },
            { title: "Создать пространство", text: "Школа, класс, команда или личное", icon: Users }
          ].map((item) => (
            <button className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 text-left transition hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-white/[0.06]" key={item.title}>
              <item.icon className="mb-5 size-7 text-cyan-300" />
              <p className="font-semibold">{item.title}</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">{item.text}</p>
            </button>
          ))}
        </div>
        <div className="mt-8 flex flex-col justify-end gap-3 sm:flex-row">
          <Button variant="outline" className="rounded-xl border-white/10 bg-transparent text-slate-100 hover:bg-white/[0.06]" onClick={onFinish}>
            Пропустить
          </Button>
          <Button className="rounded-xl bg-cyan-400 text-slate-950 hover:bg-cyan-300" onClick={onFinish}>
            Открыть дашборд
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </section>
    </main>
  );
}

function Sidebar({
  activeView,
  isCollapsed,
  isMobileOpen,
  onCloseMobile,
  onCollapse,
  onNavigate
}: {
  activeView: AppView;
  isCollapsed: boolean;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  onCollapse: () => void;
  onNavigate: (view: AppView) => void;
}) {
  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden ${
          isMobileOpen ? "block" : "hidden"
        }`}
        onClick={onCloseMobile}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex border-r border-white/10 bg-[#111116]/95 shadow-2xl shadow-black/30 backdrop-blur-xl transition-all duration-300 ${
          isCollapsed ? "w-[92px]" : "w-[280px]"
        } ${isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div className="flex w-full flex-col p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-cyan-400 text-slate-950">
                <BookOpen className="size-5" />
              </div>
              {!isCollapsed && (
                <div className="min-w-0">
                  <p className="truncate text-lg font-semibold">АрхивИИ</p>
                  <p className="truncate text-xs text-slate-500">Ваш второй мозг</p>
                </div>
              )}
            </div>
            <button className="flex size-9 items-center justify-center rounded-xl text-slate-400 hover:bg-white/[0.06] lg:hidden" onClick={onCloseMobile} aria-label="Закрыть меню">
              <X className="size-5" />
            </button>
          </div>

          <nav className="mt-8 grid gap-1.5">
            {navItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  className={`group flex h-12 items-center gap-3 rounded-2xl px-3 text-left text-sm font-medium transition ${
                    isActive
                      ? "bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/15"
                      : item.featured
                        ? "border border-cyan-400/20 bg-cyan-400/10 text-cyan-100 hover:bg-cyan-400/15"
                        : "text-slate-400 hover:bg-white/[0.06] hover:text-slate-100"
                  }`}
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  title={isCollapsed ? item.label : undefined}
                >
                  <item.icon className="size-5 shrink-0" />
                  {!isCollapsed && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </nav>

          <div className="mt-auto grid gap-4">
            <div className={`rounded-2xl border border-white/10 bg-white/[0.035] ${isCollapsed ? "p-2" : "p-4"}`}>
              {!isCollapsed && (
                <>
                  <div className="mb-3 flex items-center justify-between text-sm">
                    <span className="text-slate-400">Хранилище</span>
                    <span className="font-medium">184 / 500 ГБ</span>
                  </div>
                  <Progress value={37} className="bg-white/10" />
                </>
              )}
              {isCollapsed && <HardDrive className="mx-auto size-5 text-cyan-300" />}
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-300 to-indigo-400 text-sm font-bold text-slate-950">
                K
              </div>
              {!isCollapsed && (
                <>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">Kairos</p>
                    <p className="truncate text-xs text-slate-500">admin@archivai.app</p>
                  </div>
                  <LogOut className="size-4 text-slate-500" />
                </>
              )}
            </div>
            <button className="hidden h-10 items-center justify-center rounded-xl border border-white/10 text-slate-400 hover:bg-white/[0.06] lg:flex" onClick={onCollapse}>
              {isCollapsed ? <Menu className="size-4" /> : <X className="size-4" />}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

function Header({ title }: { title: string }) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0f0f12]/72 backdrop-blur-xl">
      <div className="mx-auto flex min-h-16 w-full max-w-[1500px] flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="min-w-[160px] pl-12 lg:pl-0">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Workspace</p>
          <h1 className="text-xl font-semibold">{title}</h1>
        </div>
        <div className="flex min-h-12 flex-1 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.045] px-4 ring-cyan-400/20 transition focus-within:ring-4 lg:max-w-2xl">
          <Search className="size-5 text-slate-500" />
          <input
            className="h-12 flex-1 bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
            placeholder="Найти документ, спросить ИИ или тему..."
          />
          <Command className="hidden size-4 text-slate-600 sm:block" />
        </div>
        <div className="flex items-center gap-2">
          <Button className="h-11 rounded-xl bg-cyan-400 px-4 text-slate-950 hover:bg-cyan-300">
            <Upload className="size-4" />
            <span className="hidden sm:inline">Загрузить файлы / архив</span>
            <span className="sm:hidden">Загрузить</span>
          </Button>
          <button className="flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]" aria-label="Уведомления">
            <Bell className="size-5" />
          </button>
          <div className="flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-cyan-300 to-indigo-400 text-sm font-bold text-slate-950">
            K
          </div>
        </div>
      </div>
    </header>
  );
}

function Dashboard({ onOpenChat }: { onOpenChat: () => void }) {
  return (
    <div className="grid gap-5">
      <section className="rounded-[28px] border border-white/10 bg-[#1a1a21]/82 p-5 shadow-xl shadow-black/20 md:p-7">
        <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
          <div>
            <p className="text-sm font-medium text-cyan-300">Добро пожаловать обратно, Kairos</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-white md:text-5xl">
              Что сегодня ищем в ваших документах?
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4" key={stat.label}>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-sm text-slate-400">{stat.label}</span>
                    <stat.icon className="size-5 text-cyan-300" />
                  </div>
                  <p className="text-2xl font-semibold">{stat.value}</p>
                  <p className="mt-1 text-xs text-slate-500">{stat.hint}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-cyan-400/20 bg-cyan-400/[0.07] p-5">
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="size-5 text-cyan-300" />
              <p className="font-semibold">Что я могу сделать сегодня?</p>
            </div>
            <div className="grid gap-2">
              {suggestions.slice(0, 4).map((item) => (
                <button className="flex min-h-12 items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#111116]/70 px-4 text-left text-sm text-slate-300 transition hover:border-cyan-400/40 hover:text-white" key={item}>
                  <span>{item}</span>
                  <ChevronRight className="size-4 shrink-0 text-slate-500" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <QuickChat onOpenChat={onOpenChat} />
        <ProcessingPanel />
      </section>

      <section className="grid gap-5 xl:grid-cols-2">
        <RecentFiles />
        <RecentChats />
      </section>
    </div>
  );
}

function QuickChat({ onOpenChat }: { onOpenChat: () => void }) {
  return (
    <div className="rounded-[28px] border border-white/10 bg-[#1a1a21]/82 p-5 shadow-xl shadow-black/20">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-lg font-semibold">Быстрый чат</p>
          <p className="text-sm text-slate-500">Спросите по личным документам или попросите актуальные данные из интернета.</p>
        </div>
        <Button variant="outline" className="rounded-xl border-white/10 bg-white/[0.035] text-slate-100 hover:bg-white/[0.08]" onClick={onOpenChat}>
          Открыть чат
        </Button>
      </div>
      <div className="grid min-h-[330px] content-between rounded-3xl border border-white/10 bg-[#111116] p-4">
        <div className="space-y-4">
          <div className="max-w-[86%] rounded-2xl bg-white/[0.06] p-4 text-sm text-slate-300">
            Составь краткий отчёт по 7Б классу и добавь источники.
          </div>
          <div className="ml-auto max-w-[92%] rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.07] p-4 text-sm leading-6 text-slate-200">
            <div className="mb-2 flex items-center gap-2 font-semibold text-white">
              <Bot className="size-4 text-cyan-300" />
              АрхивИИ
            </div>
            По вашим документам: основные темы — успеваемость, посещаемость и подготовка к собранию.
            По актуальным данным из интернета: стоит добавить раздел о цифровой безопасности.
          </div>
        </div>
        <ChatInput compact />
      </div>
    </div>
  );
}

function ProcessingPanel() {
  return (
    <aside className="grid gap-5">
      <div className="rounded-[28px] border border-white/10 bg-[#1a1a21]/82 p-5 shadow-xl shadow-black/20">
        <p className="font-semibold">Обработка архивов</p>
        <p className="mt-1 text-sm text-slate-500">Celery + Redis выполняют тяжёлые задачи.</p>
        <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.035] p-4">
          <div className="mb-3 flex items-center justify-between text-sm">
            <span className="font-medium">Архив договоров 2025.zip</span>
            <span className="text-cyan-300">68%</span>
          </div>
          <Progress value={68} className="bg-white/10" />
          <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-slate-500">
            <span>Распаковка</span>
            <span>OCR</span>
            <span>Embeddings</span>
          </div>
        </div>
      </div>
      <div className="rounded-[28px] border border-white/10 bg-[#1a1a21]/82 p-5">
        <p className="font-semibold">Быстрые действия</p>
        <div className="mt-4 grid gap-2">
          {[
            { label: "Создать презентацию", icon: Presentation },
            { label: "Сделать отчёт", icon: FileSearch },
            { label: "Заполнить шаблон", icon: Inbox }
          ].map((item) => (
            <button className="flex h-12 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] px-4 text-sm text-slate-300 hover:bg-white/[0.07]" key={item.label}>
              <item.icon className="size-4 text-cyan-300" />
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}

function ChatView() {
  return (
    <div className="grid min-h-[calc(100vh-116px)] gap-5 xl:grid-cols-[290px_minmax(0,1fr)]">
      <aside className="rounded-[28px] border border-white/10 bg-[#1a1a21]/82 p-4">
        <Button className="mb-4 h-11 w-full rounded-xl bg-cyan-400 text-slate-950 hover:bg-cyan-300">
          <Plus className="size-4" />
          Новый чат
        </Button>
        <div className="mb-4 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.035] px-3">
          <Search className="size-4 text-slate-500" />
          <input className="h-10 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-600" placeholder="История чатов" />
        </div>
        <div className="grid gap-1.5">
          {chatHistory.map((chat, index) => (
            <button className={`rounded-2xl px-3 py-3 text-left text-sm ${index === 0 ? "bg-white/[0.08] text-white" : "text-slate-400 hover:bg-white/[0.05] hover:text-slate-100"}`} key={chat}>
              <span className="flex items-center gap-2">
                <History className="size-4" />
                {chat}
              </span>
            </button>
          ))}
        </div>
      </aside>

      <section className="flex min-h-[680px] flex-col rounded-[28px] border border-white/10 bg-[#1a1a21]/82 shadow-xl shadow-black/20">
        <div className="flex flex-col gap-3 border-b border-white/10 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-lg font-semibold">Чат с ИИ</p>
            <p className="text-sm text-slate-500">Личные документы в приоритете, интернет — когда данных не хватает.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {["Создать презентацию", "Сохранить в Word", "Найти файлы"].map((item) => (
              <Button variant="outline" className="rounded-xl border-white/10 bg-white/[0.035] text-slate-100 hover:bg-white/[0.08]" size="sm" key={item}>
                {item}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex-1 space-y-5 overflow-hidden p-4 md:p-6">
          <div className="ml-auto max-w-2xl rounded-3xl bg-cyan-400 p-4 text-sm leading-6 text-slate-950">
            Найди документы по аттестации и сделай краткую выжимку с источниками.
          </div>
          <div className="max-w-3xl rounded-3xl border border-white/10 bg-[#111116] p-5 text-sm leading-7 text-slate-200">
            <div className="mb-3 flex items-center gap-2 text-base font-semibold text-white">
              <Bot className="size-5 text-cyan-300" />
              АрхивИИ
            </div>
            <p>
              По вашим документам: найдено 14 файлов по аттестации. Главные темы — график подготовки,
              критерии оценки, список ответственных и итоговые отчёты за 2024-2025 годы.
            </p>
            <p className="mt-3">
              По актуальным данным из интернета: для свежих требований нужно проверить обновления
              нормативных страниц перед финальной версией отчёта.
            </p>
            <div className="mt-4 grid gap-2 rounded-2xl border border-white/10 bg-white/[0.035] p-4">
              <p className="font-medium text-white">Источники</p>
              {["Аттестация педагогов 2025.docx, стр. 3", "График методической недели.pdf, стр. 8", "Интернет: актуальные данные требуют проверки"].map((source) => (
                <button className="flex items-center gap-2 text-left text-xs text-cyan-200 hover:text-cyan-100" key={source}>
                  <ChevronRight className="size-3" />
                  {source}
                </button>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button size="sm" className="rounded-xl bg-cyan-400 text-slate-950 hover:bg-cyan-300">Создать презентацию</Button>
              <Button size="sm" variant="outline" className="rounded-xl border-white/10 bg-white/[0.035] text-slate-100 hover:bg-white/[0.08]">Сохранить в Word</Button>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 p-4">
          <ChatInput />
        </div>
      </section>
    </div>
  );
}

function ChatInput({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`flex items-end gap-2 rounded-3xl border border-white/10 bg-white/[0.045] p-2 ${compact ? "mt-5" : ""}`}>
      <button className="flex size-10 shrink-0 items-center justify-center rounded-2xl text-slate-400 hover:bg-white/[0.07] hover:text-slate-100" aria-label="Прикрепить файл">
        <Paperclip className="size-5" />
      </button>
      <textarea
        className="max-h-32 min-h-10 flex-1 resize-none bg-transparent px-1 py-2 text-sm text-slate-100 outline-none placeholder:text-slate-600"
        placeholder="Спросите по документам, прикрепите файл или попросите создать отчёт..."
        rows={1}
      />
      <button className="hidden size-10 shrink-0 items-center justify-center rounded-2xl text-slate-400 hover:bg-white/[0.07] hover:text-slate-100 sm:flex" aria-label="Голосовой ввод">
        <Mic className="size-5" />
      </button>
      <Button className="h-10 rounded-2xl bg-cyan-400 px-4 text-slate-950 hover:bg-cyan-300">
        <Sparkles className="size-4" />
        Отправить
      </Button>
    </div>
  );
}

function LibraryView() {
  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
      <section className="rounded-[28px] border border-white/10 bg-[#1a1a21]/82 p-5">
        <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xl font-semibold">Библиотека</p>
            <p className="text-sm text-slate-500">Файлы, фильтры, превью и статус индексации.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="rounded-xl border-white/10 bg-white/[0.035] text-slate-100 hover:bg-white/[0.08]">
              <ListFilter className="size-4" />
              Фильтры
            </Button>
            <Button variant="outline" className="rounded-xl border-white/10 bg-white/[0.035] text-slate-100 hover:bg-white/[0.08]">
              <Grid2X2 className="size-4" />
              Grid
            </Button>
          </div>
        </div>
        <div className="grid gap-3">
          {recentFiles.map((file) => (
            <button className="grid gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-left transition hover:border-cyan-400/30 hover:bg-white/[0.06] md:grid-cols-[1fr_auto_auto_auto] md:items-center" key={file.name}>
              <span className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-[#111116]">
                  {file.type === "ZIP" ? <FileArchive className="size-5 text-cyan-300" /> : <Files className="size-5 text-cyan-300" />}
                </span>
                <span>
                  <span className="block font-medium text-white">{file.name}</span>
                  <span className="text-sm text-slate-500">{file.type} · {file.size}</span>
                </span>
              </span>
              <span className="text-sm text-slate-500">{file.time}</span>
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">{file.status}</span>
              <MoreHorizontal className="size-5 text-slate-500" />
            </button>
          ))}
        </div>
      </section>
      <aside className="rounded-[28px] border border-white/10 bg-[#1a1a21]/82 p-5">
        <p className="font-semibold">Предпросмотр</p>
        <div className="mt-5 grid min-h-[440px] place-items-center rounded-3xl border border-white/10 bg-[#111116] p-6 text-center">
          <div>
            <FileSearch className="mx-auto mb-4 size-10 text-cyan-300" />
            <p className="font-medium">Выберите файл</p>
            <p className="mt-2 text-sm leading-6 text-slate-500">Здесь появятся превью, метаданные, найденные сущности и цитаты.</p>
          </div>
        </div>
      </aside>
    </div>
  );
}

function SpacesView() {
  return (
    <section className="grid gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-2xl font-semibold">Пространства</p>
          <p className="text-sm text-slate-500">Школа, класс, команда или личный архив.</p>
        </div>
        <Button className="rounded-xl bg-cyan-400 text-slate-950 hover:bg-cyan-300">
          <Plus className="size-4" />
          Создать пространство
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {spaces.map((space) => (
          <button className="rounded-[28px] border border-white/10 bg-[#1a1a21]/82 p-5 text-left transition hover:-translate-y-0.5 hover:border-cyan-400/30" key={space.name}>
            <div className={`mb-6 h-24 rounded-3xl bg-gradient-to-br ${space.accent}`} />
            <p className="text-lg font-semibold">{space.name}</p>
            <p className="mt-2 text-sm text-slate-500">{space.members} участников · {space.files} файлов</p>
          </button>
        ))}
      </div>
    </section>
  );
}

function IntegrationsView() {
  return (
    <section className="grid gap-4 lg:grid-cols-3">
      {integrations.map((item) => (
        <div className="rounded-[28px] border border-white/10 bg-[#1a1a21]/82 p-5" key={item.name}>
          <item.icon className="mb-6 size-8 text-cyan-300" />
          <p className="text-lg font-semibold">{item.name}</p>
          <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">{item.description}</p>
          <Button className="mt-6 w-full rounded-xl bg-white/[0.06] text-slate-100 hover:bg-white/[0.1]">
            {item.status}
          </Button>
        </div>
      ))}
    </section>
  );
}

function SettingsView() {
  return (
    <section className="grid gap-5 xl:grid-cols-[360px_minmax(0,1fr)]">
      <div className="rounded-[28px] border border-white/10 bg-[#1a1a21]/82 p-5">
        <UserRound className="mb-6 size-8 text-cyan-300" />
        <p className="text-lg font-semibold">Профиль</p>
        <p className="mt-2 text-sm text-slate-500">Kairos · admin@archivai.app</p>
      </div>
      <div className="rounded-[28px] border border-white/10 bg-[#1a1a21]/82 p-5">
        <p className="text-lg font-semibold">Настройки продукта</p>
        <div className="mt-5 grid gap-3">
          {[
            { label: "Тёмный режим по умолчанию", icon: Moon },
            { label: "Всегда показывать источники", icon: ShieldCheck },
            { label: "Разрешить интернет-поиск", icon: Globe2 },
            { label: "Уведомления об обработке архивов", icon: Bell }
          ].map((setting) => (
            <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.035] p-4" key={setting.label}>
              <span className="flex items-center gap-3 text-sm">
                <setting.icon className="size-4 text-cyan-300" />
                {setting.label}
              </span>
              <span className="h-6 w-11 rounded-full bg-cyan-400 p-1">
                <span className="block size-4 translate-x-5 rounded-full bg-slate-950" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RecentFiles() {
  return (
    <div className="rounded-[28px] border border-white/10 bg-[#1a1a21]/82 p-5">
      <p className="mb-4 font-semibold">Недавние файлы</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {recentFiles.slice(0, 4).map((file) => (
          <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4" key={file.name}>
            <Files className="mb-4 size-5 text-cyan-300" />
            <p className="truncate text-sm font-medium">{file.name}</p>
            <p className="mt-1 text-xs text-slate-500">{file.time}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function RecentChats() {
  return (
    <div className="rounded-[28px] border border-white/10 bg-[#1a1a21]/82 p-5">
      <p className="mb-4 font-semibold">Недавние чаты</p>
      <div className="grid gap-2">
        {chatHistory.slice(0, 4).map((chat) => (
          <button className="flex min-h-12 items-center justify-between rounded-2xl border border-white/10 bg-white/[0.035] px-4 text-left text-sm text-slate-300 hover:bg-white/[0.07]" key={chat}>
            <span className="flex items-center gap-2">
              <MessageSquareText className="size-4 text-cyan-300" />
              {chat}
            </span>
            <ChevronRight className="size-4 text-slate-600" />
          </button>
        ))}
      </div>
    </div>
  );
}
