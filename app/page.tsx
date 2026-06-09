"use client";

import {
  Archive,
  Bell,
  BookOpen,
  Bot,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileArchive,
  FileSearch,
  Files,
  FolderKanban,
  Globe,
  GraduationCap,
  LayoutDashboard,
  Library,
  MessageSquareText,
  Plus,
  Presentation,
  Search,
  Settings,
  Sparkles,
  Upload,
  Users
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const stats = [
  { label: "Файлов", value: "12 480", note: "+216 сегодня", icon: Files },
  { label: "Объём", value: "184 ГБ", note: "S3-хранилище", icon: Archive },
  { label: "Проиндексировано", value: "91%", note: "Qdrant + pgvector", icon: CheckCircle2 },
  { label: "Активных чатов", value: "38", note: "по документам", icon: MessageSquareText }
];

const recentDocuments = [
  { name: "План методической недели.docx", type: "Word", time: "8 мин назад", status: "готов" },
  { name: "Отчёт по 7Б классу.pdf", type: "PDF", time: "22 мин назад", status: "индексируется" },
  { name: "Презентация родительское собрание.pptx", type: "PPTX", time: "1 час назад", status: "готов" },
  { name: "Архив договоров 2025.zip", type: "ZIP", time: "3 часа назад", status: "OCR" }
];

const recommendations = [
  "Найти все документы по аттестации за 2024-2026 годы",
  "Сделать презентацию по последним отчётам класса",
  "Собрать краткую справку из PDF и Word-файлов",
  "Проверить, какие архивы ещё не распакованы"
];

const sources = [
  "План методической недели.docx, стр. 4",
  "Отчёт по 7Б классу.pdf, стр. 12",
  "Актуальные данные из интернета: обновлено сегодня"
];

const spaces = [
  { name: "Школа №24", members: 18, files: "8 240", icon: GraduationCap },
  { name: "7Б класс", members: 5, files: "1 120", icon: Users },
  { name: "Юридический архив", members: 3, files: "3 110", icon: FolderKanban }
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <aside className="border-b border-border bg-white lg:fixed lg:inset-y-0 lg:left-0 lg:w-72 lg:border-b-0 lg:border-r">
          <div className="flex h-full flex-col px-4 py-4">
            <div className="flex items-center gap-3 px-2 py-2">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <BookOpen className="size-5" />
              </div>
              <div>
                <p className="text-lg font-semibold">АрхивИИ</p>
                <p className="text-xs text-muted-foreground">Ваш второй мозг</p>
              </div>
            </div>

            <nav className="mt-6 grid gap-1">
              {[
                { label: "Дашборд", icon: LayoutDashboard, active: true },
                { label: "Чат с ИИ", icon: Bot },
                { label: "Библиотека", icon: Library },
                { label: "Пространства", icon: FolderKanban },
                { label: "Настройки", icon: Settings }
              ].map((item) => (
                <button
                  className={`flex h-11 items-center gap-3 rounded-md px-3 text-left text-sm font-medium ${
                    item.active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                  key={item.label}
                >
                  <item.icon className="size-4" />
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="mt-6 rounded-lg border bg-accent/45 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Sparkles className="size-4" />
                Быстрый старт
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                Загрузите папку или архив, а ИИ сам распакует, распознает и подготовит поиск.
              </p>
              <Button className="mt-4 w-full" size="sm">
                <Upload />
                Загрузить
              </Button>
            </div>
          </div>
        </aside>

        <section className="flex-1 lg:ml-72">
          <header className="sticky top-0 z-20 border-b border-border bg-background/95 px-4 py-3 backdrop-blur md:px-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-2xl font-semibold md:text-3xl">Дашборд</h1>
                <p className="text-sm text-muted-foreground">
                  Поиск, документы, чаты и задачи обработки в одном месте.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" aria-label="Уведомления">
                  <Bell />
                </Button>
                <Button size="lg">
                  <Upload />
                  Загрузить файлы / архив
                </Button>
              </div>
            </div>
          </header>

          <div className="px-4 py-6 md:px-8">
            <div className="mb-6 flex min-h-14 items-center gap-3 rounded-lg border bg-white px-4 shadow-sm">
              <Search className="size-5 text-muted-foreground" />
              <input
                className="h-12 flex-1 bg-transparent text-base outline-none"
                placeholder="Найти документ, чат, тему или спросить ИИ..."
              />
              <Button variant="secondary" size="sm">
                <Bot />
                Спросить
              </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <Card key={stat.label}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {stat.label}
                    </CardTitle>
                    <stat.icon className="size-4 text-primary" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-semibold">{stat.value}</div>
                    <p className="mt-1 text-xs text-muted-foreground">{stat.note}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-6 grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
              <Card className="shadow-soft">
                <CardHeader>
                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div>
                      <CardTitle>Чат с ИИ</CardTitle>
                      <CardDescription>
                        Ответы по вашим документам с цитатами и интернетом при необходимости.
                      </CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Presentation />
                        Презентация
                      </Button>
                      <Button variant="outline" size="sm">
                        <FileSearch />
                        Найти файлы
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="max-w-[82%] rounded-lg bg-muted p-4 text-sm">
                      Составь краткий отчёт по документам о 7Б классе и добавь свежие требования из интернета.
                    </div>
                    <div className="ml-auto max-w-[92%] rounded-lg border bg-white p-4 text-sm shadow-sm">
                      <div className="mb-2 flex items-center gap-2 font-semibold">
                        <Bot className="size-4 text-primary" />
                        АрхивИИ
                      </div>
                      <p>
                        По вашим документам: основные темы — успеваемость, посещаемость и подготовка к
                        родительскому собранию. По актуальным данным из интернета: рекомендую добавить
                        раздел о цифровой безопасности и обновлённых требованиях к отчётности.
                      </p>
                      <div className="mt-3 rounded-md bg-muted p-3">
                        <p className="font-medium">Источники</p>
                        <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                          {sources.map((source) => (
                            <li className="flex items-center gap-2" key={source}>
                              <ChevronRight className="size-3" />
                              {source}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 rounded-lg border bg-white p-2">
                      <input
                        className="h-11 flex-1 bg-transparent px-3 text-sm outline-none"
                        placeholder="Напишите вопрос по вашим файлам..."
                      />
                      <Button>
                        <Sparkles />
                        Отправить
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Обработка архива</CardTitle>
                    <CardDescription>Большие задачи выполняются через Celery + Redis.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">Архив договоров 2025.zip</span>
                      <span className="text-muted-foreground">68%</span>
                    </div>
                    <Progress value={68} />
                    <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground">
                      <span>Распаковка</span>
                      <span>OCR</span>
                      <span>Embeddings</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Что я могу сделать сегодня?</CardTitle>
                    <CardDescription>Рекомендации на основе ваших файлов и чатов.</CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-2">
                    {recommendations.map((item) => (
                      <button
                        className="flex min-h-11 items-center justify-between rounded-md border bg-white px-3 text-left text-sm hover:bg-muted"
                        key={item}
                      >
                        <span>{item}</span>
                        <ChevronRight className="size-4 text-muted-foreground" />
                      </button>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>

            <Tabs defaultValue="files" className="mt-6">
              <TabsList>
                <TabsTrigger value="files">Библиотека</TabsTrigger>
                <TabsTrigger value="spaces">Пространства</TabsTrigger>
                <TabsTrigger value="history">Недавнее</TabsTrigger>
              </TabsList>

              <TabsContent value="files">
                <Card>
                  <CardHeader>
                    <CardTitle>Файлы и документы</CardTitle>
                    <CardDescription>Поиск, фильтры, превью и статус индексации.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-3">
                      {recentDocuments.map((doc) => (
                        <div
                          className="grid gap-3 rounded-lg border bg-white p-4 md:grid-cols-[1fr_auto_auto_auto] md:items-center"
                          key={doc.name}
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex size-10 items-center justify-center rounded-md bg-muted">
                              {doc.type === "ZIP" ? <FileArchive className="size-5" /> : <Files className="size-5" />}
                            </div>
                            <div>
                              <p className="font-medium">{doc.name}</p>
                              <p className="text-sm text-muted-foreground">{doc.type}</p>
                            </div>
                          </div>
                          <span className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="size-4" />
                            {doc.time}
                          </span>
                          <span className="rounded-md bg-muted px-2 py-1 text-xs font-medium">{doc.status}</span>
                          <Button variant="outline" size="sm">
                            Открыть
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="spaces">
                <div className="grid gap-4 md:grid-cols-3">
                  {spaces.map((space) => (
                    <Card key={space.name}>
                      <CardHeader>
                        <div className="flex size-10 items-center justify-center rounded-md bg-muted">
                          <space.icon className="size-5 text-primary" />
                        </div>
                        <CardTitle>{space.name}</CardTitle>
                        <CardDescription>
                          {space.members} участников · {space.files} файлов
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <Button variant="outline" className="w-full">
                          Открыть пространство
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="history">
                <Card>
                  <CardHeader>
                    <CardTitle>Недавние чаты</CardTitle>
                    <CardDescription>Продолжайте работу с сохранённым контекстом.</CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-3">
                    {[
                      "Отчёт по классу за май",
                      "Поиск договоров с истекающим сроком",
                      "Презентация для педсовета"
                    ].map((chat) => (
                      <button
                        className="flex min-h-12 items-center justify-between rounded-md border bg-white px-4 text-left hover:bg-muted"
                        key={chat}
                      >
                        <span className="flex items-center gap-2 text-sm font-medium">
                          <MessageSquareText className="size-4 text-primary" />
                          {chat}
                        </span>
                        <Globe className="size-4 text-muted-foreground" />
                      </button>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            <div className="mt-6 flex justify-end">
              <Button variant="secondary">
                <Plus />
                Создать новый чат
              </Button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
