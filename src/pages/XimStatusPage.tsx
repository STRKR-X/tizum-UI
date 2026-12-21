import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { StatusBadge } from '../components/StatusBadge'
import { SelTbody, useAct } from '../components/interactive'

export default function XimStatusPage() {
  const act = useAct()
  return (
    <>
      <main className="flex min-w-0 flex-[999_1_600px] flex-col gap-6 px-10 pt-8 pb-10">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-[34px] font-bold tracking-[-0.01em]">Buyurtma #1024</h1>
            <span className="text-[17px] text-muted-foreground">Ximchistka · Azizbek Karimov · +998 90 123 45 67</span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Button type="button" variant="outline" size="lg" onClick={act('QR chop etish')}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M6 9V3h12v6M6 18H4v-7h16v7h-2M8 14h8v7H8z" />
              </svg>
              QR chop etish
            </Button>
            <Button type="button" variant="outline" size="lg" onClick={act('SMS yuborish')}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M4 5h16v11H9l-5 4z" />
              </svg>
              SMS yuborish
            </Button>
          </div>
        </header>
        <section className="rounded-[18px] border bg-white p-6 px-4 py-6">
          <div className="grid grid-cols-10 gap-0">
            <div className="relative flex flex-col items-center gap-2.5 text-center">
              <span className="absolute top-[15px] right-[calc(-50%_+_20px)] left-[calc(50%_+_20px)] h-0.5 bg-primary" />
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  aria-hidden="true"
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
              </span>
              <span className="text-[13px] leading-[1.3] font-medium text-foreground">Qabul qilindi</span>
            </div>
            <div className="relative flex flex-col items-center gap-2.5 text-center">
              <span className="absolute top-[15px] right-[calc(-50%_+_20px)] left-[calc(50%_+_20px)] h-0.5 bg-primary" />
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  aria-hidden="true"
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
              </span>
              <span className="text-[13px] leading-[1.3] font-medium text-foreground">Tekshirildi</span>
            </div>
            <div className="relative flex flex-col items-center gap-2.5 text-center">
              <span className="absolute top-[15px] right-[calc(-50%_+_20px)] left-[calc(50%_+_20px)] h-0.5 bg-primary" />
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  aria-hidden="true"
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
              </span>
              <span className="text-[13px] leading-[1.3] font-medium text-foreground">Navbatda</span>
            </div>
            <div className="relative flex flex-col items-center gap-2.5 text-center">
              <span className="absolute top-[15px] right-[calc(-50%_+_20px)] left-[calc(50%_+_20px)] h-0.5 bg-primary" />
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  aria-hidden="true"
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
              </span>
              <span className="text-[13px] leading-[1.3] font-medium text-foreground">Tozalashda</span>
            </div>
            <div className="relative flex flex-col items-center gap-2.5 text-center">
              <span className="absolute top-[15px] right-[calc(-50%_+_20px)] left-[calc(50%_+_20px)] h-0.5 bg-primary" />
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  aria-hidden="true"
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
              </span>
              <span className="text-[13px] leading-[1.3] font-medium text-foreground">Quritishda</span>
            </div>
            <div className="relative flex flex-col items-center gap-2.5 text-center">
              <span className="absolute top-[15px] right-[calc(-50%_+_20px)] left-[calc(50%_+_20px)] h-0.5 bg-[#E5E7EB]" />
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-[2px] border-primary bg-accent text-[14px] font-bold text-primary">
                6
              </span>
              <span className="text-[13px] leading-[1.3] font-semibold text-primary">Sifat nazorati</span>
            </div>
            <div className="relative flex flex-col items-center gap-2.5 text-center">
              <span className="absolute top-[15px] right-[calc(-50%_+_20px)] left-[calc(50%_+_20px)] h-0.5 bg-[#E5E7EB]" />
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-[2px] border-border text-[14px] text-[#9CA3AF]">
                7
              </span>
              <span className="text-[13px] leading-[1.3] font-medium text-[#9CA3AF]">Dazmollash</span>
            </div>
            <div className="relative flex flex-col items-center gap-2.5 text-center">
              <span className="absolute top-[15px] right-[calc(-50%_+_20px)] left-[calc(50%_+_20px)] h-0.5 bg-[#E5E7EB]" />
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-[2px] border-border text-[14px] text-[#9CA3AF]">
                8
              </span>
              <span className="text-[13px] leading-[1.3] font-medium text-[#9CA3AF]">Qadoqlandi</span>
            </div>
            <div className="relative flex flex-col items-center gap-2.5 text-center">
              <span className="absolute top-[15px] right-[calc(-50%_+_20px)] left-[calc(50%_+_20px)] h-0.5 bg-[#E5E7EB]" />
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-[2px] border-border text-[14px] text-[#9CA3AF]">
                9
              </span>
              <span className="text-[13px] leading-[1.3] font-medium text-[#9CA3AF]">Tayyor</span>
            </div>
            <div className="relative flex flex-col items-center gap-2.5 text-center">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-[2px] border-border text-[14px] text-[#9CA3AF]">
                10
              </span>
              <span className="text-[13px] leading-[1.3] font-medium text-[#9CA3AF]">Topshirildi</span>
            </div>
          </div>
        </section>
        <div className="flex flex-wrap items-start gap-6">
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6">
            <section className="flex flex-col gap-2.5 rounded-[18px] border bg-white p-6 pb-2.5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-[20px] font-semibold">Kiyimlar · 4</h2>
                <span className="text-[15px] text-muted-foreground">Har bir kiyimning o'z holati bor</span>
              </div>
              <div className="-mx-6 my-0 overflow-x-auto">
                <table className="w-full min-w-[560px] border-separate border-spacing-0 overflow-clip text-[15px]">
                  <thead>
                    <tr>
                      <th
                        scope="col"
                        className="w-[44%] border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle text-[13px] font-medium text-muted-foreground"
                      >
                        Kiyim
                      </th>
                      <th
                        scope="col"
                        className="w-[30%] border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-[13px] font-medium text-muted-foreground"
                      >
                        Holat
                      </th>
                      <th
                        scope="col"
                        className="w-[14%] border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-[13px] font-medium text-muted-foreground"
                      >
                        Tokcha
                      </th>
                      <th
                        scope="col"
                        className="w-[12%] border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-right align-middle text-[13px] font-medium text-muted-foreground"
                      >
                        QR
                      </th>
                    </tr>
                  </thead>
                  <SelTbody defaultIndex={0}>
                    <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                      <th
                        scope="row"
                        className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                      >
                        <span className="font-semibold">#1024-01</span> · Kostyum
                      </th>
                      <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                        <StatusBadge tone="b-teal">Sifat nazorati</StatusBadge>
                      </td>
                      <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">A2</td>
                      <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-right align-middle">
                        <Link to="/buyurtmalar">
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            aria-hidden="true"
                          >
                            <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2" />
                          </svg>
                        </Link>
                      </td>
                    </tr>
                    <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                      <th
                        scope="row"
                        className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                      >
                        <span className="font-semibold">#1024-02</span> · Shim
                      </th>
                      <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                        <StatusBadge tone="b-teal">Dazmollash</StatusBadge>
                      </td>
                      <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">A2</td>
                      <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-right align-middle">
                        <Link to="/buyurtmalar">
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            aria-hidden="true"
                          >
                            <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2" />
                          </svg>
                        </Link>
                      </td>
                    </tr>
                    <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                      <th
                        scope="row"
                        className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                      >
                        <span className="font-semibold">#1024-03</span> · Ko'ylak
                      </th>
                      <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                        <StatusBadge tone="b-red">Qayta tozalash</StatusBadge>
                      </td>
                      <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">A3</td>
                      <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-right align-middle">
                        <Link to="/buyurtmalar">
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            aria-hidden="true"
                          >
                            <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2" />
                          </svg>
                        </Link>
                      </td>
                    </tr>
                    <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                      <th
                        scope="row"
                        className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                      >
                        <span className="font-semibold">#1024-04</span> · Galstuk
                      </th>
                      <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                        <StatusBadge tone="b-green">Qadoqlandi</StatusBadge>
                      </td>
                      <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">A3</td>
                      <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-right align-middle">
                        <Link to="/buyurtmalar">
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            aria-hidden="true"
                          >
                            <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2" />
                          </svg>
                        </Link>
                      </td>
                    </tr>
                  </SelTbody>
                </table>
              </div>
            </section>
            <section className="flex flex-col gap-4.5 rounded-[18px] border bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-[20px] font-semibold">Sifat nazorati · #1024-01 Kostyum</h2>
                <StatusBadge tone="b-red">Qabulda: dog' · o'ng yeng</StatusBadge>
              </div>
              <div className="grid grid-cols-2 gap-3.5">
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-medium text-muted-foreground">Qabulda</span>
                  <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-accent text-[13px] text-accent-foreground">
                    Qabul rasmi
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-medium text-muted-foreground">Tozalashdan keyin</span>
                  <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-accent text-[13px] text-accent-foreground">
                    Hozirgi rasm
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2.5">
                <label className="flex items-center gap-3 text-[15px]">
                  <input type="checkbox" className="size-5 shrink-0 accent-primary" defaultChecked />
                  Dog' ketgan
                </label>
                <label className="flex items-center gap-3 text-[15px]">
                  <input type="checkbox" className="size-5 shrink-0 accent-primary" defaultChecked />
                  Tugmalar 6 / 6 joyida
                </label>
                <label className="flex items-center gap-3 text-[15px]">
                  <input type="checkbox" className="size-5 shrink-0 accent-primary" />
                  Hid yo'q, mato shikastlanmagan
                </label>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button type="button" size="lg" onClick={act('Qabul qilish · dazmollashga')}>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  Qabul qilish · dazmollashga
                </Button>
                <Button
                  className="border-[#F5C2C2] text-destructive"
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={act('Qayta tozalashga qaytarish')}
                >
                  Qayta tozalashga qaytarish
                </Button>
              </div>
            </section>
          </div>
          <div className="flex max-w-[400px] flex-[1_1_320px] flex-col gap-6">
            <section className="flex flex-col gap-3.5 rounded-[18px] border bg-white p-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-[20px] font-semibold">To'lov</h2>
                <StatusBadge tone="b-amber">Qoldiq bor</StatusBadge>
              </div>
              <div className="flex flex-col text-[15px]">
                <div className="flex justify-between gap-3 border-b border-b-[#F0F1F3] px-0 py-2.5">
                  <span className="text-muted-foreground">Jami</span>
                  <span className="text-right">155 000</span>
                </div>
                <div className="flex justify-between gap-3 border-b border-b-[#F0F1F3] px-0 py-2.5">
                  <span className="text-muted-foreground">Avans · naqd</span>
                  <span className="text-right">50 000</span>
                </div>
                <div className="flex justify-between px-0 pt-3 pb-0 text-[18px] font-bold">
                  <span>Qoldiq</span>
                  <span className="text-[#A15C07]">105 000 so'm</span>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 text-[15px]">
                <span className="text-muted-foreground">Tayyor bo'ladi</span>
                <span className="font-semibold">22.12.2026</span>
              </div>
            </section>
            <section className="flex flex-col gap-4.5 rounded-[18px] border bg-white p-6">
              <h2 className="text-[20px] font-semibold">Tarix</h2>
              <div>
                <div className="grid grid-cols-[12px_1fr] gap-3.5 pb-4.5">
                  <span className="mt-1.5 inline-block size-2 h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[13px] text-muted-foreground">21.12 · 11:05</span>
                    <span className="text-[15px] font-medium">Sifat nazoratiga o'tdi</span>
                    <span className="text-[14px] text-muted-foreground">Kostyum · Jasur T.</span>
                  </div>
                </div>
                <div className="grid grid-cols-[12px_1fr] gap-3.5 pb-4.5">
                  <span className="mt-1.5 inline-block size-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#E53935]" />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[13px] text-muted-foreground">20.12 · 14:30</span>
                    <span className="text-[15px] font-medium">Qayta tozalashga qaytarildi</span>
                    <span className="text-[14px] text-muted-foreground">Ko'ylak · yoqada dog' qoldi</span>
                  </div>
                </div>
                <div className="grid grid-cols-[12px_1fr] gap-3.5 pb-4.5">
                  <span className="mt-1.5 inline-block size-2 h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[13px] text-muted-foreground">20.12 · 09:10</span>
                    <span className="text-[15px] font-medium">Tozalashga olindi</span>
                    <span className="text-[14px] text-muted-foreground">4 ta kiyim · Jasur T.</span>
                  </div>
                </div>
                <div className="grid grid-cols-[12px_1fr] gap-3.5 pb-4.5">
                  <span className="mt-1.5 inline-block size-2 h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[13px] text-muted-foreground">19.12 · 10:48</span>
                    <span className="text-[15px] font-medium">Qabul tekshiruvi</span>
                    <span className="text-[14px] text-muted-foreground">4 rasm · Madina A.</span>
                  </div>
                </div>
                <div className="grid grid-cols-[12px_1fr] gap-3.5 pb-4.5">
                  <span className="mt-1.5 inline-block size-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#9CA3AF]" />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[13px] text-muted-foreground">19.12 · 10:45</span>
                    <span className="text-[15px] font-medium">SMS yuborildi</span>
                    <span className="text-[14px] text-muted-foreground">«Buyurtmangiz qabul qilindi»</span>
                  </div>
                </div>
                <div className="grid grid-cols-[12px_1fr] gap-3.5 pb-4.5">
                  <span className="mt-1.5 inline-block size-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#9CA3AF]" />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[13px] text-muted-foreground">19.12 · 10:42</span>
                    <span className="text-[15px] font-medium">Buyurtma yaratildi</span>
                    <span className="text-[14px] text-muted-foreground">Avans 50 000 · naqd</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  )
}
