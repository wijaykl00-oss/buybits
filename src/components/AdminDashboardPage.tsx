import React, { useState, useEffect, useCallback, useMemo, useDeferredValue, useRef } from 'react';
import {
  ShieldCheck,
  FileImage,
  LogOut,
  Search,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
  ZoomIn,
  ZoomOut,
  X,
  Lock,
  User as UserIcon,
  Menu,
  Eye,
  Maximize2,
  History,
} from 'lucide-react';
import { Order, AdminAuditLog } from '../types';
import { formatIdr } from '../data/products';
import { formatUsdt } from '../services/currencyService';

const ADMIN_TOKEN_STORAGE_KEY = 'buybits_admin_session_token';

type FilterTab = 'ALL' | 'PENDING' | 'REVIEW' | 'PAID' | 'REJECTED';

interface AdminStats {
  waitingVerification: number;
  approvedPayments: number;
  rejectedPayments: number;
}

interface AdminUser {
  id: string;
  username: string;
  role: 'ADMIN';
}

export const AdminDashboardPage: React.FC = () => {
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState<AdminStats>({
    waitingVerification: 0,
    approvedPayments: 0,
    rejectedPayments: 0,
  });
  const [auditLogs, setAuditLogs] = useState<AdminAuditLog[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  const [filterTab, setFilterTab] = useState<FilterTab>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [visibleLimit, setVisibleLimit] = useState(25);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const inFlightFetchRef = useRef(false);

  // Image Zoom / Lightbox State
  const [zoomScale, setZoomScale] = useState(1);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Action Dialog States
  const [confirmApproveOrder, setConfirmApproveOrder] = useState<Order | null>(null);
  const [rejectModalOrder, setRejectModalOrder] = useState<Order | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [actionLoading, setActionLoading] = useState(false);
  const [actionFeedback, setActionFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const getAuthHeaders = (): HeadersInit => {
    const token =
      typeof sessionStorage !== 'undefined'
        ? sessionStorage.getItem(ADMIN_TOKEN_STORAGE_KEY)
        : null;
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const verifySession = useCallback(async () => {
    setAuthChecking(true);
    try {
      const res = await fetch('/api/admin/me', {
        headers: getAuthHeaders(),
        credentials: 'include',
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.admin?.role === 'ADMIN') {
          setAdminUser(data.admin);
          return;
        }
      }
      setAdminUser(null);
    } catch {
      setAdminUser(null);
    } finally {
      setAuthChecking(false);
    }
  }, []);

  const fetchOrders = useCallback(async () => {
    if (!adminUser || inFlightFetchRef.current) return;
    inFlightFetchRef.current = true;
    setIsLoadingData(true);
    setDataError(null);
    try {
      const res = await fetch('/api/admin/orders', {
        headers: getAuthHeaders(),
        credentials: 'include',
      });
      if (res.status === 401 || res.status === 403) {
        setAdminUser(null);
        if (typeof sessionStorage !== 'undefined') {
          sessionStorage.removeItem(ADMIN_TOKEN_STORAGE_KEY);
        }
        return;
      }
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Gagal memuat data pesanan.');
      }
      const fetchedOrders: Order[] = data.orders || [];
      setOrders(fetchedOrders);
      if (data.stats) {
        setStats(data.stats);
      }
      if (Array.isArray(data.auditLogs)) {
        setAuditLogs(data.auditLogs);
      }
      // Keep selected order synced if currently open
      setSelectedOrder((prev) =>
        prev ? fetchedOrders.find((o) => o.id === prev.id) || prev : null
      );
    } catch (err: any) {
      setDataError(err?.message || 'Gagal menghubungi server admin.');
    } finally {
      inFlightFetchRef.current = false;
      setIsLoadingData(false);
    }
  }, [adminUser]);

  useEffect(() => {
    verifySession();
  }, [verifySession]);

  useEffect(() => {
    if (!adminUser) return;
    fetchOrders();
    const timer = setInterval(() => {
      if (typeof document === 'undefined' || document.visibilityState === 'visible') {
        fetchOrders();
      }
    }, 10000); // Auto-refresh every 10s only when tab is active
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        fetchOrders();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [adminUser, fetchOrders]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsLoggingIn(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Login admin gagal.');
      }
      if (data.token && typeof sessionStorage !== 'undefined') {
        sessionStorage.setItem(ADMIN_TOKEN_STORAGE_KEY, data.token);
      }
      setAdminUser(data.admin);
      setPassword('');
    } catch (err: any) {
      setLoginError(err?.message || 'Gagal login ke Buybits Admin.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST', credentials: 'include' });
    } catch {
      // ignore network error on logout
    }
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.removeItem(ADMIN_TOKEN_STORAGE_KEY);
    }
    setAdminUser(null);
    setSelectedOrder(null);
    setOrders([]);
  };

  const handleApprovePayment = async (order: Order) => {
    setActionLoading(true);
    setActionFeedback(null);
    try {
      const res = await fetch(`/api/admin/orders/${encodeURIComponent(order.id)}/approve`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        credentials: 'include',
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Gagal menerima pembayaran.');
      }
      setConfirmApproveOrder(null);
      setActionFeedback({
        type: 'success',
        message: data.message || `Pembayaran #${order.orderNumber} diterima (PAID).`,
      });
      await fetchOrders();
    } catch (err: any) {
      setConfirmApproveOrder(null);
      setActionFeedback({
        type: 'error',
        message: err?.message || 'Gagal memproses persetujuan pembayaran.',
      });
      await fetchOrders();
    } finally {
      setActionLoading(false);
    }
  };

  const handleRejectPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectModalOrder) return;
    if (!rejectReason.trim()) return;

    setActionLoading(true);
    setActionFeedback(null);
    try {
      const res = await fetch(
        `/api/admin/orders/${encodeURIComponent(rejectModalOrder.id)}/reject`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...getAuthHeaders(),
          },
          credentials: 'include',
          body: JSON.stringify({ reason: rejectReason.trim() }),
        }
      );
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Gagal menolak pembayaran.');
      }
      setRejectModalOrder(null);
      setRejectReason('');
      setActionFeedback({
        type: 'success',
        message: data.message || `Pembayaran #${rejectModalOrder.orderNumber} ditolak.`,
      });
      await fetchOrders();
    } catch (err: any) {
      setActionFeedback({
        type: 'error',
        message: err?.message || 'Gagal memproses penolakan pembayaran.',
      });
      await fetchOrders();
    } finally {
      setActionLoading(false);
    }
  };

  // Only show orders that have uploaded payment proof
  const proofOrders = useMemo(
    () => orders.filter((o) => Boolean(o.paymentProof)),
    [orders]
  );

  const filteredOrders = useMemo(() => {
    const q = deferredSearchQuery.trim().toLowerCase();
    return proofOrders.filter((order) => {
      const matchesSearch =
        !q ||
        order.orderNumber.toLowerCase().includes(q) ||
        order.id.toLowerCase().includes(q) ||
        (order.customerName || '').toLowerCase().includes(q);

      if (!matchesSearch) return false;

      const valStatus = order.paymentProof?.validation?.status;
      if (filterTab === 'ALL') return true;
      if (filterTab === 'PENDING') return order.status === 'PENDING';
      if (filterTab === 'REVIEW') return order.status === 'PENDING' && valStatus === 'REVIEW';
      if (filterTab === 'PAID') return order.status === 'PAID' || order.status === 'FULFILLED';
      if (filterTab === 'REJECTED') return order.status === 'REJECTED';
      return true;
    });
  }, [proofOrders, deferredSearchQuery, filterTab]);

  useEffect(() => {
    setVisibleLimit(25);
  }, [filterTab, deferredSearchQuery]);

  const visibleOrders = useMemo(
    () => filteredOrders.slice(0, visibleLimit),
    [filteredOrders, visibleLimit]
  );

  const renderStatusBadge = (order: Order) => {
    const valStatus = order.paymentProof?.validation?.status;
    if (order.status === 'PAID' || order.status === 'FULFILLED') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-100 border-2 border-[#090D16] text-emerald-900 text-[10px] font-black uppercase font-space">
          <CheckCircle2 className="w-3 h-3" />
          DITERIMA (PAID)
        </span>
      );
    }
    if (order.status === 'REJECTED') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-100 border-2 border-[#090D16] text-rose-900 text-[10px] font-black uppercase font-space">
          <XCircle className="w-3 h-3" />
          DITOLAK
        </span>
      );
    }
    if (valStatus === 'VALID') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-200 border-2 border-[#090D16] text-[#090D16] text-[10px] font-black uppercase font-space">
          <Clock className="w-3 h-3" />
          PENDING (VALID)
        </span>
      );
    }
    if (valStatus === 'ERROR') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-orange-100 border-2 border-[#090D16] text-orange-900 text-[10px] font-black uppercase font-space">
          <AlertTriangle className="w-3 h-3" />
          ERROR SISTEM
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-yellow-300 border-2 border-[#090D16] text-[#090D16] text-[10px] font-black uppercase font-space">
        <AlertTriangle className="w-3 h-3" />
        REVIEW ADMIN
      </span>
    );
  };

  if (authChecking) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center p-6 font-space">
        <div className="bg-white border-2 border-[#090D16] shadow-[6px_6px_0px_#090D16] rounded-2xl p-8 text-center">
          <RefreshCw className="w-8 h-8 animate-spin mx-auto text-[#090D16] mb-3" />
          <p className="text-sm font-black uppercase text-[#090D16]">
            Memeriksa Sesi Buybits Admin...
          </p>
        </div>
      </div>
    );
  }

  // LOGIN SCREEN
  if (!adminUser) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center p-4 font-space">
        <div className="w-full max-w-md bg-white border-2 border-[#090D16] shadow-[8px_8px_0px_#090D16] rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-amber-300 border-2 border-[#090D16] shadow-[3px_3px_0px_#090D16] flex items-center justify-center">
              <ShieldCheck className="w-7 h-7 text-[#090D16] stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-xl font-black uppercase tracking-tight text-[#090D16] font-display">
                BUYBITS ADMIN
              </h1>
              <p className="text-xs font-bold text-neutral-600">
                Portal Verifikasi Bukti Transfer
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-black uppercase text-[#090D16] mb-1.5">
                Username Admin
              </label>
              <div className="relative">
                <UserIcon className="w-4 h-4 text-neutral-500 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-[#FDFBF7] border-2 border-[#090D16] rounded-xl font-bold text-[#090D16] focus:outline-hidden shadow-[2px_2px_0px_#090D16]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-black uppercase text-[#090D16] mb-1.5">
                Password Admin
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-neutral-500 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-[#FDFBF7] border-2 border-[#090D16] rounded-xl font-bold text-[#090D16] focus:outline-hidden shadow-[2px_2px_0px_#090D16]"
                />
              </div>
            </div>

            {loginError && (
              <div className="p-3 bg-rose-100 border-2 border-rose-600 rounded-xl text-xs font-bold text-rose-900 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-3 rounded-xl bg-amber-300 hover:bg-amber-400 text-[#090D16] text-xs font-black uppercase tracking-wider border-2 border-[#090D16] shadow-[4px_4px_0px_#090D16] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer disabled:opacity-60"
            >
              {isLoggingIn ? 'Memverifikasi...' : 'Masuk ke Admin Dashboard'}
            </button>
          </form>

          <div className="mt-5 pt-4 border-t-2 border-dashed border-neutral-300 text-center">
            <a
              href="/"
              className="text-xs font-bold text-neutral-600 hover:text-[#090D16] underline"
            >
              &larr; Kembali ke Website Buybits.xyz
            </a>
          </div>
        </div>
      </div>
    );
  }

  // AUTHENTICATED ADMIN DASHBOARD
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#090D16] font-space flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <header className="lg:hidden bg-white border-b-2 border-[#090D16] px-4 py-3 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-amber-300 border-2 border-[#090D16] flex items-center justify-center shadow-[2px_2px_0px_#090D16]">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <span className="font-black text-base uppercase tracking-tight font-display">
            BUYBITS ADMIN
          </span>
        </div>
        <button
          type="button"
          onClick={() => setMobileSidebarOpen((v) => !v)}
          className="p-2 rounded-lg bg-amber-300 border-2 border-[#090D16] shadow-[2px_2px_0px_#090D16] cursor-pointer"
          aria-label="Toggle Menu"
        >
          <Menu className="w-5 h-5" />
        </button>
      </header>

      {/* Sidebar (HANYA 3 ITEM: Logo BUYBITS ADMIN, Cek Bukti Transfer, Logout) */}
      <aside
        className={`${
          mobileSidebarOpen ? 'flex' : 'hidden'
        } lg:flex flex-col justify-between w-full lg:w-64 bg-white border-b-2 lg:border-b-0 lg:border-r-2 border-[#090D16] p-5 lg:min-h-screen shrink-0`}
      >
        <div className="space-y-6">
          {/* 1. Logo BUYBITS ADMIN */}
          <div className="flex items-center gap-3 pb-4 border-b-2 border-[#090D16]">
            <div className="w-10 h-10 rounded-xl bg-amber-300 border-2 border-[#090D16] shadow-[3px_3px_0px_#090D16] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-[#090D16] stroke-[2.5]" />
            </div>
            <div>
              <div className="font-black text-base uppercase tracking-tight font-display leading-none">
                BUYBITS ADMIN
              </div>
              <span className="text-[10px] font-bold text-neutral-500">
                @{adminUser.username}
              </span>
            </div>
          </div>

          {/* 2. Menu Cek Bukti Transfer */}
          <nav>
            <button
              type="button"
              onClick={() => {
                setSelectedOrder(null);
                setMobileSidebarOpen(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-amber-300 border-2 border-[#090D16] shadow-[3px_3px_0px_#090D16] text-xs font-black uppercase tracking-wider text-[#090D16] cursor-pointer"
            >
              <FileImage className="w-4 h-4 stroke-[2.5]" />
              <span>Cek Bukti Transfer</span>
            </button>
          </nav>
        </div>

        {/* 3. Tombol Logout */}
        <div className="pt-6 mt-6 border-t-2 border-neutral-200">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white hover:bg-rose-100 border-2 border-[#090D16] shadow-[3px_3px_0px_#090D16] text-xs font-black uppercase tracking-wider text-[#090D16] transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4 stroke-[2.5]" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight font-display">
              Verifikasi Bukti Transfer
            </h1>
            <p className="text-xs sm:text-sm font-bold text-neutral-600 mt-1">
              Periksa bukti transfer pelanggan sebelum mengubah status pesanan menjadi PAID.
            </p>
          </div>
          <button
            type="button"
            onClick={fetchOrders}
            disabled={isLoadingData}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-amber-100 border-2 border-[#090D16] shadow-[3px_3px_0px_#090D16] text-xs font-black uppercase cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${isLoadingData ? 'animate-spin' : ''}`} />
            <span>Muat Ulang</span>
          </button>
        </div>

        {/* Action Feedback Banner */}
        {actionFeedback && (
          <div
            className={`p-3.5 rounded-xl border-2 border-[#090D16] shadow-[3px_3px_0px_#090D16] flex items-center justify-between gap-3 text-xs font-black ${
              actionFeedback.type === 'success'
                ? 'bg-emerald-100 text-emerald-950'
                : 'bg-rose-100 text-rose-950'
            }`}
          >
            <span>{actionFeedback.message}</span>
            <button
              type="button"
              onClick={() => setActionFeedback(null)}
              className="p-1 hover:bg-black/10 rounded cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {dataError && (
          <div className="p-3.5 rounded-xl bg-rose-100 border-2 border-rose-600 text-xs font-bold text-rose-900">
            {dataError}
          </div>
        )}

        {/* Ringkasan Dashboard: 3 Statistik Real */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-amber-200 border-2 border-[#090D16] shadow-[4px_4px_0px_#090D16] rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-[#090D16]">
                Menunggu Verifikasi
              </span>
              <Clock className="w-5 h-5 text-[#090D16]" />
            </div>
            <div className="text-3xl font-black font-mono mt-2">{stats.waitingVerification}</div>
          </div>

          <div className="bg-emerald-100 border-2 border-[#090D16] shadow-[4px_4px_0px_#090D16] rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-emerald-950">
                Pembayaran Diterima
              </span>
              <CheckCircle2 className="w-5 h-5 text-emerald-800" />
            </div>
            <div className="text-3xl font-black font-mono mt-2 text-emerald-950">
              {stats.approvedPayments}
            </div>
          </div>

          <div className="bg-rose-100 border-2 border-[#090D16] shadow-[4px_4px_0px_#090D16] rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-rose-950">
                Pembayaran Ditolak
              </span>
              <XCircle className="w-5 h-5 text-rose-800" />
            </div>
            <div className="text-3xl font-black font-mono mt-2 text-rose-950">
              {stats.rejectedPayments}
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white border-2 border-[#090D16] shadow-[4px_4px_0px_#090D16] rounded-2xl p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { key: 'ALL', label: 'Semua' },
                { key: 'PENDING', label: 'Pending' },
                { key: 'REVIEW', label: 'Review' },
                { key: 'PAID', label: 'Diterima' },
                { key: 'REJECTED', label: 'Ditolak' },
              ] as { key: FilterTab; label: string }[]
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilterTab(tab.key)}
                className={`px-3.5 py-2 rounded-xl text-xs font-black uppercase border-2 border-[#090D16] transition-all cursor-pointer ${
                  filterTab === tab.key
                    ? 'bg-amber-300 shadow-[2px_2px_0px_#090D16]'
                    : 'bg-[#FDFBF7] hover:bg-neutral-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari ID Pesanan (AIS-...)"
              className="w-full pl-9 pr-3 py-2 text-xs bg-[#FDFBF7] border-2 border-[#090D16] rounded-xl font-bold focus:outline-hidden"
            />
          </div>
        </div>

        {/* Daftar Bukti Transfer */}
        <div className="bg-white border-2 border-[#090D16] shadow-[6px_6px_0px_#090D16] rounded-2xl overflow-hidden">
          {filteredOrders.length === 0 ? (
            <div className="p-10 text-center text-neutral-500">
              <FileImage className="w-10 h-10 mx-auto mb-2 opacity-40" />
              <p className="text-sm font-black uppercase">Belum ada bukti transfer yang cocok</p>
              <p className="text-xs mt-1">
                Bukti transfer pelanggan yang baru diunggah akan muncul otomatis di sini.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F5F2EA] border-b-2 border-[#090D16] text-[10px] font-black uppercase tracking-wider">
                    <th className="p-3.5">Bukti</th>
                    <th className="p-3.5">ID Pesanan</th>
                    <th className="p-3.5">Pelanggan</th>
                    <th className="p-3.5">Waktu Upload</th>
                    <th className="p-3.5">Nominal</th>
                    <th className="p-3.5">Metode</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-neutral-200 text-xs">
                  {visibleOrders.map((order) => (
                    <tr
                      key={order.id}
                      onClick={() => {
                        setSelectedOrder(order);
                        setZoomScale(1);
                      }}
                      className="hover:bg-amber-50/70 cursor-pointer transition-colors"
                    >
                      <td className="p-3">
                        <div className="w-12 h-12 rounded-lg overflow-hidden border-2 border-[#090D16] bg-neutral-100">
                          <img
                            src={order.paymentProof?.imageUrl}
                            alt={`Bukti ${order.orderNumber}`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </td>
                      <td className="p-3 font-mono font-black">
                        <div>#{order.orderNumber}</div>
                        <div className="text-[10px] text-neutral-500 font-normal">{order.id}</div>
                      </td>
                      <td className="p-3 font-bold">
                        {order.customerName || order.paymentProof?.senderName || 'Pelanggan'}
                      </td>
                      <td className="p-3 text-[11px] font-medium text-neutral-700">
                        {order.paymentProof?.uploadedAt
                          ? new Date(order.paymentProof.uploadedAt).toLocaleString('id-ID')
                          : order.createdAt}
                      </td>
                      <td className="p-3 font-mono font-black text-[#DC2626]">
                        {order.paymentCurrency === 'USDT' && order.totalUsdt ? (
                          <div>
                            <div className="text-emerald-700">{formatUsdt(order.totalUsdt)}</div>
                            <div className="text-[10px] text-neutral-500 font-normal">
                              ≈ {formatIdr(order.finalTotalIdr)}
                            </div>
                          </div>
                        ) : (
                          formatIdr(order.finalTotalIdr)
                        )}
                      </td>
                      <td className="p-3 text-[11px] font-bold">
                        {order.paymentProof?.senderBank || order.paymentMethod}
                      </td>
                      <td className="p-3">{renderStatusBadge(order)}</td>
                      <td className="p-3 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedOrder(order);
                            setZoomScale(1);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-300 hover:bg-amber-400 border-2 border-[#090D16] shadow-[2px_2px_0px_#090D16] text-[10px] font-black uppercase cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Detail</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredOrders.length > visibleLimit && (
                <div className="p-4 border-t-2 border-neutral-200 bg-[#F5F2EA] flex justify-center">
                  <button
                    type="button"
                    onClick={() => setVisibleLimit((prev) => prev + 25)}
                    className="px-4 py-2 rounded-xl bg-white hover:bg-amber-100 border-2 border-[#090D16] shadow-[3px_3px_0px_#090D16] text-xs font-black uppercase cursor-pointer"
                  >
                    Muat Lebih Banyak ({filteredOrders.length - visibleOrders.length} tersisa)
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* DETAIL BUKTI TRANSFER MODAL */}
      {selectedOrder && selectedOrder.paymentProof && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="bg-[#FDFBF7] border-2 border-[#090D16] shadow-[8px_8px_0px_#090D16] rounded-2xl max-w-4xl w-full my-auto overflow-hidden">
            {/* Modal Header */}
            <div className="bg-amber-300 border-b-2 border-[#090D16] px-5 py-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-black uppercase font-display">
                  Detail Bukti Transfer #{selectedOrder.orderNumber}
                </h2>
                <p className="text-[11px] font-bold text-[#090D16]/80 font-mono">
                  Order ID: {selectedOrder.id}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="p-1.5 rounded-lg bg-white border-2 border-[#090D16] shadow-[2px_2px_0px_#090D16] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 grid grid-cols-1 lg:grid-cols-2 gap-6 max-h-[82vh] overflow-y-auto">
              {/* Left: Large Proof Image + Zoom Controls */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase">Gambar Bukti Transfer</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setZoomScale((z) => Math.max(0.75, z - 0.25))}
                      className="p-1.5 rounded-lg bg-white border-2 border-[#090D16] cursor-pointer"
                      title="Perkecil"
                    >
                      <ZoomOut className="w-4 h-4" />
                    </button>
                    <span className="text-[11px] font-mono font-black px-2">
                      {Math.round(zoomScale * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() => setZoomScale((z) => Math.min(3, z + 0.25))}
                      className="p-1.5 rounded-lg bg-white border-2 border-[#090D16] cursor-pointer"
                      title="Perbesar"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsLightboxOpen(true)}
                      className="p-1.5 rounded-lg bg-amber-300 border-2 border-[#090D16] cursor-pointer"
                      title="Layar Penuh"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="bg-white border-2 border-[#090D16] rounded-xl p-2 overflow-auto max-h-[420px] flex items-center justify-center">
                  <img
                    src={selectedOrder.paymentProof.imageUrl}
                    alt={`Bukti ${selectedOrder.orderNumber}`}
                    style={{ transform: `scale(${zoomScale})`, transformOrigin: 'center center' }}
                    className="max-w-full h-auto rounded-lg transition-transform duration-150"
                  />
                </div>
              </div>

              {/* Right: Order & OCR/AI Validation Details + Actions */}
              <div className="space-y-4">
                <div className="bg-white border-2 border-[#090D16] rounded-xl p-4 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-neutral-600">Status Pesanan:</span>
                    {renderStatusBadge(selectedOrder)}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-neutral-600">Nominal Harus Dibayar:</span>
                    <span className="text-base font-mono font-black text-[#DC2626] text-right">
                      {selectedOrder.paymentCurrency === 'USDT' && selectedOrder.totalUsdt ? (
                        <>
                          <span className="text-emerald-700 block">
                            {formatUsdt(selectedOrder.totalUsdt)} (BEP20)
                          </span>
                          <span className="text-[11px] text-neutral-500 font-normal block">
                            ≈ {formatIdr(selectedOrder.finalTotalIdr)}
                          </span>
                        </>
                      ) : (
                        formatIdr(selectedOrder.finalTotalIdr)
                      )}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-neutral-600">Pelanggan:</span>
                    <span className="font-black">
                      {selectedOrder.customerName} ({selectedOrder.customerEmail})
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-neutral-600">Waktu Upload:</span>
                    <span className="font-mono font-bold">
                      {new Date(selectedOrder.paymentProof.uploadedAt).toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>

                {/* OCR / AI Vision Result */}
                <div className="bg-[#F5F2EA] border-2 border-[#090D16] rounded-xl p-4 space-y-2 text-xs">
                  <div className="font-black uppercase text-[11px] tracking-wider flex items-center justify-between">
                    <span>Hasil Pemeriksaan OCR / AI</span>
                    <span className="px-2 py-0.5 rounded bg-white border border-[#090D16] font-mono text-[10px]">
                      {selectedOrder.paymentProof.validation?.status || 'REVIEW'}
                    </span>
                  </div>

                  {selectedOrder.paymentProof.validation ? (
                    <div className="space-y-1.5 text-[11px]">
                      <div>
                        <span className="font-bold text-neutral-600">Nominal Terbaca: </span>
                        <span className="font-mono font-black">
                          {selectedOrder.paymentProof.validation.extractedAmount != null
                            ? (selectedOrder.paymentProof.validation.expectedCurrency ||
                                selectedOrder.paymentCurrency) === 'USDT'
                              ? formatUsdt(selectedOrder.paymentProof.validation.extractedAmount)
                              : formatIdr(selectedOrder.paymentProof.validation.extractedAmount)
                            : 'Tidak terbaca otomatis'}
                        </span>
                      </div>
                      <div>
                        <span className="font-bold text-neutral-600">Tanggal Transaksi: </span>
                        <span className="font-bold">
                          {selectedOrder.paymentProof.validation.extractedDate || '-'}
                        </span>
                      </div>
                      <div>
                        <span className="font-bold text-neutral-600">Penerima / Bank: </span>
                        <span className="font-bold">
                          {selectedOrder.paymentProof.validation.extractedRecipient || '-'}{' '}
                          {selectedOrder.paymentProof.validation.extractedBank
                            ? `(${selectedOrder.paymentProof.validation.extractedBank})`
                            : ''}
                        </span>
                      </div>
                      <div>
                        <span className="font-bold text-neutral-600">Status Struk: </span>
                        <span className="font-bold">
                          {selectedOrder.paymentProof.validation.extractedStatus || 'UNKNOWN'} (
                          Keyakinan: {selectedOrder.paymentProof.validation.confidence})
                        </span>
                      </div>
                      <div className="p-2.5 bg-white border border-[#090D16] rounded-lg mt-2 font-medium">
                        <span className="font-black block text-[10px] uppercase text-neutral-500 mb-0.5">
                          Catatan Sistem:
                        </span>
                        {selectedOrder.paymentProof.validation.reason}
                      </div>
                    </div>
                  ) : (
                    <p className="text-[11px] text-neutral-600">
                      Belum ada metadata OCR; lakukan pemeriksaan manual pada gambar bukti.
                    </p>
                  )}
                </div>

                {/* Rejection reason if rejected */}
                {selectedOrder.status === 'REJECTED' && selectedOrder.rejectionReason && (
                  <div className="p-3 bg-rose-100 border-2 border-rose-600 rounded-xl text-xs font-bold text-rose-900">
                    Alasan Penolakan: {selectedOrder.rejectionReason}
                  </div>
                )}

                {/* Admin Audit History on this Order */}
                {selectedOrder.adminHistory && selectedOrder.adminHistory.length > 0 && (
                  <div className="bg-white border-2 border-[#090D16] rounded-xl p-3 space-y-1.5 text-[11px]">
                    <div className="font-black uppercase flex items-center gap-1.5">
                      <History className="w-3.5 h-3.5" />
                      <span>Riwayat Verifikasi Admin</span>
                    </div>
                    {selectedOrder.adminHistory.map((h, i) => (
                      <div key={i} className="text-neutral-700 border-t border-neutral-200 pt-1">
                        <b>{h.action}</b> oleh <b>{h.adminUsername}</b> (
                        {new Date(h.timestamp).toLocaleString('id-ID')})
                        {h.reason ? ` — "${h.reason}"` : ''}
                      </div>
                    ))}
                  </div>
                )}

                {/* Two Main Decision Buttons */}
                {selectedOrder.status === 'PENDING' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setConfirmApproveOrder(selectedOrder)}
                      disabled={actionLoading}
                      className="py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-black uppercase tracking-wider border-2 border-[#090D16] shadow-[4px_4px_0px_#090D16] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none cursor-pointer disabled:opacity-60"
                    >
                      TERIMA PEMBAYARAN
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRejectModalOrder(selectedOrder);
                        setRejectReason('');
                      }}
                      disabled={actionLoading}
                      className="py-3 px-4 rounded-xl bg-[#DC2626] hover:bg-red-700 text-white text-xs font-black uppercase tracking-wider border-2 border-[#090D16] shadow-[4px_4px_0px_#090D16] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none cursor-pointer disabled:opacity-60"
                    >
                      TOLAK PEMBAYARAN
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FULLSCREEN LIGHTBOX */}
      {isLightboxOpen && selectedOrder?.paymentProof && (
        <div
          className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setIsLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-4 right-4 p-2 rounded-xl bg-white border-2 border-[#090D16] cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={selectedOrder.paymentProof.imageUrl}
            alt="Bukti Transfer Fullscreen"
            className="max-w-full max-h-[90vh] object-contain rounded-xl border-2 border-white"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* CONFIRM APPROVE MODAL */}
      {confirmApproveOrder && (
        <div className="fixed inset-0 z-[60] bg-black/70 flex items-center justify-center p-4">
          <div className="bg-[#FDFBF7] border-2 border-[#090D16] shadow-[8px_8px_0px_#090D16] rounded-2xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-lg font-black uppercase font-display">Konfirmasi Terima Pembayaran</h3>
            <p className="text-xs font-bold text-neutral-700 leading-relaxed">
              Apakah Anda yakin uang sebesar{' '}
              <span className="font-mono font-black text-[#DC2626]">
                {confirmApproveOrder.paymentCurrency === 'USDT' && confirmApproveOrder.totalUsdt
                  ? `${formatUsdt(confirmApproveOrder.totalUsdt)} (BEP20)`
                  : formatIdr(confirmApproveOrder.finalTotalIdr)}
              </span>{' '}
              untuk pesanan <span className="font-mono font-black">#{confirmApproveOrder.orderNumber}</span>{' '}
              benar-benar sudah masuk ke{' '}
              {confirmApproveOrder.paymentCurrency === 'USDT' ? 'wallet USDT BEP20' : 'rekening/QRIS'}? Status pesanan
              akan diubah menjadi <b>PAID</b>.
            </p>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmApproveOrder(null)}
                disabled={actionLoading}
                className="flex-1 py-2.5 rounded-xl bg-white border-2 border-[#090D16] text-xs font-black uppercase cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => handleApprovePayment(confirmApproveOrder)}
                disabled={actionLoading}
                className="flex-1 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white border-2 border-[#090D16] shadow-[3px_3px_0px_#090D16] text-xs font-black uppercase cursor-pointer disabled:opacity-60"
              >
                {actionLoading ? 'Menyimpan...' : 'Ya, Terima (PAID)'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* REJECT REASON MODAL */}
      {rejectModalOrder && (
        <div className="fixed inset-0 z-[60] bg-black/70 flex items-center justify-center p-4">
          <form
            onSubmit={handleRejectPayment}
            className="bg-[#FDFBF7] border-2 border-[#090D16] shadow-[8px_8px_0px_#090D16] rounded-2xl max-w-md w-full p-6 space-y-4"
          >
            <h3 className="text-lg font-black uppercase font-display text-[#DC2626]">
              Tolak Pembayaran #{rejectModalOrder.orderNumber}
            </h3>
            <div>
              <label className="block text-xs font-black uppercase mb-1.5">
                Alasan Penolakan (Wajib) *
              </label>
              <textarea
                required
                rows={3}
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="Contoh: Nominal tidak sesuai, mutasi belum masuk, atau gambar buram."
                className="w-full p-3 text-xs bg-white border-2 border-[#090D16] rounded-xl font-bold focus:outline-hidden"
              />
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setRejectModalOrder(null)}
                disabled={actionLoading}
                className="flex-1 py-2.5 rounded-xl bg-white border-2 border-[#090D16] text-xs font-black uppercase cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={actionLoading || !rejectReason.trim()}
                className="flex-1 py-2.5 rounded-xl bg-[#DC2626] hover:bg-red-700 text-white border-2 border-[#090D16] shadow-[3px_3px_0px_#090D16] text-xs font-black uppercase cursor-pointer disabled:opacity-60"
              >
                {actionLoading ? 'Menyimpan...' : 'Tolak Pembayaran'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
