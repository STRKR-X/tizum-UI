import { Button } from '@/components/ui/button'
import { StatusBadge } from '../components/StatusBadge'
import { Chip, ChipGroup, useAct } from '../components/interactive'

export default function KassaPage() {
  const act = useAct()
  return (
    <>
      <main className="flex min-w-0 flex-[999_1_600px] flex-col gap-6 px-10 pt-8 pb-10">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-[34px] font-bold tracking-[-0.01em]">Kassa</h1>
            <span className="text-[17px] text-muted-foreground">Smena 08:00 dan ochiq · Madina Aliyeva</span>
          </div>
          <Button type="button" variant="outline" size="lg" onClick={act('Smenani yopish')}>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
            Smenani yopish
          </Button>
        </header>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
          <div className="flex flex-col gap-2 rounded-[18px] border bg-white p-5">
            <span className="text-[14px] font-medium text-muted-foreground">Naqd tushum</span>
            <span className="text-[24px] font-bold tracking-[-0.01em] text-foreground">2 140 000</span>
            <span className="text-[14px] text-muted-foreground">18 ta to'lov</span>
          </div>
          <div className="flex flex-col gap-2 rounded-[18px] border bg-white p-5">
            <span className="text-[14px] font-medium text-muted-foreground">Karta / o'tkazma</span>
            <span className="text-[24px] font-bold tracking-[-0.01em] text-foreground">1 960 000</span>
            <span className="text-[14px] text-muted-foreground">9 ta to'lov</span>
          </div>
          <div className="flex flex-col gap-2 rounded-[18px] border bg-white p-5">
            <span className="text-[14px] font-medium text-muted-foreground">Qarzga berildi</span>
            <span className="text-[24px] font-bold tracking-[-0.01em] text-[#A15C07]">750 000</span>
            <span className="text-[14px] text-muted-foreground">4 ta buyurtma</span>
          </div>
          <div className="flex flex-col gap-2 rounded-[18px] border bg-white p-5">
            <span className="text-[14px] font-medium text-muted-foreground">Chiqim</span>
            <span className="text-[24px] font-bold tracking-[-0.01em] text-destructive">−320 000</span>
            <span className="text-[14px] text-muted-foreground">2 ta yozuv</span>
          </div>
          <div className="flex flex-col gap-2 rounded-[18px] border border-[#BFE3E9] bg-[#F3FAFB] p-5">
            <span className="text-[14px] font-medium text-primary">Kassadagi naqd</span>
            <span className="text-[24px] font-bold tracking-[-0.01em]">1 820 000</span>
            <span className="text-[14px] text-muted-foreground">Ochilishda: 0</span>
          </div>
        </div>
        <div className="flex flex-wrap items-start gap-6">
          <section className="flex min-w-0 flex-[999_1_560px] flex-col gap-3.5 rounded-[18px] border bg-white p-6 pb-2.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[20px] font-semibold">Operatsiyalar</h2>
              <ChipGroup as="div" defaultOn={['0']} className="flex flex-wrap gap-2">
                <Chip value="0">Hammasi</Chip>
                <Chip value="1">Kirim</Chip>
                <Chip value="2">Chiqim</Chip>
                <Chip value="3">Qarzga</Chip>
              </ChipGroup>
            </div>
            <div className="-mx-6 my-0 overflow-x-auto">
              <table className="w-full min-w-[640px] border-separate border-spacing-0 overflow-clip text-[15px]">
                <thead>
                  <tr>
                    <th
                      scope="col"
                      className="w-[10%] border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle text-[13px] font-medium text-muted-foreground"
                    >
                      Vaqt
                    </th>
                    <th
                      scope="col"
                      className="w-[13%] border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-[13px] font-medium text-muted-foreground"
                    >
                      Turi
                    </th>
                    <th
                      scope="col"
                      className="w-[45%] border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-[13px] font-medium text-muted-foreground"
                    >
                      Izoh
                    </th>
                    <th
                      scope="col"
                      className="w-[12%] border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-[13px] font-medium text-muted-foreground"
                    >
                      Usul
                    </th>
                    <th
                      scope="col"
                      className="w-[20%] border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-right align-middle text-[13px] font-medium text-muted-foreground"
                    >
                      Summa
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle text-muted-foreground">
                      14:52
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                      <StatusBadge tone="b-green">Kirim</StatusBadge>
                    </td>
                    <th
                      className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle font-normal"
                      scope="row"
                    >
                      #1051 · Lola Saidova
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Naqd</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-right align-middle font-semibold text-[#18794E]">
                      +180 000
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle text-muted-foreground">
                      14:31
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                      <StatusBadge tone="b-green">Kirim</StatusBadge>
                    </td>
                    <th
                      className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle font-normal"
                      scope="row"
                    >
                      #1024 · Azizbek Karimov · avans
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Karta</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-right align-middle font-semibold text-[#18794E]">
                      +50 000
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle text-muted-foreground">
                      14:05
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                      <StatusBadge tone="b-red">Chiqim</StatusBadge>
                    </td>
                    <th
                      className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle font-normal"
                      scope="row"
                    >
                      Kimyo vositalari · «Tozalik» do'koni
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Naqd</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-right align-middle font-semibold text-destructive">
                      −240 000
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle text-muted-foreground">
                      13:58
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                      <StatusBadge tone="b-green">Kirim</StatusBadge>
                    </td>
                    <th
                      className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle font-normal"
                      scope="row"
                    >
                      #2041 · Nodira Usmonova
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Karta</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-right align-middle font-semibold text-[#18794E]">
                      +880 000
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle text-muted-foreground">
                      13:12
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                      <StatusBadge tone="b-green">Kirim</StatusBadge>
                    </td>
                    <th
                      className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle font-normal"
                      scope="row"
                    >
                      #1046 · qarz qaytarildi
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Naqd</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-right align-middle font-semibold text-[#18794E]">
                      +190 000
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle text-muted-foreground">
                      12:40
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                      <StatusBadge tone="b-green">Kirim</StatusBadge>
                    </td>
                    <th
                      className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle font-normal"
                      scope="row"
                    >
                      #1019 · Kamola Yusupova
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Naqd</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-right align-middle font-semibold text-[#18794E]">
                      +65 000
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle text-muted-foreground">
                      11:20
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                      <StatusBadge tone="b-amber">Qarzga</StatusBadge>
                    </td>
                    <th
                      className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle font-normal"
                      scope="row"
                    >
                      #1045 · Sardor Aliyev
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">—</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-right align-middle font-semibold text-[#A15C07]">
                      190 000
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle text-muted-foreground">
                      10:05
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                      <StatusBadge tone="b-red">Chiqim</StatusBadge>
                    </td>
                    <th
                      className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle font-normal"
                      scope="row"
                    >
                      Yoqilg'i · Damas 01 A 123 BC
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Naqd</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-right align-middle font-semibold text-destructive">
                      −80 000
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle text-muted-foreground">
                      09:30
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                      <StatusBadge tone="b-green">Kirim</StatusBadge>
                    </td>
                    <th
                      className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle font-normal"
                      scope="row"
                    >
                      #1012 · Javlon Ergashev
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Karta</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-right align-middle font-semibold text-[#18794E]">
                      +240 000
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
          <aside className="flex max-w-[400px] flex-[1_1_320px] flex-col gap-4.5 rounded-[18px] border bg-white p-6">
            <h2 className="text-[20px] font-semibold">Chiqim qo'shish</h2>
            <div className="flex flex-col gap-2">
              <span className="text-[13px] font-medium text-muted-foreground">Turi</span>
              <ChipGroup as="div" defaultOn={['0']} className="flex flex-wrap gap-2">
                <Chip value="0">Kimyo vositalari</Chip>
                <Chip value="1">Yoqilg'i</Chip>
                <Chip value="2">Ijara</Chip>
                <Chip value="3">Boshqa</Chip>
              </ChipGroup>
            </div>
            <label className="flex flex-col gap-2">
              <span className="text-[13px] font-medium text-muted-foreground">Summa</span>
              <span className="flex h-12 items-center gap-2.5 rounded-xl border bg-white px-4 focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50">
                <input
                  className="min-w-0 flex-1 border-0 bg-transparent text-base outline-none"
                  defaultValue="150 000"
                />
                <span className="text-muted-foreground">so'm</span>
              </span>
            </label>
            <div className="flex flex-col gap-2">
              <span className="text-[13px] font-medium text-muted-foreground">Qayerdan</span>
              <ChipGroup as="div" defaultOn={['0']} className="grid grid-cols-2 gap-2">
                <Chip value="0" className="justify-center">
                  Naqd kassa
                </Chip>
                <Chip value="1" className="justify-center">
                  Karta
                </Chip>
              </ChipGroup>
            </div>
            <label className="flex flex-col gap-2">
              <span className="text-[13px] font-medium text-muted-foreground">Izoh</span>
              <textarea
                rows={2}
                className="resize-y rounded-[12px] border border-border px-4 py-3 text-[15px]"
                defaultValue={"Dog' ketkazuvchi, 5 litr"}
              />
            </label>
            <Button type="button" size="lg" onClick={act('Chiqimni saqlash')}>
              Chiqimni saqlash
            </Button>
            <span className="text-[14px] text-muted-foreground">
              Kunlik hisobot smena yopilganda rahbarga Telegram orqali boradi
            </span>
          </aside>
        </div>
      </main>
    </>
  )
}
