'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, Button, Badge } from './ui';
import ImgBBUploader from './ImgBBUploader';
import { formatSafeImageUrl } from '@/lib/imgbb';
import {
  PORTFOLIO_CATEGORY_OPTIONS,
  PortfolioCategoryValue,
  getPortfolioCategoryLabel,
  slugifyText,
} from '@/lib/contentLabels';

interface PortfolioItem {
  id: number;
  title: string;
  slug: string;
  category: PortfolioCategoryValue;
  subcategory: string | null;
  client_name: string | null;
  location: string | null;
  image_url: string;
  gallery_urls: string[];
  description: string | null;
  is_featured: boolean;
  createdAt: string;
  updatedAt: string;
}

interface PortfolioFormState {
  title: string;
  slug: string;
  category: PortfolioCategoryValue;
  subcategory: string;
  client_name: string;
  location: string;
  image_url: string;
  gallery_urls: string[];
  description: string;
  is_featured: boolean;
}

const INITIAL_FORM: PortfolioFormState = {
  title: '',
  slug: '',
  category: 'PEMBANGUNAN_RENOVASI',
  subcategory: '',
  client_name: '',
  location: '',
  image_url: '',
  gallery_urls: [],
  description: '',
  is_featured: false,
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 14px',
  borderRadius: '10px',
  border: '1px solid var(--dash-border)',
  background: 'var(--dash-bg)',
  color: 'var(--dash-text-main)',
  fontSize: '13.5px',
  outline: 'none',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: '12.5px',
  fontWeight: 700,
  color: 'var(--dash-text-main)',
  marginBottom: '6px',
};

export default function PortfolioManagementConsole() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | PortfolioCategoryValue>('ALL');

  const [alertSuccess, setAlertSuccess] = useState<string | null>(null);
  const [alertError, setAlertError] = useState<string | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);
  const [form, setForm] = useState<PortfolioFormState>(INITIAL_FORM);
  const [slugTouched, setSlugTouched] = useState(false);
  const [newGalleryUrl, setNewGalleryUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<PortfolioItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchPortfolios = async () => {
    setLoading(true);
    setAlertError(null);
    try {
      const res = await fetch('/api/portfolios');
      const data = await res.json();
      if (data.success && Array.isArray(data.portfolios)) {
        setItems(data.portfolios);
      } else {
        setAlertError(data.error || 'Gagal memuat daftar portofolio.');
      }
    } catch (err: any) {
      setAlertError(err.message || 'Terjadi kesalahan jaringan.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPortfolios();
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchCat = categoryFilter === 'ALL' || item.category === categoryFilter;
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        (item.subcategory || '').toLowerCase().includes(q) ||
        (item.client_name || '').toLowerCase().includes(q) ||
        (item.location || '').toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [items, categoryFilter, searchQuery]);

  const stats = useMemo(
    () => ({
      total: items.length,
      featured: items.filter((i) => i.is_featured).length,
      architecture: items.filter((i) => i.category === 'DESAIN_ARSITEKTUR').length,
      construction: items.filter((i) => i.category === 'PEMBANGUNAN_RENOVASI').length,
    }),
    [items]
  );

  const openCreateModal = () => {
    setEditingItem(null);
    setForm(INITIAL_FORM);
    setSlugTouched(false);
    setNewGalleryUrl('');
    setModalError(null);
    setModalOpen(true);
  };

  const openEditModal = (item: PortfolioItem) => {
    setEditingItem(item);
    setForm({
      title: item.title,
      slug: item.slug,
      category: item.category,
      subcategory: item.subcategory || '',
      client_name: item.client_name || '',
      location: item.location || '',
      image_url: item.image_url,
      gallery_urls: Array.isArray(item.gallery_urls) ? item.gallery_urls : [],
      description: item.description || '',
      is_featured: Boolean(item.is_featured),
    });
    setSlugTouched(true);
    setNewGalleryUrl('');
    setModalError(null);
    setModalOpen(true);
  };

  const handleTitleChange = (val: string) => {
    setForm((prev) => ({
      ...prev,
      title: val,
      slug: !slugTouched && !editingItem ? slugifyText(val) : prev.slug,
    }));
  };

  const handleAddGalleryUrl = (url: string) => {
    const trimmed = url.trim();
    if (!trimmed) return;
    setForm((prev) => ({
      ...prev,
      gallery_urls: prev.gallery_urls.includes(trimmed)
        ? prev.gallery_urls
        : [...prev.gallery_urls, trimmed],
    }));
    setNewGalleryUrl('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalError(null);

    if (!form.title.trim()) {
      setModalError('Judul proyek wajib diisi.');
      return;
    }
    if (!form.image_url.trim()) {
      setModalError('Foto utama proyek wajib diisi (upload via ImgBB atau isi URL gambar).');
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = editingItem ? `/api/portfolios/${editingItem.id}` : '/api/portfolios';
      const method = editingItem ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setModalError(data.error || 'Gagal menyimpan data portofolio.');
        return;
      }

      setModalOpen(false);
      setAlertSuccess(data.message || 'Portofolio berhasil disimpan.');
      await fetchPortfolios();
    } catch (err: any) {
      setModalError(err.message || 'Terjadi kesalahan saat menyimpan portofolio.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleFeatured = async (item: PortfolioItem) => {
    setAlertError(null);
    setAlertSuccess(null);
    try {
      const res = await fetch(`/api/portfolios/${item.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_featured: !item.is_featured }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setAlertError(data.error || 'Gagal memperbarui status unggulan.');
        return;
      }
      setItems((prev) => prev.map((p) => (p.id === item.id ? data.portfolio : p)));
      setAlertSuccess(
        `Portofolio "${item.title}" ${data.portfolio.is_featured ? 'ditandai Unggulan' : 'dilepas dari Unggulan'}.`
      );
    } catch (err: any) {
      setAlertError(err.message || 'Gagal memperbarui portofolio.');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setAlertError(null);
    try {
      const res = await fetch(`/api/portfolios/${deleteTarget.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setAlertError(data.error || 'Gagal menghapus portofolio.');
        setDeleteTarget(null);
        return;
      }
      setDeleteTarget(null);
      setAlertSuccess(data.message || 'Portofolio berhasil dihapus.');
      await fetchPortfolios();
    } catch (err: any) {
      setAlertError(err.message || 'Terjadi kesalahan saat menghapus.');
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
            background: '#ecfdf5',
            border: '1px solid #a7f3d0',
            color: '#065f46',
            fontSize: '13.5px',
            fontWeight: 600,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span>{alertSuccess}</span>
          <button
            type="button"
            onClick={() => setAlertSuccess(null)}
            style={{ background: 'none', border: 'none', color: '#065f46', cursor: 'pointer', fontWeight: 800 }}
          >
            ✕
          </button>
        </div>
      )}

      {alertError && (
        <div
          style={{
            padding: '12px 16px',
            borderRadius: '10px',
            background: '#fef2f2',
            border: '1px solid #fecaca',
            color: '#991b1b',
            fontSize: '13.5px',
            fontWeight: 600,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span>{alertError}</span>
          <button
            type="button"
            onClick={() => setAlertError(null)}
            style={{ background: 'none', border: 'none', color: '#991b1b', cursor: 'pointer', fontWeight: 800 }}
          >
            ✕
          </button>
        </div>
      )}

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '14px' }}>
        {[
          { label: 'Total Portofolio', value: stats.total, color: '#111827', icon: 'ri-gallery-line' },
          { label: 'Unggulan (Beranda)', value: stats.featured, color: '#f97316', icon: 'ri-star-smile-line' },
          { label: 'Desain Arsitektur', value: stats.architecture, color: '#0284c7', icon: 'ri-pencil-ruler-2-line' },
          { label: 'Pembangunan & Renovasi', value: stats.construction, color: '#059669', icon: 'ri-building-2-line' },
        ].map((kpi) => (
          <Card key={kpi.label}>
            <CardContent style={{ padding: '16px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '12px', color: 'var(--dash-text-muted)', fontWeight: 600 }}>{kpi.label}</div>
                <div style={{ fontSize: '26px', fontWeight: 800, color: kpi.color, marginTop: '4px' }}>{kpi.value}</div>
              </div>
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  background: `${kpi.color}15`,
                  color: kpi.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                }}
              >
                <i className={kpi.icon}></i>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filter & Actions Bar */}
      <Card>
        <CardHeader>
          <CardTitle icon="ri-gallery-line">Daftar Portofolio Proyek ({filteredItems.length})</CardTitle>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari judul, klien, lokasi..."
              style={{ ...inputStyle, width: '230px', padding: '8px 12px' }}
            />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as 'ALL' | PortfolioCategoryValue)}
              style={{ ...inputStyle, width: 'auto', padding: '8px 12px' }}
            >
              <option value="ALL">Semua Kategori</option>
              {PORTFOLIO_CATEGORY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <Button variant="primary" icon="ri-add-line" onClick={openCreateModal}>
              Tambah Portofolio
            </Button>
          </div>
        </CardHeader>

        <CardContent>
          {loading ? (
            <div style={{ padding: '48px 0', textAlign: 'center', color: 'var(--dash-text-muted)' }}>
              Memuat data portofolio dari Supabase...
            </div>
          ) : filteredItems.length === 0 ? (
            <div style={{ padding: '48px 16px', textAlign: 'center', color: 'var(--dash-text-muted)' }}>
              <i className="ri-folder-open-line" style={{ fontSize: '38px', display: 'block', marginBottom: '8px' }}></i>
              Belum ada data portofolio yang sesuai filter.
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: '18px' }}>
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  style={{
                    border: '1px solid var(--dash-border)',
                    borderRadius: '14px',
                    overflow: 'hidden',
                    background: 'var(--dash-card-bg)',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div style={{ position: 'relative', height: '190px', background: '#f1f5f9', overflow: 'hidden' }}>
                    <img
                      src={formatSafeImageUrl(item.image_url)}
                      alt={item.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{ position: 'absolute', top: '10px', left: '10px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      <Badge variant="primary" style={{ background: '#111827', color: '#ffffff', border: 'none' }}>
                        {getPortfolioCategoryLabel(item.category)}
                      </Badge>
                      {item.is_featured && (
                        <Badge variant="warning" style={{ background: '#f97316', color: '#ffffff', border: 'none' }}>
                          ★ Unggulan
                        </Badge>
                      )}
                    </div>
                    {Array.isArray(item.gallery_urls) && item.gallery_urls.length > 0 && (
                      <span
                        style={{
                          position: 'absolute',
                          bottom: '10px',
                          right: '10px',
                          background: 'rgba(15, 23, 42, 0.78)',
                          color: '#fff',
                          fontSize: '11px',
                          fontWeight: 600,
                          padding: '3px 8px',
                          borderRadius: '6px',
                        }}
                      >
                        <i className="ri-image-2-line me-1"></i>+{item.gallery_urls.length} Foto
                      </span>
                    )}
                  </div>

                  <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ fontSize: '15.5px', fontWeight: 700, color: 'var(--dash-text-main)', lineHeight: 1.35 }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--dash-text-muted)', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                      {item.subcategory && (
                        <span>
                          <i className="ri-price-tag-3-line me-1"></i>
                          {item.subcategory}
                        </span>
                      )}
                      {item.location && (
                        <span>
                          <i className="ri-map-pin-line me-1"></i>
                          {item.location}
                        </span>
                      )}
                    </div>
                    {item.client_name && (
                      <div style={{ fontSize: '12px', color: 'var(--dash-text-muted)' }}>
                        Klien: <strong style={{ color: 'var(--dash-text-main)' }}>{item.client_name}</strong>
                      </div>
                    )}
                    {item.description && (
                      <p
                        style={{
                          margin: '4px 0 0',
                          fontSize: '12.5px',
                          color: 'var(--dash-text-muted)',
                          lineHeight: 1.5,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {item.description}
                      </p>
                    )}

                    <div
                      style={{
                        marginTop: 'auto',
                        paddingTop: '12px',
                        borderTop: '1px solid var(--dash-border)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '8px',
                        flexWrap: 'wrap',
                      }}
                    >
                      <Button
                        size="sm"
                        variant={item.is_featured ? 'secondary' : 'outline'}
                        icon={item.is_featured ? 'ri-star-fill' : 'ri-star-line'}
                        onClick={() => handleToggleFeatured(item)}
                      >
                        {item.is_featured ? 'Unggulan' : 'Tandai'}
                      </Button>

                      <div style={{ display: 'flex', gap: '6px' }}>
                        <Button size="sm" variant="secondary" icon="ri-edit-line" onClick={() => openEditModal(item)}>
                          Edit
                        </Button>
                        <Button size="sm" variant="danger" icon="ri-delete-bin-line" onClick={() => setDeleteTarget(item)}>
                          Hapus
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.6)',
            backdropFilter: 'blur(3px)',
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
              maxWidth: '720px',
              maxHeight: '90vh',
              overflowY: 'auto',
              background: 'var(--dash-card-bg)',
              borderRadius: '16px',
              border: '1px solid var(--dash-border)',
              boxShadow: '0 24px 60px rgba(0,0,0,0.3)',
            }}
          >
            <div
              style={{
                padding: '18px 22px',
                borderBottom: '1px solid var(--dash-border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <h3 style={{ margin: 0, fontSize: '17px', fontWeight: 800, color: 'var(--dash-text-main)' }}>
                {editingItem ? `Edit Portofolio: ${editingItem.title}` : 'Tambah Portofolio Proyek Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                style={{ background: 'none', border: 'none', fontSize: '20px', color: 'var(--dash-text-muted)', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {modalError && (
                <div
                  style={{
                    padding: '10px 14px',
                    borderRadius: '8px',
                    background: '#fef2f2',
                    border: '1px solid #fecaca',
                    color: '#991b1b',
                    fontSize: '13px',
                    fontWeight: 600,
                  }}
                >
                  {modalError}
                </div>
              )}

              <ImgBBUploader
                label="Gambar Utama Portofolio (Wajib)"
                folder="portfolio"
                value={form.image_url}
                onChange={(url) => setForm((prev) => ({ ...prev, image_url: url }))}
              />

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}>
                <div>
                  <label style={labelStyle}>Judul Proyek *</label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="Contoh: Pembangunan Rumah 2 Lantai Sleman"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Slug URL</label>
                  <input
                    type="text"
                    value={form.slug}
                    onChange={(e) => {
                      setSlugTouched(true);
                      setForm((prev) => ({ ...prev, slug: e.target.value }));
                    }}
                    placeholder="otomatis-dari-judul"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
                <div>
                  <label style={labelStyle}>Kategori Utama *</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value as PortfolioCategoryValue }))}
                    style={inputStyle}
                  >
                    {PORTFOLIO_CATEGORY_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Sub-Kategori / Jenis Bangunan</label>
                  <input
                    type="text"
                    value={form.subcategory}
                    onChange={(e) => setForm((prev) => ({ ...prev, subcategory: e.target.value }))}
                    placeholder="Contoh: Rumah Tinggal, Café, Ruko"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Nama Klien</label>
                  <input
                    type="text"
                    value={form.client_name}
                    onChange={(e) => setForm((prev) => ({ ...prev, client_name: e.target.value }))}
                    placeholder="Contoh: Ibu Theresia"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Lokasi Proyek</label>
                  <input
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))}
                    placeholder="Contoh: Sleman, D.I. Yogyakarta"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Deskripsi Proyek</label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Jelaskan lingkup pekerjaan, gaya desain, luas bangunan, atau keunggulan proyek..."
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </div>

              {/* Gallery URLs */}
              <div style={{ padding: '14px', borderRadius: '10px', background: 'var(--dash-bg)', border: '1px solid var(--dash-border)' }}>
                <label style={{ ...labelStyle, marginBottom: '8px' }}>
                  Galeri Foto Tambahan ({form.gallery_urls.length})
                </label>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
                  <input
                    type="text"
                    value={newGalleryUrl}
                    onChange={(e) => setNewGalleryUrl(e.target.value)}
                    placeholder="Tempel URL foto tambahan lalu klik Tambah..."
                    style={{ ...inputStyle, flex: 1 }}
                  />
                  <Button type="button" variant="secondary" onClick={() => handleAddGalleryUrl(newGalleryUrl)}>
                    + URL
                  </Button>
                </div>
                <ImgBBUploader
                  label="Atau Upload Foto Galeri Tambahan"
                  folder="portfolio-gallery"
                  value=""
                  onChange={(url) => {
                    if (url) handleAddGalleryUrl(url);
                  }}
                />
                {form.gallery_urls.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '8px' }}>
                    {form.gallery_urls.map((gUrl, idx) => (
                      <div
                        key={idx}
                        style={{
                          position: 'relative',
                          width: '76px',
                          height: '76px',
                          borderRadius: '8px',
                          overflow: 'hidden',
                          border: '1px solid var(--dash-border)',
                        }}
                      >
                        <img
                          src={formatSafeImageUrl(gUrl)}
                          alt={`Galeri ${idx + 1}`}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              gallery_urls: prev.gallery_urls.filter((_, i) => i !== idx),
                            }))
                          }
                          style={{
                            position: 'absolute',
                            top: '2px',
                            right: '2px',
                            width: '20px',
                            height: '20px',
                            borderRadius: '50%',
                            background: 'rgba(220, 38, 38, 0.9)',
                            color: '#fff',
                            border: 'none',
                            fontSize: '11px',
                            cursor: 'pointer',
                            lineHeight: 1,
                          }}
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '13.5px', fontWeight: 600 }}>
                <input
                  type="checkbox"
                  checked={form.is_featured}
                  onChange={(e) => setForm((prev) => ({ ...prev, is_featured: e.target.checked }))}
                  style={{ width: '16px', height: '16px', accentColor: '#f97316' }}
                />
                Tampilkan sebagai Portofolio Unggulan (prioritas di Laman Depan)
              </label>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', paddingTop: '8px', borderTop: '1px solid var(--dash-border)' }}>
                <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
                  Batal
                </Button>
                <Button type="submit" variant="primary" loading={submitting} icon="ri-save-line">
                  {editingItem ? 'Simpan Perubahan' : 'Simpan Portofolio'}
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
            background: 'rgba(15, 23, 42, 0.6)',
            zIndex: 1300,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '420px',
              background: 'var(--dash-card-bg)',
              borderRadius: '14px',
              padding: '22px',
              border: '1px solid var(--dash-border)',
              boxShadow: '0 20px 50px rgba(0,0,0,0.28)',
            }}
          >
            <h4 style={{ margin: '0 0 8px', fontSize: '16px', fontWeight: 800, color: 'var(--dash-text-main)' }}>
              Hapus Portofolio?
            </h4>
            <p style={{ margin: '0 0 18px', fontSize: '13.5px', color: 'var(--dash-text-muted)', lineHeight: 1.5 }}>
              Anda yakin ingin menghapus <strong>{deleteTarget.title}</strong> dari database? Tindakan ini akan langsung memperbarui laman portofolio publik.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <Button variant="secondary" onClick={() => setDeleteTarget(null)} disabled={deleting}>
                Batal
              </Button>
              <Button variant="danger" loading={deleting} onClick={handleDelete}>
                Ya, Hapus Permanen
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
