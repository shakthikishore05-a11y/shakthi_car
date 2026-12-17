import { useEffect, useState } from 'react';
import {
  Activity,
  Calendar,
  Car,
  Database,
  LogOut,
  Mail,
  Plus,
  ShieldCheck,
  Trash2,
  Users,
} from 'lucide-react';
import {
  authService,
  bookingService,
  carService,
  customerService,
  enquiryService,
  formatCurrencyINR,
  healthService,
  resolveImageUrl,
} from '../services/api';

export default function AdminPage() {
  const [token, setToken] = useState(() => localStorage.getItem('apex_admin_token') || '');
  const [admin, setAdmin] = useState(null);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('cars');

  const [health, setHealth] = useState(null);
  const [cars, setCars] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [customers, setCustomers] = useState([]);

  const [showAddCar, setShowAddCar] = useState(false);
  const [newCar, setNewCar] = useState({
    brand: 'BMW',
    model: '',
    year: 2026,
    category: 'new',
    price: '',
    fuel_type: 'Petrol',
    transmission: '8-Speed Automatic',
    mileage: '12.5 km/l',
    engine: '3.0L TwinPower Turbo',
    horsepower: '382 HP',
    top_speed: '250 km/h',
    acceleration: '4.4s (0-100 km/h)',
    description: '',
    features: 'Leather Interior, Adaptive Suspension, 360 Camera',
    featured: false,
  });
  const [carImageFile, setCarImageFile] = useState(null);
  const [actionNotice, setActionNotice] = useState('');

  const loadDashboardData = async () => {
    try {
      const [h, c, b, e, cust] = await Promise.all([
        healthService.check(),
        carService.getAll(),
        bookingService.getAll(),
        enquiryService.getAll(),
        customerService.getAll(),
      ]);
      setHealth(h);
      setCars(c.cars || []);
      setBookings(b.bookings || []);
      setEnquiries(e.enquiries || []);
      setCustomers(cust.customers || []);
    } catch {
      // ignore if token expired
    }
  };

  useEffect(() => {
    healthService.check().then(setHealth).catch(() => {});
    if (token) {
      authService
        .me()
        .then((res) => {
          setAdmin(res.admin);
          loadDashboardData();
        })
        .catch(() => {
          localStorage.removeItem('apex_admin_token');
          setToken('');
          setAdmin(null);
        });
    }
  }, [token]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await authService.login(loginForm);
      localStorage.setItem('apex_admin_token', res.token);
      setToken(res.token);
      setAdmin(res.admin);
    } catch (err) {
      setLoginError(err.response?.data?.message || 'Login failed.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('apex_admin_token');
    setToken('');
    setAdmin(null);
  };

  const handleAddCar = async (e) => {
    e.preventDefault();
    setActionNotice('');
    try {
      const formData = new FormData();
      Object.entries(newCar).forEach(([k, v]) => formData.append(k, String(v)));
      if (carImageFile) {
        formData.append('image', carImageFile);
      }
      await carService.create(formData);
      setActionNotice('Vehicle added to SQLite inventory.');
      setShowAddCar(false);
      setCarImageFile(null);
      setNewCar((prev) => ({ ...prev, model: '', price: '', description: '' }));
      loadDashboardData();
    } catch (err) {
      setActionNotice(err.response?.data?.message || 'Failed to add vehicle.');
    }
  };

  const handleDeleteCar = async (id) => {
    await carService.remove(id);
    loadDashboardData();
  };

  const handleBookingStatus = async (id, status) => {
    await bookingService.updateStatus(id, status);
    loadDashboardData();
  };

  const handleEnquiryStatus = async (id, status) => {
    await enquiryService.updateStatus(id, status);
    loadDashboardData();
  };

  if (!token || !admin) {
    return (
      <div className="pt-32 pb-24 px-4 min-h-screen bg-[#09090B] flex items-center justify-center">
        <div className="w-full max-w-md bg-[#121216] border border-white/15 rounded-3xl p-8 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-[#D91E2A]/15 border border-[#D91E2A]/40 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-6 h-6 text-[#D91E2A]" />
            </div>
            <h1 className="font-display text-2xl font-extrabold text-white">
              Showroom Admin Console
            </h1>
            <p className="text-xs text-zinc-400">
              Authenticate with JWT to manage Inventory, Bookings, Enquiries & Customers
            </p>
          </div>

          {health && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between text-xs text-emerald-300">
              <span className="inline-flex items-center gap-2">
                <Database className="w-4 h-4" /> {health.database}
              </span>
              <span className="font-mono-tech">{health.stats?.cars ?? 0} Cars</span>
            </div>
          )}

          {loginError && (
            <div className="p-3 rounded-xl bg-[#D91E2A]/15 border border-[#D91E2A]/40 text-red-200 text-xs">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5">
                Admin Email
              </label>
              <input
                type="email"
                required
                placeholder="admin@apexmotors.com"
                value={loginForm.email}
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-white/15 text-white text-sm focus:outline-none focus:border-[#D91E2A]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-white/15 text-white text-sm focus:outline-none focus:border-[#D91E2A]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#D91E2A] hover:bg-[#F02835] text-white text-xs font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer"
            >
              Sign In to Console
            </button>
          </form>

          <button
            type="button"
            onClick={() =>
              setLoginForm({ email: 'admin@apexmotors.com', password: 'Admin@123' })
            }
            className="w-full py-2.5 rounded-xl border border-white/10 text-xs text-zinc-400 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
          >
            Autofill Demo Admin Credentials
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 bg-[#09090B] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#D91E2A]">
              APEX Management System
            </span>
            <h1 className="font-display text-3xl font-extrabold text-white mt-1">
              Welcome, {admin.name}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            {health && (
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300">
                <Activity className="w-3.5 h-3.5" /> SQLite Online
              </span>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/15 hover:border-[#D91E2A] text-xs font-semibold text-zinc-200 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 text-[#D91E2A]" /> Logout
            </button>
          </div>
        </div>

        {/* Summary KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { key: 'cars', label: 'Showroom Cars', count: cars.length, icon: Car },
            { key: 'bookings', label: 'Test Drives', count: bookings.length, icon: Calendar },
            { key: 'enquiries', label: 'Enquiries', count: enquiries.length, icon: Mail },
            { key: 'customers', label: 'Customers CRM', count: customers.length, icon: Users },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveTab(item.key)}
                className={`p-5 rounded-2xl border text-left transition-all cursor-pointer ${
                  activeTab === item.key
                    ? 'bg-[#D91E2A]/15 border-[#D91E2A]'
                    : 'bg-[#121216] border-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider text-zinc-400">
                    {item.label}
                  </span>
                  <Icon className="w-4 h-4 text-[#D91E2A]" />
                </div>
                <p className="font-mono-tech text-3xl font-bold text-white mt-2">{item.count}</p>
              </button>
            );
          })}
        </div>

        {actionNotice && (
          <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-sm">
            {actionNotice}
          </div>
        )}

        {/* CARS TAB */}
        {activeTab === 'cars' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-white">Vehicle Inventory</h2>
              <button
                type="button"
                onClick={() => setShowAddCar((p) => !p)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D91E2A] hover:bg-[#F02835] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <Plus className="w-4 h-4" /> {showAddCar ? 'Close Form' : 'Add Vehicle'}
              </button>
            </div>

            {showAddCar && (
              <form
                onSubmit={handleAddCar}
                className="p-6 rounded-2xl bg-[#121216] border border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
              >
                <select
                  value={newCar.brand}
                  onChange={(e) => setNewCar({ ...newCar, brand: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-[#09090B] border border-white/15 text-sm text-white"
                >
                  {['BMW', 'Mercedes-Benz', 'Audi', 'Toyota', 'Hyundai', 'Kia', 'Tata', 'Mahindra', 'Honda'].map(
                    (b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    )
                  )}
                </select>
                <input
                  type="text"
                  required
                  placeholder="Model Name (e.g. X5 M60i)"
                  value={newCar.model}
                  onChange={(e) => setNewCar({ ...newCar, model: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-[#09090B] border border-white/15 text-sm text-white"
                />
                <input
                  type="number"
                  required
                  placeholder="Price in INR"
                  value={newCar.price}
                  onChange={(e) => setNewCar({ ...newCar, price: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-[#09090B] border border-white/15 text-sm text-white"
                />
                <select
                  value={newCar.category}
                  onChange={(e) => setNewCar({ ...newCar, category: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-[#09090B] border border-white/15 text-sm text-white"
                >
                  <option value="new">New Car</option>
                  <option value="used">Used Car</option>
                  <option value="electric">Electric Car</option>
                </select>
                <input
                  type="text"
                  required
                  placeholder="Fuel Type (Petrol / Electric / Hybrid)"
                  value={newCar.fuel_type}
                  onChange={(e) => setNewCar({ ...newCar, fuel_type: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-[#09090B] border border-white/15 text-sm text-white"
                />
                <input
                  type="text"
                  required
                  placeholder="Mileage / Range"
                  value={newCar.mileage}
                  onChange={(e) => setNewCar({ ...newCar, mileage: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-[#09090B] border border-white/15 text-sm text-white"
                />
                <input
                  type="text"
                  placeholder="Description"
                  value={newCar.description}
                  onChange={(e) => setNewCar({ ...newCar, description: e.target.value })}
                  className="sm:col-span-2 px-4 py-2.5 rounded-xl bg-[#09090B] border border-white/15 text-sm text-white"
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setCarImageFile(e.target.files?.[0] || null)}
                  className="px-3 py-2 rounded-xl bg-[#09090B] border border-white/15 text-xs text-zinc-300"
                />
                <button
                  type="submit"
                  className="sm:col-span-2 lg:col-span-3 py-3 rounded-xl bg-[#D91E2A] hover:bg-[#F02835] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Save Vehicle to SQLite
                </button>
              </form>
            )}

            <div className="bg-[#121216] border border-white/10 rounded-2xl overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/5 text-xs uppercase tracking-wider text-zinc-400">
                  <tr>
                    <th className="p-4">Vehicle</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Year</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {cars.map((car) => (
                    <tr key={car.id} className="hover:bg-white/[0.02]">
                      <td className="p-4 flex items-center gap-3">
                        <img
                          src={resolveImageUrl(car.image_url)}
                          alt={car.model}
                          className="w-14 h-10 rounded-lg object-cover bg-zinc-900"
                        />
                        <div>
                          <p className="font-bold text-white">
                            {car.brand} {car.model}
                          </p>
                          <p className="text-xs text-zinc-400">{car.fuel_type}</p>
                        </div>
                      </td>
                      <td className="p-4 uppercase text-xs font-semibold text-zinc-300">
                        {car.category}
                      </td>
                      <td className="p-4 font-mono-tech text-zinc-300">{car.year}</td>
                      <td className="p-4 font-mono-tech text-white">{formatCurrencyINR(car.price)}</td>
                      <td className="p-4">
                        <button
                          type="button"
                          onClick={() => handleDeleteCar(car.id)}
                          className="p-2 rounded-lg bg-white/5 hover:bg-[#D91E2A] text-zinc-400 hover:text-white transition-colors cursor-pointer"
                          title="Delete vehicle"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* BOOKINGS TAB */}
        {activeTab === 'bookings' && (
          <div className="bg-[#121216] border border-white/10 rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/5 text-xs uppercase tracking-wider text-zinc-400">
                <tr>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Model</th>
                  <th className="p-4">Schedule</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {bookings.map((b) => (
                  <tr key={b.id}>
                    <td className="p-4">
                      <p className="font-bold text-white">{b.customer_name}</p>
                      <p className="text-xs text-zinc-400">
                        {b.mobile} • {b.email}
                      </p>
                    </td>
                    <td className="p-4 text-zinc-200">{b.car_model}</td>
                    <td className="p-4 font-mono-tech text-xs text-zinc-300">
                      {b.preferred_date} @ {b.preferred_time}
                    </td>
                    <td className="p-4">
                      <select
                        value={b.status}
                        onChange={(e) => handleBookingStatus(b.id, e.target.value)}
                        className="px-3 py-1.5 rounded-lg bg-[#09090B] border border-white/15 text-xs text-white"
                      >
                        <option value="pending">pending</option>
                        <option value="confirmed">confirmed</option>
                        <option value="completed">completed</option>
                        <option value="cancelled">cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ENQUIRIES TAB */}
        {activeTab === 'enquiries' && (
          <div className="bg-[#121216] border border-white/10 rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/5 text-xs uppercase tracking-wider text-zinc-400">
                <tr>
                  <th className="p-4">Client</th>
                  <th className="p-4">Subject / Vehicle</th>
                  <th className="p-4">Message</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {enquiries.map((enq) => (
                  <tr key={enq.id}>
                    <td className="p-4">
                      <p className="font-bold text-white">{enq.name}</p>
                      <p className="text-xs text-zinc-400">
                        {enq.phone} • {enq.email}
                      </p>
                    </td>
                    <td className="p-4 text-zinc-200">
                      <p className="font-medium">{enq.subject}</p>
                      {enq.car_model && <p className="text-xs text-[#D91E2A]">{enq.car_model}</p>}
                    </td>
                    <td className="p-4 text-xs text-zinc-300 max-w-xs">{enq.message}</td>
                    <td className="p-4">
                      <select
                        value={enq.status}
                        onChange={(e) => handleEnquiryStatus(enq.id, e.target.value)}
                        className="px-3 py-1.5 rounded-lg bg-[#09090B] border border-white/15 text-xs text-white"
                      >
                        <option value="new">new</option>
                        <option value="contacted">contacted</option>
                        <option value="resolved">resolved</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* CUSTOMERS TAB */}
        {activeTab === 'customers' && (
          <div className="bg-[#121216] border border-white/10 rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/5 text-xs uppercase tracking-wider text-zinc-400">
                <tr>
                  <th className="p-4">Customer Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {customers.map((c) => (
                  <tr key={c.id}>
                    <td className="p-4 font-bold text-white">{c.name}</td>
                    <td className="p-4 text-zinc-300">{c.email}</td>
                    <td className="p-4 font-mono-tech text-zinc-300">{c.phone}</td>
                    <td className="p-4 text-xs text-zinc-400">{c.created_at}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
