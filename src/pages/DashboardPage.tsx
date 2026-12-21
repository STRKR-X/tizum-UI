import { Link } from 'react-router-dom'
import { StatusBadge } from '../components/StatusBadge'
import { Seg, useAct } from '../components/interactive'

export default function DashboardPage() {
  const act = useAct()
  return (
    <>
      <main className="flex min-w-0 flex-[999_1_600px] flex-col gap-6 px-10 pt-8 pb-10">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-[34px] font-bold tracking-[-0.01em]">Korxona boshqaruvi</h1>
            <span className="text-[17px] text-muted-foreground">Shanba, 19-dekabr · 1-filial, Chilonzor</span>
          </div>
          <Seg items={[<>Bugun</>, <>Hafta</>, <>Oy</>]} defaultIndex={0} />
        </header>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-5">
          <div className="flex flex-col gap-2 rounded-[18px] border bg-white p-6">
            <span className="text-[14px] font-medium text-muted-foreground">Bugungi tushum</span>
            <span className="text-[28px] font-bold tracking-[-0.01em]">4 850 000</span>
            <span className="flex flex-wrap items-center gap-2 text-[14px] text-muted-foreground">
              <StatusBadge tone="b-green">+12%</StatusBadge> kechagidan
            </span>
          </div>
          <div className="flex flex-col gap-2 rounded-[18px] border bg-white p-6">
            <span className="text-[14px] font-medium text-muted-foreground">Yangi buyurtmalar</span>
            <span className="text-[28px] font-bold tracking-[-0.01em]">23</span>
            <span className="flex flex-wrap items-center gap-2 text-[14px] text-muted-foreground">
              Gilam 12 · Ximchistka 8 · Cleaning 3
            </span>
          </div>
          <div className="flex flex-col gap-2 rounded-[18px] border bg-white p-6">
            <span className="text-[14px] font-medium text-muted-foreground">Tayyor, olib ketilmagan</span>
            <span className="text-[28px] font-bold tracking-[-0.01em]">14</span>
            <span className="flex flex-wrap items-center gap-2 text-[14px] text-muted-foreground">
              <StatusBadge tone="b-amber">5 tasi 3 kundan ortiq</StatusBadge>
            </span>
          </div>
          <div className="flex flex-col gap-2 rounded-[18px] border bg-white p-6">
            <span className="text-[14px] font-medium text-muted-foreground">Mijozlar qarzi</span>
            <span className="text-[28px] font-bold tracking-[-0.01em]">3 120 000</span>
            <span className="flex flex-wrap items-center gap-2 text-[14px] text-muted-foreground">37 ta mijozda</span>
          </div>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
          <div className="flex flex-col gap-3.5 rounded-[18px] border bg-white p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[18px] font-semibold">
                <span className="inline-flex items-center gap-2">
                  <span className="inline-block size-2 shrink-0 rounded-full bg-primary" />
                  Gilam
                </span>
              </span>
              <span className="text-[14px] text-muted-foreground">12 ta yangi</span>
            </div>
            <span className="text-[24px] font-bold">
              2 100 000 <span className="text-[15px] font-medium text-muted-foreground">so'm</span>
            </span>
            <div className="h-1.5 overflow-hidden rounded-[3px] bg-[#EEF0F2]">
              <i className="block h-full w-[43%] rounded-[3px] bg-primary" />
            </div>
            <div className="flex items-center justify-between gap-3 text-[14px] text-muted-foreground">
              <span>
                Jarayonda: <b className="font-semibold text-foreground">79</b>
              </span>
              <span>
                Tayyor: <b className="font-semibold text-foreground">9</b>
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-3.5 rounded-[18px] border bg-white p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[18px] font-semibold">
                <span className="inline-flex items-center gap-2">
                  <span className="inline-block size-2 shrink-0 rounded-full bg-[#7C4DDB]" />
                  Ximchistka
                </span>
              </span>
              <span className="text-[14px] text-muted-foreground">8 ta yangi</span>
            </div>
            <span className="text-[24px] font-bold">
              1 400 000 <span className="text-[15px] font-medium text-muted-foreground">so'm</span>
            </span>
            <div className="h-1.5 overflow-hidden rounded-[3px] bg-[#EEF0F2]">
              <i className="block h-full w-[29%] rounded-[3px] bg-[#7C4DDB]" />
            </div>
            <div className="flex items-center justify-between gap-3 text-[14px] text-muted-foreground">
              <span>
                Jarayonda: <b className="font-semibold text-foreground">41</b>
              </span>
              <span>
                Tayyor: <b className="font-semibold text-foreground">5</b>
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-3.5 rounded-[18px] border bg-white p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[18px] font-semibold">
                <span className="inline-flex items-center gap-2">
                  <span className="inline-block size-2 shrink-0 rounded-full bg-[#2F6FE4]" />
                  Cleaning
                </span>
              </span>
              <span className="text-[14px] text-muted-foreground">3 ta yangi</span>
            </div>
            <span className="text-[24px] font-bold">
              1 350 000 <span className="text-[15px] font-medium text-muted-foreground">so'm</span>
            </span>
            <div className="h-1.5 overflow-hidden rounded-[3px] bg-[#EEF0F2]">
              <i className="block h-full w-[28%] rounded-[3px] bg-[#2F6FE4]" />
            </div>
            <div className="flex items-center justify-between gap-3 text-[14px] text-muted-foreground">
              <span>
                Jarayonda: <b className="font-semibold text-foreground">4</b>
              </span>
              <span>
                Tayyor: <b className="font-semibold text-foreground">2</b>
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-start gap-5">
          <section className="flex min-w-0 flex-[1_1_420px] flex-col gap-2 rounded-[18px] border bg-white p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[20px] font-semibold">Diqqat talab qiladi · 5</h2>
              <Link to="/buyurtmalar" className="text-[15px]">
                Hammasi
              </Link>
            </div>
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                <div className="flex items-start gap-3">
                  <span className="mt-[7px] inline-block size-2 shrink-0 rounded-full bg-[#E53935]" />
                  <div className="flex flex-col gap-0.5">
                    <span className="font-medium">#1024 · Ko'ylak qayta tozalashga qaytdi</span>
                    <span className="text-[14px] text-muted-foreground">Ximchistka · sifat nazorati: dog' qolgan</span>
                  </div>
                </div>
                <Link to="/ximchistka" className="text-[14px] whitespace-nowrap">
                  Ochish
                </Link>
              </div>
              <div className="flex items-center justify-between gap-3 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                <div className="flex items-start gap-3">
                  <span className="mt-[7px] inline-block size-2 shrink-0 rounded-full bg-[#E53935]" />
                  <div className="flex flex-col gap-0.5">
                    <span className="font-medium">Brigada 2 kechikmoqda · 25 daqiqa</span>
                    <span className="text-[14px] text-muted-foreground">Cleaning #2039 · Sergeli, 7-mavze</span>
                  </div>
                </div>
                <a className="text-[14px] whitespace-nowrap" href="#" onClick={act("Qo'ng'iroq")}>
                  Qo'ng'iroq
                </a>
              </div>
              <div className="flex items-center justify-between gap-3 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                <div className="flex items-start gap-3">
                  <span className="mt-[7px] inline-block size-2 shrink-0 rounded-full bg-[#F59E0B]" />
                  <div className="flex flex-col gap-0.5">
                    <span className="font-medium">#1028 · muddati bugun tugaydi</span>
                    <span className="text-[14px] text-muted-foreground">Gilam · hali quritishda</span>
                  </div>
                </div>
                <Link to="/ximchistka" className="text-[14px] whitespace-nowrap">
                  Ochish
                </Link>
              </div>
              <div className="flex items-center justify-between gap-3 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                <div className="flex items-start gap-3">
                  <span className="mt-[7px] inline-block size-2 shrink-0 rounded-full bg-[#F59E0B]" />
                  <div className="flex flex-col gap-0.5">
                    <span className="font-medium">Rustam Aliyev · limit to'ldi</span>
                    <span className="text-[14px] text-muted-foreground">Yetkazish · olib kelish 10/10</span>
                  </div>
                </div>
                <Link to="/yetkazish" className="text-[14px] whitespace-nowrap">
                  Yetkazish
                </Link>
              </div>
              <div className="flex items-center justify-between gap-3 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                <div className="flex items-start gap-3">
                  <span className="mt-[7px] inline-block size-2 shrink-0 rounded-full bg-[#F59E0B]" />
                  <div className="flex flex-col gap-0.5">
                    <span className="font-medium">4 mijozning qarzi 30 kundan oshdi</span>
                    <span className="text-[14px] text-muted-foreground">Jami 760 000 so'm</span>
                  </div>
                </div>
                <Link to="/sms" className="text-[14px] whitespace-nowrap">
                  Eslatma yuborish
                </Link>
              </div>
            </div>
          </section>
          <section className="flex min-w-0 flex-[1_1_420px] flex-col gap-4.5 rounded-[18px] border bg-white p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[20px] font-semibold">Tsex holati · Gilam</h2>
              <span className="text-[15px] text-muted-foreground">79 ta gilam</span>
            </div>
            <div className="grid grid-cols-[130px_minmax(0,1fr)_40px] items-center gap-3.5 text-[15px]">
              <span>Qabul qilindi</span>
              <div className="h-2.5 overflow-hidden rounded-[5px] bg-[#EEF0F2]">
                <i className="block h-full w-[82%] rounded-[3px] bg-primary" />
              </div>
              <span className="text-right font-semibold">18</span>
            </div>
            <div className="grid grid-cols-[130px_minmax(0,1fr)_40px] items-center gap-3.5 text-[15px]">
              <span>O'lchandi</span>
              <div className="h-2.5 overflow-hidden rounded-[5px] bg-[#EEF0F2]">
                <i className="block h-full w-[41%] rounded-[3px] bg-primary" />
              </div>
              <span className="text-right font-semibold">9</span>
            </div>
            <div className="grid grid-cols-[130px_minmax(0,1fr)_40px] items-center gap-3.5 text-[15px]">
              <span>Yuvilmoqda</span>
              <div className="h-2.5 overflow-hidden rounded-[5px] bg-[#EEF0F2]">
                <i className="block h-full w-[64%] rounded-[3px] bg-primary" />
              </div>
              <span className="text-right font-semibold">14</span>
            </div>
            <div className="grid grid-cols-[130px_minmax(0,1fr)_40px] items-center gap-3.5 text-[15px]">
              <span>Quritilmoqda</span>
              <div className="h-2.5 overflow-hidden rounded-[5px] bg-[#EEF0F2]">
                <i className="block h-full w-full rounded-[3px] bg-[#F59E0B]" />
              </div>
              <span className="text-right font-semibold">22</span>
            </div>
            <div className="grid grid-cols-[130px_minmax(0,1fr)_40px] items-center gap-3.5 text-[15px]">
              <span>Qadoqlandi</span>
              <div className="h-2.5 overflow-hidden rounded-[5px] bg-[#EEF0F2]">
                <i className="block h-full w-[32%] rounded-[3px] bg-primary" />
              </div>
              <span className="text-right font-semibold">7</span>
            </div>
            <div className="grid grid-cols-[130px_minmax(0,1fr)_40px] items-center gap-3.5 text-[15px]">
              <span>Tayyor</span>
              <div className="h-2.5 overflow-hidden rounded-[5px] bg-[#EEF0F2]">
                <i className="block h-full w-[41%] rounded-[3px] bg-[#18794E]" />
              </div>
              <span className="text-right font-semibold">9</span>
            </div>
            <span className="text-[14px] text-muted-foreground">
              Quritish bosqichida navbat ko'p · o'rtacha 2,4 kun
            </span>
          </section>
        </div>
        <section className="flex flex-col gap-2 rounded-[18px] border bg-white p-6 pb-2.5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[20px] font-semibold">So'nggi to'lovlar</h2>
            <Link to="/kassa" className="text-[15px]">
              Kassaga o'tish
            </Link>
          </div>
          <div className="-mx-6 my-0 overflow-x-auto px-3 py-0">
            <table className="w-full min-w-[640px] border-separate border-spacing-0 overflow-clip text-[15px]">
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="w-[10%] border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-[13px] font-medium text-muted-foreground"
                  >
                    Vaqt
                  </th>
                  <th
                    scope="col"
                    className="w-[38%] border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-[13px] font-medium text-muted-foreground"
                  >
                    Buyurtma
                  </th>
                  <th
                    scope="col"
                    className="w-[20%] border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-[13px] font-medium text-muted-foreground"
                  >
                    Yo'nalish
                  </th>
                  <th
                    scope="col"
                    className="w-[14%] border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-[13px] font-medium text-muted-foreground"
                  >
                    Usul
                  </th>
                  <th
                    scope="col"
                    className="w-[18%] border-b border-[#F0F1F3] px-3 py-3.5 text-right align-middle text-[13px] font-medium text-muted-foreground"
                  >
                    Summa
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-muted-foreground">
                    14:52
                  </td>
                  <th className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle font-normal" scope="row">
                    <b className="font-semibold">#1051</b> · Lola Saidova
                  </th>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                    <span className="inline-flex items-center gap-2">
                      <span className="inline-block size-2 shrink-0 rounded-full bg-primary" />
                      Gilam
                    </span>
                  </td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Naqd</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-right align-middle font-semibold">
                    +180 000
                  </td>
                </tr>
                <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-muted-foreground">
                    14:31
                  </td>
                  <th className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle font-normal" scope="row">
                    <b className="font-semibold">#1024</b> · Azizbek Karimov
                  </th>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                    <span className="inline-flex items-center gap-2">
                      <span className="inline-block size-2 shrink-0 rounded-full bg-[#7C4DDB]" />
                      Ximchistka
                    </span>
                  </td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Karta</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-right align-middle font-semibold">
                    +50 000
                  </td>
                </tr>
                <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-muted-foreground">
                    13:58
                  </td>
                  <th className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle font-normal" scope="row">
                    <b className="font-semibold">#2041</b> · Nodira Usmonova
                  </th>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                    <span className="inline-flex items-center gap-2">
                      <span className="inline-block size-2 shrink-0 rounded-full bg-[#2F6FE4]" />
                      Cleaning
                    </span>
                  </td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Karta</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-right align-middle font-semibold">
                    +880 000
                  </td>
                </tr>
                <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-muted-foreground">
                    13:12
                  </td>
                  <th className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle font-normal" scope="row">
                    <b className="font-semibold">#1046</b> · Sardor Aliyev
                  </th>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                    <span className="inline-flex items-center gap-2">
                      <span className="inline-block size-2 shrink-0 rounded-full bg-primary" />
                      Gilam
                    </span>
                  </td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Naqd</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-right align-middle font-semibold">
                    +190 000
                  </td>
                </tr>
                <tr className="transition-colors hover:bg-[#FAFBFC] [&:last-child>*]:border-b-0">
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle text-muted-foreground">
                    12:40
                  </td>
                  <th className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle font-normal" scope="row">
                    <b className="font-semibold">#1019</b> · Kamola Yusupova
                  </th>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">
                    <span className="inline-flex items-center gap-2">
                      <span className="inline-block size-2 shrink-0 rounded-full bg-[#7C4DDB]" />
                      Ximchistka
                    </span>
                  </td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-left align-middle">Naqd</td>
                  <td className="border-b border-[#F0F1F3] px-3 py-3.5 text-right align-middle font-semibold">
                    +65 000
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  )
}
