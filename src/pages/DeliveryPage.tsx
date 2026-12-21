import { Button } from '@/components/ui/button'
import { StatusBadge } from '../components/StatusBadge'
import { Chip, ChipGroup, Seg, useAct } from '../components/interactive'

export default function DeliveryPage() {
  const act = useAct()
  return (
    <>
      <main className="flex min-w-0 flex-[999_1_600px] flex-col gap-6 px-10 pt-8 pb-10">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-[34px] font-bold tracking-[-0.01em]">Yetkazish</h1>
            <span className="text-[17px] text-muted-foreground">
              Haydovchilarga biriktirish · kunlik limit har kuni yangilanadi
            </span>
          </div>
          <Seg items={[<>Bugun</>, <>Ertaga</>]} defaultIndex={0} />
        </header>
        <div className="flex flex-wrap items-start gap-5">
          <section className="flex min-w-0 flex-[1_1_520px] flex-col gap-4 rounded-[18px] border bg-white p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[20px] font-semibold">Biriktirilmagan · 5</h2>
              <span className="text-[15px] text-muted-foreground">2 tasi tanlandi</span>
            </div>
            <ChipGroup as="div" defaultOn={['0']} className="flex flex-wrap gap-2.5">
              <Chip value="0">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  aria-hidden="true"
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                Hammasi
              </Chip>
              <Chip value="1">Olib kelish · 3</Chip>
              <Chip value="2">Yetkazish · 2</Chip>
            </ChipGroup>
            <div className="border-t border-t-[#F0F1F3]">
              <div className="grid grid-cols-[28px_minmax(0,1fr)_auto] items-center gap-4 border-b border-b-[#F0F1F3] px-0 py-4">
                <input
                  type="checkbox"
                  className="size-5 h-5.5 w-5.5 shrink-0 accent-primary"
                  defaultChecked
                  aria-label="#1051 tanlash"
                />
                <div className="flex min-w-0 flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-[16px] font-semibold">#1051 · Lola Saidova</span>
                    <StatusBadge tone="b-teal">Olib kelish</StatusBadge>
                  </div>
                  <span className="text-[15px] text-muted-foreground">Mustaqillik ko'chasi, 8-uy, 15-xonadon</span>
                </div>
                <span className="text-[15px]">10:00–12:00</span>
              </div>
              <div className="grid grid-cols-[28px_minmax(0,1fr)_auto] items-center gap-4 border-b border-b-[#F0F1F3] px-0 py-4">
                <input
                  type="checkbox"
                  className="size-5 h-5.5 w-5.5 shrink-0 accent-primary"
                  defaultChecked
                  aria-label="#1052 tanlash"
                />
                <div className="flex min-w-0 flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-[16px] font-semibold">#1052 · Bahodir Xolmatov</span>
                    <StatusBadge tone="b-teal">Olib kelish</StatusBadge>
                  </div>
                  <span className="text-[15px] text-muted-foreground">Yangi Marg'ilon, 3-mavze, 41-uy</span>
                </div>
                <span className="text-[15px]">12:00–14:00</span>
              </div>
              <div className="grid grid-cols-[28px_minmax(0,1fr)_auto] items-center gap-4 border-b border-b-[#F0F1F3] px-0 py-4">
                <input
                  type="checkbox"
                  className="size-5 h-5.5 w-5.5 shrink-0 accent-primary"
                  aria-label="#1053 tanlash"
                />
                <div className="flex min-w-0 flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-[16px] font-semibold">#1053 · Saida Raximova</span>
                    <StatusBadge tone="b-teal">Olib kelish</StatusBadge>
                  </div>
                  <span className="text-[15px] text-muted-foreground">Kirgili, Navbahor ko'chasi, 7-uy</span>
                </div>
                <span className="text-[15px]">14:00–16:00</span>
              </div>
              <div className="grid grid-cols-[28px_minmax(0,1fr)_auto] items-center gap-4 border-b border-b-[#F0F1F3] px-0 py-4">
                <input
                  type="checkbox"
                  className="size-5 h-5.5 w-5.5 shrink-0 accent-primary"
                  aria-label="#1045 tanlash"
                />
                <div className="flex min-w-0 flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-[16px] font-semibold">#1045 · Sardor Aliyev</span>
                    <StatusBadge tone="b-green">Yetkazish</StatusBadge>
                  </div>
                  <span className="text-[15px] text-muted-foreground">
                    Al-Farg'oniy ko'chasi, 24-uy · qoldiq 190 000
                  </span>
                </div>
                <span className="text-[15px]">16:00–18:00</span>
              </div>
              <div className="grid grid-cols-[28px_minmax(0,1fr)_auto] items-center gap-4 border-b border-b-[#F0F1F3] px-0 py-4">
                <input
                  type="checkbox"
                  className="size-5 h-5.5 w-5.5 shrink-0 accent-primary"
                  aria-label="#1039 tanlash"
                />
                <div className="flex min-w-0 flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-[16px] font-semibold">#1039 · Gulnora Qodirova</span>
                    <StatusBadge tone="b-green">Yetkazish</StatusBadge>
                  </div>
                  <span className="text-[15px] text-muted-foreground">
                    Ahmad Yassaviy ko'chasi, 51-uy · qoldiq 60 000
                  </span>
                </div>
                <span className="text-[15px]">18:00–20:00</span>
              </div>
            </div>
            <span className="text-[14px] text-muted-foreground">
              «Mijoz o'zi olib keladi» buyurtmalari bu ro'yxatga tushmaydi
            </span>
          </section>
          <div className="grid min-w-0 flex-[1_1_520px] grid-cols-[repeat(auto-fit,minmax(240px,1fr))] items-start gap-4">
            <div className="flex flex-col gap-3.5 rounded-[18px] border bg-white p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex size-9 h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-primary">
                    AQ
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[17px] font-semibold">Azizbek Qodirov</span>
                    <span className="text-[14px] text-muted-foreground">Damas · onlayn</span>
                  </div>
                </div>
                <Button type="button" size="default" onClick={act('Biriktirish')}>
                  Biriktirish
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-[15px]">
                    Olib kelish <b className="font-semibold">7/10</b>
                  </span>
                  <div className="h-1.5 overflow-hidden rounded-[3px] bg-[#EEF0F2]">
                    <i className="block h-full w-[70.0%] rounded-[3px] bg-primary" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-[15px]">
                    Yetkazish <b className="font-semibold">4/10</b>
                  </span>
                  <div className="h-1.5 overflow-hidden rounded-[3px] bg-[#EEF0F2]">
                    <i className="block h-full w-[40.0%] rounded-[3px] bg-primary" />
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                  <span>#1049 · olib kelish</span>
                  <span className="text-muted-foreground">16:00</span>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                  <span>#1046 · yetkazish</span>
                  <span className="text-muted-foreground">17:30</span>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                  <span>+ 9 ta bajarilgan</span>
                  <span />
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-3.5 rounded-[18px] border bg-white p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex size-9 h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F1ECFD] text-[13px] font-semibold text-[#6D3FD1]">
                    RA
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[17px] font-semibold">Rustam Aliyev</span>
                    <span className="text-[14px] text-muted-foreground">Damas · onlayn</span>
                  </div>
                </div>
                <StatusBadge tone="b-red">
                  <span className="inline-block size-2 shrink-0 rounded-full bg-[#E53935]" />
                  Limit to'ldi
                </StatusBadge>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-[15px]">
                    Olib kelish <b className="font-semibold">10/10</b>
                  </span>
                  <div className="h-1.5 overflow-hidden rounded-[3px] bg-[#EEF0F2]">
                    <i className="block h-full w-[100.0%] rounded-[3px] bg-[#E53935]" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-[15px]">
                    Yetkazish <b className="font-semibold">6/10</b>
                  </span>
                  <div className="h-1.5 overflow-hidden rounded-[3px] bg-[#EEF0F2]">
                    <i className="block h-full w-[60.0%] rounded-[3px] bg-primary" />
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                  <span>#1040 · yetkazish</span>
                  <span className="text-muted-foreground">topshirildi</span>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                  <span>+ 15 ta bajarilgan</span>
                  <span />
                </div>
              </div>
              <a className="text-[15px]" href="#" onClick={act('Istisno qilish (rahbar)')}>
                Istisno qilish (rahbar)
              </a>
            </div>
            <div className="flex flex-col gap-3.5 rounded-[18px] border bg-white p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex size-9 h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF4E0] text-[13px] font-semibold text-[#A15C07]">
                    SK
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[17px] font-semibold">Sherzod Karimov</span>
                    <span className="text-[14px] text-muted-foreground">Damas · onlayn</span>
                  </div>
                </div>
                <Button type="button" size="default" onClick={act('Biriktirish')}>
                  Biriktirish
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-[15px]">
                    Olib kelish <b className="font-semibold">3/8</b>
                  </span>
                  <div className="h-1.5 overflow-hidden rounded-[3px] bg-[#EEF0F2]">
                    <i className="block h-full w-[37.5%] rounded-[3px] bg-primary" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-[15px]">
                    Yetkazish <b className="font-semibold">2/8</b>
                  </span>
                  <div className="h-1.5 overflow-hidden rounded-[3px] bg-[#EEF0F2]">
                    <i className="block h-full w-[25.0%] rounded-[3px] bg-primary" />
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                  <span>#1047 · olib kelish</span>
                  <span className="text-muted-foreground">yo'lda</span>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                  <span>+ 4 ta bajarilgan</span>
                  <span />
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-3.5 rounded-[18px] border bg-white p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex size-9 h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8F0FE] text-[13px] font-semibold text-[#1D5BD8]">
                    JN
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[17px] font-semibold">Javohir Normatov</span>
                    <span className="text-[14px] text-muted-foreground">Labo · onlayn</span>
                  </div>
                </div>
                <Button type="button" size="default" onClick={act('Biriktirish')}>
                  Biriktirish
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-[15px]">
                    Olib kelish <b className="font-semibold">1/6</b>
                  </span>
                  <div className="h-1.5 overflow-hidden rounded-[3px] bg-[#EEF0F2]">
                    <i className="block h-full w-[16.666666666666664%] rounded-[3px] bg-primary" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-[15px]">
                    Yetkazish <b className="font-semibold">0/6</b>
                  </span>
                  <div className="h-1.5 overflow-hidden rounded-[3px] bg-[#EEF0F2]">
                    <i className="block h-full w-[0.0%] rounded-[3px] bg-primary" />
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                  <span>#1054 · olib kelish</span>
                  <span className="text-muted-foreground">11:00</span>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                  <span>+ 0 ta bajarilgan</span>
                  <span />
                </div>
              </div>
            </div>
          </div>
        </div>
        <span className="text-[15px] text-muted-foreground">
          Limitga yetgan haydovchiga yangi buyurtma biriktirilmaydi · Namuna ma'lumotlar
        </span>
      </main>
    </>
  )
}
