import { Button } from '@/components/ui/button'
import { StatusBadge } from '../components/StatusBadge'
import { Chip, ChipGroup, NewOrderButton, SelTbody, useAct } from '../components/interactive'

export default function ClientsPage() {
  const act = useAct()
  return (
    <>
      <main className="flex min-w-0 flex-[999_1_600px] flex-col gap-6 px-10 pt-8 pb-10">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-[34px] font-bold tracking-[-0.01em]">Mijozlar</h1>
            <span className="text-[17px] text-muted-foreground">1 248 ta mijoz · 37 tasida qarz bor</span>
          </div>
          <Button type="button" size="lg" onClick={act('Yangi mijoz')}>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            Yangi mijoz
          </Button>
        </header>
        <div className="flex flex-wrap items-start gap-6">
          <section className="flex min-w-0 flex-[999_1_560px] flex-col gap-4 rounded-[18px] border bg-white p-6 pb-2.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <ChipGroup as="div" defaultOn={['0']} className="flex flex-wrap gap-2.5">
                <Chip value="0">Hammasi</Chip>
                <Chip value="1">Qarzdorlar · 37</Chip>
                <Chip value="2">Avansli · 12</Chip>
                <Chip value="3">Doimiy · 214</Chip>
              </ChipGroup>
              <label className="flex h-12 w-70 max-w-full items-center gap-2.5 rounded-xl border bg-white px-4 focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50">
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
                <span className="sr-only">Ism yoki telefon</span>
                <input
                  className="min-w-0 flex-1 border-0 bg-transparent text-base outline-none"
                  placeholder="Ism yoki telefon"
                  defaultValue=""
                />
              </label>
            </div>
            <div className="-mx-6 my-0 overflow-x-auto">
              <table className="w-full min-w-[620px] border-separate border-spacing-0 overflow-clip text-[15px]">
                <thead>
                  <tr>
                    <th
                      scope="col"
                      className="w-[42%] border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle text-[13px] font-medium text-muted-foreground"
                    >
                      Mijoz
                    </th>
                    <th
                      scope="col"
                      className="w-[14%] border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-[13px] font-medium text-muted-foreground"
                    >
                      Yo'nalish
                    </th>
                    <th
                      scope="col"
                      className="w-[13%] border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-[13px] font-medium text-muted-foreground"
                    >
                      Buyurtma
                    </th>
                    <th
                      scope="col"
                      className="w-[13%] border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-[13px] font-medium text-muted-foreground"
                    >
                      Oxirgi
                    </th>
                    <th
                      scope="col"
                      className="w-[18%] border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-right align-middle text-[13px] font-medium text-muted-foreground"
                    >
                      Balans
                    </th>
                  </tr>
                </thead>
                <SelTbody defaultIndex={2}>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <th
                      scope="row"
                      className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-primary">
                          LS
                        </div>
                        <div>
                          <div className="font-semibold">Lola Saidova</div>
                          <div className="text-[14px] text-muted-foreground">+998 93 411 20 08</div>
                        </div>
                      </div>
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                      <span className="mr-1 inline-block size-2 shrink-0 rounded-full bg-primary" title="Gilam" />
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">4</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">20.12</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-right align-middle text-[#9CA3AF]">
                      0
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <th
                      scope="row"
                      className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-primary">
                          AK
                        </div>
                        <div>
                          <div className="font-semibold">Azizbek Karimov</div>
                          <div className="text-[14px] text-muted-foreground">+998 90 123 45 67</div>
                        </div>
                      </div>
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                      <span
                        className="mr-1 inline-block size-2 shrink-0 rounded-full bg-[#7C4DDB]"
                        title="Ximchistka"
                      />
                      <span className="mr-1 inline-block size-2 shrink-0 rounded-full bg-primary" title="Gilam" />
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">7</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">19.12</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-right align-middle font-semibold text-destructive">
                      −105 000
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <th
                      scope="row"
                      className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-primary">
                          SA
                        </div>
                        <div>
                          <div className="font-semibold">Sardor Aliyev</div>
                          <div className="text-[14px] text-muted-foreground">+998 99 870 02 33</div>
                        </div>
                      </div>
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                      <span className="mr-1 inline-block size-2 shrink-0 rounded-full bg-primary" title="Gilam" />
                      <span
                        className="mr-1 inline-block size-2 shrink-0 rounded-full bg-[#7C4DDB]"
                        title="Ximchistka"
                      />
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">9</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">17.12</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-right align-middle font-semibold text-destructive">
                      −190 000
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <th
                      scope="row"
                      className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-primary">
                          NU
                        </div>
                        <div>
                          <div className="font-semibold">Nodira Usmonova</div>
                          <div className="text-[14px] text-muted-foreground">+998 90 755 31 14</div>
                        </div>
                      </div>
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                      <span className="mr-1 inline-block size-2 shrink-0 rounded-full bg-[#2F6FE4]" title="Cleaning" />
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">1</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">19.12</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-right align-middle font-semibold text-[#18794E]">
                      +200 000
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <th
                      scope="row"
                      className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-primary">
                          GQ
                        </div>
                        <div>
                          <div className="font-semibold">Gulnora Qodirova</div>
                          <div className="text-[14px] text-muted-foreground">+998 91 345 76 12</div>
                        </div>
                      </div>
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                      <span className="mr-1 inline-block size-2 shrink-0 rounded-full bg-primary" title="Gilam" />
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">3</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">16.12</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-right align-middle font-semibold text-destructive">
                      −60 000
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <th
                      scope="row"
                      className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-primary">
                          KY
                        </div>
                        <div>
                          <div className="font-semibold">Kamola Yusupova</div>
                          <div className="text-[14px] text-muted-foreground">+998 94 618 55 90</div>
                        </div>
                      </div>
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                      <span
                        className="mr-1 inline-block size-2 shrink-0 rounded-full bg-[#7C4DDB]"
                        title="Ximchistka"
                      />
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">12</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">15.12</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-right align-middle text-[#9CA3AF]">
                      0
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <th
                      scope="row"
                      className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-primary">
                          JE
                        </div>
                        <div>
                          <div className="font-semibold">Javlon Ergashev</div>
                          <div className="text-[14px] text-muted-foreground">+998 90 902 61 77</div>
                        </div>
                      </div>
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                      <span
                        className="mr-1 inline-block size-2 shrink-0 rounded-full bg-[#7C4DDB]"
                        title="Ximchistka"
                      />
                      <span className="mr-1 inline-block size-2 shrink-0 rounded-full bg-[#2F6FE4]" title="Cleaning" />
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">5</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">14.12</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-right align-middle text-[#9CA3AF]">
                      0
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <th
                      scope="row"
                      className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-primary">
                          NI
                        </div>
                        <div>
                          <div className="font-semibold">«Nur Invest» ofisi</div>
                          <div className="text-[14px] text-muted-foreground">+998 71 200 44 10</div>
                        </div>
                      </div>
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                      <span className="mr-1 inline-block size-2 shrink-0 rounded-full bg-[#2F6FE4]" title="Cleaning" />
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">8</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">14.12</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-right align-middle text-[#9CA3AF]">
                      0
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <th
                      scope="row"
                      className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-primary">
                          BN
                        </div>
                        <div>
                          <div className="font-semibold">Bekzod Nurmatov</div>
                          <div className="text-[14px] text-muted-foreground">+998 97 220 18 40</div>
                        </div>
                      </div>
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                      <span className="mr-1 inline-block size-2 shrink-0 rounded-full bg-[#2F6FE4]" title="Cleaning" />
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">2</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">18.12</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-right align-middle font-semibold text-destructive">
                      −450 000
                    </td>
                  </tr>
                </SelTbody>
              </table>
            </div>
          </section>
          <aside className="flex max-w-[400px] flex-[1_1_320px] flex-col gap-6">
            <section className="flex flex-col gap-4 rounded-[18px] border bg-white p-6">
              <div className="flex items-center gap-3.5">
                <div className="flex size-9 h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-primary">
                  SA
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[20px] font-bold">Sardor Aliyev</span>
                  <span className="text-[15px] text-muted-foreground">+998 99 870 02 33</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <StatusBadge tone="b-teal">Telegram ulangan</StatusBadge>
                <StatusBadge tone="b-gray">2023-yildan</StatusBadge>
              </div>
              <span className="flex items-start gap-2 text-[15px]">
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
                    <path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                </span>
                Al-Farg'oniy ko'chasi, 24-uy
              </span>
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border px-3.5 py-3">
                  <div className="text-[13px] font-medium text-muted-foreground">Soni</div>
                  <div className="mt-[3px] text-[18px] font-medium">9</div>
                </div>
                <div className="rounded-xl border px-3.5 py-3">
                  <div className="text-[13px] font-medium text-muted-foreground">Jami</div>
                  <div className="mt-[3px] text-[18px] font-medium">2,3 mln</div>
                </div>
                <div className="rounded-xl border border-[#F5C2C2] bg-[#FEF6F6] px-3.5 py-3">
                  <div className="text-[13px] font-medium text-destructive">Qarz</div>
                  <div className="mt-[3px] text-[18px] font-medium text-destructive">190 000</div>
                </div>
              </div>
              <Button type="button" size="lg" onClick={act('Qarz eslatmasi yuborish')}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M21 3L3 10l7 3 3 7z" />
                  <path d="M10 13l11-10" />
                </svg>
                Qarz eslatmasi yuborish
              </Button>
              <NewOrderButton variant="outline">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
                Yangi buyurtma
              </NewOrderButton>
            </section>
            <section className="flex flex-col gap-1.5 rounded-[18px] border bg-white p-6">
              <h2 className="text-[18px] font-semibold">So'nggi buyurtmalar</h2>
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                  <span>
                    <b className="font-semibold">#1046</b> · Gilam · 2 ta
                  </span>
                  <StatusBadge tone="b-blue">Yo'lda</StatusBadge>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                  <span>
                    <b className="font-semibold">#1001</b> · Ximchistka · 3 ta
                  </span>
                  <StatusBadge tone="b-gray">Topshirildi</StatusBadge>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                  <span>
                    <b className="font-semibold">#0954</b> · Gilam · 4 ta
                  </span>
                  <StatusBadge tone="b-gray">Topshirildi</StatusBadge>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </main>
    </>
  )
}
