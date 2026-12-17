import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

const PortfolioInteractionContext = createContext(null);

function scrollToElementById(id) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const el = document.getElementById(id);
  if (!el) return;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({
    behavior: prefersReduced ? 'auto' : 'smooth',
    block: 'start',
  });
}

export function PortfolioInteractionProvider({ children }) {
  const [activeSkill, setActiveSkill] = useState(null);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [commandOpen, setCommandOpen] = useState(false);

  const scrollTimerRef = useRef(0);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  const openCommandPalette = useCallback(() => {
    setCommandOpen(true);
  }, []);

  const closeCommandPalette = useCallback(() => {
    setCommandOpen(false);
  }, []);

  const toggleCommandPalette = useCallback(() => {
    setCommandOpen((prev) => !prev);
  }, []);

  const openProjectDrawer = useCallback((projectId) => {
    if (!projectId) return;
    setCommandOpen(false);
    setSelectedProjectId(projectId);
  }, []);

  const closeProjectDrawer = useCallback(() => {
    setSelectedProjectId(null);
  }, []);

  const selectSkillAndScroll = useCallback(
    (skill) => {
      if (!skill) {
        setActiveSkill(null);
        return;
      }

      const nextSkill = activeSkill === skill ? null : skill;
      setActiveSkill(nextSkill);

      if (nextSkill) {
        const hadOverlay = commandOpen || Boolean(selectedProjectId);
        if (scrollTimerRef.current) {
          window.clearTimeout(scrollTimerRef.current);
        }
        if (hadOverlay) {
          // Wait briefly so MUI Dialog/Drawer releases body scroll lock before scrolling
          scrollTimerRef.current = window.setTimeout(() => {
            scrollTimerRef.current = 0;
            scrollToElementById('projects');
          }, 120);
        } else {
          scrollToElementById('projects');
        }
      }
    },
    [activeSkill, commandOpen, selectedProjectId],
  );

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const handleKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const value = useMemo(
    () => ({
      activeSkill,
      setActiveSkill,
      selectSkillAndScroll,
      selectedProjectId,
      openProjectDrawer,
      closeProjectDrawer,
      commandOpen,
      openCommandPalette,
      closeCommandPalette,
      toggleCommandPalette,
    }),
    [
      activeSkill,
      selectSkillAndScroll,
      selectedProjectId,
      openProjectDrawer,
      closeProjectDrawer,
      commandOpen,
      openCommandPalette,
      closeCommandPalette,
      toggleCommandPalette,
    ],
  );

  return (
    <PortfolioInteractionContext.Provider value={value}>
      {children}
    </PortfolioInteractionContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePortfolioInteraction() {
  const ctx = useContext(PortfolioInteractionContext);
  if (!ctx) {
    throw new Error('usePortfolioInteraction must be used within PortfolioInteractionProvider');
  }
  return ctx;
}
