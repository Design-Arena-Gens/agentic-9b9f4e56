"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Layers, Orbit, Play, RefreshCcw, Target } from "lucide-react";

type Step = {
  iteration: number;
  total: number;
  conditionMet: boolean;
  narrative: string;
};

const targetMarks = [
  { value: 6, label: "6" },
  { value: 10, label: "10" },
  { value: 15, label: "15" },
  { value: 21, label: "21" },
  { value: 28, label: "28" },
];

const checklist = [
  "تنفَّذ التعليمات داخل الحلقة مرة واحدة على الأقل حتى لو كان الشرط محققًا منذ البداية.",
  "يتم التحقق من الشرط في نهاية كل دورة، فإذا تحقّق نتوقف فورًا.",
  "تستخدم عندما نضمن وجود عمل أولي يجب تنفيذه قبل تقييم الشرط.",
];

const comparisons = [
  {
    title: "Do...Until",
    points: [
      "الشرط يُفحص بعد التنفيذ.",
      "الضمان: تنفيذ واحد على الأقل.",
      "يُفضَّل مع البيانات التي تحتاج معالجة أولية.",
    ],
  },
  {
    title: "While",
    points: [
      "الشرط يُفحص قبل التنفيذ.",
      "قد لا تُنفَّذ الحلقة إطلاقًا.",
      "يُفضَّل عند وجود شرط جاهز منذ البداية.",
    ],
  },
];

const scenarios = [
  {
    icon: <Target className="h-6 w-6 text-sky-300" aria-hidden="true" />,
    title: "جمع النقاط",
    body: "تابع جمع النقاط حتى تصل إلى الهدف المطلوب؛ حتى إن كان الهدف محققًا بعد أول جمع، ستضمن الحلقة معالجة البداية.",
  },
  {
    icon: <Layers className="h-6 w-6 text-cyan-400" aria-hidden="true" />,
    title: "قراءة المدخلات",
    body: "اقرأ أول مدخل من المستخدم ثم استمر في طلب المزيد إلى أن يصل المستخدم إلى كلمة الإنهاء.",
  },
  {
    icon: <Orbit className="h-6 w-6 text-indigo-300" aria-hidden="true" />,
    title: "محاكاة العمليات",
    body: "جرِّب خطوة من خوارزمية الحساب الزراعي ثم استمر في المحاكاة حتى ينضبط الإنتاج ضمن الحدود.",
  },
];

function buildSteps(target: number): Step[] {
  const steps: Step[] = [];
  let total = 0;
  let iteration = 0;

  do {
    iteration += 1;
    total += iteration;
    const conditionMet = total >= target;
    const difference = target - total;

    steps.push({
      iteration,
      total,
      conditionMet,
      narrative: conditionMet
        ? `اكتملت الدورة ${iteration} ولأن ${total} ≥ ${target} انتهت الحلقة.`
        : `بعد الدورة ${iteration} أصبح المجموع ${total} ويتبقى ${Math.max(
            0,
            difference,
          )} للوصول إلى ${target}.`,
    });
  } while (total < target);

  return steps;
}

export default function Home() {
  const [target, setTarget] = useState(15);
  const steps = useMemo(() => buildSteps(target), [target]);
  const [cursor, setCursor] = useState(0);

  const currentStep = steps[cursor];
  const isFinished = cursor === steps.length - 1;

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-16 px-6 pb-24 pt-16 sm:px-10 lg:px-14">
      <header className="relative overflow-hidden rounded-3xl bg-white/10 px-7 py-12 shadow-2xl shadow-sky-900/20 backdrop-blur-sm sm:px-12 lg:px-16">
        <div className="absolute right-16 top-12 hidden h-48 w-48 rounded-full bg-sky-500/20 blur-3xl sm:block" />
        <div className="relative flex flex-col gap-6 text-slate-100">
          <span className="inline-flex w-fit items-center justify-center rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm font-semibold tracking-widest text-sky-100">
            DO...UNTIL LOOP
          </span>
          <h1 className="text-3xl font-bold leading-snug sm:text-4xl lg:text-5xl">
            الحلقة التكرارية <span className="text-sky-300">Do...Until</span>
          </h1>
          <p className="max-w-3xl text-lg text-slate-200/90 sm:text-xl">
            نموذج حلقة يضمن تنفيذ الكود مرة واحدة على الأقل قبل فحص الشرط. استخدم هذا الدليل
            التفاعلي لتفهم الفكرة، تشاهد مقارنة مع الحلقات الأخرى، وتجرّب محاكاة خطوة بخطوة.
          </p>
        </div>
      </header>

      <main className="flex flex-col gap-14 text-slate-100">
        <section className="grid gap-8 rounded-3xl bg-white/5 p-8 shadow-xl shadow-sky-900/20 backdrop-blur">
          <h2 className="text-2xl font-semibold text-sky-200">كيف تعمل الحلقة؟</h2>
          <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
            <div className="space-y-5 text-lg leading-8 text-slate-100/90">
              <p>
                تبدأ الحلقة بالأمر <span className="text-sky-200">Do</span> حيث تُنفَّذ الكتلة
                البرمجية مباشرة، ثم يُفحص الشرط بعد التنفيذ بواسطة{" "}
                <span className="text-sky-200">Until</span>. إذا أصبح الشرط صحيحًا تتوقف الحلقة،
                وإلا تُعاد الدورة التالية.
              </p>
              <ul className="grid gap-3 text-base lg:text-lg">
                {checklist.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-50/90"
                  >
                    <span className="mt-1 inline-flex h-2.5 w-2.5 flex-shrink-0 rounded-full bg-sky-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-100">بنية الحلقة القياسية</h3>
              <pre className="rounded-2xl border border-white/10 bg-slate-900/80 p-5 text-left text-sm leading-7 text-sky-100">
{`Do
    ' الكتلة البرمجية التي تريد تكرارها
    معالجة_أولية()
    تحديث_القيم()
Loop Until الشرط_المطلوب`}
              </pre>
              <p className="text-sm text-slate-300/80">
                لاحظ أنَّ تنفيذ الكتلة داخِل الحلقة يحدث قبل تقييم الشرط؛ لذا يجب أن تُحدّث القيم
                بحيث يصبح الشرط قابلًا للتحقق وإلا قد ندخل في حلقة لانهائية.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-8 rounded-3xl border border-white/10 bg-gradient-to-bl from-slate-900/70 via-slate-950 to-slate-950 p-8 shadow-2xl shadow-sky-900/20">
          <h2 className="text-2xl font-semibold text-sky-200">محاكاة تفاعلية</h2>
          <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:gap-10">
            <div className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-200/90">عيّن الهدف العددي</p>
                <input
                  type="range"
                  min={5}
                  max={28}
                  step={1}
                  value={target}
                  onChange={(event) => {
                    setTarget(Number(event.target.value));
                    setCursor(0);
                  }}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-700 accent-sky-400"
                  aria-label="الهدف العددي للحلقة"
                />
                <div className="flex justify-between text-xs text-slate-400">
                  {targetMarks.map((mark) => (
                    <span key={mark.value}>{mark.label}</span>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl bg-slate-950/70 px-5 py-4 text-sm text-slate-200">
                <p>
                  سنجمع الأعداد الطبيعية (1، 2، 3، …) حتى يصبح المجموع أكبر أو يساوي{" "}
                  <span className="font-semibold text-sky-300">{target}</span>.
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setCursor((index) => Math.min(index + 1, steps.length - 1))}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-sky-500/90 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-300/90 disabled:cursor-not-allowed disabled:bg-slate-600/50 disabled:text-slate-200/50"
                  disabled={isFinished}
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  تنفيذ دورة
                </button>
                <button
                  type="button"
                  onClick={() => setCursor(0)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-500/40 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-slate-300/60 hover:text-slate-50"
                >
                  <RefreshCcw className="h-4 w-4" aria-hidden="true" />
                  إعادة
                </button>
              </div>
              <div className="space-y-3 rounded-2xl border border-white/10 bg-slate-900/80 p-5 text-sm leading-7 text-slate-100/90">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                  الحالة الحالية
                </p>
                <p>
                  الدورة رقم{" "}
                  <span className="font-semibold text-sky-300">{currentStep.iteration}</span>، المجموع
                  =
                  <span className="font-semibold text-sky-300"> {currentStep.total}</span>.
                </p>
                <div
                  className={`rounded-xl px-4 py-2 text-sm font-semibold ${
                    currentStep.conditionMet
                      ? "bg-emerald-500/15 text-emerald-200"
                      : "bg-sky-500/10 text-sky-200"
                  }`}
                >
                  {currentStep.conditionMet ? "الشرط تحقق، سنخرج من الحلقة." : "الشرط لم يتحقق بعد."}
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-100">التتبع خطوة بخطوة</h3>
              <ol className="grid gap-4">
                {steps.map((step, index) => {
                  const active = index <= cursor;
                  return (
                    <li
                      key={step.iteration}
                      className={`relative overflow-hidden rounded-2xl border px-5 py-4 ${
                        active
                          ? "border-sky-400/40 bg-slate-900/80"
                          : "border-white/5 bg-slate-900/40 opacity-50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4 text-sm">
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-500/15 text-base font-semibold text-sky-200">
                            {step.iteration}
                          </span>
                          <p className="text-slate-200">{step.narrative}</p>
                        </div>
                        {step.conditionMet && (
                          <ArrowRight className="hidden h-5 w-5 text-emerald-300 sm:block" />
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </section>

        <section className="grid gap-8 rounded-3xl bg-white/5 p-8 shadow-xl shadow-sky-900/20">
          <h2 className="text-2xl font-semibold text-sky-200">متى أختار Do...Until؟</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {scenarios.map((scenario) => (
              <article
                key={scenario.title}
                className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-slate-900/70 p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-slate-800/60">
                    {scenario.icon}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-slate-50">{scenario.title}</h3>
                <p className="text-sm leading-7 text-slate-300/90">{scenario.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-6 rounded-3xl border border-white/10 bg-slate-950/80 p-8 shadow-xl shadow-sky-900/20">
          <h2 className="text-2xl font-semibold text-sky-200">مقارنة سريعة مع الحلقات الأخرى</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {comparisons.map((method) => (
              <div key={method.title} className="flex flex-col gap-4 rounded-3xl bg-white/5 p-6">
                <h3 className="text-lg font-semibold text-slate-100">{method.title}</h3>
                <ul className="space-y-3 text-sm leading-7 text-slate-200/90">
                  {method.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-sky-300" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-gradient-to-r from-sky-500/20 via-transparent to-cyan-500/20 p-8 text-slate-100 shadow-2xl shadow-sky-900/30">
          <h2 className="text-xl font-semibold text-slate-50">نصائح للاستخدام الفعّال</h2>
          <ul className="mt-4 grid gap-3 text-sm leading-7 text-slate-200/90 sm:grid-cols-2">
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-sky-400" />
              حدّد القيم المبدئية بعناية حتى لا يدخل البرنامج في حلقة لا نهائية.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-sky-400" />
              راقب الشرط بعد كل تكرار وتأكد من تعديله داخل الحلقة للوصول إلى حالة الإنهاء.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-sky-400" />
              استخدم عدّاد تكرار إضافيًا عند الحاجة لتتبع عدد الدورات التي تم تنفيذها.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-sky-400" />
              جرّب كتابة مثال مصغر واختبره تفاعليًا قبل دمجه في مشروعك الأساسي.
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
