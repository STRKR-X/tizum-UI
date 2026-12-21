import { Button } from '@/components/ui/button'
import { Chip, ChipGroup, Switch, useAct } from '../components/interactive'

export default function SettingsPage() {
  const act = useAct()
  return (
    <>
      <main className="flex min-w-0 flex-[999_1_600px] flex-col gap-6 px-10 pt-8 pb-10">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-[34px] font-bold tracking-[-0.01em]">Sozlamalar</h1>
            <span className="text-[17px] text-muted-foreground">Xizmatlar, narxlar va modullar</span>
          </div>
        </header>
        <nav className="-mt-2 flex flex-wrap gap-7 border-b border-b-[#ECEEF1]">
          <a
            className="border-b-[2px] border-b-primary px-0.5 py-3 text-[16px] font-semibold text-primary"
            href="#"
            onClick={act('Xizmat va narxlar')}
          >
            Xizmat va narxlar
          </a>
          <a
            className="border-b-[2px] border-b-transparent px-0.5 py-3 text-[16px] text-muted-foreground"
            href="#"
            onClick={act('Modullar')}
          >
            Modullar
          </a>
          <a
            className="border-b-[2px] border-b-transparent px-0.5 py-3 text-[16px] text-muted-foreground"
            href="#"
            onClick={act('Integratsiyalar')}
          >
            Integratsiyalar
          </a>
          <a
            className="border-b-[2px] border-b-transparent px-0.5 py-3 text-[16px] text-muted-foreground"
            href="#"
            onClick={act('Kompaniya')}
          >
            Kompaniya
          </a>
        </nav>
        <div className="flex flex-wrap items-start gap-6">
          <section className="flex min-w-0 flex-[999_1_560px] flex-col gap-4 rounded-[18px] border bg-white p-6 pb-2.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <ChipGroup as="div" defaultOn={['0']} className="flex flex-wrap gap-2.5">
                <Chip value="0">Gilam · 8</Chip>
                <Chip value="1">Ximchistka · 24</Chip>
                <Chip value="2">Cleaning · 11</Chip>
              </ChipGroup>
              <Button type="button" variant="outline" size="default" onClick={act("Xizmat qo'shish")}>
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
                Xizmat qo'shish
              </Button>
            </div>
            <div className="-mx-6 my-0 overflow-x-auto">
              <table className="w-full min-w-[640px] border-separate border-spacing-0 overflow-clip text-[15px]">
                <thead>
                  <tr>
                    <th
                      scope="col"
                      className="w-[38%] border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle text-[13px] font-medium text-muted-foreground"
                    >
                      Xizmat
                    </th>
                    <th
                      scope="col"
                      className="w-[14%] border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-[13px] font-medium text-muted-foreground"
                    >
                      Birlik
                    </th>
                    <th
                      scope="col"
                      className="w-[20%] border-b border-[#F0F1F3] px-3 py-3.5 text-right align-middle text-[13px] font-medium text-muted-foreground"
                    >
                      Narx, so'm
                    </th>
                    <th
                      scope="col"
                      className="w-[16%] border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-[13px] font-medium text-muted-foreground"
                    >
                      Muddat
                    </th>
                    <th
                      scope="col"
                      className="w-[12%] border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-left align-middle text-[13px] font-medium text-muted-foreground"
                    >
                      Faol
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <th
                      scope="row"
                      className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-medium"
                    >
                      Oddiy yuvish
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-muted-foreground">
                      m²
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-right align-middle font-semibold">
                      15 000
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">3 kun</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-left align-middle">
                      <Switch defaultOn label="Oddiy yuvish" />
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <th
                      scope="row"
                      className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-medium"
                    >
                      Ipak va qo'lda to'qilgan gilam
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-muted-foreground">
                      m²
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-right align-middle font-semibold">
                      35 000
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">5 kun</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-left align-middle">
                      <Switch defaultOn label="Ipak va qo'lda to'qilgan gilam" />
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <th
                      scope="row"
                      className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-medium"
                    >
                      Palos
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-muted-foreground">
                      m²
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-right align-middle font-semibold">
                      12 000
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">3 kun</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-left align-middle">
                      <Switch defaultOn label="Palos" />
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <th
                      scope="row"
                      className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-medium"
                    >
                      Yo'lak
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-muted-foreground">
                      m²
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-right align-middle font-semibold">
                      18 000
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">3 kun</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-left align-middle">
                      <Switch defaultOn label="Yo'lak" />
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <th
                      scope="row"
                      className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-medium"
                    >
                      Dog' ketkazish
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-muted-foreground">
                      m²
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-right align-middle font-semibold">
                      +3 000
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">—</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-left align-middle">
                      <Switch defaultOn label="Dog' ketkazish" />
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <th
                      scope="row"
                      className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-medium"
                    >
                      Shoshilinch
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-muted-foreground">
                      buyurtma
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-right align-middle font-semibold">
                      +30%
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">1 kun</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-left align-middle">
                      <Switch defaultOn label="Shoshilinch" />
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <th
                      scope="row"
                      className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-medium"
                    >
                      Olib kelish va yetkazish
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-muted-foreground">
                      buyurtma
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-right align-middle font-semibold">
                      0 · 100 000 dan
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">—</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-left align-middle">
                      <Switch defaultOn label="Olib kelish va yetkazish" />
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <th
                      scope="row"
                      className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-medium"
                    >
                      Hid ketkazish (ozon)
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-muted-foreground">
                      m²
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-right align-middle font-semibold">
                      +5 000
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">+1 kun</td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-left align-middle">
                      <Switch label="Hid ketkazish (ozon)" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
          <aside className="flex max-w-[400px] flex-[1_1_320px] flex-col gap-6">
            <section className="flex flex-col gap-1.5 rounded-[18px] border bg-white p-6">
              <h2 className="text-[18px] font-semibold">Modullar</h2>
              <span className="text-[14px] text-muted-foreground">Obuna bo'yicha yoqiladi</span>
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-medium">Gilam yuvish</span>
                    <span className="text-[14px] text-muted-foreground">Tsex, o'lchov, yetkazish</span>
                  </div>
                  <Switch defaultOn label="Gilam yuvish" />
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-medium">Ximchistka</span>
                    <span className="text-[14px] text-muted-foreground">QR, tekshiruv, 10 holat</span>
                  </div>
                  <Switch defaultOn label="Ximchistka" />
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-medium">Cleaning</span>
                    <span className="text-[14px] text-muted-foreground">Brigadalar, jadval</span>
                  </div>
                  <Switch defaultOn label="Cleaning" />
                </div>
              </div>
            </section>
            <section className="flex flex-col gap-3 rounded-[18px] border bg-white p-6">
              <h2 className="text-[18px] font-semibold">Filial</h2>
              <div className="flex items-center gap-3">
                <div className="flex size-9 h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-primary">
                  1
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold">Chilonzor</span>
                  <span className="text-[14px] text-muted-foreground">Asosiy filial · 24 xodim</span>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </main>
    </>
  )
}
