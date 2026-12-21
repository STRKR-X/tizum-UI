import { useId } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

export default function LogoutModal({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const navigate = useNavigate()
  const allId = useId()

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="gap-5 rounded-[20px] p-7 sm:max-w-[440px]">
        <AlertDialogHeader className="gap-2 text-left sm:text-left">
          <span className="mb-3 flex size-[52px] items-center justify-center rounded-[14px] bg-danger-soft text-destructive">
            <LogOut className="size-[26px]" strokeWidth={1.8} />
          </span>
          <AlertDialogTitle className="text-[22px] font-bold">Tizimdan chiqasizmi?</AlertDialogTitle>
          <AlertDialogDescription className="text-base leading-relaxed">
            Bobur Tursunov, qayta kirish uchun telefon raqam va parol kerak bo'ladi.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="flex items-center gap-2.5">
          <Checkbox id={allId} className="size-5 cursor-pointer" />
          <Label htmlFor={allId} className="cursor-pointer text-[15px] font-normal">Barcha qurilmalardan chiqish</Label>
        </div>
        <AlertDialogFooter className="grid grid-cols-2 gap-3 sm:grid-cols-2">
          <AlertDialogCancel size="lg">Bekor qilish</AlertDialogCancel>
          <AlertDialogAction variant="destructive" size="lg" onClick={() => navigate('/login')}>
            Chiqish
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
