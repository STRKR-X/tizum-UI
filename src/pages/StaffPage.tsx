import { Button } from '@/components/ui/button'
import { StatusBadge } from '../components/StatusBadge'
import { Chip, ChipGroup, useAct } from '../components/interactive'

export default function StaffPage() {
  const act = useAct()
  return (
    <>
      <main className="flex min-w-0 flex-[999_1_600px] flex-col gap-6 px-10 pt-8 pb-10">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-[34px] font-bold tracking-[-0.01em]">Xodimlar</h1>
            <span className="text-[17px] text-muted-foreground">24 ta xodim · 1-filial, Chilonzor</span>
          </div>
          <Button type="button" size="lg" onClick={act("Xodim qo'shish")}>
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
            Xodim qo'shish
          </Button>
        </header>
        <section className="flex flex-col gap-4 rounded-[18px] border bg-white p-6 pb-2.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <ChipGroup as="div" defaultOn={['0']} className="flex flex-wrap gap-2.5">
              <Chip value="0">Hammasi · 24</Chip>
              <Chip value="1">Ofis · 6</Chip>
              <Chip value="2">Tsex · 9</Chip>
              <Chip value="3">Haydovchilar · 4</Chip>
              <Chip value="4">Brigadalar · 5</Chip>
            </ChipGroup>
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
              <span className="sr-only">Ism yoki telefon</span>
              <input
                className="min-w-0 flex-1 border-0 bg-transparent text-base outline-none"
                placeholder="Ism yoki telefon"
                defaultValue=""
              />
            </label>
          </div>
          <div className="-mx-6 my-0 overflow-x-auto">
            <table className="w-full min-w-[760px] border-separate border-spacing-0 overflow-clip text-[15px]">
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="w-[30%] border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle text-[13px] font-medium text-muted-foreground"
                  >
                    Xodim
                  </th>
                  <th
                    scope="col"
                    className="w-[15%] border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-[13px] font-medium text-muted-foreground"
                  >
                    Rol
                  </th>
                  <th
                    scope="col"
                    className="w-[22%] border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-[13px] font-medium text-muted-foreground"
                  >
                    Bo'lim
                  </th>
                  <th
                    scope="col"
                    className="w-[15%] border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-[13px] font-medium text-muted-foreground"
                  >
                    Kirish
                  </th>
                  <th
                    scope="col"
                    className="w-[18%] border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-left align-middle text-[13px] font-medium text-muted-foreground"
                  >
                    Holat
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                  <th
                    scope="row"
                    className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-primary">
                        BT
                      </div>
                      <span className="font-semibold">Bobur Tursunov</span>
                    </div>
                  </th>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                    <StatusBadge tone="b-violet">Rahbar</StatusBadge>
                  </td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Boshqaruv</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Web, mobil</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-left align-middle">
                    <StatusBadge tone="b-green">Ishda</StatusBadge>
                  </td>
                </tr>
                <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                  <th
                    scope="row"
                    className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-primary">
                        DR
                      </div>
                      <span className="font-semibold">Dilshod Rahimov</span>
                    </div>
                  </th>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                    <StatusBadge tone="b-blue">Menejer</StatusBadge>
                  </td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Tsex, cleaning</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Web, mobil</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-left align-middle">
                    <StatusBadge tone="b-green">Ishda</StatusBadge>
                  </td>
                </tr>
                <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                  <th
                    scope="row"
                    className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-primary">
                        MA
                      </div>
                      <span className="font-semibold">Madina Aliyeva</span>
                    </div>
                  </th>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                    <StatusBadge tone="b-teal">Operator</StatusBadge>
                  </td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Qabul</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Web</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-left align-middle">
                    <StatusBadge tone="b-green">Ishda</StatusBadge>
                  </td>
                </tr>
                <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                  <th
                    scope="row"
                    className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-primary">
                        ZS
                      </div>
                      <span className="font-semibold">Zarina Sodiqova</span>
                    </div>
                  </th>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                    <StatusBadge tone="b-teal">Operator</StatusBadge>
                  </td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Qabul</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Web</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-left align-middle">
                    <StatusBadge tone="b-gray">Dam olishda</StatusBadge>
                  </td>
                </tr>
                <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                  <th
                    scope="row"
                    className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-primary">
                        JT
                      </div>
                      <span className="font-semibold">Jasur Toirov</span>
                    </div>
                  </th>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                    <StatusBadge tone="b-gray">Xodim</StatusBadge>
                  </td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Ximchistka tsexi</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Mobil</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-left align-middle">
                    <StatusBadge tone="b-green">Ishda</StatusBadge>
                  </td>
                </tr>
                <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                  <th
                    scope="row"
                    className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-primary">
                        OM
                      </div>
                      <span className="font-semibold">Oybek Mirzayev</span>
                    </div>
                  </th>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                    <StatusBadge tone="b-gray">Xodim</StatusBadge>
                  </td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Gilam tsexi</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Mobil</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-left align-middle">
                    <StatusBadge tone="b-green">Ishda</StatusBadge>
                  </td>
                </tr>
                <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                  <th
                    scope="row"
                    className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-primary">
                        AQ
                      </div>
                      <span className="font-semibold">Azizbek Qodirov</span>
                    </div>
                  </th>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                    <StatusBadge tone="b-gray">Haydovchi</StatusBadge>
                  </td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Yetkazish</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Mobil</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-left align-middle">
                    <StatusBadge tone="b-green">Ishda</StatusBadge>
                  </td>
                </tr>
                <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                  <th
                    scope="row"
                    className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[13px] font-semibold text-primary">
                        SR
                      </div>
                      <span className="font-semibold">Sardor Rahmonov</span>
                    </div>
                  </th>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                    <StatusBadge tone="b-gray">Brigadir</StatusBadge>
                  </td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Cleaning · Brigada 1</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Mobil</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-left align-middle">
                    <StatusBadge tone="b-green">Ishda</StatusBadge>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <div className="flex flex-wrap items-start gap-6">
          <section className="flex min-w-0 flex-[999_1_560px] flex-col gap-2.5 rounded-[18px] border bg-white p-6 pb-2.5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[20px] font-semibold">Rollar va ruxsatlar</h2>
              <a className="text-[15px]" href="#" onClick={act('Tahrirlash')}>
                Tahrirlash
              </a>
            </div>
            <div className="-mx-6 my-0 overflow-x-auto">
              <table className="w-full min-w-[600px] border-separate border-spacing-0 overflow-clip text-[15px]">
                <thead>
                  <tr>
                    <th
                      scope="col"
                      className="w-[40%] border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle text-[13px] font-medium text-muted-foreground"
                    >
                      Ruxsat
                    </th>
                    <th
                      scope="col"
                      className="w-[15%] border-b border-[#F0F1F3] px-3 py-3.5 text-center align-middle text-[13px] font-medium text-muted-foreground"
                    >
                      Rahbar
                    </th>
                    <th
                      scope="col"
                      className="w-[15%] border-b border-[#F0F1F3] px-3 py-3.5 text-center align-middle text-[13px] font-medium text-muted-foreground"
                    >
                      Menejer
                    </th>
                    <th
                      scope="col"
                      className="w-[15%] border-b border-[#F0F1F3] px-3 py-3.5 text-center align-middle text-[13px] font-medium text-muted-foreground"
                    >
                      Operator
                    </th>
                    <th
                      scope="col"
                      className="w-[15%] border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-center align-middle text-[13px] font-medium text-muted-foreground"
                    >
                      Xodim
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <th
                      scope="row"
                      className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                    >
                      Buyurtma yaratish
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-center align-middle">
                      <span className="text-primary">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          aria-hidden="true"
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                      </span>
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-center align-middle">
                      <span className="text-primary">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          aria-hidden="true"
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                      </span>
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-center align-middle">
                      <span className="text-primary">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          aria-hidden="true"
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                      </span>
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-center align-middle">
                      <span className="text-[#D1D5DB]">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path d="M6 12h12" />
                        </svg>
                      </span>
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <th
                      scope="row"
                      className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                    >
                      Narx va chegirmani o'zgartirish
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-center align-middle">
                      <span className="text-primary">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          aria-hidden="true"
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                      </span>
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-center align-middle">
                      <span className="text-primary">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          aria-hidden="true"
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                      </span>
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-center align-middle">
                      <span className="text-[#D1D5DB]">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path d="M6 12h12" />
                        </svg>
                      </span>
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-center align-middle">
                      <span className="text-[#D1D5DB]">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path d="M6 12h12" />
                        </svg>
                      </span>
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <th
                      scope="row"
                      className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                    >
                      Buyurtma holatini o'zgartirish
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-center align-middle">
                      <span className="text-primary">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          aria-hidden="true"
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                      </span>
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-center align-middle">
                      <span className="text-primary">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          aria-hidden="true"
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                      </span>
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-center align-middle">
                      <span className="text-primary">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          aria-hidden="true"
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                      </span>
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-center align-middle">
                      <span className="text-primary">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          aria-hidden="true"
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                      </span>
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <th
                      scope="row"
                      className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                    >
                      Kassani ko'rish
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-center align-middle">
                      <span className="text-primary">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          aria-hidden="true"
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                      </span>
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-center align-middle">
                      <span className="text-primary">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          aria-hidden="true"
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                      </span>
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-center align-middle">
                      <span className="text-primary">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          aria-hidden="true"
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                      </span>
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-center align-middle">
                      <span className="text-[#D1D5DB]">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path d="M6 12h12" />
                        </svg>
                      </span>
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <th
                      scope="row"
                      className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                    >
                      Chiqim qo'shish
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-center align-middle">
                      <span className="text-primary">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          aria-hidden="true"
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                      </span>
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-center align-middle">
                      <span className="text-primary">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          aria-hidden="true"
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                      </span>
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-center align-middle">
                      <span className="text-primary">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          aria-hidden="true"
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                      </span>
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-center align-middle">
                      <span className="text-[#D1D5DB]">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path d="M6 12h12" />
                        </svg>
                      </span>
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <th
                      scope="row"
                      className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                    >
                      Qarzni kechirish
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-center align-middle">
                      <span className="text-primary">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          aria-hidden="true"
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                      </span>
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-center align-middle">
                      <span className="text-[#D1D5DB]">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path d="M6 12h12" />
                        </svg>
                      </span>
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-center align-middle">
                      <span className="text-[#D1D5DB]">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path d="M6 12h12" />
                        </svg>
                      </span>
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-center align-middle">
                      <span className="text-[#D1D5DB]">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path d="M6 12h12" />
                        </svg>
                      </span>
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                    <th
                      scope="row"
                      className="border-b border-[#F0F1F3] px-3 py-3.5 pl-6 text-left align-middle font-normal"
                    >
                      Sozlamalar va xodimlar
                    </th>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-center align-middle">
                      <span className="text-primary">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          aria-hidden="true"
                        >
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                      </span>
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-center align-middle">
                      <span className="text-[#D1D5DB]">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path d="M6 12h12" />
                        </svg>
                      </span>
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-center align-middle">
                      <span className="text-[#D1D5DB]">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path d="M6 12h12" />
                        </svg>
                      </span>
                    </td>
                    <td className="border-b border-[#F0F1F3] px-3 py-3.5 pr-6 text-center align-middle">
                      <span className="text-[#D1D5DB]">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path d="M6 12h12" />
                        </svg>
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}
