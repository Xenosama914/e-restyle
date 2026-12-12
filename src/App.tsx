import { useEffect, useMemo, useState } from 'react';
import {
  INITIAL_IMPACT,
  INITIAL_LEADERBOARD,
  INITIAL_PRODUCTS,
} from './data/mockData';
import { getCopy } from './i18n/translations';
import type {
  CartItem,
  CategoryId,
  EcoActivityLog,
  ImpactStats,
  Language,
  Product,
  UserProfile,
} from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PartnerMarquee } from './components/PartnerMarquee';
import { CategoriesBento } from './components/CategoriesBento';
import { CatalogueSection } from './components/CatalogueSection';
import { SecondeVieSection } from './components/SecondeVieSection';
import { ImpactDashboardSection } from './components/ImpactDashboardSection';
import { CartDrawer } from './components/CartDrawer';
import { ProfileModal } from './components/ProfileModal';
import { Footer } from './components/Footer';

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('erestyle_lang');
    if (saved === 'en' || saved === 'fr') return saved;
    return navigator.language.toLowerCase().startsWith('en') ? 'en' : 'fr';
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('erestyle_theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  });

  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('tous');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const raw = localStorage.getItem('userInfo');
      return raw ? (JSON.parse(raw) as UserProfile) : null;
    } catch {
      return null;
    }
  });

  const [ereScore, setEreScore] = useState<number>(() => {
    const saved = Number(localStorage.getItem('ereScore'));
    return Number.isFinite(saved) && saved > 0 ? saved : 40;
  });

  const [impact, setImpact] = useState<ImpactStats>(INITIAL_IMPACT);
  const [recentLogs, setRecentLogs] = useState<EcoActivityLog[]>([]);
  const [completedActions, setCompletedActions] = useState<Record<string, boolean>>({});
  const [toastMessage, setToastMessage] = useState('');

  const t = getCopy(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
    localStorage.setItem('erestyle_lang', lang);
  }, [lang, t.pageTitle]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('erestyle_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('ereScore', String(ereScore));
  }, [ereScore]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? '' : prev));
    }, 2800);
  };

  const countsByCategory = useMemo(() => {
    return products.reduce<Record<string, number>>((acc, item) => {
      acc[item.category] = (acc[item.category] ?? 0) + 1;
      return acc;
    }, {});
  }, [products]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const leaderboard = useMemo(() => {
    const currentUserEntry = {
      id: 'current-user',
      name: user ? user.nom : t.impact.youLabel,
      city: user ? user.localisation : 'Abidjan',
      points: ereScore,
      isCurrentUser: true,
    };
    return [...INITIAL_LEADERBOARD, currentUserEntry].sort(
      (a, b) => b.points - a.points
    );
  }, [user, ereScore, t.impact.youLabel]);

  const pushActivity = (
    type: EcoActivityLog['type'],
    label: string,
    co2Kg: number,
    points: number
  ) => {
    setRecentLogs((prev) => [
      {
        id: `${Date.now()}-${Math.random()}`,
        type,
        label,
        co2Kg,
        points,
        timestamp: new Date().toLocaleTimeString(lang === 'fr' ? 'fr-FR' : 'en-US', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
      ...prev,
    ]);
  };

  const bumpMonthlyCo2 = (co2Added: number) => {
    setImpact((prev) => {
      const updatedMonthly = prev.monthlyCo2.map((m, idx) =>
        idx === prev.monthlyCo2.length - 1
          ? { ...m, value: Math.round((m.value + co2Added) * 10) / 10 }
          : m
      );
      return {
        ...prev,
        co2PreservedKg: Math.round(prev.co2PreservedKg + co2Added),
        monthlyCo2: updatedMonthly,
      };
    });
  };

  const handleAddToCart = (product: Product, quantity: number) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    const displayName = lang === 'en' && product.nameEn ? product.nameEn : product.name;
    showToast(t.toasts.addedToCart.replace('{name}', displayName));
  };

  const handleUpdateQty = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.product.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleCheckout = () => {
    const co2Saved = cart.reduce(
      (sum, item) => sum + item.product.co2SavedKg * item.quantity,
      0
    );
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    setImpact((prev) => ({
      ...prev,
      ventes: prev.ventes + totalCount,
    }));
    bumpMonthlyCo2(co2Saved);
    setEreScore((s) => s + 15);
    pushActivity(
      'achat',
      `${t.impact.questLogs.order} (${totalCount})`,
      Math.round(co2Saved),
      15
    );
    setCart([]);
  };

  const handleRecycle = (photoCount: number) => {
    const co2Added = Math.max(2, photoCount * 2);
    setImpact((prev) => ({ ...prev, recyclages: prev.recyclages + 1 }));
    bumpMonthlyCo2(co2Added);
    setEreScore((s) => s + 15);
    pushActivity('recyclage', t.impact.questLogs.recycle, co2Added, 15);
  };

  const handleDonate = (orgName: string) => {
    const co2Added = 3;
    setImpact((prev) => ({ ...prev, dons: prev.dons + 1 }));
    bumpMonthlyCo2(co2Added);
    setEreScore((s) => s + 15);
    pushActivity('don', `${t.impact.questLogs.donate} ${orgName}`, co2Added, 15);
  };

  const handleSell = (newProduct: Omit<Product, 'id'>) => {
    const created: Product = {
      ...newProduct,
      id: `user-item-${Date.now()}`,
      seller: user ? user.nom : newProduct.seller,
    };
    setProducts((prev) => [created, ...prev]);
    setImpact((prev) => ({ ...prev, ventes: prev.ventes + 1 }));
    bumpMonthlyCo2(created.co2SavedKg);
    setEreScore((s) => s + 20);
    pushActivity('vente', `${t.impact.questLogs.sell} ${created.name}`, created.co2SavedKg, 20);
  };

  const handleCompleteQuest = (
    actionId: 'share' | 'don' | 'weekly',
    points: number,
    label: string
  ) => {
    if (completedActions[actionId]) return;
    setCompletedActions((prev) => ({ ...prev, [actionId]: true }));
    setEreScore((s) => s + points);
    bumpMonthlyCo2(2);
    pushActivity('defi', label, 2, points);
  };

  const handleSaveUser = (profile: UserProfile) => {
    localStorage.setItem('userInfo', JSON.stringify(profile));
    setUser(profile);
    setProfileOpen(false);
    showToast(t.toasts.welcome.replace('{name}', profile.nom));
  };

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    setUser(null);
    setProfileOpen(false);
    showToast(t.toasts.loggedOut);
  };

  return (
    <div className="min-h-[100dvh] bg-[#F7F8F6] text-[#111814] dark:bg-[#0C110E] dark:text-[#F2F5F2]">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'fr' ? 'en' : 'fr'))}
        theme={theme}
        onToggleTheme={() => setTheme((tMode) => (tMode === 'dark' ? 'light' : 'dark'))}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenProfile={() => setProfileOpen(true)}
        ereScore={ereScore}
        user={user}
      />

      <main>
        <Hero lang={lang} />
        <PartnerMarquee lang={lang} />
        <CategoriesBento
          lang={lang}
          onSelectCategory={setSelectedCategory}
          countsByCategory={countsByCategory}
        />
        <CatalogueSection
          lang={lang}
          products={products}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onAddToCart={handleAddToCart}
        />
        <SecondeVieSection
          lang={lang}
          onRecycle={handleRecycle}
          onDonate={handleDonate}
          onSell={handleSell}
        />
        <ImpactDashboardSection
          lang={lang}
          impact={impact}
          ereScore={ereScore}
          leaderboard={leaderboard}
          recentLogs={recentLogs}
          completedActions={completedActions}
          onCompleteQuest={handleCompleteQuest}
        />
      </main>

      <Footer lang={lang} />

      <CartDrawer
        lang={lang}
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      <ProfileModal
        lang={lang}
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        user={user}
        onSaveUser={handleSaveUser}
        onLogout={handleLogout}
      />

      {toastMessage && (
        <div
          role="status"
          className="fixed right-5 bottom-5 z-50 rounded-full border border-[#DCE2DC] bg-[#111814] px-5 py-3 text-sm font-medium text-white shadow-lg dark:border-[#25332B] dark:bg-[#F2F5F2] dark:text-[#111814]"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default App;
