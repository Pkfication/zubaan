// Light / Dark Theme Management Module

export function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (!themeToggleBtn) return;

  // Retrieve current active theme
  const getTheme = () => {
    return document.documentElement.getAttribute('data-theme') || 'dark';
  };

  // Set theme properties
  const setTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    // Sync meta color-scheme
    const metaColorScheme = document.querySelector('meta[name="color-scheme"]');
    if (metaColorScheme) {
      metaColorScheme.content = theme === 'dark' ? 'dark' : 'light';
    }
  };

  // Toggle Action handler
  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = getTheme();
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  });

  // Listen to OS level system color scheme updates
  const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)');
  systemPrefersLight.addEventListener('change', (e) => {
    // Only update if the user has NOT manually set a preference in localStorage
    if (!localStorage.getItem('theme')) {
      setTheme(e.matches ? 'light' : 'dark');
    }
  });
}
