import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Pages
import Home           from './pages/Home';
import Login          from './pages/Login';
import Register       from './pages/Register';
import Locations      from './pages/Locations';
import LocationDetail from './pages/LocationDetail';
import MyBookings     from './pages/MyBookings';
import BookingDetail  from './pages/BookingDetail';
import Dashboard      from './pages/Dashboard';

// Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers     from './pages/admin/AdminUsers';
import AdminPayments  from './pages/admin/AdminPayments';

// Owner
import OwnerDashboard   from './pages/owner/OwnerDasboard';
import ManageLocations  from './pages/owner/ManageLocations';
import ManageSlots      from './pages/owner/ManageSlots';

// Auth guard
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
    return (
        <BrowserRouter>
            <Toaster
                position="top-right"
                toastOptions={{
                    duration: 3000,
                    style: {
                        background: '#1a1a2e',
                        color: '#fff',
                        borderRadius: '8px',
                        fontSize: '14px',
                    },
                    success: {
                        iconTheme: {
                            primary: '#F5A623',
                            secondary: '#fff',
                        },
                    },
                }}
            />

            <Routes>
                {/* Public */}
                <Route path="/"         element={<Home />} />
                <Route path="/login"    element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/locations"         element={<Locations />} />
                <Route path="/locations/:id"     element={<LocationDetail />} />

                {/* User protected */}
                <Route path="/dashboard" element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                }/>
                <Route path="/my-bookings" element={
                    <ProtectedRoute>
                        <MyBookings />
                    </ProtectedRoute>
                }/>
                <Route path="/bookings/:id" element={
                    <ProtectedRoute>
                        <BookingDetail />
                    </ProtectedRoute>
                }/>

                {/* Admin protected */}
                <Route path="/admin" element={
                    <ProtectedRoute roles={['ROLE_ADMIN']}>
                        <AdminDashboard />
                    </ProtectedRoute>
                }/>
                <Route path="/admin/users" element={
                    <ProtectedRoute roles={['ROLE_ADMIN']}>
                        <AdminUsers />
                    </ProtectedRoute>
                }/>
                <Route path="/admin/payments" element={
                    <ProtectedRoute roles={['ROLE_ADMIN']}>
                        <AdminPayments />
                    </ProtectedRoute>
                }/>

                {/* Owner protected */}
                <Route path="/owner" element={
                    <ProtectedRoute roles={['ROLE_PARKING_OWNER', 'ROLE_ADMIN']}>
                        <OwnerDashboard />
                    </ProtectedRoute>
                }/>
                <Route path="/owner/locations" element={
                    <ProtectedRoute roles={['ROLE_PARKING_OWNER', 'ROLE_ADMIN']}>
                        <ManageLocations />
                    </ProtectedRoute>
                }/>
                <Route path="/owner/locations/:id/slots" element={
                    <ProtectedRoute roles={['ROLE_PARKING_OWNER', 'ROLE_ADMIN']}>
                        <ManageSlots />
                    </ProtectedRoute>
                }/>

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}