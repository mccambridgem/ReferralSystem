import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ReferralQueue from './pages/ReferralQueue';
import ReferralDetail from './pages/ReferralDetail';
import PhoneIntake from './pages/PhoneIntake';
import OnlineBooking from './pages/OnlineBooking';
import Dashboard from './pages/Dashboard';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/queue" replace />} />
        <Route path="/queue" element={<ReferralQueue />} />
        <Route path="/referral/:id" element={<ReferralDetail />} />
        <Route path="/intake" element={<PhoneIntake />} />
        <Route path="/booking" element={<OnlineBooking />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Route>
    </Routes>
  );
}
