import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import OrdersPage from './pages/OrdersPage'
import OrderDetailPage from './pages/OrderDetailPage'
import TsexPage from './pages/TsexPage'
import GilamNewPage from './pages/GilamNewPage'
import XimNewPage from './pages/XimNewPage'
import XimStatusPage from './pages/XimStatusPage'
import CleaningNewPage from './pages/CleaningNewPage'
import CleaningCalPage from './pages/CleaningCalPage'
import DeliveryPage from './pages/DeliveryPage'
import ClientsPage from './pages/ClientsPage'
import KassaPage from './pages/KassaPage'
import StaffPage from './pages/StaffPage'
import SettingsPage from './pages/SettingsPage'
import SmsPage from './pages/SmsPage'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<Layout />}>
        <Route index element={<DashboardPage />} />
        <Route path="buyurtmalar" element={<OrdersPage />} />
        <Route path="buyurtmalar/:num" element={<OrderDetailPage />} />
        <Route path="gilam/yangi" element={<GilamNewPage />} />
        <Route path="tsex" element={<TsexPage />} />
        <Route path="ximchistka" element={<XimStatusPage />} />
        <Route path="ximchistka/yangi" element={<XimNewPage />} />
        <Route path="cleaning" element={<CleaningCalPage />} />
        <Route path="cleaning/yangi" element={<CleaningNewPage />} />
        <Route path="yetkazish" element={<DeliveryPage />} />
        <Route path="mijozlar" element={<ClientsPage />} />
        <Route path="kassa" element={<KassaPage />} />
        <Route path="xodimlar" element={<StaffPage />} />
        <Route path="sozlamalar" element={<SettingsPage />} />
        <Route path="sms" element={<SmsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
