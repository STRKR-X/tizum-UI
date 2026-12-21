import { Button } from '@/components/ui/button'
import { StatusBadge } from '../components/StatusBadge'
import { Seg, useAct } from '../components/interactive'

export default function CleaningCalPage() {
  const act = useAct()
  return (
    <>
      <main className="flex min-w-0 flex-[999_1_600px] flex-col gap-6 px-10 pt-8 pb-10">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-[34px] font-bold tracking-[-0.01em]">Cleaning jadvali</h1>
            <span className="text-[17px] text-muted-foreground">Shanba, 21-dekabr · 4 brigada · 9 ta ish</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Button
              aria-label="Oldingi kun"
              type="button"
              variant="outline"
              size="default"
              onClick={act('Oldingi kun')}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </Button>
            <Button
              aria-label="Keyingi kun"
              type="button"
              variant="outline"
              size="default"
              onClick={act('Keyingi kun')}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <path d="M9 5l7 7-7 7" />
              </svg>
            </Button>
            <Seg items={[<>Kun</>, <>Hafta</>]} defaultIndex={0} />
          </div>
        </header>
        <section className="overflow-x-auto rounded-[18px] border bg-white p-6 px-6 pt-5 pb-2">
          <div className="min-w-[980px]">
            <div className="grid grid-cols-[190px_repeat(12,minmax(0,1fr))] pb-2.5">
              <span className="text-[13px] font-medium text-muted-foreground">Brigada</span>
              <span className="border-l border-l-[#F0F1F3] pl-1.5 text-[13px] text-muted-foreground">08:00</span>
              <span className="border-l border-l-[#F0F1F3] pl-1.5 text-[13px] text-muted-foreground">09:00</span>
              <span className="border-l border-l-[#F0F1F3] pl-1.5 text-[13px] text-muted-foreground">10:00</span>
              <span className="border-l border-l-[#F0F1F3] pl-1.5 text-[13px] text-muted-foreground">11:00</span>
              <span className="border-l border-l-[#F0F1F3] pl-1.5 text-[13px] text-muted-foreground">12:00</span>
              <span className="border-l border-l-[#F0F1F3] pl-1.5 text-[13px] text-muted-foreground">13:00</span>
              <span className="border-l border-l-[#F0F1F3] pl-1.5 text-[13px] text-muted-foreground">14:00</span>
              <span className="border-l border-l-[#F0F1F3] pl-1.5 text-[13px] text-muted-foreground">15:00</span>
              <span className="border-l border-l-[#F0F1F3] pl-1.5 text-[13px] text-muted-foreground">16:00</span>
              <span className="border-l border-l-[#F0F1F3] pl-1.5 text-[13px] text-muted-foreground">17:00</span>
              <span className="border-l border-l-[#F0F1F3] pl-1.5 text-[13px] text-muted-foreground">18:00</span>
              <span className="border-l border-l-[#F0F1F3] pl-1.5 text-[13px] text-muted-foreground">19:00</span>
            </div>
            <div className="grid min-h-[104px] grid-cols-[190px_repeat(12,minmax(0,1fr))] border-t border-t-[#F0F1F3]">
              <div className="col-start-1 row-start-1 flex items-center gap-3 pr-3">
                <div className="flex size-9 h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-primary">
                  1
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold">Brigada 1</span>
                  <span className="text-[13px] text-muted-foreground">Sardor · 3 kishi</span>
                </div>
              </div>
              <div className="col-start-2 col-end-14 row-start-1 bg-[linear-gradient(to_right,#F0F1F3_1px,transparent_1px)] bg-size-[calc(100%/12)_100%]" />
              <div className="col-start-3 col-end-6 row-start-1 mx-[3px] my-2 flex min-w-0 flex-col gap-0.5 overflow-hidden rounded-[10px] border border-[#A7DDB9] bg-[#E7F6EC] px-2.5 py-2">
                <span className="text-[14px] font-semibold whitespace-nowrap">#2041</span>
                <span className="overflow-hidden text-[13px] text-ellipsis whitespace-nowrap text-muted-foreground">
                  Yunusobod 19
                </span>
                <span>
                  <StatusBadge tone="b-green">Tugadi</StatusBadge>
                </span>
              </div>
              <div className="col-start-7 col-end-11 row-start-1 mx-[3px] my-2 flex min-w-0 flex-col gap-0.5 overflow-hidden rounded-[10px] border border-[#8FD0DA] bg-accent px-2.5 py-2">
                <span className="text-[14px] font-semibold whitespace-nowrap">#2044</span>
                <span className="overflow-hidden text-[13px] text-ellipsis whitespace-nowrap text-muted-foreground">
                  Chilonzor 9-kv
                </span>
                <span>
                  <StatusBadge tone="b-teal">Ishlamoqda</StatusBadge>
                </span>
              </div>
            </div>
            <div className="grid min-h-[104px] grid-cols-[190px_repeat(12,minmax(0,1fr))] border-t border-t-[#F0F1F3]">
              <div className="col-start-1 row-start-1 flex items-center gap-3 pr-3">
                <div className="flex size-9 h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-primary">
                  2
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold">Brigada 2</span>
                  <span className="text-[13px] text-muted-foreground">Jahongir · 4 kishi</span>
                </div>
              </div>
              <div className="col-start-2 col-end-14 row-start-1 bg-[linear-gradient(to_right,#F0F1F3_1px,transparent_1px)] bg-size-[calc(100%/12)_100%]" />
              <div className="col-start-3 col-end-9 row-start-1 mx-[3px] my-2 flex min-w-0 flex-col gap-0.5 overflow-hidden rounded-[10px] border border-[#8FD0DA] bg-accent px-2.5 py-2">
                <span className="text-[14px] font-semibold whitespace-nowrap">#2039 · remontdan keyin</span>
                <span className="overflow-hidden text-[13px] text-ellipsis whitespace-nowrap text-muted-foreground">
                  Sergeli, 7-mavze · 25 daq. kechikdi
                </span>
                <span>
                  <StatusBadge tone="b-teal">Ishlamoqda</StatusBadge>
                </span>
              </div>
            </div>
            <div className="grid min-h-[104px] grid-cols-[190px_repeat(12,minmax(0,1fr))] border-t border-t-[#F0F1F3]">
              <div className="col-start-1 row-start-1 flex items-center gap-3 pr-3">
                <div className="flex size-9 h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-primary">
                  3
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold">Brigada 3</span>
                  <span className="text-[13px] text-muted-foreground">Otabek · 2 kishi</span>
                </div>
              </div>
              <div className="col-start-2 col-end-14 row-start-1 bg-[linear-gradient(to_right,#F0F1F3_1px,transparent_1px)] bg-size-[calc(100%/12)_100%]" />
              <div className="col-start-4 col-end-9 row-start-1 mx-[3px] my-2 flex min-w-0 flex-col gap-0.5 overflow-hidden rounded-[10px] border border-[#B5CCF7] bg-[#E8F0FE] px-2.5 py-2">
                <span className="text-[14px] font-semibold whitespace-nowrap">#2045</span>
                <span className="overflow-hidden text-[13px] text-ellipsis whitespace-nowrap text-muted-foreground">
                  Yunusobod 4-kv, 12-uy
                </span>
                <span>
                  <StatusBadge tone="b-blue">Yo'lda</StatusBadge>
                </span>
              </div>
              <div className="col-start-10 col-end-12 row-start-1 mx-[3px] my-2 flex min-w-0 flex-col gap-0.5 overflow-hidden rounded-[10px] border border-border bg-[#F7F8FA] px-2.5 py-2">
                <span className="text-[14px] font-semibold whitespace-nowrap">#2047</span>
                <span className="overflow-hidden text-[13px] text-ellipsis whitespace-nowrap text-muted-foreground">
                  Mirobod · deraza
                </span>
                <span>
                  <StatusBadge tone="b-gray">Rejada</StatusBadge>
                </span>
              </div>
            </div>
            <div className="grid min-h-[104px] grid-cols-[190px_repeat(12,minmax(0,1fr))] border-t border-t-[#F0F1F3]">
              <div className="col-start-1 row-start-1 flex items-center gap-3 pr-3">
                <div className="flex size-9 h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-primary">
                  4
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold">Brigada 4</span>
                  <span className="text-[13px] text-muted-foreground">Ulug'bek · 3 kishi</span>
                </div>
              </div>
              <div className="col-start-2 col-end-14 row-start-1 bg-[linear-gradient(to_right,#F0F1F3_1px,transparent_1px)] bg-size-[calc(100%/12)_100%]" />
              <div className="col-start-2 col-end-5 row-start-1 mx-[3px] my-2 flex min-w-0 flex-col gap-0.5 overflow-hidden rounded-[10px] border border-[#F5D08A] bg-[#FFF4E0] px-2.5 py-2">
                <span className="text-[14px] font-semibold whitespace-nowrap">#2040 · ofis</span>
                <span className="overflow-hidden text-[13px] text-ellipsis whitespace-nowrap text-muted-foreground">
                  Nur Invest, Amir Temur 15
                </span>
                <span>
                  <StatusBadge tone="b-amber">Tasdiq kutilmoqda</StatusBadge>
                </span>
              </div>
              <div className="col-start-8 col-end-10 row-start-1 mx-[3px] my-2 flex min-w-0 flex-col gap-0.5 overflow-hidden rounded-[10px] border border-border bg-[#F7F8FA] px-2.5 py-2">
                <span className="text-[14px] font-semibold whitespace-nowrap">#2048</span>
                <span className="overflow-hidden text-[13px] text-ellipsis whitespace-nowrap text-muted-foreground">
                  Olmazor 3-uy
                </span>
                <span>
                  <StatusBadge tone="b-gray">Rejada</StatusBadge>
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="flex flex-col gap-2.5 rounded-[18px] border bg-white p-6 pb-2.5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[20px] font-semibold">Bugungi ishlar</h2>
            <span className="text-[15px] text-muted-foreground">Rasm: oldin / keyin</span>
          </div>
          <div className="-mx-6 my-0 overflow-x-auto">
            <table className="w-full min-w-[900px] border-separate border-spacing-0 overflow-clip text-[15px]">
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="w-[8%] border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle text-[13px] font-medium text-muted-foreground"
                  >
                    Ish
                  </th>
                  <th
                    scope="col"
                    className="w-[25%] border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-[13px] font-medium text-muted-foreground"
                  >
                    Manzil
                  </th>
                  <th
                    scope="col"
                    className="w-[12%] border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-[13px] font-medium text-muted-foreground"
                  >
                    Brigada
                  </th>
                  <th
                    scope="col"
                    className="w-[13%] border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-[13px] font-medium text-muted-foreground"
                  >
                    Vaqt
                  </th>
                  <th
                    scope="col"
                    className="w-[16%] border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-[13px] font-medium text-muted-foreground"
                  >
                    Holat
                  </th>
                  <th
                    scope="col"
                    className="w-[9%] border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-[13px] font-medium text-muted-foreground"
                  >
                    Rasm
                  </th>
                  <th
                    scope="col"
                    className="w-[17%] border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-left align-middle text-[13px] font-medium text-muted-foreground"
                  >
                    Mijoz tasdig'i
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                  <th
                    scope="row"
                    className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-semibold"
                  >
                    #2041
                  </th>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                    Yunusobod 19-kv, 7-uy
                  </td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Brigada 1</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">09:00–12:00</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                    <StatusBadge tone="b-green">Tugadi</StatusBadge>
                  </td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">4 / 6</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-left align-middle">
                    <span className="font-medium text-[#18794E]">✓ Tasdiqladi</span>
                  </td>
                </tr>
                <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                  <th
                    scope="row"
                    className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-semibold"
                  >
                    #2040
                  </th>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                    Nur Invest · Amir Temur 15
                  </td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Brigada 4</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">08:00–11:00</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                    <StatusBadge tone="b-amber">Tasdiq kutilmoqda</StatusBadge>
                  </td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">5 / 7</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-left align-middle">
                    <span className="text-muted-foreground">Havola yuborildi</span>
                  </td>
                </tr>
                <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                  <th
                    scope="row"
                    className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-semibold"
                  >
                    #2039
                  </th>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                    Sergeli, 7-mavze, 41-uy
                  </td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Brigada 2</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">09:00–15:00</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                    <StatusBadge tone="b-teal">Ishlamoqda</StatusBadge>
                  </td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">6 / 0</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-left align-middle">—</td>
                </tr>
                <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                  <th
                    scope="row"
                    className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-semibold"
                  >
                    #2044
                  </th>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                    Chilonzor 9-kv, 14-uy
                  </td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Brigada 1</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">13:00–17:00</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                    <StatusBadge tone="b-teal">Ishlamoqda</StatusBadge>
                  </td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">3 / 0</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-left align-middle">—</td>
                </tr>
                <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                  <th
                    scope="row"
                    className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-semibold"
                  >
                    #2045
                  </th>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                    Yunusobod 4-kv, 12-uy
                  </td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Brigada 3</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">10:00–15:00</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                    <StatusBadge tone="b-blue">Yo'lda</StatusBadge>
                  </td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">0 / 0</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-left align-middle">—</td>
                </tr>
                <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                  <th
                    scope="row"
                    className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-semibold"
                  >
                    #2047
                  </th>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                    Mirobod, Nukus ko'ch. 3
                  </td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Brigada 3</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">16:00–18:00</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                    <StatusBadge tone="b-gray">Rejada</StatusBadge>
                  </td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">0 / 0</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-left align-middle">—</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  )
}
