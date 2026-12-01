'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, Button, Badge } from './ui';
import ImgBBUploader from './ImgBBUploader';
import { formatSafeImageUrl } from '@/lib/imgbb';
import {
  ARTICLE_CATEGORY_PRESETS,
  ArticleStatusValue,
  slugifyText,
} from '@/lib/contentLabels';

interface ArticleItem {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  cover_image: string | null;
  category: string | null;
  status: ArticleStatusValue;
  views: number;
  published_at: string;
  createdAt: string;
  updatedAt: string;
  author?: {
    id: number;
    name: string;
    designation?: string | null;
  } | null;
}

interface ArticleFormState {
  title: string;
  slug: string;
  category: string;
  status: ArticleStatusValue;
  published_at: string;
  cover_image: string;
  excerpt: string;
  content: string;
}

const getTodayInputValue = () => new Date().toISOString().slice(0, 10);

const INITIAL_FORM: ArticleFormState = {
  title: '',
  slug: '',
  category: 'Edukasi Konstruksi',
  status: 'PUBLISHED',
  published_at: getTodayInputValue(),
  cover_image: '',
  excerpt: '',
  content: '',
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

export default function ArticleManagementConsole() {
  const [articles, setArticles] = useState<ArticleItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | ArticleStatusValue>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');

  const [alertSuccess, setAlertSuccess] = useState<string | null>(null);
  const [alertError, setAlertError] = useState<string | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<ArticleItem | null>(null);
  const [form, setForm] = useState<ArticleFormState>(INITIAL_FORM);
  const [slugTouched, setSlugTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<ArticleItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchArticles = async () => {
    setLoading(true);
    setAlertError(null);
    try {
      const res = await fetch('/api/articles?all=true');
      const data = await res.json();
      if (data.success && Array.isArray(data.articles)) {
        setArticles(data.articles);
      } else {
        setAlertError(data.error || 'Gagal memuat daftar artikel.');
      }
    } catch (err: any) {
      setAlertError(err.message || 'Terjadi kesalahan jaringan.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const availableCategories = useMemo(() => {
    const set = new Set<string>();
    articles.forEach((a) => {
      if (a.category) set.add(a.category);
    });
    return Array.from(set);
  }, [articles]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((art) => {
      const matchStatus = statusFilter === 'ALL' || art.status === statusFilter;
      const matchCat = categoryFilter === 'ALL' || art.category === categoryFilter;
      const matchSearch =
        !q ||
        art.title.toLowerCase().includes(q) ||
        (art.excerpt || '').toLowerCase().includes(q) ||
        (art.category || '').toLowerCase().includes(q);
      return matchStatus && matchCat && matchSearch;
    });
  }, [articles, statusFilter, categoryFilter, searchQuery]);

  const stats = useMemo(
    () => ({
      total: articles.length,
      published: articles.filter((a) => a.status === 'PUBLISHED').length,
      draft: articles.filter((a) => a.status === 'DRAFT').length,
      totalViews: articles.reduce((sum, a) => sum + (a.views || 0), 0),
    }),
    [articles]
  );

  const openCreateModal = () => {
    setEditingArticle(null);
    setForm({ ...INITIAL_FORM, published_at: getTodayInputValue() });
    setSlugTouched(false);
    setModalError(null);
    setModalOpen(true);
  };

  const openEditModal = (art: ArticleItem) => {
    setEditingArticle(art);
    const pubDateStr = art.published_at
      ? new Date(art.published_at).toISOString().slice(0, 10)
      : getTodayInputValue();
    setForm({
      title: art.title,
      slug: art.slug,
      category: art.category || 'Edukasi Konstruksi',
      status: art.status,
      published_at: pubDateStr,
      cover_image: art.cover_image || '',
      excerpt: art.excerpt || '',
      content: art.content || '',
    });
    setSlugTouched(true);
    setModalError(null);
    setModalOpen(true);
  };

  const handleTitleChange = (val: string) => {
    setForm((prev) => ({
      ...prev,
      title: val,
      slug: !slugTouched && !editingArticle ? slugifyText(val) : prev.slug,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalError(null);

    if (!form.title.trim() || !form.content.trim()) {
      setModalError('Judul artikel dan isi konten wajib diisi.');
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = editingArticle ? `/api/articles/${editingArticle.id}` : '/api/articles';
      const method = editingArticle ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setModalError(data.error || 'Gagal menyimpan artikel.');
        return;
      }

      setModalOpen(false);
      setAlertSuccess(data.message || 'Artikel berhasil disimpan.');
      await fetchArticles();
    } catch (err: any) {
      setModalError(err.message || 'Terjadi kesalahan saat menyimpan artikel.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = async (art: ArticleItem) => {
    const nextStatus: ArticleStatusValue = art.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED';
    setAlertError(null);
    setAlertSuccess(null);
    try {
      const res = await fetch(`/api/articles/${art.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setAlertError(data.error || 'Gagal mengubah status artikel.');
        return;
      }
      setArticles((prev) => prev.map((a) => (a.id === art.id ? data.article : a)));
      setAlertSuccess(
        `Artikel "${art.title}" diubah menjadi ${nextStatus === 'PUBLISHED' ? 'Dipublikasikan' : 'Draf'}.`
      );
    } catch (err: any) {
      setAlertError(err.message || 'Gagal memperbarui status.');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setAlertError(null);
    try {
      const res = await fetch(`/api/articles/${deleteTarget.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setAlertError(data.error || 'Gagal menghapus artikel.');
        setDeleteTarget(null);
        return;
      }
      setDeleteTarget(null);
      setAlertSuccess(data.message || 'Artikel berhasil dihapus.');
      await fetchArticles();
    } catch (err: any) {
      setAlertError(err.message || 'Terjadi kesalahan saat menghapus artikel.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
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
          { label: 'Total Artikel', value: stats.total, color: '#111827', icon: 'ri-article-line' },
          { label: 'Dipublikasikan', value: stats.published, color: '#10b981', icon: 'ri-check-double-line' },
          { label: 'Konsep / Draf', value: stats.draft, color: '#f59e0b', icon: 'ri-draft-line' },
          { label: 'Total Pembaca', value: stats.totalViews, color: '#0284c7', icon: 'ri-eye-line' },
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

      {/* List & Filter */}
      <Card>
        <CardHeader>
          <CardTitle icon="ri-article-line">Daftar Artikel & Edukasi ({filteredArticles.length})</CardTitle>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari judul atau topik artikel..."
              style={{ ...inputStyle, width: '220px', padding: '8px 12px' }}
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'ALL' | ArticleStatusValue)}
              style={{ ...inputStyle, width: 'auto', padding: '8px 12px' }}
            >
              <option value="ALL">Semua Status</option>
              <option value="PUBLISHED">Dipublikasikan</option>
              <option value="DRAFT">Draf</option>
            </select>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              style={{ ...inputStyle, width: 'auto', padding: '8px 12px' }}
            >
              <option value="ALL">Semua Kategori</option>
              {availableCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <Button variant="primary" icon="ri-quill-pen-line" onClick={openCreateModal}>
              Tulis Artikel Baru
            </Button>
          </div>
        </CardHeader>

        <CardContent>
          {loading ? (
            <div style={{ padding: '48px 0', textAlign: 'center', color: 'var(--dash-text-muted)' }}>
              Memuat daftar artikel dari Supabase...
            </div>
          ) : filteredArticles.length === 0 ? (
            <div style={{ padding: '48px 16px', textAlign: 'center', color: 'var(--dash-text-muted)' }}>
              <i className="ri-file-text-line" style={{ fontSize: '38px', display: 'block', marginBottom: '8px' }}></i>
              Belum ada artikel yang sesuai filter.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {filteredArticles.map((art) => (
                <div
                  key={art.id}
                  style={{
                    border: '1px solid var(--dash-border)',
                    borderRadius: '14px',
                    padding: '16px',
                    background: 'var(--dash-card-bg)',
                    display: 'flex',
                    gap: '16px',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                  }}
                >
                  <div
                    style={{
                      width: '128px',
                      height: '88px',
                      borderRadius: '10px',
                      overflow: 'hidden',
                      background: '#f1f5f9',
                      flexShrink: 0,
                    }}
                  >
                    {art.cover_image ? (
                      <img
                        src={formatSafeImageUrl(art.cover_image)}
                        alt={art.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : (
                      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
                        <i className="ri-image-line" style={{ fontSize: '28px' }}></i>
                      </div>
                    )}
                  </div>

                  <div style={{ flex: '1 1 280px', minWidth: 0 }}>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '6px' }}>
                      <Badge variant={art.status === 'PUBLISHED' ? 'success' : 'warning'}>
                        {art.status === 'PUBLISHED' ? 'PUBLISHED' : 'DRAFT'}
                      </Badge>
                      {art.category && <Badge variant="info">{art.category}</Badge>}
                      <span style={{ fontSize: '12px', color: 'var(--dash-text-muted)' }}>
                        <i className="ri-calendar-line me-1"></i>
                        {new Date(art.published_at || art.createdAt).toLocaleDateString('id-ID', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                      <span style={{ fontSize: '12px', color: 'var(--dash-text-muted)' }}>
                        <i className="ri-eye-line me-1"></i>
                        {art.views || 0} dibaca
                      </span>
                    </div>

                    <div style={{ fontSize: '15.5px', fontWeight: 700, color: 'var(--dash-text-main)', marginBottom: '4px' }}>
                      {art.title}
                    </div>
                    <div style={{ fontSize: '12.5px', color: 'var(--dash-text-muted)', lineHeight: 1.5 }}>
                      {art.excerpt || `${art.content.slice(0, 120)}...`}
                    </div>
                    <div style={{ fontSize: '11.5px', color: 'var(--dash-text-muted)', marginTop: '4px' }}>
                      Slug: <code>/articles/{art.slug}</code> • Penulis: {art.author?.name || 'Tim Halo Bangun'}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                    {art.status === 'PUBLISHED' && (
                      <a href={`/articles/${art.slug}`} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                        <Button size="sm" variant="outline" icon="ri-external-link-line">
                          Lihat
                        </Button>
                      </a>
                    )}
                    <Button
                      size="sm"
                      variant={art.status === 'PUBLISHED' ? 'secondary' : 'success'}
                      icon={art.status === 'PUBLISHED' ? 'ri-inbox-archive-line' : 'ri-send-plane-line'}
                      onClick={() => handleToggleStatus(art)}
                    >
                      {art.status === 'PUBLISHED' ? 'Jadikan Draf' : 'Publikasikan'}
                    </Button>
                    <Button size="sm" variant="secondary" icon="ri-edit-line" onClick={() => openEditModal(art)}>
                      Edit
                    </Button>
                    <Button size="sm" variant="danger" icon="ri-delete-bin-line" onClick={() => setDeleteTarget(art)}>
                      Hapus
                    </Button>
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
              maxWidth: '780px',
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
                {editingArticle ? `Edit Artikel: ${editingArticle.title}` : 'Tulis Artikel Baru'}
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
                label="Gambar Sampul Artikel (Cover Image)"
                folder="articles"
                value={form.cover_image}
                onChange={(url) => setForm((prev) => ({ ...prev, cover_image: url }))}
              />

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}>
                <div>
                  <label style={labelStyle}>Judul Artikel *</label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="Contoh: Panduan Memilih Pondasi Rumah 2 Lantai"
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

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '14px' }}>
                <div>
                  <label style={labelStyle}>Kategori Artikel</label>
                  <input
                    type="text"
                    list="hb-article-cat-list"
                    value={form.category}
                    onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                    placeholder="Edukasi Konstruksi"
                    style={inputStyle}
                  />
                  <datalist id="hb-article-cat-list">
                    {ARTICLE_CATEGORY_PRESETS.map((cat) => (
                      <option key={cat} value={cat} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label style={labelStyle}>Status Publikasi</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value as ArticleStatusValue }))}
                    style={inputStyle}
                  >
                    <option value="PUBLISHED">Dipublikasikan (Tampil di Web)</option>
                    <option value="DRAFT">Draf (Disembunyikan)</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Tanggal Publikasi</label>
                  <input
                    type="date"
                    value={form.published_at}
                    onChange={(e) => setForm((prev) => ({ ...prev, published_at: e.target.value }))}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Ringkasan Singkat (Excerpt)</label>
                <textarea
                  rows={2}
                  value={form.excerpt}
                  onChange={(e) => setForm((prev) => ({ ...prev, excerpt: e.target.value }))}
                  placeholder="Ringkasan singkat 1-2 kalimat yang muncul di kartu artikel..."
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <label style={{ ...labelStyle, marginBottom: 0 }}>Isi Konten Artikel *</label>
                  <span style={{ fontSize: '11.5px', color: 'var(--dash-text-muted)' }}>
                    {form.content.length} karakter
                  </span>
                </div>
                <textarea
                  required
                  rows={10}
                  value={form.content}
                  onChange={(e) => setForm((prev) => ({ ...prev, content: e.target.value }))}
                  placeholder="Tulis artikel lengkap di sini. Pisahkan paragraf dengan baris kosong..."
                  style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.65 }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', paddingTop: '8px', borderTop: '1px solid var(--dash-border)' }}>
                <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
                  Batal
                </Button>
                <Button type="submit" variant="primary" loading={submitting} icon="ri-save-line">
                  {editingArticle ? 'Simpan Perubahan' : 'Simpan Artikel'}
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
              Hapus Artikel?
            </h4>
            <p style={{ margin: '0 0 18px', fontSize: '13.5px', color: 'var(--dash-text-muted)', lineHeight: 1.5 }}>
              Anda yakin ingin menghapus artikel <strong>{deleteTarget.title}</strong> secara permanen?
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
