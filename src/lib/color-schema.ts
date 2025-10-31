export const getCurrentTheme = async () => {
  if (typeof window === 'undefined') {
    return import('next/headers').then(async ({ cookies }) => {
      const c = await cookies();
      return c.has('theme') ? c.get('theme')?.value : 'light';
    });
  }
};

export const toggleTheme = () => {
  const theme = document.cookie
    .split('; ')
    .find((row) => row.startsWith('theme='))
    ?.split('=')[1];
  const newTheme = theme === 'dark' ? 'light' : 'dark';
  document.cookie = `theme=${newTheme}; path=/;`;
};
