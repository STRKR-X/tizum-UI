import { Link } from 'react-router-dom'
import { Brand } from '../components/Brand'
import { Button } from '@/components/ui/button'
import { useAct } from '../components/interactive'

export default function LoginPage() {
  const act = useAct()
  return (
    <>
      <div className="flex min-h-[900px] flex-wrap bg-white">
        <section className="flex flex-[1_1_480px] flex-col gap-10 bg-primary px-14 py-12 text-white">
          <Brand tone="light" height={30} />
          <div className="mt-auto flex flex-col gap-4">
            <h1 className="max-w-[460px] text-[40px] leading-[1.15] font-bold tracking-[-0.01em]">
              Korxonangiz bir ekranda
            </h1>
            <span className="max-w-[460px] text-[18px] leading-[1.5] opacity-85">
              Buyurtma, tsex, yetkazish, kassa va mijozlar: hammasi bitta tizimda.
            </span>
          </div>
          <div className="mb-auto flex flex-col gap-5">
            <div className="flex items-start gap-3.5">
              <span className="flex h-8 w-8 flex-none items-center justify-center rounded-[10px] bg-[rgba(255,255,255,.16)]">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M20 12l-8 8-9-9V3h8z" />
                  <circle cx="7.5" cy="7.5" r="1.5" />
                </svg>
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="text-[16px] font-semibold">Gilam, ximchistka va cleaning</span>
                <span className="text-[15px] opacity-80">Uchala yo'nalish bitta tizimda</span>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <span className="flex h-8 w-8 flex-none items-center justify-center rounded-[10px] bg-[rgba(255,255,255,.16)]">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <rect x="5" y="3" width="14" height="18" rx="2" />
                  <path d="M9 8h6M9 12h6M9 16h4" />
                </svg>
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="text-[16px] font-semibold">Buyurtmadan topshirishgacha</span>
                <span className="text-[15px] opacity-80">Har bir bosqich, QR va rasm bilan</span>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <span className="flex h-8 w-8 flex-none items-center justify-center rounded-[10px] bg-[rgba(255,255,255,.16)]">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <rect x="3" y="6" width="18" height="13" rx="2" />
                  <path d="M3 10h18M7 15h3" />
                </svg>
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="text-[16px] font-semibold">Kassa va mijoz qarzi</span>
                <span className="text-[15px] opacity-80">Naqd, karta va qarz bir joyda</span>
              </div>
            </div>
          </div>
          <span className="text-[14px] opacity-70">© 2026 TIZUM</span>
        </section>
        <section className="flex flex-[1_1_480px] items-center justify-center px-6 py-12">
          <div className="flex w-full max-w-[420px] flex-col gap-7">
            <div className="flex flex-col gap-2">
              <h2 className="text-[30px] font-bold">Tizimga kirish</h2>
              <span className="text-[16px] text-muted-foreground">Ma'lumotlaringizni rahbaringiz bergan</span>
            </div>
            <div className="flex flex-col gap-4.5">
              <label className="flex flex-col gap-2">
                <span className="text-[13px] font-medium text-muted-foreground">Telefon raqam</span>
                <span className="flex h-13 items-center gap-2.5 rounded-xl border bg-white px-4 focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50">
                  <span className="text-[16px] text-muted-foreground">+998</span>
                  <input
                    className="min-w-0 flex-1 border-0 bg-transparent text-base outline-none"
                    defaultValue="90 123 45 67"
                  />
                </span>
              </label>
              <label className="flex flex-col gap-2">
                <span className="flex items-center justify-between gap-3">
                  <span className="text-[13px] font-medium text-muted-foreground">Parol</span>
                  <a className="text-[14px]" href="#" onClick={act('Parolni unutdingizmi?')}>
                    Parolni unutdingizmi?
                  </a>
                </span>
                <span className="flex h-13 items-center gap-2.5 rounded-xl border bg-white px-4 focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50">
                  <input
                    className="min-w-0 flex-1 border-0 bg-transparent text-base outline-none"
                    type="password"
                    defaultValue="12345678"
                  />
                  <span className="text-[14px] text-muted-foreground">Ko'rsatish</span>
                </span>
              </label>
              <label className="flex items-center gap-2.5 text-[15px]">
                <input type="checkbox" className="size-5 shrink-0 accent-primary" defaultChecked />
                Shu kompyuterda eslab qolish
              </label>
            </div>
            <Button asChild size="lg">
              <Link to="/" className="h-13">
                Kirish
              </Link>
            </Button>
            <div className="flex items-start gap-2.5 rounded-[12px] bg-[#F7F8FA] px-4 py-3.5">
              <span className="mt-[1px] text-muted-foreground">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
                </svg>
              </span>
              <span className="text-[14px] leading-[1.5] text-muted-foreground">
                Kirgandan keyin rolingizga qarab sahifa ochiladi: rahbar boshqaruvga, operator buyurtmalarga, menejer
                tsexga.
              </span>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
