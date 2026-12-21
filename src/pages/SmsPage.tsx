import { Button } from '@/components/ui/button'
import { StatusBadge } from '../components/StatusBadge'
import { Switch, useAct } from '../components/interactive'

export default function SmsPage() {
  const act = useAct()
  return (
    <>
      <main className="flex min-w-0 flex-[999_1_600px] flex-col gap-6 px-10 pt-8 pb-10">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-[34px] font-bold tracking-[-0.01em]">SMS va Telegram</h1>
            <span className="text-[17px] text-muted-foreground">Avtomatik xabarlar · balans: 4 820 SMS</span>
          </div>
          <Button type="button" variant="outline" size="lg" onClick={act("Balansni to'ldirish")}>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            Balansni to'ldirish
          </Button>
        </header>
        <div className="flex flex-wrap items-start gap-6">
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-5">
            <section className="flex flex-col gap-3.5 rounded-[18px] border bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <span className="text-[17px] font-semibold">Qabul qilindi</span>
                  <span className="text-[14px] text-muted-foreground">Buyurtma saqlanganda</span>
                </div>
                <div className="flex gap-4.5 text-[15px]">
                  <span className="flex items-center gap-2">
                    SMS <Switch defaultOn label="Qabul qilindi SMS" />
                  </span>
                  <span className="flex items-center gap-2">
                    Telegram <Switch defaultOn label="Qabul qilindi Telegram" />
                  </span>
                </div>
              </div>
              <div className="rounded-[12px] bg-[#F7F8FA] px-4 py-3.5 text-[15px] leading-[1.55]">
                Hurmatli{' '}
                <span className="font-medium text-primary">
                  {'{'}mijoz{'}'}
                </span>
                , buyurtmangiz №
                <span className="font-medium text-primary">
                  {'{'}raqam{'}'}
                </span>{' '}
                qabul qilindi.{' '}
                <span className="font-medium text-primary">
                  {'{'}soni{'}'}
                </span>{' '}
                ta buyum,{' '}
                <span className="font-medium text-primary">
                  {'{'}summa{'}'}
                </span>{' '}
                so'm. Tayyor bo'ladi:{' '}
                <span className="font-medium text-primary">
                  {'{'}sana{'}'}
                </span>
                . Holatni kuzatish:{' '}
                <span className="font-medium text-primary">
                  {'{'}havola{'}'}
                </span>
              </div>
            </section>
            <section className="flex flex-col gap-3.5 rounded-[18px] border bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <span className="text-[17px] font-semibold">Buyurtma tayyor</span>
                  <span className="text-[14px] text-muted-foreground">Holat «Tayyor» bo'lganda</span>
                </div>
                <div className="flex gap-4.5 text-[15px]">
                  <span className="flex items-center gap-2">
                    SMS <Switch defaultOn label="Buyurtma tayyor SMS" />
                  </span>
                  <span className="flex items-center gap-2">
                    Telegram <Switch defaultOn label="Buyurtma tayyor Telegram" />
                  </span>
                </div>
              </div>
              <div className="rounded-[12px] bg-[#F7F8FA] px-4 py-3.5 text-[15px] leading-[1.55]">
                <span className="font-medium text-primary">
                  {'{'}mijoz{'}'}
                </span>
                , №
                <span className="font-medium text-primary">
                  {'{'}raqam{'}'}
                </span>{' '}
                buyurtmangiz tayyor. Qoldiq:{' '}
                <span className="font-medium text-primary">
                  {'{'}qoldiq{'}'}
                </span>{' '}
                so'm. Yetkazib berish uchun javob yozing yoki{' '}
                <span className="font-medium text-primary">
                  {'{'}telefon{'}'}
                </span>{' '}
                ga qo'ng'iroq qiling.
              </div>
            </section>
            <section className="flex flex-col gap-3.5 rounded-[18px] border bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <span className="text-[17px] font-semibold">Qarz eslatmasi</span>
                  <span className="text-[14px] text-muted-foreground">Har 7 kunda, qarz bo'lsa</span>
                </div>
                <div className="flex gap-4.5 text-[15px]">
                  <span className="flex items-center gap-2">
                    SMS <Switch defaultOn label="Qarz eslatmasi SMS" />
                  </span>
                  <span className="flex items-center gap-2">
                    Telegram <Switch label="Qarz eslatmasi Telegram" />
                  </span>
                </div>
              </div>
              <div className="rounded-[12px] bg-[#F7F8FA] px-4 py-3.5 text-[15px] leading-[1.55]">
                <span className="font-medium text-primary">
                  {'{'}mijoz{'}'}
                </span>
                , sizda{' '}
                <span className="font-medium text-primary">
                  {'{'}qarz{'}'}
                </span>{' '}
                so'm to'lanmagan qoldiq bor (№
                <span className="font-medium text-primary">
                  {'{'}raqam{'}'}
                </span>
                ). To'lov: naqd, karta yoki{' '}
                <span className="font-medium text-primary">
                  {'{'}havola{'}'}
                </span>
                .
              </div>
            </section>
            <section className="flex flex-col gap-3.5 rounded-[18px] border bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <span className="text-[17px] font-semibold">Brigada yo'lda</span>
                  <span className="text-[14px] text-muted-foreground">Cleaning · brigada yo'lga chiqqanda</span>
                </div>
                <div className="flex gap-4.5 text-[15px]">
                  <span className="flex items-center gap-2">
                    SMS <Switch defaultOn label="Brigada yo'lda SMS" />
                  </span>
                  <span className="flex items-center gap-2">
                    Telegram <Switch defaultOn label="Brigada yo'lda Telegram" />
                  </span>
                </div>
              </div>
              <div className="rounded-[12px] bg-[#F7F8FA] px-4 py-3.5 text-[15px] leading-[1.55]">
                <span className="font-medium text-primary">
                  {'{'}mijoz{'}'}
                </span>
                ,{' '}
                <span className="font-medium text-primary">
                  {'{'}brigada{'}'}
                </span>{' '}
                sizga yo'lga chiqdi. Taxminiy yetib kelish:{' '}
                <span className="font-medium text-primary">
                  {'{'}vaqt{'}'}
                </span>
                .
              </div>
            </section>
          </div>
          <aside className="flex max-w-[400px] flex-[1_1_320px] flex-col gap-1.5 rounded-[18px] border bg-white p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[18px] font-semibold">So'nggi xabarlar</h2>
              <a className="text-[15px]" href="#" onClick={act('Hammasi')}>
                Hammasi
              </a>
            </div>
            <div>
              <div className="flex flex-col items-stretch justify-between gap-1 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-medium">Qabul qilindi</span>
                  <span className="text-[14px] text-muted-foreground">14:53 · SMS</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[14px] text-muted-foreground">+998 93 *** 20 08</span>
                  <StatusBadge tone="b-green">Yetkazildi</StatusBadge>
                </div>
              </div>
              <div className="flex flex-col items-stretch justify-between gap-1 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-medium">Qabul qilindi</span>
                  <span className="text-[14px] text-muted-foreground">14:32 · Telegram</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[14px] text-muted-foreground">+998 90 *** 45 67</span>
                  <StatusBadge tone="b-green">O'qildi</StatusBadge>
                </div>
              </div>
              <div className="flex flex-col items-stretch justify-between gap-1 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-medium">Buyurtma tayyor</span>
                  <span className="text-[14px] text-muted-foreground">14:10 · SMS</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[14px] text-muted-foreground">+998 91 *** 76 12</span>
                  <StatusBadge tone="b-green">Yetkazildi</StatusBadge>
                </div>
              </div>
              <div className="flex flex-col items-stretch justify-between gap-1 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-medium">Brigada yo'lda</span>
                  <span className="text-[14px] text-muted-foreground">13:40 · SMS</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[14px] text-muted-foreground">+998 90 *** 31 14</span>
                  <StatusBadge tone="b-green">Yetkazildi</StatusBadge>
                </div>
              </div>
              <div className="flex flex-col items-stretch justify-between gap-1 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-medium">Qarz eslatmasi</span>
                  <span className="text-[14px] text-muted-foreground">12:00 · SMS</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[14px] text-muted-foreground">+998 99 *** 02 33</span>
                  <StatusBadge tone="b-red">Xato · raqam o'chiq</StatusBadge>
                </div>
              </div>
              <div className="flex flex-col items-stretch justify-between gap-1 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-medium">Buyurtma tayyor</span>
                  <span className="text-[14px] text-muted-foreground">11:15 · Telegram</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[14px] text-muted-foreground">+998 94 *** 55 90</span>
                  <StatusBadge tone="b-green">O'qildi</StatusBadge>
                </div>
              </div>
              <div className="flex flex-col items-stretch justify-between gap-1 border-b border-[#F0F1F3] py-3 text-[15px] last:border-b-0">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-medium">Qarz eslatmasi</span>
                  <span className="text-[14px] text-muted-foreground">10:02 · SMS</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[14px] text-muted-foreground">+998 97 *** 18 40</span>
                  <StatusBadge tone="b-green">Yetkazildi</StatusBadge>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </>
  )
}
