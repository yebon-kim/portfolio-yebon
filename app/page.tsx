"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Linkedin, Github, Phone, Calendar, MapPin, FileText } from "lucide-react";
import { motion } from "framer-motion";

/* ---------------------- 공통 컴포넌트 ---------------------- */

const Tag = ({ type, children }: { type?: "bold" | "regular"; children: React.ReactNode }) => (
  <Badge
    variant="soft"
    size="xs"
    radius="full"
    className={`mr-1 mb-1 ${type === "bold" ? "font-semibold" : "font-normal"}`}
  >
    {children}
  </Badge>
);

const Section = ({
  id,
  title,
  subtitle,
  children,
}: {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) => (
  <section id={id} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
    <div className="mb-8">
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{title}</h2>
      {subtitle && <p className="text-sm text-muted-foreground mt-2">{subtitle}</p>}
    </div>
    {children}
  </section>
);

/* 리스트 아이템들 */
const EducationItem = ({
  period,
  school,
  major,
  note,
}: {
  period: string;
  school: string;
  major?: string;
  note?: string;
}) => (
  <div className="mb-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
    <div className="flex flex-col">
      <span className="text-sm">{school} {major}</span>
      {note && <span className="text-sm text-muted-foreground">{note}</span>}
    </div>
    <span className="text-xs text-muted-foreground">{period}</span>
  </div>
);

const LanguageItem = ({
  period, exam, score,
}: {
  period: string;
  exam: string;
  score?: string;
}) => (
  <div className="mb-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
    <div className="flex flex-col">
      <span className="text-sm">{exam}</span>
      {score && <span className="text-sm text-muted-foreground">{score}</span>}
    </div>
    <span className="text-xs text-muted-foreground">{period}</span>
  </div>
);

const CertificateItem = ({ period, name }: { period: string; name: string }) => (
  <div className="mb-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
    <span className="text-sm">{name}</span>
    <span className="text-xs text-muted-foreground">{period}</span>
  </div>
);

/* 스킬 표시 */
function LevelDots({ total = 5, filled = 4 }: { total?: number; filled?: number }) {
  return (
    <div className="flex items-center gap-2.5">
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={
            "inline-block w-2.5 h-2.5 rounded-full " +
            (i < filled ? "bg-foreground" : "bg-transparent ring-1 ring-border")
          }
        />
      ))}
    </div>
  );
}

function SkillRow({
  label,
  levelLabel = "상",
  filled = 4,
}: {
  label: string;
  levelLabel?: string;
  filled?: number;
}) {
  return (
    <div className="flex items-center justify-between gap-6">
      <div className="flex items-center gap-3 min-w-[120px]">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-xs text-muted-foreground">{levelLabel}</span>
      </div>
      <LevelDots filled={filled} />
    </div>
  );
}

/* ============================ 메인 ============================ */

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button onClick={() => scrollTo("home")} className="font-semibold tracking-tight">
            Yebon Portfolio
          </button>

          {/* About만 남김 */}
          <div className="hidden md:flex items-center gap-6 text-sm">
            <button onClick={() => scrollTo("about")} className="hover:underline underline-offset-4">
              About
            </button>
            <a href="#" className="inline-flex items-center gap-2">
              <FileText className="w-3.5 h-3.5" />
              Resume
            </a>
          </div>

          <Button variant="outline" size="sm" className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            Menu
          </Button>
        </nav>

        {menuOpen && (
          <div className="md:hidden border-t">
            <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-2 text-sm">
              <button
                onClick={() => {
                  scrollTo("about");
                  setMenuOpen(false);
                }}
                className="text-left py-2"
              >
                About
              </button>
              <a href="#" className="inline-flex items-center gap-2 py-2">
                <FileText className="w-3.5 h-3.5" />
                Resume
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO (상단 소개만 유지) */}
      <section id="home" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-snug"
            >
              더 나은 조직을 만들어갈
              <br />
              김예본입니다
            </motion.h1>

            <div className="mt-5 flex flex-wrap gap-1">
              <Tag type="bold">교육</Tag>
              <Tag type="bold">조직문화</Tag>
              <Tag type="regular">채용</Tag>
              <Tag type="regular">온보딩</Tag>
              <Tag type="regular">HR 데이터</Tag>
              <Tag type="regular">채용 브랜딩</Tag>
            </div>

            <p className="text-sm mt-4 leading-relaxed">
              인재 발굴과 성장을 돕는 데 열정을 가진 예비 HR 전문가입니다.
              <br />
              다양한 구성원의 의견을 조율하는 소통 능력을 바탕으로
              <br />
              직원과 회사의 든든한 연결고리가 되어 함께 성장하는 건강한 조직 문화를 만들고자 합니다.
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-6">
              <Button
                variant="outlinePrimary"
                onClick={() => scrollTo("about")}
                className="text-sm rounded-sm"
              >
                About
              </Button>

              <div className="flex items-center gap-2 ml-1">
                <a aria-label="email" href="mailto:berry8701@naver.com" className="p-2 rounded-sm border hover:bg-accent">
                  <Mail className="w-3.5 h-3.5" />
                </a>
                <a
                  aria-label="linkedin"
                  href="https://www.linkedin.com/in/your-id"
                  target="_blank"
                  className="p-2 rounded-sm border hover:bg-accent"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                </a>
                <a
                  aria-label="github"
                  href="https://github.com/your-id"
                  target="_blank"
                  className="p-2 rounded-sm border hover:bg-accent"
                >
                  <Github className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* 오른쪽 칼럼 비움 (하이라이트 카드 제거) */}
          <div className="hidden md:block" />
        </div>
      </section>

      {/* ABOUT ME + Education + Qualifications + Skills */}
      <Section id="about" title="About ME" subtitle="배움과 성장을 이어가는 길">
        <div className="flex items-center gap-8 p-6">
          <div className="space-y-3 text-sm mr-10">
            <p className="flex items-center gap-4">
              <Mail className="w-3.5 h-3.5 text-gray-600" />
              <a className="hover:underline" href="mailto:berry8701@naver.com">
                berry8701@naver.com
              </a>
            </p>
            <p className="flex items-center gap-4">
              <Phone className="w-3.5 h-3.5 text-gray-600" />
              <span>010-7462-4762</span>
            </p>
            <p className="flex items-center gap-4">
              <Calendar className="w-3.5 h-3.5 text-gray-600" />
              <span>2001-12-12</span>
            </p>
            <p className="flex items-center gap-4">
              <MapPin className="w-3.5 h-3.5 text-gray-600" />
              <span>경기, 대한민국</span>
            </p>
          </div>

          <Card className="rounded-sm">
            <CardContent className="text-xs leading-relaxed">
              학습과 성장을 지원하는 HRD 전문가를 지향합니다.
              <br />
              <br />
              사회교육 전공을 통해 학습자 이해와 교육 과정 설계 역량을 쌓았고,
              융합콘텐츠 복수전공으로 디지털 학습 플랫폼 기획·구현 경험을 확보했습니다.
              <br />
              교생실습과 현장 경험을 통해 새로운 환경 적응을 돕는 방법을 익혔습니다.
              <br />
              <br />
              저의 강점들이 HR 부서에서 시너지를 낼 수 있기를 바랍니다.
            </CardContent>
          </Card>
        </div>

        {/* Education */}
        <div className="mb-8 mt-8">
          <h3 className="text-xl font-semibold mb-3">Education</h3>
          <EducationItem
            period="2020.03 - 2025.02"
            school="이화여자대학교"
            major="사회과교육과 사회교육전공"
            note="3.81 / 4.3"
          />
          <EducationItem period="2017.03 - 2020.01" school="군포중앙고등학교" />
        </div>

        {/* Qualifications */}
        <div className="mt-8 mb-8">
          <h3 className="text-xl font-semibold mb-3">Qualifications</h3>
          <LanguageItem period="2025.03" exam="TOEIC Speaking" score="IH" />
          <CertificateItem period="2025.09" name="SQLD" />
        </div>

        {/* Skills */}
        <div className="h-px bg-border mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <h3 className="text-xl font-semibold mb-3">Hard Skills</h3>
            <div className="space-y-2">
              <SkillRow label="MS Office" levelLabel="최상" filled={5} />
              <SkillRow label="Notion" levelLabel="상" filled={4} />
              <SkillRow label="Figma" filled={4} />
              <SkillRow label="Flutter" levelLabel="중" filled={3} />
              <SkillRow label="Tableau" levelLabel="중하" filled={2} />
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">Soft Skills</h3>
            <div className="flex flex-wrap gap-3 text-xs">
              {["커뮤니케이션 역량", "문제 해결 역량", "협업 역량", "적응력", "창의성", "정리/문서화", "공감"].map((s) => (
                <Badge key={s} variant="outline" className="rounded-full px-2.5 py-1">
                  {s}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
