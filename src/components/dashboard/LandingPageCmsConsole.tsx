"use client";

import React, { useState, useEffect } from 'react';
import ImgBBUploader from './ImgBBUploader';
import { formatSafeImageUrl } from '@/lib/imgbb';
import {
  SOCIAL_PLATFORM_OPTIONS,
  getPlatformMeta,
  normalizeSocialsConfig,
  type SocialLinkItem,
  type SocialLinksConfig,
  type SocialPlatformKey,
} from '@/lib/socials';

export default function LandingPageCmsConsole() {
  const [activeTab, setActiveTab] = useState<'hero' | 'about' | 'services' | 'whyChoose' | 'process' | 'cta' | 'counters' | 'testimonials' | 'footer' | 'settings'>('hero');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  // Contents state for all sections
  const [contents, setContents] = useState<Record<string, any>>({});

  // ImgBB tester state
  const [testImgBBKey, setTestImgBBKey] = useState('');
  const [testUploadFile, setTestUploadFile] = useState<File | null>(null);
  const [testUploading, setTestUploading] = useState(false);
  const [testResult, setTestResult] = useState<any>(null);
  const [testError, setTestError] = useState<string | null>(null);

  useEffect(() => {
    fetchContents();
  }, []);

  const fetchContents = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/landing-content');
      const data = await res.json();
      if (data.success && data.data) {
        setContents(data.data);
        if (data.data.settings?.imgbb_api_key) {
          setTestImgBBKey(data.data.settings.imgbb_api_key);
        }
      }
    } catch (err: any) {
      console.error('Failed to load landing content:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateSectionField = (section: string, field: string, value: any) => {
    setContents((prev) => ({
      ...prev,
      [section]: {
        ...(prev[section] || {}),
        [field]: value,
      },
    }));
  };

  const handleSaveSection = async (section: string) => {
    setSaving(true);
    setSaveSuccess(null);
    setSaveError(null);

    try {
      const res = await fetch(`/api/landing-content/${section}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contents[section] || {}),
      });

      const result = await res.json();

      if (result.success) {
        setSaveSuccess(`Bagian "${section.toUpperCase()}" berhasil disimpan ke Supabase! Perubahan langsung tayang di Laman Depan.`);
        setTimeout(() => setSaveSuccess(null), 4000);
      } else {
        setSaveError(result.error || 'Gagal menyimpan perubahan.');
      }
    } catch (err: any) {
      setSaveError(err.message || 'Terjadi kesalahan jaringan.');
    } finally {
      setSaving(false);
    }
  };

  const isSectionEnabled = (section: string) => contents[section]?.enabled !== false;

  const handleToggleSectionEnabled = async (section: string, sectionLabel: string) => {
    const nextEnabled = !isSectionEnabled(section);
    const nextPayload = {
      ...(contents[section] || {}),
      enabled: nextEnabled,
    };

    setContents((prev) => ({
      ...prev,
      [section]: nextPayload,
    }));

    setSaving(true);
    setSaveSuccess(null);
    setSaveError(null);

    try {
      const res = await fetch(`/api/landing-content/${section}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nextPayload),
      });
      const result = await res.json();

      if (result.success) {
        setSaveSuccess(
          `Section "${sectionLabel}" sekarang ${nextEnabled ? 'ON (Ditampilkan)' : 'OFF (Disembunyikan)'} di Laman Depan.`
        );
        setTimeout(() => setSaveSuccess(null), 4000);
      } else {
        setSaveError(result.error || 'Gagal memperbarui visibilitas section.');
      }
    } catch (err: any) {
      setSaveError(err.message || 'Terjadi kesalahan jaringan.');
    } finally {
      setSaving(false);
    }
  };

  const renderSectionHeader = (
    sectionKey: string,
    title: string,
    description: string,
    saveLabel: string,
    onSave?: () => void
  ) => {
    const enabled = isSectionEnabled(sectionKey);
    return (
      <>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '14px',
            marginBottom: enabled ? '20px' : '12px',
          }}
        >
          <div>
            <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#111827', margin: 0 }}>
              {title}
            </h3>
            <p style={{ fontSize: '13px', color: '#6b7280', margin: '4px 0 0 0' }}>
              {description}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '6px 12px',
                borderRadius: '10px',
                background: enabled ? '#f0fdf4' : '#f1f5f9',
                border: `1px solid ${enabled ? '#bbf7d0' : '#cbd5e1'}`,
              }}
            >
              <span style={{ fontSize: '12px', fontWeight: 600, color: enabled ? '#166534' : '#475569' }}>
                Status Section:
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={enabled}
                disabled={saving}
                onClick={() => handleToggleSectionEnabled(sectionKey, title)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 10px 4px 5px',
                  borderRadius: '999px',
                  border: 'none',
                  background: enabled ? '#16a34a' : '#94a3b8',
                  color: '#fff',
                  fontSize: '11px',
                  fontWeight: 700,
                  cursor: saving ? 'not-allowed' : 'pointer',
                  minWidth: '62px',
                  justifyContent: 'space-between',
                }}
              >
                <span
                  style={{
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    background: '#fff',
                    display: 'inline-block',
                  }}
                />
                {enabled ? 'ON' : 'OFF'}
              </button>
            </div>

            <button
              type="button"
              disabled={saving}
              onClick={onSave || (() => handleSaveSection(sectionKey))}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 20px',
                background: '#2563eb',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                fontSize: '13px',
                fontWeight: 600,
                cursor: saving ? 'not-allowed' : 'pointer',
              }}
            >
              <i className={saving ? 'ri-loader-4-line ri-spin' : 'ri-save-line'}></i>
              {saving ? 'Menyimpan...' : saveLabel}
            </button>
          </div>
        </div>

        {!enabled && (
          <div
            style={{
              marginBottom: '18px',
              padding: '10px 14px',
              background: '#fffbeb',
              border: '1px solid #fde68a',
              borderRadius: '8px',
              color: '#92400e',
              fontSize: '12.5px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <i className="ri-eye-off-line" style={{ fontSize: '16px' }}></i>
            <span>
              Section ini sedang <strong>OFF (Nonaktif)</strong> dan tidak ditampilkan di laman depan publik.
            </span>
          </div>
        )}
      </>
    );
  };

  // Test ImgBB direct upload
  const handleTestImgBBUpload = async () => {
    if (!testUploadFile) {
      setTestError('Pilih file gambar terlebih dahulu.');
      return;
    }

    setTestUploading(true);
    setTestError(null);
    setTestResult(null);

    try {
      const formData = new FormData();
      formData.append('image', testUploadFile);
      if (testImgBBKey.trim()) {
        formData.append('key', testImgBBKey.trim());
      }

      const res = await fetch('/api/upload/imgbb', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (data.success && data.data) {
        setTestResult(data.data);
      } else {
        setTestError(data.error || 'Upload gagal diperiksa.');
      }
    } catch (err: any) {
      setTestError(err.message || 'Koneksi ke API gagal.');
    } finally {
      setTestUploading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '40px', textAlign: 'center', background: '#fff', borderRadius: '12px', border: '1px solid #e5e7eb' }}>
        <i className="ri-loader-4-line ri-spin" style={{ fontSize: '32px', color: '#2563eb' }}></i>
        <p style={{ marginTop: '12px', color: '#6b7280', fontSize: '14px' }}>Memuat konten landing page dari Supabase...</p>
      </div>
    );
  }

  const hero = contents.hero || {};
  const about = contents.about || {};
  const services = contents.services || { items: [] };
  const whyChoose = contents.whyChoose || { items: [] };
  const process = contents.process || { steps: [] };
  const cta = contents.cta || {};
  const counters = contents.counters || { items: [] };
  const testimonials = contents.testimonials || { items: [] };
  const footer = contents.footer || {};
  const socialsConfig: SocialLinksConfig = normalizeSocialsConfig(contents.socials, footer.socials, {
    includeAllPlatforms: true,
  });
  const settings = contents.settings || {};

  const updateSocialsConfig = (nextConfig: SocialLinksConfig) => {
    const legacyMap: Record<string, string> = {};
    for (const item of nextConfig.items) {
      if (item.enabled && item.url.trim() && !legacyMap[item.platform]) {
        legacyMap[item.platform] = item.url.trim();
      }
    }
    setContents((prev) => ({
      ...prev,
      socials: nextConfig,
      footer: {
        ...(prev.footer || {}),
        socials: {
          ...(prev.footer?.socials || {}),
          instagram: legacyMap.instagram || '',
          facebook: legacyMap.facebook || '',
          youtube: legacyMap.youtube || '',
          linkedin: legacyMap.linkedin || '',
          tiktok: legacyMap.tiktok || '',
          twitter: legacyMap.twitter || '',
          threads: legacyMap.threads || '',
          pinterest: legacyMap.pinterest || '',
          telegram: legacyMap.telegram || '',
          whatsapp: legacyMap.whatsapp || '',
          website: legacyMap.website || '',
        },
      },
    }));
  };

  const handleAddSocialItem = () => {
    const usedPlatforms = new Set(socialsConfig.items.map((item) => item.platform));
    const nextPlatform =
      SOCIAL_PLATFORM_OPTIONS.find((opt) => !usedPlatforms.has(opt.value)) || SOCIAL_PLATFORM_OPTIONS[0];
    const newItem: SocialLinkItem = {
      id: `soc-${Date.now()}`,
      platform: nextPlatform.value,
      label: nextPlatform.label,
      url: '',
      enabled: true,
    };
    updateSocialsConfig({
      ...socialsConfig,
      items: [...socialsConfig.items, newItem],
    });
  };

  const handleUpdateSocialItem = (index: number, patch: Partial<SocialLinkItem>) => {
    const nextItems = [...socialsConfig.items];
    nextItems[index] = { ...nextItems[index], ...patch };
    updateSocialsConfig({ ...socialsConfig, items: nextItems });
  };

  const handleMoveSocialItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= socialsConfig.items.length) return;
    const nextItems = [...socialsConfig.items];
    const [moved] = nextItems.splice(index, 1);
    nextItems.splice(target, 0, moved);
    updateSocialsConfig({ ...socialsConfig, items: nextItems });
  };

  const handleRemoveSocialItem = (index: number) => {
    const nextItems = socialsConfig.items.filter((_, idx) => idx !== index);
    updateSocialsConfig({ ...socialsConfig, items: nextItems });
  };

  const handleSaveFooterAndSocials = async () => {
    setSaving(true);
    setSaveSuccess(null);
    setSaveError(null);

    try {
      const [footerRes, socialsRes] = await Promise.all([
        fetch('/api/landing-content/footer', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(contents.footer || {}),
        }),
        fetch('/api/landing-content/socials', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(socialsConfig),
        }),
      ]);

      const [footerJson, socialsJson] = await Promise.all([footerRes.json(), socialsRes.json()]);

      if (footerJson.success && socialsJson.success) {
        setSaveSuccess('Pengaturan Kontak, Sosmed & Footer berhasil disimpan! Perubahan langsung tayang di Laman Depan.');
        setTimeout(() => setSaveSuccess(null), 4000);
      } else {
        setSaveError(footerJson.error || socialsJson.error || 'Gagal menyimpan perubahan.');
      }
    } catch (err: any) {
      setSaveError(err.message || 'Terjadi kesalahan jaringan.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ background: '#fff', borderRadius: '12px', border: '1px solid #e5e7eb', overflow: 'hidden' }}>
      {/* Header Banner */}
      <div style={{
        padding: '24px 32px',
        borderBottom: '1px solid #e5e7eb',
        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        color: '#fff',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span style={{ background: '#f59e0b', color: '#000', fontSize: '11px', fontWeight: 700, padding: '2px 8px', borderRadius: '4px' }}>
              CMS LANDING PAGE
            </span>
            <span style={{ fontSize: '12px', color: '#94a3b8' }}>
              <i className="ri-database-2-line"></i> Terkoneksi ke Supabase Database
            </span>
          </div>
          <h2 style={{ fontSize: '20px', fontWeight: 700, margin: 0, color: '#fff' }}>
            Manajemen Konten Dinamis Laman Depan
          </h2>
          <p style={{ fontSize: '13px', color: '#cbd5e1', margin: '4px 0 0 0' }}>
            Ubah teks, judul, tombol, ikon, serta unggah gambar langsung ke ImgBB CDN untuk semua komponen website publik.
          </p>
        </div>

        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 18px',
            background: 'rgba(255,255,255,0.1)',
            color: '#fff',
            borderRadius: '8px',
            fontSize: '13px',
            fontWeight: 500,
            textDecoration: 'none',
            border: '1px solid rgba(255,255,255,0.2)'
          }}
        >
          <i className="ri-external-link-line"></i> Lihat Laman Depan Live
        </a>
      </div>

      {/* Toast Alert */}
      {saveSuccess && (
        <div style={{
          margin: '16px 32px 0 32px',
          padding: '12px 16px',
          background: '#dcfce7',
          border: '1px solid #86efac',
          borderRadius: '8px',
          color: '#15803d',
          fontSize: '14px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <i className="ri-checkbox-circle-fill" style={{ fontSize: '18px' }}></i>
          {saveSuccess}
        </div>
      )}

      {saveError && (
        <div style={{
          margin: '16px 32px 0 32px',
          padding: '12px 16px',
          background: '#fee2e2',
          border: '1px solid #fca5a5',
          borderRadius: '8px',
          color: '#b91c1c',
          fontSize: '14px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <i className="ri-error-warning-fill" style={{ fontSize: '18px' }}></i>
          {saveError}
        </div>
      )}

      {/* Tabs Bar */}
      <div style={{
        display: 'flex',
        overflowX: 'auto',
        borderBottom: '1px solid #e5e7eb',
        background: '#f8fafc',
        padding: '0 16px'
      }}>
        {[
          { key: 'hero', label: '1. Hero & Banner', icon: 'ri-slideshow-line', isSection: true },
          { key: 'about', label: '2. Tentang Kami', icon: 'ri-building-line', isSection: true },
          { key: 'services', label: '3. 4 Layanan Utama', icon: 'ri-tools-line', isSection: true },
          { key: 'whyChoose', label: '4. Mengapa Kami?', icon: 'ri-shield-star-line', isSection: true },
          { key: 'process', label: '5. Alur Pemesanan', icon: 'ri-flow-chart', isSection: true },
          { key: 'cta', label: '6. Banner Konsultasi', icon: 'ri-customer-service-line', isSection: true },
          { key: 'counters', label: '7. Statistik', icon: 'ri-bar-chart-box-line', isSection: true },
          { key: 'testimonials', label: '8. Testimoni', icon: 'ri-chat-smile-2-line', isSection: true },
          { key: 'footer', label: '9. Kontak, Sosmed & Footer', icon: 'ri-contacts-book-line', isSection: true },
          { key: 'settings', label: '⚙️ ImgBB & Media', icon: 'ri-image-add-line', isSection: false },
        ].map((tab) => {
          const sectionOn = !tab.isSection || isSectionEnabled(tab.key);
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key as any)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '14px 18px',
                border: 'none',
                borderBottom: activeTab === tab.key ? '2px solid #2563eb' : '2px solid transparent',
                background: 'none',
                color: activeTab === tab.key ? '#2563eb' : '#64748b',
                fontWeight: activeTab === tab.key ? 600 : 500,
                fontSize: '13px',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                opacity: sectionOn ? 1 : 0.7,
              }}
            >
              <i className={tab.icon}></i>
              {tab.label}
              {tab.isSection && (
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: 700,
                    padding: '1px 6px',
                    borderRadius: '999px',
                    background: sectionOn ? '#dcfce7' : '#e2e8f0',
                    color: sectionOn ? '#15803d' : '#475569',
                  }}
                >
                  {sectionOn ? 'ON' : 'OFF'}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      <div style={{ padding: '28px 32px' }}>
        {/* TAB 1: HERO */}
        {activeTab === 'hero' && (
          <div>
            {renderSectionHeader(
              'hero',
              'Pengaturan Hero Banner & Headline Utama',
              'Atur judul utama, narasi pendukung, gambar latar belakang, dan tombol aksi yang tampil di bagian paling atas.',
              'Simpan Perubahan Hero'
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Badge Tagline Atas
                </label>
                <input
                  type="text"
                  value={hero.badgeText || ''}
                  onChange={(e) => updateSectionField('hero', 'badgeText', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Judul Utama (Headline H1)
                </label>
                <input
                  type="text"
                  value={hero.title || ''}
                  onChange={(e) => updateSectionField('hero', 'title', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px', fontWeight: 600 }}
                />
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Sub-Judul / Deskripsi Pendukung
                </label>
                <textarea
                  rows={3}
                  value={hero.subtitle || ''}
                  onChange={(e) => updateSectionField('hero', 'subtitle', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Teks Tombol Utama (CTA 1)
                </label>
                <input
                  type="text"
                  value={hero.primaryButtonText || ''}
                  onChange={(e) => updateSectionField('hero', 'primaryButtonText', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Link Tombol Utama (misal: WhatsApp / Form)
                </label>
                <input
                  type="text"
                  value={hero.primaryButtonLink || ''}
                  onChange={(e) => updateSectionField('hero', 'primaryButtonLink', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Teks Tombol Kedua (CTA 2)
                </label>
                <input
                  type="text"
                  value={hero.secondaryButtonText || ''}
                  onChange={(e) => updateSectionField('hero', 'secondaryButtonText', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Link Tombol Kedua (misal: /login)
                </label>
                <input
                  type="text"
                  value={hero.secondaryButtonLink || ''}
                  onChange={(e) => updateSectionField('hero', 'secondaryButtonLink', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Angka Highlight Cepat
                </label>
                <input
                  type="text"
                  placeholder="cth. 150+ (kosongkan untuk menyembunyikan angka)"
                  value={hero.statsNumber ?? ''}
                  onChange={(e) => updateSectionField('hero', 'statsNumber', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Label Highlight Cepat
                </label>
                <input
                  type="text"
                  placeholder="cth. Proyek Selesai Tepat Waktu"
                  value={hero.statsLabel ?? ''}
                  onChange={(e) => updateSectionField('hero', 'statsLabel', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>

              <div
                style={{
                  gridColumn: '1 / -1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '10px',
                }}
              >
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#0f172a' }}>
                    Tampilkan Kartu Highlight Cepat di Hero
                  </div>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>
                    Kartu mengambang di bawah Hero Banner. Matikan (OFF) jika tidak ingin menampilkan kartu highlight.
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={hero.showHighlight !== false}
                  onClick={() => updateSectionField('hero', 'showHighlight', hero.showHighlight === false)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '4px 10px 4px 5px',
                    borderRadius: '999px',
                    border: 'none',
                    background: hero.showHighlight !== false ? '#16a34a' : '#94a3b8',
                    color: '#fff',
                    fontSize: '11px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    minWidth: '62px',
                    justifyContent: 'space-between',
                  }}
                >
                  <span
                    style={{
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      background: '#fff',
                      display: 'inline-block',
                    }}
                  />
                  {hero.showHighlight !== false ? 'ON' : 'OFF'}
                </button>
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <ImgBBUploader
                  label="Gambar Background Utama Hero (Upload via ImgBB)"
                  value={hero.backgroundImage}
                  onChange={(url) => updateSectionField('hero', 'backgroundImage', url)}
                />
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <ImgBBUploader
                  label="Gambar Banner 1 — Slide 1 (Upload via ImgBB)"
                  value={hero.bannerImage1 || '/main-assets/img/hero/hero_thumb_1_1.png'}
                  onChange={(url) => updateSectionField('hero', 'bannerImage1', url)}
                />
              </div>

              {[
                {
                  slideNum: 2,
                  enabledKey: 'slide2Enabled',
                  titleKey: 'slide2Title',
                  subtitleKey: 'slide2Subtitle',
                  btnTextKey: 'slide2ButtonText',
                  btnLinkKey: 'slide2ButtonLink',
                  imageKey: 'bannerImage2',
                  defaultImage: '/main-assets/img/hero/hero_thumb_1_2.png',
                },
                {
                  slideNum: 3,
                  enabledKey: 'slide3Enabled',
                  titleKey: 'slide3Title',
                  subtitleKey: 'slide3Subtitle',
                  btnTextKey: 'slide3ButtonText',
                  btnLinkKey: 'slide3ButtonLink',
                  imageKey: 'bannerImage3',
                  defaultImage: '/main-assets/img/hero/hero_thumb_1_3.png',
                },
              ].map((s) => {
                const isSlideOn = hero[s.enabledKey] !== false;
                return (
                  <div
                    key={s.slideNum}
                    style={{
                      gridColumn: '1 / -1',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      padding: '18px 20px',
                      background: '#f8fafc',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '10px',
                        marginBottom: '14px',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span
                          style={{
                            background: '#2563eb',
                            color: '#fff',
                            fontSize: '11.5px',
                            fontWeight: 700,
                            padding: '2px 9px',
                            borderRadius: '6px',
                          }}
                        >
                          Banner #{s.slideNum}
                        </span>
                        <h4 style={{ margin: 0, fontSize: '14.5px', fontWeight: 700, color: '#0f172a' }}>
                          Pengaturan Konten & Gambar Banner {s.slideNum}
                        </h4>
                      </div>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={isSlideOn}
                        onClick={() => updateSectionField('hero', s.enabledKey, !isSlideOn)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '4px 10px 4px 5px',
                          borderRadius: '999px',
                          border: 'none',
                          background: isSlideOn ? '#16a34a' : '#94a3b8',
                          color: '#fff',
                          fontSize: '11px',
                          fontWeight: 700,
                          cursor: 'pointer',
                          minWidth: '62px',
                          justifyContent: 'space-between',
                        }}
                      >
                        <span
                          style={{
                            width: '16px',
                            height: '16px',
                            borderRadius: '50%',
                            background: '#fff',
                            display: 'inline-block',
                          }}
                        />
                        {isSlideOn ? 'ON' : 'OFF'}
                      </button>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                      <div style={{ gridColumn: '1 / -1' }}>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                          Judul Banner {s.slideNum}
                        </label>
                        <input
                          type="text"
                          value={hero[s.titleKey] ?? ''}
                          onChange={(e) => updateSectionField('hero', s.titleKey, e.target.value)}
                          style={{ width: '100%', padding: '9px 12px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '13.5px', background: '#fff' }}
                        />
                      </div>

                      <div style={{ gridColumn: '1 / -1' }}>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                          Sub-Judul Banner {s.slideNum}
                        </label>
                        <textarea
                          rows={2}
                          value={hero[s.subtitleKey] ?? ''}
                          onChange={(e) => updateSectionField('hero', s.subtitleKey, e.target.value)}
                          style={{ width: '100%', padding: '9px 12px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '13.5px', background: '#fff' }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                          Teks Tombol Banner {s.slideNum}
                        </label>
                        <input
                          type="text"
                          value={hero[s.btnTextKey] ?? ''}
                          onChange={(e) => updateSectionField('hero', s.btnTextKey, e.target.value)}
                          style={{ width: '100%', padding: '9px 12px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '13.5px', background: '#fff' }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                          Link Tombol Banner {s.slideNum}
                        </label>
                        <input
                          type="text"
                          value={hero[s.btnLinkKey] ?? ''}
                          onChange={(e) => updateSectionField('hero', s.btnLinkKey, e.target.value)}
                          style={{ width: '100%', padding: '9px 12px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '13.5px', background: '#fff' }}
                        />
                      </div>

                      <div style={{ gridColumn: '1 / -1' }}>
                        <ImgBBUploader
                          label={`Gambar Banner ${s.slideNum} — Slide ${s.slideNum} (Upload via ImgBB)`}
                          value={hero[s.imageKey] || s.defaultImage}
                          onChange={(url) => updateSectionField('hero', s.imageKey, url)}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: ABOUT */}
        {activeTab === 'about' && (
          <div>
            {renderSectionHeader(
              'about',
              'Pengaturan Bagian Tentang Kami (Company Profile)',
              'Atur narasi deskripsi perusahaan, tahun pengalaman, daftar poin keunggulan, dan foto kantor/tim.',
              'Simpan Perubahan About'
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Badge Tagline
                </label>
                <input
                  type="text"
                  value={about.badge || ''}
                  onChange={(e) => updateSectionField('about', 'badge', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  No. Telepon Konsultasi Cepat
                </label>
                <input
                  type="text"
                  value={about.phoneConsult || ''}
                  onChange={(e) => updateSectionField('about', 'phoneConsult', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Judul Tentang Kami (H2)
                </label>
                <input
                  type="text"
                  value={about.title || ''}
                  onChange={(e) => updateSectionField('about', 'title', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px', fontWeight: 600 }}
                />
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Deskripsi Narasi Perusahaan
                </label>
                <textarea
                  rows={4}
                  value={about.description || ''}
                  onChange={(e) => updateSectionField('about', 'description', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Tahun Pengalaman (Angka)
                </label>
                <input
                  type="number"
                  value={about.experienceYears || 0}
                  onChange={(e) => updateSectionField('about', 'experienceYears', parseInt(e.target.value) || 0)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Label Pengalaman
                </label>
                <input
                  type="text"
                  value={about.experienceLabel || ''}
                  onChange={(e) => updateSectionField('about', 'experienceLabel', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <ImgBBUploader
                  label="Foto Utama Bagian About (Upload via ImgBB)"
                  value={about.mainImage}
                  onChange={(url) => updateSectionField('about', 'mainImage', url)}
                />
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Daftar Poin Keunggulan (Satu per baris)
                </label>
                <textarea
                  rows={5}
                  value={Array.isArray(about.features) ? about.features.join('\n') : ''}
                  onChange={(e) => updateSectionField('about', 'features', e.target.value.split('\n').filter(Boolean))}
                  placeholder="Poin 1&#10;Poin 2&#10;Poin 3"
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SERVICES */}
        {activeTab === 'services' && (
          <div>
            {renderSectionHeader(
              'services',
              'Pengaturan 4 Layanan Utama Konstruksi',
              'Atur judul layanan, deskripsi, tautan, serta foto/ikon untuk Desain Arsitektur, Pembangunan, RAB, dan PBG.',
              'Simpan Perubahan Layanan'
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Badge Layanan
                </label>
                <input
                  type="text"
                  value={services.badge || ''}
                  onChange={(e) => updateSectionField('services', 'badge', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Judul Section Layanan (H2)
                </label>
                <input
                  type="text"
                  value={services.title || ''}
                  onChange={(e) => updateSectionField('services', 'title', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px', fontWeight: 600 }}
                />
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Sub-Judul Penjelasan
                </label>
                <input
                  type="text"
                  value={services.subtitle || ''}
                  onChange={(e) => updateSectionField('services', 'subtitle', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>
            </div>

            {/* List 4 Services */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {(services.items || []).map((item: any, idx: number) => (
                <div key={item.id || idx} style={{ border: '1px solid #e5e7eb', borderRadius: '10px', padding: '20px', background: '#f9fafb' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                    <span style={{ background: '#2563eb', color: '#fff', fontSize: '12px', fontWeight: 700, padding: '2px 8px', borderRadius: '4px' }}>
                      Layanan #{idx + 1}
                    </span>
                    <h4 style={{ margin: 0, fontSize: '15px', fontWeight: 600, color: '#111827' }}>
                      {item.title}
                    </h4>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                        Nama Layanan
                      </label>
                      <input
                        type="text"
                        value={item.title || ''}
                        onChange={(e) => {
                          const newItems = [...services.items];
                          newItems[idx] = { ...newItems[idx], title: e.target.value };
                          updateSectionField('services', 'items', newItems);
                        }}
                        style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '13px' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                        Subjudul Singkat
                      </label>
                      <input
                        type="text"
                        value={item.subtitle || ''}
                        onChange={(e) => {
                          const newItems = [...services.items];
                          newItems[idx] = { ...newItems[idx], subtitle: e.target.value };
                          updateSectionField('services', 'items', newItems);
                        }}
                        style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '13px' }}
                      />
                    </div>

                    <div style={{ gridColumn: '1 / -1' }}>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                        Deskripsi Layanan
                      </label>
                      <textarea
                        rows={2}
                        value={item.description || ''}
                        onChange={(e) => {
                          const newItems = [...services.items];
                          newItems[idx] = { ...newItems[idx], description: e.target.value };
                          updateSectionField('services', 'items', newItems);
                        }}
                        style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '13px' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                        Ikon RemixIcon (misal: ri-building-line)
                      </label>
                      <input
                        type="text"
                        value={item.icon || ''}
                        onChange={(e) => {
                          const newItems = [...services.items];
                          newItems[idx] = { ...newItems[idx], icon: e.target.value };
                          updateSectionField('services', 'items', newItems);
                        }}
                        style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '13px' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                        Tautan Halaman
                      </label>
                      <input
                        type="text"
                        value={item.link || '/service'}
                        onChange={(e) => {
                          const newItems = [...services.items];
                          newItems[idx] = { ...newItems[idx], link: e.target.value };
                          updateSectionField('services', 'items', newItems);
                        }}
                        style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '13px' }}
                      />
                    </div>

                    <div style={{ gridColumn: '1 / -1' }}>
                      <ImgBBUploader
                        label={`Gambar Cover Layanan #${idx + 1} (Upload ke ImgBB)`}
                        value={item.image}
                        onChange={(url) => {
                          const newItems = [...services.items];
                          newItems[idx] = { ...newItems[idx], image: url };
                          updateSectionField('services', 'items', newItems);
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: WHY CHOOSE US */}
        {activeTab === 'whyChoose' && (
          <div>
            {renderSectionHeader(
              'whyChoose',
              'Pengaturan Keunggulan Perusahaan (Why Choose Us)',
              'Atur 5 pilar kepercayaan: Tenaga Kerja, Garansi Tertulis, RAB Mengikat, Live CCTV, & Dashboard Klien.',
              'Simpan Perubahan Keunggulan'
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Badge Keunggulan
                </label>
                <input
                  type="text"
                  value={whyChoose.badge || ''}
                  onChange={(e) => updateSectionField('whyChoose', 'badge', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Judul Section (H2)
                </label>
                <input
                  type="text"
                  value={whyChoose.title || ''}
                  onChange={(e) => updateSectionField('whyChoose', 'title', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px', fontWeight: 600 }}
                />
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Sub-Judul Penjelasan
                </label>
                <input
                  type="text"
                  value={whyChoose.subtitle || ''}
                  onChange={(e) => updateSectionField('whyChoose', 'subtitle', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {(whyChoose.items || []).map((item: any, idx: number) => (
                <div key={item.id || idx} style={{ border: '1px solid #e5e7eb', borderRadius: '8px', padding: '16px', background: '#f9fafb' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1fr', gap: '12px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                        Judul Poin #{idx + 1}
                      </label>
                      <input
                        type="text"
                        value={item.title || ''}
                        onChange={(e) => {
                          const newItems = [...whyChoose.items];
                          newItems[idx] = { ...newItems[idx], title: e.target.value };
                          updateSectionField('whyChoose', 'items', newItems);
                        }}
                        style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '13px' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                        Deskripsi
                      </label>
                      <input
                        type="text"
                        value={item.description || ''}
                        onChange={(e) => {
                          const newItems = [...whyChoose.items];
                          newItems[idx] = { ...newItems[idx], description: e.target.value };
                          updateSectionField('whyChoose', 'items', newItems);
                        }}
                        style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '13px' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                        Ikon RemixIcon
                      </label>
                      <input
                        type="text"
                        value={item.icon || ''}
                        onChange={(e) => {
                          const newItems = [...whyChoose.items];
                          newItems[idx] = { ...newItems[idx], icon: e.target.value };
                          updateSectionField('whyChoose', 'items', newItems);
                        }}
                        style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '13px' }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: PROCESS */}
        {activeTab === 'process' && (() => {
          const infographicIcons = [
            { value: 'infographic-chat', label: 'Infografis: Konsultasi (Chat)' },
            { value: 'infographic-eye', label: 'Infografis: Survey (Mata)' },
            { value: 'infographic-puzzle', label: 'Infografis: Perencanaan (Puzzle)' },
            { value: 'infographic-discuss', label: 'Infografis: Pembahasan RAB (Diskusi)' },
            { value: 'infographic-contract', label: 'Infografis: Kontrak Kerja (Jabat Tangan)' },
            { value: 'infographic-build', label: 'Infografis: Pelaksanaan (Konstruksi)' },
            { value: 'infographic-handover', label: 'Infografis: Serah Terima (Rumah)' },
          ];
          const defaultInfographicSteps = [
            { step: 'Tahap 1', title: 'Konsultasi', description: 'Diskusi kebutuhan ruang, konsep desain, estimasi anggaran awal, dan target waktu pembangunan bersama tim kami.', icon: 'infographic-chat' },
            { step: 'Tahap 2', title: 'Survey', description: 'Peninjauan langsung ke lokasi proyek untuk pengukuran lahan, analisis kondisi eksisting, serta kesiapan akses kerja.', icon: 'infographic-eye' },
            { step: 'Tahap 3', title: 'Perencanaan (Desain Arsitektur)', description: 'Penyusunan konsep denah, gambar kerja arsitektur, desain 3D, serta spesifikasi teknis material bangunan.', icon: 'infographic-puzzle' },
            { step: 'Tahap 4', title: 'Pembahasan RAB', description: 'Penyusunan dan peninjauan Rencana Anggaran Biaya secara rinci dan transparan agar sesuai dengan prioritas klien.', icon: 'infographic-discuss' },
            { step: 'Tahap 5', title: 'Kontrak Kerja', description: 'Penandatanganan Surat Perjanjian Kerja (SPK) resmi yang memuat lingkup pekerjaan, jadwal pelaksanaan, dan termin pembayaran.', icon: 'infographic-contract' },
            { step: 'Tahap 6', title: 'Pelaksanaan Pembangunan', description: 'Pengerjaan konstruksi terstandar di lapangan dengan pengawasan mandor dan engineering serta laporan progres berkala.', icon: 'infographic-build' },
            { step: 'Tahap 7', title: 'Serah Terima Bangunan', description: 'Pemeriksaan menyeluruh kualitas akhir (checklist BAST), serah terima kunci, dan berlakunya masa pemeliharaan atau retensi.', icon: 'infographic-handover' },
          ];
          const stepsList: any[] = Array.isArray(process.steps) ? process.steps : [];

          return (
            <div>
              {renderSectionHeader(
                'process',
                'Pengaturan Infografis Alur Pemesanan (7 Tahap)',
                'Atur label awal/akhir dan tahapan infografis alur pemesanan mulai dari Konsultasi, Survey, Perencanaan, Pembahasan RAB, Kontrak Kerja, Pelaksanaan Pembangunan, hingga Serah Terima Bangunan.',
                'Simpan Perubahan Alur'
              )}

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                    Badge Alur
                  </label>
                  <input
                    type="text"
                    value={process.badge || ''}
                    onChange={(e) => updateSectionField('process', 'badge', e.target.value)}
                    style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                    Judul Section (H2)
                  </label>
                  <input
                    type="text"
                    value={process.title || ''}
                    onChange={(e) => updateSectionField('process', 'title', e.target.value)}
                    style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px', fontWeight: 600 }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                    Label Awal Alur
                  </label>
                  <input
                    type="text"
                    value={process.startLabel || 'Tahap Pemesanan'}
                    onChange={(e) => updateSectionField('process', 'startLabel', e.target.value)}
                    placeholder="Tahap Pemesanan"
                    style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                    Label Akhir Alur
                  </label>
                  <input
                    type="text"
                    value={process.endLabel || 'Masa Pemeliharaan / Retensi'}
                    onChange={(e) => updateSectionField('process', 'endLabel', e.target.value)}
                    placeholder="Masa Pemeliharaan / Retensi"
                    style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                  />
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                    Sub-Judul Penjelasan
                  </label>
                  <input
                    type="text"
                    value={process.subtitle || ''}
                    onChange={(e) => updateSectionField('process', 'subtitle', e.target.value)}
                    style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
                <div style={{ fontSize: '14px', fontWeight: 600, color: '#111827' }}>
                  Daftar Tahapan ({stepsList.length} Tahap)
                </div>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => {
                      updateSectionField('process', 'startLabel', 'Tahap Pemesanan');
                      updateSectionField('process', 'endLabel', 'Masa Pemeliharaan / Retensi');
                      updateSectionField('process', 'steps', defaultInfographicSteps);
                    }}
                    style={{
                      padding: '8px 14px',
                      borderRadius: '8px',
                      border: '1px solid #d1d5db',
                      background: '#ffffff',
                      color: '#374151',
                      fontSize: '13px',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    Terapkan Default 7 Tahap Infografis
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const nextIdx = stepsList.length + 1;
                      const newSteps = [
                        ...stepsList,
                        {
                          step: `Tahap ${nextIdx}`,
                          title: '',
                          description: '',
                          icon: 'ri-checkbox-circle-line',
                        },
                      ];
                      updateSectionField('process', 'steps', newSteps);
                    }}
                    style={{
                      padding: '8px 14px',
                      borderRadius: '8px',
                      border: 'none',
                      background: '#111827',
                      color: '#ffffff',
                      fontSize: '13px',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    + Tambah Tahap
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {stepsList.map((step: any, idx: number) => {
                  const currentIcon = step.icon || '';
                  const isInfographicPreset = infographicIcons.some((opt) => opt.value === currentIcon);

                  return (
                    <div key={idx} style={{ border: '1px solid #e5e7eb', borderRadius: '10px', padding: '16px', background: '#f9fafb' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '110px 1.2fr 1.8fr 1.2fr auto', gap: '12px', alignItems: 'end' }}>
                        <div>
                          <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                            Label Tahap
                          </label>
                          <input
                            type="text"
                            value={step.step || `Tahap ${idx + 1}`}
                            onChange={(e) => {
                              const newSteps = [...stepsList];
                              newSteps[idx] = { ...newSteps[idx], step: e.target.value };
                              updateSectionField('process', 'steps', newSteps);
                            }}
                            style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '13px', fontWeight: 700 }}
                          />
                        </div>

                        <div>
                          <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                            Judul Tahapan
                          </label>
                          <input
                            type="text"
                            value={step.title || ''}
                            onChange={(e) => {
                              const newSteps = [...stepsList];
                              newSteps[idx] = { ...newSteps[idx], title: e.target.value };
                              updateSectionField('process', 'steps', newSteps);
                            }}
                            style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '13px' }}
                          />
                        </div>

                        <div>
                          <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                            Deskripsi Penjelasan
                          </label>
                          <input
                            type="text"
                            value={step.description || ''}
                            onChange={(e) => {
                              const newSteps = [...stepsList];
                              newSteps[idx] = { ...newSteps[idx], description: e.target.value };
                              updateSectionField('process', 'steps', newSteps);
                            }}
                            style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '13px' }}
                          />
                        </div>

                        <div>
                          <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                            Ikon Infografis / RemixIcon
                          </label>
                          <select
                            value={isInfographicPreset ? currentIcon : '__custom__'}
                            onChange={(e) => {
                              const val = e.target.value;
                              const newSteps = [...stepsList];
                              newSteps[idx] = {
                                ...newSteps[idx],
                                icon: val === '__custom__' ? (isInfographicPreset ? 'ri-checkbox-circle-line' : currentIcon) : val,
                              };
                              updateSectionField('process', 'steps', newSteps);
                            }}
                            style={{ width: '100%', padding: '8px 10px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '13px', background: '#ffffff' }}
                          >
                            {infographicIcons.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                            <option value="__custom__">Kustom (Kelas RemixIcon ri-*)</option>
                          </select>
                          {!isInfographicPreset && (
                            <input
                              type="text"
                              value={currentIcon}
                              placeholder="contoh: ri-tools-line"
                              onChange={(e) => {
                                const newSteps = [...stepsList];
                                newSteps[idx] = { ...newSteps[idx], icon: e.target.value };
                                updateSectionField('process', 'steps', newSteps);
                              }}
                              style={{ width: '100%', marginTop: '6px', padding: '7px 10px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '12px' }}
                            />
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            const newSteps = stepsList.filter((_, itemIdx) => itemIdx !== idx);
                            updateSectionField('process', 'steps', newSteps);
                          }}
                          style={{
                            padding: '8px 12px',
                            borderRadius: '6px',
                            border: '1px solid #fecaca',
                            background: '#fef2f2',
                            color: '#dc2626',
                            fontSize: '12px',
                            fontWeight: 600,
                            cursor: 'pointer',
                            height: '36px',
                          }}
                        >
                          Hapus
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* TAB 6: CTA BANNER */}
        {activeTab === 'cta' && (
          <div>
            {renderSectionHeader(
              'cta',
              'Pengaturan Banner Konsultasi Proyek (CTA)',
              'Atur ajakan aksi konsultasi cepat gratis dan nomor kontak WhatsApp hotline.',
              'Simpan Perubahan CTA'
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Judul Banner CTA
                </label>
                <input
                  type="text"
                  value={cta.title || ''}
                  onChange={(e) => updateSectionField('cta', 'title', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px', fontWeight: 600 }}
                />
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Sub-Judul Banner CTA
                </label>
                <textarea
                  rows={2}
                  value={cta.subtitle || ''}
                  onChange={(e) => updateSectionField('cta', 'subtitle', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Teks Tombol Aksi
                </label>
                <input
                  type="text"
                  value={cta.buttonText || ''}
                  onChange={(e) => updateSectionField('cta', 'buttonText', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Link Tombol WhatsApp
                </label>
                <input
                  type="text"
                  value={cta.buttonLink || ''}
                  onChange={(e) => updateSectionField('cta', 'buttonLink', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Label Nomor Hotline
                </label>
                <input
                  type="text"
                  value={cta.phoneText || ''}
                  onChange={(e) => updateSectionField('cta', 'phoneText', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Nomor Telepon Hotline
                </label>
                <input
                  type="text"
                  value={cta.phoneNumber || ''}
                  onChange={(e) => updateSectionField('cta', 'phoneNumber', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: COUNTERS */}
        {activeTab === 'counters' && (
          <div>
            {renderSectionHeader(
              'counters',
              'Pengaturan Angka Statistik Pencapaian',
              'Atur 4 metrik pencapaian Halo Bangun (Proyek Selesai, Kepuasan, Tenaga Ahli, Pengalaman).',
              'Simpan Perubahan Statistik'
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
              {(counters.items || []).map((cnt: any, idx: number) => (
                <div key={idx} style={{ border: '1px solid #e5e7eb', borderRadius: '10px', padding: '18px', background: '#f9fafb' }}>
                  <div style={{ fontWeight: 700, fontSize: '13px', color: '#2563eb', marginBottom: '12px' }}>
                    Statistik #{idx + 1}
                  </div>

                  <div style={{ marginBottom: '10px' }}>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                      Nilai Angka
                    </label>
                    <input
                      type="number"
                      value={cnt.number || 0}
                      onChange={(e) => {
                        const newItems = [...counters.items];
                        newItems[idx] = { ...newItems[idx], number: parseInt(e.target.value) || 0 };
                        updateSectionField('counters', 'items', newItems);
                      }}
                      style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px', fontWeight: 600 }}
                    />
                  </div>

                  <div style={{ marginBottom: '10px' }}>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                      Suffix (misal: +, %, Th)
                    </label>
                    <input
                      type="text"
                      value={cnt.suffix || ''}
                      onChange={(e) => {
                        const newItems = [...counters.items];
                        newItems[idx] = { ...newItems[idx], suffix: e.target.value };
                        updateSectionField('counters', 'items', newItems);
                      }}
                      style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '13px' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                      Label Keterangan
                    </label>
                    <input
                      type="text"
                      value={cnt.label || ''}
                      onChange={(e) => {
                        const newItems = [...counters.items];
                        newItems[idx] = { ...newItems[idx], label: e.target.value };
                        updateSectionField('counters', 'items', newItems);
                      }}
                      style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '13px' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 8: TESTIMONIALS */}
        {activeTab === 'testimonials' && (
          <div>
            {renderSectionHeader(
              'testimonials',
              'Pengaturan Ulasan & Testimoni Klien',
              'Atur testimoni klien, nama pemilik proyek, ulasan pengalaman, rating bintang, dan foto avatar.',
              'Simpan Perubahan Testimoni'
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {(testimonials.items || []).map((t: any, idx: number) => (
                <div key={idx} style={{ border: '1px solid #e5e7eb', borderRadius: '10px', padding: '20px', background: '#f9fafb' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 120px', gap: '16px', marginBottom: '12px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                        Nama Klien #{idx + 1}
                      </label>
                      <input
                        type="text"
                        value={t.name || ''}
                        onChange={(e) => {
                          const newItems = [...testimonials.items];
                          newItems[idx] = { ...newItems[idx], name: e.target.value };
                          updateSectionField('testimonials', 'items', newItems);
                        }}
                        style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '13px' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                        Status / Jenis Proyek
                      </label>
                      <input
                        type="text"
                        value={t.project || ''}
                        onChange={(e) => {
                          const newItems = [...testimonials.items];
                          newItems[idx] = { ...newItems[idx], project: e.target.value };
                          updateSectionField('testimonials', 'items', newItems);
                        }}
                        style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '13px' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                        Rating (1-5)
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={5}
                        value={t.rating || 5}
                        onChange={(e) => {
                          const newItems = [...testimonials.items];
                          newItems[idx] = { ...newItems[idx], rating: parseInt(e.target.value) || 5 };
                          updateSectionField('testimonials', 'items', newItems);
                        }}
                        style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '13px' }}
                      />
                    </div>

                    <div style={{ gridColumn: '1 / -1' }}>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#374151', marginBottom: '4px' }}>
                        Komentar Testimoni
                      </label>
                      <textarea
                        rows={2}
                        value={t.comment || ''}
                        onChange={(e) => {
                          const newItems = [...testimonials.items];
                          newItems[idx] = { ...newItems[idx], comment: e.target.value };
                          updateSectionField('testimonials', 'items', newItems);
                        }}
                        style={{ width: '100%', padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '13px' }}
                      />
                    </div>

                    <div style={{ gridColumn: '1 / -1' }}>
                      <ImgBBUploader
                        label={`Foto Avatar Klien #${idx + 1} (Upload ke ImgBB)`}
                        value={t.avatar}
                        onChange={(url) => {
                          const newItems = [...testimonials.items];
                          newItems[idx] = { ...newItems[idx], avatar: url };
                          updateSectionField('testimonials', 'items', newItems);
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 9: FOOTER, SOSMED & CONTACT */}
        {activeTab === 'footer' && (
          <div>
            {renderSectionHeader(
              'footer',
              'Pengaturan Kontak, Sosial Media & Footer',
              'Atur alamat kantor wilayah, jam operasional, WhatsApp, email, serta sosial media dinamis untuk Header & Footer laman depan.',
              'Simpan Footer & Sosmed',
              handleSaveFooterAndSocials
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Nama Brand Perusahaan
                </label>
                <input
                  type="text"
                  value={footer.companyName || ''}
                  onChange={(e) => updateSectionField('footer', 'companyName', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px', fontWeight: 600 }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Jam Operasional Kantor
                </label>
                <input
                  type="text"
                  value={footer.operationalHours || ''}
                  onChange={(e) => updateSectionField('footer', 'operationalHours', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Tagline Perusahaan
                </label>
                <textarea
                  rows={2}
                  value={footer.tagline || ''}
                  onChange={(e) => updateSectionField('footer', 'tagline', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Alamat Kantor Wilayah D.I. Yogyakarta
                </label>
                <textarea
                  rows={2}
                  value={footer.addressYogyakarta || ''}
                  onChange={(e) => updateSectionField('footer', 'addressYogyakarta', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Alamat Kantor Wilayah Jawa Barat
                </label>
                <textarea
                  rows={2}
                  value={footer.addressJawaBarat || ''}
                  onChange={(e) => updateSectionField('footer', 'addressJawaBarat', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Nomor Kontak WhatsApp Resmi
                </label>
                <input
                  type="text"
                  value={footer.phone || ''}
                  onChange={(e) => updateSectionField('footer', 'phone', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Email Resmi Perusahaan
                </label>
                <input
                  type="email"
                  value={footer.email || ''}
                  onChange={(e) => updateSectionField('footer', 'email', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  Teks Hak Cipta (Copyright)
                </label>
                <input
                  type="text"
                  value={footer.copyright || ''}
                  onChange={(e) => updateSectionField('footer', 'copyright', e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>

              {/* Dynamic Social Media Manager */}
              <div
                style={{
                  gridColumn: '1 / -1',
                  marginTop: '8px',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '20px',
                  background: '#f8fafc',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '12px',
                    marginBottom: '16px',
                  }}
                >
                  <div>
                    <h4 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <i className="ri-share-line" style={{ color: '#2563eb' }}></i>
                      Pengaturan Sosial Media Dinamis Laman Depan
                    </h4>
                    <p style={{ margin: '4px 0 0 0', fontSize: '12.5px', color: '#64748b' }}>
                      Tambah, urutkan, atau aktif/nonaktifkan (ON/OFF) tautan sosmed. Otomatis tampil di Topbar Header & Footer website.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddSocialItem}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 14px',
                      background: '#0f172a',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '8px',
                      fontSize: '12.5px',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    <i className="ri-add-line"></i> Tambah Sosmed
                  </button>
                </div>

                {/* Global Display ON/OFF Toggles */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                    gap: '12px',
                    marginBottom: '16px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '12px 14px',
                      background: '#fff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '10px',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: '#0f172a' }}>
                        Tampilkan di Topbar Header
                      </div>
                      <div style={{ fontSize: '11.5px', color: '#64748b' }}>
                        Ikon sosmed di baris atas navigasi
                      </div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={socialsConfig.showInHeader}
                      onClick={() => updateSocialsConfig({ ...socialsConfig, showInHeader: !socialsConfig.showInHeader })}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '4px 10px 4px 5px',
                        borderRadius: '999px',
                        border: 'none',
                        background: socialsConfig.showInHeader ? '#16a34a' : '#cbd5e1',
                        color: '#fff',
                        fontSize: '11px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        transition: 'background 0.2s',
                      }}
                    >
                      <span
                        style={{
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          background: '#fff',
                          display: 'inline-block',
                        }}
                      />
                      {socialsConfig.showInHeader ? 'ON' : 'OFF'}
                    </button>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '12px 14px',
                      background: '#fff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '10px',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: '#0f172a' }}>
                        Tampilkan di Footer
                      </div>
                      <div style={{ fontSize: '11.5px', color: '#64748b' }}>
                        Kolom Media Sosial di bagian bawah
                      </div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={socialsConfig.showInFooter}
                      onClick={() => updateSocialsConfig({ ...socialsConfig, showInFooter: !socialsConfig.showInFooter })}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '4px 10px 4px 5px',
                        borderRadius: '999px',
                        border: 'none',
                        background: socialsConfig.showInFooter ? '#16a34a' : '#cbd5e1',
                        color: '#fff',
                        fontSize: '11px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        transition: 'background 0.2s',
                      }}
                    >
                      <span
                        style={{
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          background: '#fff',
                          display: 'inline-block',
                        }}
                      />
                      {socialsConfig.showInFooter ? 'ON' : 'OFF'}
                    </button>
                  </div>
                </div>

                {/* Dynamic Social Items List */}
                {socialsConfig.items.length === 0 ? (
                  <div
                    style={{
                      padding: '24px',
                      textAlign: 'center',
                      background: '#fff',
                      border: '1px dashed #cbd5e1',
                      borderRadius: '10px',
                      color: '#64748b',
                      fontSize: '13px',
                    }}
                  >
                    Belum ada tautan sosial media. Klik <strong>+ Tambah Sosmed</strong> untuk menambahkan.
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {socialsConfig.items.map((item, idx) => {
                      const meta = getPlatformMeta(item.platform);
                      return (
                        <div
                          key={item.id}
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '10px',
                            alignItems: 'center',
                            padding: '12px',
                            background: item.enabled ? '#fff' : '#f1f5f9',
                            border: `1px solid ${item.enabled ? '#cbd5e1' : '#e2e8f0'}`,
                            borderRadius: '10px',
                            opacity: item.enabled ? 1 : 0.75,
                          }}
                        >
                          {/* Icon Badge */}
                          <div
                            style={{
                              width: '36px',
                              height: '36px',
                              borderRadius: '8px',
                              background: `${meta.color}18`,
                              color: meta.color,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '18px',
                              flexShrink: 0,
                            }}
                          >
                            <i className={meta.iconClass}></i>
                          </div>

                          {/* Platform Select */}
                          <select
                            value={item.platform}
                            onChange={(e) => {
                              const nextPlatform = e.target.value as SocialPlatformKey;
                              const nextMeta = getPlatformMeta(nextPlatform);
                              handleUpdateSocialItem(idx, {
                                platform: nextPlatform,
                                label: nextMeta.label,
                              });
                            }}
                            style={{
                              width: '165px',
                              flexShrink: 0,
                              padding: '8px 10px',
                              border: '1px solid #d1d5db',
                              borderRadius: '6px',
                              fontSize: '13px',
                              fontWeight: 600,
                              background: '#fff',
                            }}
                          >
                            {SOCIAL_PLATFORM_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>

                          {/* URL Input */}
                          <input
                            type="text"
                            placeholder={meta.placeholder}
                            value={item.url}
                            onChange={(e) => handleUpdateSocialItem(idx, { url: e.target.value })}
                            style={{
                              flex: '1 1 220px',
                              minWidth: 0,
                              padding: '8px 12px',
                              border: '1px solid #d1d5db',
                              borderRadius: '6px',
                              fontSize: '13px',
                              background: '#fff',
                            }}
                          />

                          {/* Live Visibility Status */}
                          <span
                            style={{
                              fontSize: '11px',
                              fontWeight: 700,
                              padding: '4px 8px',
                              borderRadius: '6px',
                              whiteSpace: 'nowrap',
                              background:
                                !item.enabled
                                  ? '#e2e8f0'
                                  : item.url.trim()
                                  ? '#dcfce7'
                                  : '#fef3c7',
                              color:
                                !item.enabled
                                  ? '#475569'
                                  : item.url.trim()
                                  ? '#15803d'
                                  : '#92400e',
                            }}
                          >
                            {!item.enabled
                              ? 'OFF'
                              : item.url.trim()
                              ? 'Tampil'
                              : 'Kosong (Tersembunyi)'}
                          </span>

                          {/* Per-Item Toggle ON / OFF */}
                          <button
                            type="button"
                            role="switch"
                            aria-checked={item.enabled}
                            title={item.enabled ? 'Aktif (Klik untuk nonaktifkan)' : 'Nonaktif (Klik untuk aktifkan)'}
                            onClick={() => handleUpdateSocialItem(idx, { enabled: !item.enabled })}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              padding: '5px 10px 5px 5px',
                              borderRadius: '999px',
                              border: 'none',
                              background: item.enabled ? '#16a34a' : '#94a3b8',
                              color: '#fff',
                              fontSize: '11px',
                              fontWeight: 700,
                              cursor: 'pointer',
                              minWidth: '64px',
                              justifyContent: 'space-between',
                            }}
                          >
                            <span
                              style={{
                                width: '16px',
                                height: '16px',
                                borderRadius: '50%',
                                background: '#fff',
                                display: 'inline-block',
                              }}
                            />
                            {item.enabled ? 'ON' : 'OFF'}
                          </button>

                          {/* Reorder & Delete Actions */}
                          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => handleMoveSocialItem(idx, -1)}
                              title="Pindah ke atas"
                              style={{
                                width: '30px',
                                height: '30px',
                                borderRadius: '6px',
                                border: '1px solid #e2e8f0',
                                background: '#fff',
                                color: idx === 0 ? '#cbd5e1' : '#334155',
                                cursor: idx === 0 ? 'not-allowed' : 'pointer',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <i className="ri-arrow-up-s-line"></i>
                            </button>
                            <button
                              type="button"
                              disabled={idx === socialsConfig.items.length - 1}
                              onClick={() => handleMoveSocialItem(idx, 1)}
                              title="Pindah ke bawah"
                              style={{
                                width: '30px',
                                height: '30px',
                                borderRadius: '6px',
                                border: '1px solid #e2e8f0',
                                background: '#fff',
                                color: idx === socialsConfig.items.length - 1 ? '#cbd5e1' : '#334155',
                                cursor: idx === socialsConfig.items.length - 1 ? 'not-allowed' : 'pointer',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <i className="ri-arrow-down-s-line"></i>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRemoveSocialItem(idx)}
                              title="Hapus sosmed"
                              style={{
                                width: '30px',
                                height: '30px',
                                borderRadius: '6px',
                                border: '1px solid #fecaca',
                                background: '#fef2f2',
                                color: '#dc2626',
                                cursor: 'pointer',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <i className="ri-delete-bin-line"></i>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Active Icons Preview */}
                <div
                  style={{
                    marginTop: '14px',
                    padding: '12px 14px',
                    background: '#fff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '10px',
                  }}
                >
                  <div style={{ fontSize: '12px', color: '#475569', fontWeight: 600 }}>
                    Preview Ikon Tampil di Laman Depan:
                    <span style={{ fontWeight: 400, color: '#64748b', marginLeft: '6px' }}>
                      (URL kosong / OFF otomatis disembunyikan)
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    {socialsConfig.items.filter((i) => i.enabled && i.url.trim()).length === 0 ? (
                      <span style={{ fontSize: '12px', color: '#94a3b8', fontStyle: 'italic' }}>
                        Tidak ada ikon yang tampil
                      </span>
                    ) : (
                      socialsConfig.items
                        .filter((i) => i.enabled && i.url.trim())
                        .map((i) => {
                          const m = getPlatformMeta(i.platform);
                          return (
                            <span
                              key={i.id}
                              title={`${m.label}: ${i.url}`}
                              style={{
                                width: '32px',
                                height: '32px',
                                borderRadius: '8px',
                                background: `${m.color}18`,
                                color: m.color,
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '16px',
                              }}
                            >
                              <i className={m.iconClass}></i>
                            </span>
                          );
                        })
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 10: IMGBB & MEDIA CONFIG */}
        {activeTab === 'settings' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#111827', margin: 0 }}>
                  Konfigurasi & Pengujian API ImgBB (Cloud CDN Hosting)
                </h3>
                <p style={{ fontSize: '13px', color: '#6b7280', margin: '4px 0 0 0' }}>
                  Simpan API Key ImgBB untuk hosting gambar gratis, otomatis menghasilkan URL permanen tanpa membebani server lokal.
                </p>
              </div>
              <button
                type="button"
                disabled={saving}
                onClick={() => handleSaveSection('settings')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 20px',
                  background: '#2563eb',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: saving ? 'not-allowed' : 'pointer'
                }}
              >
                <i className={saving ? "ri-loader-4-line ri-spin" : "ri-save-line"}></i>
                {saving ? "Menyimpan..." : "Simpan Kunci API ImgBB"}
              </button>
            </div>

            {/* ImgBB Configuration Card */}
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '24px', marginBottom: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                <i className="ri-key-2-fill" style={{ fontSize: '22px', color: '#2563eb' }}></i>
                <h4 style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: '#1e293b' }}>
                  Kunci API ImgBB (Client API Key)
                </h4>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                  ImgBB API Key (v1)
                </label>
                <input
                  type="text"
                  placeholder="Contoh: 7a9ddf5e13cb9d67ba5b9b9a690e09dc..."
                  value={settings.imgbb_api_key || ''}
                  onChange={(e) => {
                    updateSectionField('settings', 'imgbb_api_key', e.target.value);
                    setTestImgBBKey(e.target.value);
                  }}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontFamily: 'monospace',
                    background: '#fff'
                  }}
                />
                <span style={{ fontSize: '12px', color: '#64748b', display: 'block', marginTop: '6px' }}>
                  Dapatkan API Key gratis di <a href="https://api.imgbb.com" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb', fontWeight: 600 }}>api.imgbb.com</a>. Kunci ini akan otomatis digunakan oleh seluruh fitur upload gambar (CMS, Proyek, Foto Progres Harian, & Kwitansi).
                </span>
              </div>
            </div>

            {/* Live ImgBB Upload Tester Card */}
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                <i className="ri-flask-line" style={{ fontSize: '22px', color: '#10b981' }}></i>
                <div>
                  <h4 style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: '#1e293b' }}>
                    Live Tester Upload ImgBB
                  </h4>
                  <span style={{ fontSize: '12px', color: '#64748b' }}>
                    Uji langsung pengunggahan gambar ke API ImgBB dan verifikasi respons URL CDN.
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap' }}>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setTestUploadFile(e.target.files?.[0] || null)}
                  style={{ fontSize: '13px' }}
                />

                <button
                  type="button"
                  disabled={testUploading || !testUploadFile}
                  onClick={handleTestImgBBUpload}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '9px 18px',
                    background: testUploading ? '#9ca3af' : '#10b981',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '13px',
                    fontWeight: 600,
                    cursor: testUploading ? 'not-allowed' : 'pointer'
                  }}
                >
                  <i className={testUploading ? "ri-loader-4-line ri-spin" : "ri-send-plane-line"}></i>
                  {testUploading ? "Sedang Mengirim ke ImgBB..." : "Jalankan Uji Upload ImgBB"}
                </button>
              </div>

              {testError && (
                <div style={{ padding: '12px 16px', background: '#fee2e2', border: '1px solid #fca5a5', borderRadius: '8px', color: '#b91c1c', fontSize: '13px' }}>
                  <i className="ri-error-warning-line"></i> {testError}
                </div>
              )}

              {testResult && (
                <div style={{ padding: '18px', background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#047857', fontWeight: 700, fontSize: '14px', marginBottom: '12px' }}>
                    <i className="ri-checkbox-circle-line" style={{ fontSize: '20px' }}></i>
                    API ImgBB Berhasil Terhubung & Gambar Terunggah!
                  </div>

                  <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                    <img
                      src={formatSafeImageUrl(testResult.url || testResult.display_url)}
                      alt="Uploaded test"
                      style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #d1d5db' }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '12px', color: '#374151', marginBottom: '6px' }}>
                        <strong>URL Publik (CDN ImgBB):</strong>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <input
                          type="text"
                          readOnly
                          value={testResult.url || ''}
                          style={{ flex: 1, padding: '6px 10px', background: '#fff', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '12px' }}
                        />
                        <button
                          type="button"
                          onClick={() => navigator.clipboard.writeText(testResult.url || '')}
                          style={{ padding: '6px 12px', background: '#059669', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '12px', cursor: 'pointer' }}
                        >
                          Salin URL
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

