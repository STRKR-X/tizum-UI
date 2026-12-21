import { Button } from '@/components/ui/button'
import { StatusBadge } from '../components/StatusBadge'
import { Chip, ChipGroup, Seg, useAct } from '../components/interactive'

export default function TsexPage() {
  const act = useAct()
  return (
    <>
      <main className="flex min-w-0 flex-[999_1_600px] flex-col gap-6 px-10 pt-8 pb-10">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-[34px] font-bold tracking-[-0.01em]">Tsex</h1>
            <span className="text-[17px] text-muted-foreground">
              Gilam · 79 ta gilam jarayonda · bosqichni o'zgartirish uchun kartani suring yoki QR skanerlang
            </span>
          </div>
          <Seg items={[<>Gilam</>, <>Ximchistka</>]} defaultIndex={0} />
        </header>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ChipGroup as="div" defaultOn={['0']} className="flex flex-wrap gap-2.5">
            <Chip value="0">Hammasi</Chip>
            <Chip value="1">Muddati yaqin · 6</Chip>
            <Chip value="2">Qayta yuvish · 2</Chip>
            <Chip value="3">O'lchovda farq · 3</Chip>
          </ChipGroup>
          <div className="flex items-center gap-2.5">
            <label className="flex h-12 w-65 max-w-full items-center gap-2.5 rounded-xl border bg-white px-4 focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#6B7280"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
              <span className="sr-only">Buyurtma yoki QR</span>
              <input
                className="min-w-0 flex-1 border-0 bg-transparent text-base outline-none"
                placeholder="Buyurtma yoki QR"
                defaultValue=""
              />
            </label>
            <Button type="button" variant="outline" size="lg" onClick={act('QR skaner')}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2" />
              </svg>
              QR skaner
            </Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <div className="grid min-w-[1000px] grid-cols-[repeat(6,minmax(160px,1fr))] gap-3">
            <div className="flex min-w-0 flex-col gap-2.5 rounded-[16px] bg-[#F7F8FA] p-3">
              <div className="flex items-center justify-between gap-3 px-1 pt-1 pb-0.5">
                <span className="text-[15px] font-semibold">Qabul qilindi</span>
                <StatusBadge tone="b-gray">18</StatusBadge>
              </div>
              <div className="flex flex-col gap-1.5 rounded-[12px] border border-border bg-white p-3">
                <div className="text-[15px] font-semibold">#1056</div>
                <div className="text-[14px]">3 gilam · 21,2 m²</div>
                <div className="text-[13px] text-muted-foreground">Lola Saidova</div>
                <div>
                  <StatusBadge tone="b-gray">24.12 gacha</StatusBadge>
                </div>
              </div>
              <div className="flex flex-col gap-1.5 rounded-[12px] border border-border bg-white p-3">
                <div className="text-[15px] font-semibold">#1055</div>
                <div className="text-[14px]">1 gilam · 12 m²</div>
                <div className="text-[13px] text-muted-foreground">Rustam Ergashev</div>
                <div>
                  <StatusBadge tone="b-gray">24.12 gacha</StatusBadge>
                </div>
              </div>
              <div className="flex flex-col gap-1.5 rounded-[12px] border border-border bg-white p-3">
                <div className="text-[15px] font-semibold">#1053</div>
                <div className="text-[14px]">2 gilam · 15 m²</div>
                <div className="text-[13px] text-muted-foreground">Saida Raximova</div>
                <div>
                  <StatusBadge tone="b-gray">23.12 gacha</StatusBadge>
                </div>
              </div>
              <span className="px-0 py-1 text-center text-[13px] text-muted-foreground">+ yana 15 ta</span>
            </div>
            <div className="flex min-w-0 flex-col gap-2.5 rounded-[16px] bg-[#F7F8FA] p-3">
              <div className="flex items-center justify-between gap-3 px-1 pt-1 pb-0.5">
                <span className="text-[15px] font-semibold">O'lchandi</span>
                <StatusBadge tone="b-gray">9</StatusBadge>
              </div>
              <div className="flex flex-col gap-1.5 rounded-[12px] border border-border bg-white p-3">
                <div className="text-[15px] font-semibold">#1050</div>
                <div className="text-[14px]">2 gilam · 18,4 m²</div>
                <div className="text-[13px] text-muted-foreground">Aziz Toshev</div>
                <div>
                  <StatusBadge tone="b-gray">23.12 gacha</StatusBadge>
                </div>
                <div className="mt-0.5">
                  <StatusBadge tone="b-amber">+2,1 m² farq</StatusBadge>
                </div>
              </div>
              <div className="flex flex-col gap-1.5 rounded-[12px] border border-border bg-white p-3">
                <div className="text-[15px] font-semibold">#1049</div>
                <div className="text-[14px]">4 gilam · 31 m²</div>
                <div className="text-[13px] text-muted-foreground">Malika Karimova</div>
                <div>
                  <StatusBadge tone="b-gray">23.12 gacha</StatusBadge>
                </div>
              </div>
              <span className="px-0 py-1 text-center text-[13px] text-muted-foreground">+ yana 7 ta</span>
            </div>
            <div className="flex min-w-0 flex-col gap-2.5 rounded-[16px] bg-[#F7F8FA] p-3">
              <div className="flex items-center justify-between gap-3 px-1 pt-1 pb-0.5">
                <span className="text-[15px] font-semibold">Yuvilmoqda</span>
                <StatusBadge tone="b-gray">14</StatusBadge>
              </div>
              <div className="flex flex-col gap-1.5 rounded-[12px] border border-border bg-white p-3">
                <div className="text-[15px] font-semibold">#1047</div>
                <div className="text-[14px]">2 gilam · 14 m²</div>
                <div className="text-[13px] text-muted-foreground">Sherzod Qosimov</div>
                <div>
                  <StatusBadge tone="b-gray">22.12 gacha</StatusBadge>
                </div>
              </div>
              <div className="flex flex-col gap-1.5 rounded-[12px] border border-border bg-white p-3">
                <div className="text-[15px] font-semibold">#1044</div>
                <div className="text-[14px]">1 gilam · 9 m²</div>
                <div className="text-[13px] text-muted-foreground">Dilnoza Ahmedova</div>
                <div>
                  <StatusBadge tone="b-gray">22.12 gacha</StatusBadge>
                </div>
                <div className="mt-0.5">
                  <StatusBadge tone="b-red">Qayta yuvish</StatusBadge>
                </div>
              </div>
              <span className="px-0 py-1 text-center text-[13px] text-muted-foreground">+ yana 12 ta</span>
            </div>
            <div className="flex min-w-0 flex-col gap-2.5 rounded-[16px] bg-[#F7F8FA] p-3">
              <div className="flex items-center justify-between gap-3 px-1 pt-1 pb-0.5">
                <span className="text-[15px] font-semibold">Quritilmoqda</span>
                <StatusBadge tone="b-amber">22</StatusBadge>
              </div>
              <div className="flex flex-col gap-1.5 rounded-[12px] border border-border bg-white p-3">
                <div className="text-[15px] font-semibold">#1028</div>
                <div className="text-[14px]">3 gilam · 26 m²</div>
                <div className="text-[13px] text-muted-foreground">Anvar Sobirov</div>
                <div>
                  <StatusBadge tone="b-red">Bugun</StatusBadge>
                </div>
              </div>
              <div className="flex flex-col gap-1.5 rounded-[12px] border border-border bg-white p-3">
                <div className="text-[15px] font-semibold">#1041</div>
                <div className="text-[14px]">2 gilam · 12 m²</div>
                <div className="text-[13px] text-muted-foreground">Shahlo Rasulova</div>
                <div>
                  <StatusBadge tone="b-gray">21.12 gacha</StatusBadge>
                </div>
              </div>
              <div className="flex flex-col gap-1.5 rounded-[12px] border border-border bg-white p-3">
                <div className="text-[15px] font-semibold">#1040</div>
                <div className="text-[14px]">1 gilam · 8 m²</div>
                <div className="text-[13px] text-muted-foreground">Rustam Aliyev</div>
                <div>
                  <StatusBadge tone="b-gray">21.12 gacha</StatusBadge>
                </div>
              </div>
              <span className="px-0 py-1 text-center text-[13px] text-muted-foreground">+ yana 19 ta</span>
            </div>
            <div className="flex min-w-0 flex-col gap-2.5 rounded-[16px] bg-[#F7F8FA] p-3">
              <div className="flex items-center justify-between gap-3 px-1 pt-1 pb-0.5">
                <span className="text-[15px] font-semibold">Qadoqlandi</span>
                <StatusBadge tone="b-gray">7</StatusBadge>
              </div>
              <div className="flex flex-col gap-1.5 rounded-[12px] border border-border bg-white p-3">
                <div className="text-[15px] font-semibold">#1036</div>
                <div className="text-[14px]">2 gilam · 16 m²</div>
                <div className="text-[13px] text-muted-foreground">Feruza Nazarova</div>
                <div>
                  <StatusBadge tone="b-green">20.12 gacha</StatusBadge>
                </div>
              </div>
              <div className="flex flex-col gap-1.5 rounded-[12px] border border-border bg-white p-3">
                <div className="text-[15px] font-semibold">#1035</div>
                <div className="text-[14px]">1 gilam · 6 m²</div>
                <div className="text-[13px] text-muted-foreground">Ulug'bek Sattorov</div>
                <div>
                  <StatusBadge tone="b-green">20.12 gacha</StatusBadge>
                </div>
              </div>
              <span className="px-0 py-1 text-center text-[13px] text-muted-foreground">+ yana 5 ta</span>
            </div>
            <div className="flex min-w-0 flex-col gap-2.5 rounded-[16px] bg-[#F7F8FA] p-3">
              <div className="flex items-center justify-between gap-3 px-1 pt-1 pb-0.5">
                <span className="text-[15px] font-semibold">Tayyor</span>
                <StatusBadge tone="b-gray">9</StatusBadge>
              </div>
              <div className="flex flex-col gap-1.5 rounded-[12px] border border-border bg-white p-3">
                <div className="text-[15px] font-semibold">#1039</div>
                <div className="text-[14px]">2 gilam · 12 m²</div>
                <div className="text-[13px] text-muted-foreground">Gulnora Qodirova</div>
                <div>
                  <StatusBadge tone="b-blue">Yetkazishda</StatusBadge>
                </div>
              </div>
              <div className="flex flex-col gap-1.5 rounded-[12px] border border-border bg-white p-3">
                <div className="text-[15px] font-semibold">#1045</div>
                <div className="text-[14px]">3 gilam · 19 m²</div>
                <div className="text-[13px] text-muted-foreground">Sardor Aliyev</div>
                <div>
                  <StatusBadge tone="b-blue">Yetkazishda</StatusBadge>
                </div>
              </div>
              <span className="px-0 py-1 text-center text-[13px] text-muted-foreground">+ yana 7 ta</span>
            </div>
          </div>
        </div>
        <span className="text-[15px] text-muted-foreground">
          Har bir bosqich o'zgarganda vaqt va xodim yoziladi · «Tayyor» bo'lganda mijozga SMS ketadi
        </span>
      </main>
    </>
  )
}
