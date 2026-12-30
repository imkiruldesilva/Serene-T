import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { apiRequest } from '../utils/api';
import { FALLBACK_DESTINATIONS, FALLBACK_SETTINGS, FALLBACK_TOURS } from '../data/fallbackData';
import { isStandaloneMode } from '../utils/assets';

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const standalone = isStandaloneMode();
  const [settings, setSettings] = useState(FALLBACK_SETTINGS);
  const [tours, setTours] = useState(standalone ? FALLBACK_TOURS : []);
  const [destinations, setDestinations] = useState(standalone ? FALLBACK_DESTINATIONS : []);
  const [loading, setLoading] = useState(!standalone);

  const refreshSiteData = useCallback(async () => {
    try {
      const [settingsRes, toursRes, destRes] = await Promise.all([
        apiRequest('/settings'),
        apiRequest('/tours'),
        apiRequest('/destinations'),
      ]);
      if (settingsRes) setSettings((prev) => ({ ...prev, ...settingsRes }));
      if (Array.isArray(toursRes)) setTours(toursRes);
      if (Array.isArray(destRes)) setDestinations(destRes);
    } catch (err) {
      console.error('Failed to load site data:', err);
      setTours((prev) => (prev.length ? prev : FALLBACK_TOURS));
      setDestinations((prev) => (prev.length ? prev : FALLBACK_DESTINATIONS));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSiteData();
  }, [refreshSiteData]);

  return (
    <SiteContext.Provider value={{ settings, tours, destinations, loading, refreshSiteData }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  return useContext(SiteContext);
}
