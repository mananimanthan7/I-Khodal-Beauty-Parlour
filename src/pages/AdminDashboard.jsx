import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const AdminDashboard = () => {
    const [appointments, setAppointments] = useState([]);
    const [filter, setFilter] = useState('All');
    const navigate = useNavigate();

    // ✅ Auth check - no backend needed
    useEffect(() => {
        const isLoggedIn = localStorage.getItem('admin_logged_in');
        if (!isLoggedIn) {
            navigate('/admin');
            return;
        }
        loadAppointments();
    }, [navigate]);

    const loadAppointments = () => {
        const stored = localStorage.getItem('ikhodal_appointments');
        if (stored) {
            setAppointments(JSON.parse(stored));
        } else {
            // Demo data for first time
            const demo = [
                { _id: '1', name: 'Priya Shah', phone: '9876543210', service: 'Hair Color (₹800)', date: new Date().toISOString(), status: 'Pending' },
                { _id: '2', name: 'Rekha Patel', phone: '9123456789', service: 'Facial (₹500)', date: new Date().toISOString(), status: 'Confirmed' },
                { _id: '3', name: 'Meena Joshi', phone: '9988776655', service: 'Waxing (₹300)', date: new Date().toISOString(), status: 'Cancelled' },
            ];
            localStorage.setItem('ikhodal_appointments', JSON.stringify(demo));
            setAppointments(demo);
        }
    };

    const updateStatus = (id, status) => {
        const updated = appointments.map(app => app._id === id ? { ...app, status } : app);
        setAppointments(updated);
        localStorage.setItem('ikhodal_appointments', JSON.stringify(updated));
    };

    const deleteAppointment = (id) => {
        if (!window.confirm('Kya aap is appointment ko delete karna chahte hain?')) return;
        const updated = appointments.filter(app => app._id !== id);
        setAppointments(updated);
        localStorage.setItem('ikhodal_appointments', JSON.stringify(updated));
    };

    const handleLogout = () => {
        localStorage.removeItem('admin_logged_in');
        navigate('/admin');
    };

    const filtered = filter === 'All' ? appointments : appointments.filter(a => a.status === filter);

    const stats = {
        total: appointments.length,
        pending: appointments.filter(a => a.status === 'Pending').length,
        confirmed: appointments.filter(a => a.status === 'Confirmed').length,
        cancelled: appointments.filter(a => a.status === 'Cancelled').length,
    };

    const statusColor = {
        Confirmed: 'bg-green-100 text-green-700',
        Cancelled: 'bg-red-100 text-red-700',
        Pending: 'bg-yellow-100 text-yellow-700',
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-100 shadow-sm px-6 py-4 flex justify-between items-center sticky top-0 z-10">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-rose-500 rounded-xl flex items-center justify-center">
                        <span className="text-white text-lg">💄</span>
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-gray-800">iKHODAL Admin</h1>
                        <p className="text-xs text-gray-400">Beauty Parlour Dashboard</p>
                    </div>
                </div>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleLogout}
                    className="bg-red-50 hover:bg-red-100 text-red-600 font-semibold py-2 px-4 rounded-xl text-sm transition-colors"
                >
                    🚪 Logout
                </motion.button>
            </div>

            <div className="max-w-7xl mx-auto p-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: 'Total', value: stats.total, color: 'from-blue-400 to-blue-600', icon: '📋' },
                        { label: 'Pending', value: stats.pending, color: 'from-yellow-400 to-orange-400', icon: '⏳' },
                        { label: 'Confirmed', value: stats.confirmed, color: 'from-green-400 to-emerald-500', icon: '✅' },
                        { label: 'Cancelled', value: stats.cancelled, color: 'from-red-400 to-rose-500', icon: '❌' },
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className={`bg-gradient-to-br ${stat.color} text-white rounded-2xl p-5 shadow-lg`}
                        >
                            <div className="text-3xl mb-1">{stat.icon}</div>
                            <div className="text-3xl font-bold">{stat.value}</div>
                            <div className="text-sm opacity-80">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Filter Tabs */}
                <div className="flex gap-2 mb-6 flex-wrap">
                    {['All', 'Pending', 'Confirmed', 'Cancelled'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setFilter(tab)}
                            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                                filter === tab
                                    ? 'bg-pink-500 text-white shadow-md'
                                    : 'bg-white text-gray-600 hover:bg-pink-50 border border-gray-200'
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Appointments Table / Cards */}
                {filtered.length === 0 ? (
                    <div className="text-center py-20 text-gray-400">
                        <div className="text-6xl mb-4">📭</div>
                        <p className="text-lg">Koi appointment nahi mili</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {filtered.map((app, i) => (
                            <motion.div
                                key={app._id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:shadow-md transition-shadow"
                            >
                                {/* Client Info */}
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-pink-100 to-rose-100 rounded-full flex items-center justify-center text-pink-500 font-bold text-lg">
                                        {app.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-800">{app.name}</p>
                                        <p className="text-sm text-gray-500">📞 {app.phone}</p>
                                    </div>
                                </div>

                                {/* Service & Date */}
                                <div className="text-sm text-gray-600 md:text-center">
                                    <p className="font-semibold text-gray-800">💇 {app.service}</p>
                                    <p className="text-gray-400">📅 {new Date(app.date).toLocaleDateString('hi-IN')}</p>
                                </div>

                                {/* Status Badge */}
                                <span className={`px-3 py-1 rounded-full text-sm font-semibold w-fit ${statusColor[app.status] || 'bg-gray-100 text-gray-600'}`}>
                                    {app.status}
                                </span>

                                {/* Action Buttons */}
                                <div className="flex gap-2 flex-wrap">
                                    {app.status !== 'Confirmed' && (
                                        <button
                                            onClick={() => updateStatus(app._id, 'Confirmed')}
                                            className="bg-green-50 hover:bg-green-100 text-green-700 font-semibold text-sm px-3 py-2 rounded-xl transition-colors"
                                        >
                                            ✅ Confirm
                                        </button>
                                    )}
                                    {app.status !== 'Cancelled' && (
                                        <button
                                            onClick={() => updateStatus(app._id, 'Cancelled')}
                                            className="bg-yellow-50 hover:bg-yellow-100 text-yellow-700 font-semibold text-sm px-3 py-2 rounded-xl transition-colors"
                                        >
                                            ❌ Cancel
                                        </button>
                                    )}
                                    <button
                                        onClick={() => deleteAppointment(app._id)}
                                        className="bg-red-50 hover:bg-red-100 text-red-600 font-semibold text-sm px-3 py-2 rounded-xl transition-colors"
                                    >
                                        🗑️
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
