import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  CheckCircle,
  HandHeart,
  Recycle,
  Tag,
  UploadSimple,
  X,
} from '@phosphor-icons/react';
import { PARTNER_ORGS } from '../data/mockData';
import { getCopy } from '../i18n/translations';
import type { Language, Product } from '../types';

interface SecondeVieSectionProps {
  lang: Language;
  onRecycle: (photoCount: number) => void;
  onDonate: (orgName: string) => void;
  onSell: (newProduct: Omit<Product, 'id'>) => void;
}

type ActionTab = 'recycler' | 'don' | 'vendre';

export function SecondeVieSection({
  lang,
  onRecycle,
  onDonate,
  onSell,
}: SecondeVieSectionProps) {
  const t = getCopy(lang);
  const [atelierImg, setAtelierImg] = useState(
    'https://picsum.photos/seed/erestyle-atelier-studio/960/720'
  );
  const [photos, setPhotos] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<ActionTab>('recycler');
  const [selectedOrg, setSelectedOrg] = useState('');
  const [saleTitle, setSaleTitle] = useState('');
  const [saleCategory, setSaleCategory] =
    useState<Product['category']>('vetements');
  const [salePrice, setSalePrice] = useState('2500');
  const [saleDescription, setSaleDescription] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setErrorMsg('');
    setSuccessMsg('');
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    if (photos.length + files.length > 4) {
      setErrorMsg(t.secondeVie.errors.maxPhotos);
    }

    const allowed = files.slice(0, Math.max(0, 4 - photos.length));
    allowed.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setPhotos((prev) => [...prev.slice(0, 3), reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleActionSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (photos.length === 0) {
      setErrorMsg(t.secondeVie.errors.needPhoto);
      return;
    }

    if (activeTab === 'recycler') {
      onRecycle(photos.length);
      setSuccessMsg(t.secondeVie.success.recycled);
      setPhotos([]);
      return;
    }

    if (activeTab === 'don') {
      if (!selectedOrg) {
        setErrorMsg(t.secondeVie.errors.needOrg);
        return;
      }
      const orgObj = PARTNER_ORGS.find((o) => o.id === selectedOrg);
      const orgName = orgObj ? orgObj.name : selectedOrg;
      onDonate(orgName);
      setSuccessMsg(t.secondeVie.success.donated.replace('{org}', orgName));
      setSelectedOrg('');
      setPhotos([]);
      return;
    }

    const numericPrice = Number(salePrice);
    if (
      !saleTitle.trim() ||
      !saleDescription.trim() ||
      Number.isNaN(numericPrice) ||
      numericPrice <= 0
    ) {
      setErrorMsg(t.secondeVie.errors.needSaleFields);
      return;
    }

    onSell({
      name: saleTitle.trim(),
      category: saleCategory,
      priceFcfa: Math.round(numericPrice),
      image: photos[0],
      condition: 'Très bon état',
      co2SavedKg: 4.5,
      description: saleDescription.trim(),
      seller: 'Membre E-ReStyle',
    });

    setSuccessMsg(t.secondeVie.success.sold);
    setSaleTitle('');
    setSaleDescription('');
    setSalePrice('2500');
    setPhotos([]);
  };

  return (
    <section
      id="seconde-vie"
      className="border-y border-[#DCE2DC] bg-[#EEF1EC] py-20 dark:border-[#25332B] dark:bg-[#141C17]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
              {t.secondeVie.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#111814] sm:text-4xl dark:text-[#F2F5F2]">
              {t.secondeVie.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5750] dark:text-[#9BA89F]">
              {t.secondeVie.subtitle}
            </p>

            <div className="mt-8 overflow-hidden rounded-2xl border border-[#DCE2DC] bg-white dark:border-[#25332B] dark:bg-[#18221C]">
              <img
                src={atelierImg}
                onError={() => setAtelierImg('/images/accesoire.jpg')}
                alt={t.secondeVie.imgAlt}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleActionSubmit}
              className="rounded-2xl border border-[#DCE2DC] bg-white p-6 sm:p-8 dark:border-[#25332B] dark:bg-[#18221C]"
            >
              <div>
                <label
                  htmlFor="seconde-vie-upload"
                  className="block text-sm font-semibold text-[#111814] dark:text-[#F2F5F2]"
                >
                  {t.secondeVie.photosLabel}
                </label>
                <p className="mt-1 text-xs text-[#4B5750] dark:text-[#9BA89F]">
                  {t.secondeVie.photosHint}
                </p>

                <label
                  htmlFor="seconde-vie-upload"
                  className="mt-3 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#DCE2DC] bg-[#F7F8F6] px-4 py-7 text-center transition-colors hover:border-emerald-700/60 dark:border-[#25332B] dark:bg-[#141C17] dark:hover:border-emerald-500/60"
                >
                  <UploadSimple size={28} className="text-emerald-700 dark:text-emerald-400" />
                  <span className="mt-2 text-sm font-medium text-[#111814] dark:text-[#F2F5F2]">
                    {t.secondeVie.selectPhotos} ({photos.length}/4)
                  </span>
                  <input
                    id="seconde-vie-upload"
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>

                {photos.length > 0 && (
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {photos.map((src, index) => (
                      <div
                        key={index}
                        className="relative overflow-hidden rounded-xl border border-[#DCE2DC] dark:border-[#25332B]"
                      >
                        <img
                          src={src}
                          alt={`${t.secondeVie.selectPhotos} ${index + 1}`}
                          className="h-24 w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removePhoto(index)}
                          aria-label={`${t.secondeVie.removePhoto} ${index + 1}`}
                          className="absolute top-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#111814]/80 text-white hover:bg-red-600"
                        >
                          <X size={13} weight="bold" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-7">
                <span className="block text-sm font-semibold text-[#111814] dark:text-[#F2F5F2]">
                  {t.secondeVie.destinationLabel}
                </span>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab('recycler')}
                    className={`flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                      activeTab === 'recycler'
                        ? 'bg-emerald-700 text-white'
                        : 'border border-[#DCE2DC] bg-[#F7F8F6] text-[#111814] dark:border-[#25332B] dark:bg-[#141C17] dark:text-[#F2F5F2]'
                    }`}
                  >
                    <Recycle size={17} />
                    <span>{t.secondeVie.tabs.recycler}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('don')}
                    className={`flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                      activeTab === 'don'
                        ? 'bg-emerald-700 text-white'
                        : 'border border-[#DCE2DC] bg-[#F7F8F6] text-[#111814] dark:border-[#25332B] dark:bg-[#141C17] dark:text-[#F2F5F2]'
                    }`}
                  >
                    <HandHeart size={17} />
                    <span>{t.secondeVie.tabs.don}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('vendre')}
                    className={`flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                      activeTab === 'vendre'
                        ? 'bg-emerald-700 text-white'
                        : 'border border-[#DCE2DC] bg-[#F7F8F6] text-[#111814] dark:border-[#25332B] dark:bg-[#141C17] dark:text-[#F2F5F2]'
                    }`}
                  >
                    <Tag size={17} />
                    <span>{t.secondeVie.tabs.vendre}</span>
                  </button>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {activeTab === 'recycler' && (
                  <p className="rounded-xl border border-[#DCE2DC] bg-[#F7F8F6] p-4 text-sm text-[#4B5750] dark:border-[#25332B] dark:bg-[#141C17] dark:text-[#9BA89F]">
                    {t.secondeVie.recyclerNote}
                  </p>
                )}

                {activeTab === 'don' && (
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="ong-select"
                      className="text-sm font-medium text-[#111814] dark:text-[#F2F5F2]"
                    >
                      {t.secondeVie.ongLabel}
                    </label>
                    <select
                      id="ong-select"
                      value={selectedOrg}
                      onChange={(e) => setSelectedOrg(e.target.value)}
                      className="rounded-xl border border-[#DCE2DC] bg-[#F7F8F6] px-3.5 py-2.5 text-sm text-[#111814] focus:border-emerald-700 focus:outline-none dark:border-[#25332B] dark:bg-[#141C17] dark:text-[#F2F5F2] dark:focus:border-emerald-500"
                    >
                      <option value="">{t.secondeVie.ongPlaceholder}</option>
                      {PARTNER_ORGS.map((org) => (
                        <option key={org.id} value={org.id}>
                          {org.name} ({org.city})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {activeTab === 'vendre' && (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-2 sm:col-span-2">
                      <label
                        htmlFor="sale-title"
                        className="text-sm font-medium text-[#111814] dark:text-[#F2F5F2]"
                      >
                        {t.secondeVie.saleTitleLabel}
                      </label>
                      <input
                        id="sale-title"
                        type="text"
                        value={saleTitle}
                        onChange={(e) => setSaleTitle(e.target.value)}
                        placeholder={t.secondeVie.saleTitlePlaceholder}
                        className="rounded-xl border border-[#DCE2DC] bg-[#F7F8F6] px-3.5 py-2.5 text-sm text-[#111814] placeholder:text-[#5F6C64] focus:border-emerald-700 focus:outline-none dark:border-[#25332B] dark:bg-[#141C17] dark:text-[#F2F5F2] dark:placeholder:text-[#86948B] dark:focus:border-emerald-500"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="sale-category"
                        className="text-sm font-medium text-[#111814] dark:text-[#F2F5F2]"
                      >
                        {t.secondeVie.saleCategoryLabel}
                      </label>
                      <select
                        id="sale-category"
                        value={saleCategory}
                        onChange={(e) =>
                          setSaleCategory(e.target.value as Product['category'])
                        }
                        className="rounded-xl border border-[#DCE2DC] bg-[#F7F8F6] px-3.5 py-2.5 text-sm text-[#111814] focus:border-emerald-700 focus:outline-none dark:border-[#25332B] dark:bg-[#141C17] dark:text-[#F2F5F2] dark:focus:border-emerald-500"
                      >
                        <option value="vetements">{t.catalogue.tabs.vetements}</option>
                        <option value="chaussures">{t.catalogue.tabs.chaussures}</option>
                        <option value="accessoires">{t.catalogue.tabs.accessoires}</option>
                        <option value="jouets">{t.catalogue.tabs.jouets}</option>
                        <option value="autres">{t.catalogue.tabs.autres}</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="sale-price"
                        className="text-sm font-medium text-[#111814] dark:text-[#F2F5F2]"
                      >
                        {t.secondeVie.salePriceLabel}
                      </label>
                      <input
                        id="sale-price"
                        type="number"
                        min={100}
                        step={100}
                        value={salePrice}
                        onChange={(e) => setSalePrice(e.target.value)}
                        className="rounded-xl border border-[#DCE2DC] bg-[#F7F8F6] px-3.5 py-2.5 font-mono text-sm text-[#111814] focus:border-emerald-700 focus:outline-none dark:border-[#25332B] dark:bg-[#141C17] dark:text-[#F2F5F2] dark:focus:border-emerald-500"
                      />
                    </div>

                    <div className="flex flex-col gap-2 sm:col-span-2">
                      <label
                        htmlFor="sale-desc"
                        className="text-sm font-medium text-[#111814] dark:text-[#F2F5F2]"
                      >
                        {t.secondeVie.saleDescLabel}
                      </label>
                      <textarea
                        id="sale-desc"
                        rows={3}
                        value={saleDescription}
                        onChange={(e) => setSaleDescription(e.target.value)}
                        placeholder={t.secondeVie.saleDescPlaceholder}
                        className="rounded-xl border border-[#DCE2DC] bg-[#F7F8F6] px-3.5 py-2.5 text-sm text-[#111814] placeholder:text-[#5F6C64] focus:border-emerald-700 focus:outline-none dark:border-[#25332B] dark:bg-[#141C17] dark:text-[#F2F5F2] dark:placeholder:text-[#86948B] dark:focus:border-emerald-500"
                      />
                    </div>
                  </div>
                )}
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
                >
                  {errorMsg}
                </p>
              )}

              {successMsg && (
                <div
                  role="status"
                  className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
                >
                  <CheckCircle size={18} weight="fill" className="shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              <button
                type="submit"
                className="mt-6 w-full rounded-full bg-emerald-700 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-emerald-800 active:scale-[0.98]"
              >
                {activeTab === 'recycler' && t.secondeVie.submit.recycler}
                {activeTab === 'don' && t.secondeVie.submit.don}
                {activeTab === 'vendre' && t.secondeVie.submit.vendre}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
