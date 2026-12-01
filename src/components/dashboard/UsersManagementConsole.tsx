'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, Button, Badge } from './ui';
import ImgBBUploader from './ImgBBUploader';
import { formatSafeImageUrl } from '@/lib/imgbb';
import { Role, ROLE_CONFIGS } from '@/lib/rbac';

interface ManagedUser {
  id: number;
  name: string;
  email: string;
  role: Role;
  phone: string | null;
  avatar: string | null;
  designation: string | null;
  createdAt: string;
  updatedAt: string;
  _count?: {
    clientProjects: number;
    pmProjects: number;
    dailyReports: number;
    payrolls: number;
  };
}

interface UserFormState {
  name: string;
  email: string;
  password: string;
  role: Role;
  phone: string;
  designation: string;
  avatar: string;
}

const ALL_ROLES: Role[] = ['OWNER', 'FINANCE', 'PM', 'MANDOR', 'CLIENT'];

const INITIAL_FORM: UserFormState = {
  name: '',
  email: '',
  password: '',
  role: 'CLIENT',
  phone: '',
  designation: '',
  avatar: '',
};

export default function UsersManagementConsole({ currentUserId }: { currentUserId?: number }) {
  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'ALL' | Role>('ALL');

  const [alertSuccess, setAlertSuccess] = useState<string | null>(null);
  const [alertError, setAlertError] = useState<string | null>(null);

  // Modal Create/Edit
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<ManagedUser | null>(null);
  const [form, setForm] = useState<UserFormState>(INITIAL_FORM);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  // Delete confirmation
  const [deleteTarget, setDeleteTarget] = useState<ManagedUser | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    setAlertError(null);
    try {
      const res = await fetch('/api/users');
      const data = await res.json();
      if (data.success && Array.isArray(data.users)) {
        setUsers(data.users);
      } else {
        setAlertError(data.error || 'Gagal mengambil daftar user.');
      }
    } catch (err: any) {
      setAlertError(err.message || 'Kesalahan koneksi saat memuat user.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const roleCounts = useMemo(() => {
    const counts: Record<Role, number> = {
      OWNER: 0,
      FINANCE: 0,
      PM: 0,
      MANDOR: 0,
      CLIENT: 0,
    };
    for (const u of users) {
      if (counts[u.role] !== undefined) counts[u.role] += 1;
    }
    return counts;
  }, [users]);

  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return users.filter((u) => {
      if (roleFilter !== 'ALL' && u.role !== roleFilter) return false;
      if (!q) return true;
      return (
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        (u.phone || '').toLowerCase().includes(q) ||
        (u.designation || '').toLowerCase().includes(q)
      );
    });
  }, [users, roleFilter, searchQuery]);

  const openCreateModal = () => {
    setEditingUser(null);
    setForm(INITIAL_FORM);
    setShowPassword(false);
    setModalError(null);
    setModalOpen(true);
  };

  const openEditModal = (user: ManagedUser) => {
    setEditingUser(user);
    setForm({
      name: user.name,
      email: user.email,
      password: '',
      role: user.role,
      phone: user.phone || '',
      designation: user.designation || '',
      avatar: user.avatar || '',
    });
    setShowPassword(false);
    setModalError(null);
    setModalOpen(true);
  };

  const generateRandomPassword = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    let pwd = 'HB-';
    for (let i = 0; i < 8; i++) {
      pwd += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setForm((prev) => ({ ...prev, password: pwd }));
    setShowPassword(true);
  };

  const handleSaveUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalError(null);
    setSubmitting(true);

    try {
      const endpoint = editingUser ? `/api/users/${editingUser.id}` : '/api/users';
      const method = editingUser ? 'PUT' : 'POST';

      const payload: Record<string, any> = {
        name: form.name,
        email: form.email,
        role: form.role,
        phone: form.phone,
        designation: form.designation,
        avatar: form.avatar,
      };
      if (form.password.trim()) {
        payload.password = form.password.trim();
      } else if (!editingUser) {
        setModalError('Kata sandi wajib diisi untuk akun baru.');
        setSubmitting(false);
        return;
      }

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success && data.user) {
        if (editingUser) {
          setUsers((prev) => prev.map((u) => (u.id === data.user.id ? data.user : u)));
        } else {
          setUsers((prev) => [data.user, ...prev]);
        }
        setModalOpen(false);
        setAlertSuccess(data.message || 'Data user berhasil disimpan ke Supabase.');
        setTimeout(() => setAlertSuccess(null), 4500);
      } else {
        setModalError(data.error || 'Gagal menyimpan data user.');
      }
    } catch (err: any) {
      setModalError(err.message || 'Terjadi kesalahan jaringan.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteUser = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setAlertError(null);

    try {
      const res = await fetch(`/api/users/${deleteTarget.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setUsers((prev) => prev.filter((u) => u.id !== deleteTarget.id));
        setAlertSuccess(data.message || 'User berhasil dihapus dari Supabase.');
        setTimeout(() => setAlertSuccess(null), 4500);
        setDeleteTarget(null);
      } else {
        setAlertError(data.error || 'Gagal menghapus user.');
        setDeleteTarget(null);
      }
    } catch (err: any) {
      setAlertError(err.message || 'Terjadi kesalahan jaringan.');
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Alerts */}
      {alertSuccess && (
        <div
          style={{
            padding: '12px 16px',
            borderRadius: '10px',
            background: '#dcfce7',
            border: '1px solid #86efac',
            color: '#15803d',
            fontSize: '13.5px',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <i className="ri-checkbox-circle-fill" style={{ fontSize: '18px' }} />
          {alertSuccess}
        </div>
      )}

      {alertError && (
        <div
          style={{
            padding: '12px 16px',
            borderRadius: '10px',
            background: '#fee2e2',
            border: '1px solid #fca5a5',
            color: '#b91c1c',
            fontSize: '13.5px',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <i className="ri-error-warning-fill" style={{ fontSize: '18px' }} />
          {alertError}
        </div>
      )}

      {/* Role Summary Pills */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(165px, 1fr))',
          gap: '12px',
        }}
      >
        <Card
          onClick={() => setRoleFilter('ALL')}
          style={{
            cursor: 'pointer',
            borderColor: roleFilter === 'ALL' ? '#f97316' : 'var(--dash-border)',
          }}
        >
          <CardContent style={{ padding: '14px 16px' }}>
            <div style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--dash-text-muted)' }}>
              TOTAL USER SUPABASE
            </div>
            <div style={{ fontSize: '26px', fontWeight: 800, color: 'var(--dash-text-main)', marginTop: '4px' }}>
              {users.length}
            </div>
          </CardContent>
        </Card>

        {ALL_ROLES.map((r) => {
          const cfg = ROLE_CONFIGS[r];
          const active = roleFilter === r;
          return (
            <Card
              key={r}
              onClick={() => setRoleFilter(active ? 'ALL' : r)}
              style={{
                cursor: 'pointer',
                borderColor: active ? cfg.badgeColor : 'var(--dash-border)',
              }}
            >
              <CardContent style={{ padding: '14px 16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 800, color: cfg.badgeColor }}>{r}</span>
                  <span
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: cfg.badgeColor,
                    }}
                  />
                </div>
                <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--dash-text-main)', marginTop: '4px' }}>
                  {roleCounts[r]}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Directory Card */}
      <Card>
        <CardHeader>
          <div>
            <CardTitle icon="ri-team-line">Direktori Akun Pengguna (Supabase PostgreSQL)</CardTitle>
            <p style={{ fontSize: '12.5px', color: 'var(--dash-text-muted)', margin: '4px 0 0 0' }}>
              Tambah, edit profil & role akses, reset kata sandi, atau hapus akun pengguna secara dinamis.
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <Button variant="secondary" icon="ri-refresh-line" onClick={fetchUsers} disabled={loading}>
              Muat Ulang
            </Button>
            <Button variant="primary" icon="ri-user-add-line" onClick={openCreateModal}>
              Tambah User Baru
            </Button>
          </div>
        </CardHeader>

        <CardContent>
          {/* Search & Filter Row */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '18px',
            }}
          >
            <div style={{ position: 'relative', flex: '1 1 260px', maxWidth: '420px' }}>
              <i
                className="ri-search-line"
                style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--dash-text-muted)',
                }}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama, email, jabatan, atau No. HP..."
                style={{
                  width: '100%',
                  padding: '9px 12px 9px 36px',
                  borderRadius: '8px',
                  border: '1px solid var(--dash-border)',
                  background: 'var(--dash-muted-bg)',
                  color: 'var(--dash-text-main)',
                  fontSize: '13px',
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {(['ALL', ...ALL_ROLES] as const).map((r) => {
                const isSelected = roleFilter === r;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRoleFilter(r)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '999px',
                      border: `1px solid ${isSelected ? '#f97316' : 'var(--dash-border)'}`,
                      background: isSelected ? '#f97316' : 'var(--dash-muted-bg)',
                      color: isSelected ? '#ffffff' : 'var(--dash-text-main)',
                      fontSize: '12px',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {r === 'ALL' ? 'Semua Role' : r}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Table */}
          {loading ? (
            <div style={{ padding: '48px 20px', textAlign: 'center', color: 'var(--dash-text-muted)' }}>
              <i className="ri-loader-4-line ri-spin" style={{ fontSize: '28px', color: '#f97316' }} />
              <div style={{ marginTop: '10px', fontSize: '13.5px' }}>Memuat data user dari Supabase...</div>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div
              style={{
                padding: '48px 20px',
                textAlign: 'center',
                background: 'var(--dash-muted-bg)',
                borderRadius: '10px',
                color: 'var(--dash-text-muted)',
              }}
            >
              <i className="ri-user-search-line" style={{ fontSize: '32px', display: 'block', marginBottom: '8px' }} />
              Tidak ada user yang cocok dengan filter pencarian.
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '780px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--dash-border)', textAlign: 'left' }}>
                    <th style={{ padding: '12px 10px', fontSize: '11.5px', fontWeight: 700, color: 'var(--dash-text-muted)' }}>
                      PENGGUNA
                    </th>
                    <th style={{ padding: '12px 10px', fontSize: '11.5px', fontWeight: 700, color: 'var(--dash-text-muted)' }}>
                      ROLE AKSES
                    </th>
                    <th style={{ padding: '12px 10px', fontSize: '11.5px', fontWeight: 700, color: 'var(--dash-text-muted)' }}>
                      JABATAN & KONTAK
                    </th>
                    <th style={{ padding: '12px 10px', fontSize: '11.5px', fontWeight: 700, color: 'var(--dash-text-muted)' }}>
                      AKTIVITAS PROYEK
                    </th>
                    <th style={{ padding: '12px 10px', fontSize: '11.5px', fontWeight: 700, color: 'var(--dash-text-muted)', textAlign: 'right' }}>
                      AKSI
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((u) => {
                    const cfg = ROLE_CONFIGS[u.role] || ROLE_CONFIGS.CLIENT;
                    const isSelf = currentUserId === u.id;
                    const totalProjects = (u._count?.clientProjects || 0) + (u._count?.pmProjects || 0);
                    return (
                      <tr key={u.id} style={{ borderBottom: '1px solid var(--dash-border)' }}>
                        <td style={{ padding: '14px 10px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <img
                              src={formatSafeImageUrl(u.avatar || '/avatar.png')}
                              alt={u.name}
                              style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '10px',
                                objectFit: 'cover',
                                border: '1px solid var(--dash-border)',
                                flexShrink: 0,
                              }}
                              onError={(e) => {
                                e.currentTarget.src =
                                  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80';
                              }}
                            />
                            <div>
                              <div style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--dash-text-main)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                {u.name}
                                {isSelf && <Badge variant="primary">Akun Anda</Badge>}
                              </div>
                              <div style={{ fontSize: '12px', color: 'var(--dash-text-muted)' }}>{u.email}</div>
                            </div>
                          </div>
                        </td>

                        <td style={{ padding: '14px 10px' }}>
                          <span
                            style={{
                              display: 'inline-block',
                              padding: '4px 10px',
                              borderRadius: '6px',
                              fontSize: '11px',
                              fontWeight: 800,
                              color: cfg.badgeColor,
                              background: cfg.badgeBg,
                            }}
                          >
                            {u.role}
                          </span>
                        </td>

                        <td style={{ padding: '14px 10px' }}>
                          <div style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--dash-text-main)' }}>
                            {u.designation || '-'}
                          </div>
                          <div style={{ fontSize: '12px', color: 'var(--dash-text-muted)' }}>
                            {u.phone ? (
                              <span>
                                <i className="ri-phone-line me-1" />
                                {u.phone}
                              </span>
                            ) : (
                              'Belum ada No. HP'
                            )}
                          </div>
                        </td>

                        <td style={{ padding: '14px 10px', fontSize: '12px', color: 'var(--dash-text-muted)' }}>
                          <div>{totalProjects} Proyek Terkait</div>
                          <div>
                            {u._count?.dailyReports || 0} Laporan • {u._count?.payrolls || 0} Slip Gaji
                          </div>
                        </td>

                        <td style={{ padding: '14px 10px', textAlign: 'right' }}>
                          <div style={{ display: 'inline-flex', gap: '8px' }}>
                            <Button
                              variant="secondary"
                              size="sm"
                              icon="ri-edit-line"
                              onClick={() => openEditModal(u)}
                            >
                              Edit
                            </Button>
                            <Button
                              variant="danger"
                              size="sm"
                              icon="ri-delete-bin-line"
                              disabled={isSelf}
                              title={isSelf ? 'Tidak dapat menghapus akun sendiri' : 'Hapus user'}
                              onClick={() => setDeleteTarget(u)}
                            >
                              Hapus
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Modal Create / Edit User */}
      {modalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.65)',
            zIndex: 1200,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            backdropFilter: 'blur(2px)',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '620px',
              maxHeight: '92vh',
              overflowY: 'auto',
              background: 'var(--dash-card-bg)',
              border: '1px solid var(--dash-border)',
              borderRadius: '16px',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.35)',
            }}
          >
            <div
              style={{
                padding: '18px 24px',
                borderBottom: '1px solid var(--dash-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 800, color: 'var(--dash-text-main)' }}>
                  {editingUser ? `Edit User: ${editingUser.name}` : 'Tambah User Baru ke Supabase'}
                </h3>
                <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: 'var(--dash-text-muted)' }}>
                  Akun langsung aktif untuk login di Portal Klien & ERP Halo Bangun.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                style={{
                  background: 'var(--dash-muted-bg)',
                  border: '1px solid var(--dash-border)',
                  borderRadius: '8px',
                  width: '32px',
                  height: '32px',
                  cursor: 'pointer',
                  color: 'var(--dash-text-main)',
                }}
              >
                <i className="ri-close-line" />
              </button>
            </div>

            <form onSubmit={handleSaveUser} style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {modalError && (
                <div
                  style={{
                    padding: '10px 14px',
                    borderRadius: '8px',
                    background: '#fee2e2',
                    border: '1px solid #fca5a5',
                    color: '#b91c1c',
                    fontSize: '12.5px',
                    fontWeight: 600,
                  }}
                >
                  {modalError}
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--dash-text-main)', marginBottom: '6px' }}>
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="cth. Budi Santoso, S.T."
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: '8px',
                      border: '1px solid var(--dash-border)',
                      background: 'var(--dash-muted-bg)',
                      color: 'var(--dash-text-main)',
                      fontSize: '13.5px',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--dash-text-main)', marginBottom: '6px' }}>
                    Email Login *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="nama@halobangun.id"
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: '8px',
                      border: '1px solid var(--dash-border)',
                      background: 'var(--dash-muted-bg)',
                      color: 'var(--dash-text-main)',
                      fontSize: '13.5px',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--dash-text-main)', marginBottom: '6px' }}>
                    Role Akses *
                  </label>
                  <select
                    value={form.role}
                    onChange={(e) => setForm((p) => ({ ...p, role: e.target.value as Role }))}
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: '8px',
                      border: '1px solid var(--dash-border)',
                      background: 'var(--dash-muted-bg)',
                      color: 'var(--dash-text-main)',
                      fontSize: '13.5px',
                      fontWeight: 600,
                    }}
                  >
                    {ALL_ROLES.map((r) => (
                      <option key={r} value={r}>
                        {r} — {ROLE_CONFIGS[r].label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--dash-text-main)', marginBottom: '6px' }}>
                    Jabatan / Keterangan
                  </label>
                  <input
                    type="text"
                    value={form.designation}
                    onChange={(e) => setForm((p) => ({ ...p, designation: e.target.value }))}
                    placeholder="cth. Senior Project Manager"
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: '8px',
                      border: '1px solid var(--dash-border)',
                      background: 'var(--dash-muted-bg)',
                      color: 'var(--dash-text-main)',
                      fontSize: '13.5px',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--dash-text-main)', marginBottom: '6px' }}>
                    No. HP / WhatsApp
                  </label>
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="0812-xxxx-xxxx"
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: '8px',
                      border: '1px solid var(--dash-border)',
                      background: 'var(--dash-muted-bg)',
                      color: 'var(--dash-text-main)',
                      fontSize: '13.5px',
                    }}
                  />
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--dash-text-main)', margin: 0 }}>
                      {editingUser ? 'Password Baru (Opsional)' : 'Kata Sandi *'}
                    </label>
                    <button
                      type="button"
                      onClick={generateRandomPassword}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#2563eb',
                        fontSize: '11px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        padding: 0,
                      }}
                    >
                      Generate Acak
                    </button>
                  </div>
                  <div style={{ position: 'relative' }}>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required={!editingUser}
                      value={form.password}
                      onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                      placeholder={editingUser ? 'Kosongkan jika tidak diganti' : 'Min. 6 karakter'}
                      style={{
                        width: '100%',
                        padding: '9px 36px 9px 12px',
                        borderRadius: '8px',
                        border: '1px solid var(--dash-border)',
                        background: 'var(--dash-muted-bg)',
                        color: 'var(--dash-text-main)',
                        fontSize: '13.5px',
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      style={{
                        position: 'absolute',
                        right: '8px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        color: 'var(--dash-text-muted)',
                        cursor: 'pointer',
                      }}
                    >
                      <i className={showPassword ? 'ri-eye-off-line' : 'ri-eye-line'} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Role Permission Helper */}
              <div
                style={{
                  padding: '10px 14px',
                  borderRadius: '8px',
                  background: ROLE_CONFIGS[form.role].badgeBg,
                  border: `1px solid ${ROLE_CONFIGS[form.role].badgeColor}44`,
                  fontSize: '12px',
                  color: 'var(--dash-text-main)',
                }}
              >
                <strong style={{ color: ROLE_CONFIGS[form.role].badgeColor }}>
                  Hak Akses {form.role}:
                </strong>{' '}
                {ROLE_CONFIGS[form.role].description}
              </div>

              <ImgBBUploader
                label="Foto Avatar Pengguna (Opsional — Upload ke ImgBB)"
                value={form.avatar}
                onChange={(url) => setForm((p) => ({ ...p, avatar: url }))}
              />

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', paddingTop: '8px', borderTop: '1px solid var(--dash-border)' }}>
                <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
                  Batal
                </Button>
                <Button type="submit" variant="primary" loading={submitting} icon="ri-save-line">
                  {editingUser ? 'Simpan Perubahan' : 'Buat Akun User'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.65)',
            zIndex: 1200,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '440px',
              background: 'var(--dash-card-bg)',
              border: '1px solid var(--dash-border)',
              borderRadius: '14px',
              padding: '24px',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.35)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '10px',
                  background: 'rgba(239, 68, 68, 0.12)',
                  color: '#ef4444',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                }}
              >
                <i className="ri-alert-line" />
              </div>
              <div>
                <h4 style={{ margin: 0, fontSize: '15.5px', fontWeight: 800, color: 'var(--dash-text-main)' }}>
                  Hapus Akun User?
                </h4>
                <div style={{ fontSize: '12px', color: 'var(--dash-text-muted)' }}>
                  {deleteTarget.name} ({deleteTarget.email})
                </div>
              </div>
            </div>

            <p style={{ fontSize: '13px', color: 'var(--dash-text-muted)', lineHeight: 1.55, marginBottom: '20px' }}>
              Akun akan dihapus permanen dari database Supabase. Proyek terkait akan dilepas relasinya, namun laporan harian atau slip gaji milik akun ini akan ikut terhapus.
            </p>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <Button variant="secondary" onClick={() => setDeleteTarget(null)} disabled={deleting}>
                Batal
              </Button>
              <Button variant="danger" onClick={handleDeleteUser} loading={deleting} icon="ri-delete-bin-line">
                Ya, Hapus User
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
