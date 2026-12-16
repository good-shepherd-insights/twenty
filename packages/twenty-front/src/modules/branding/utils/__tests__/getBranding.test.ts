import { BRANDING_BOOTSTRAP_ELEMENT_ID } from 'twenty-shared/branding';

describe('getBranding', () => {
  afterEach(() => {
    document.getElementById(BRANDING_BOOTSTRAP_ELEMENT_ID)?.remove();
    jest.resetModules();
  });

  it('falls back to the defaults without a bootstrap element', async () => {
    const { getBranding } = await import('@/branding/utils/getBranding');

    expect(getBranding().name).toBe('Twenty');
  });

  it('reads the branding the server embedded', async () => {
    const element = document.createElement('script');

    element.id = BRANDING_BOOTSTRAP_ELEMENT_ID;
    element.type = 'application/json';
    element.textContent = JSON.stringify({ name: 'Acme' });
    document.head.appendChild(element);

    const { getBranding } = await import('@/branding/utils/getBranding');

    expect(getBranding().name).toBe('Acme');
    expect(getBranding().titleTemplate).toBe('%s');
  });
});
