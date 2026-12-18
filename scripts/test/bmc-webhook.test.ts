import { describe, expect, it } from 'vitest';
// @ts-expect-error plain JavaScript module, without types
import { instagramUrl, supporterList } from '../bmc-webhook.mjs';

describe('instagramUrl', () => {
  it('links a handle to its Instagram profile', () => {
    expect(instagramUrl('@as_voltas_do_sapo')).toBe('https://www.instagram.com/as_voltas_do_sapo/');
    expect(instagramUrl(' @two.wheels ')).toBe('https://www.instagram.com/two.wheels/');
    expect(instagramUrl('@a')).toBe('https://www.instagram.com/a/');
  });

  it('leaves every other name without a link', () => {
    for (const name of ['', undefined, 'Carlos', '@', '@João', '@a b', '@a/b', '@name.', `@${'a'.repeat(31)}`, 'me@site.com']) {
      expect(instagramUrl(name)).toBe('');
    }
  });
});

describe('supporterList', () => {
  it('links received handles, including the ones already stored without a link', () => {
    const [handle, plain] = supporterList({ supporters: [] }, [
      { id: 2, name: '@as_voltas_do_sapo', message: 'Olá', coffees: 1, date: '2026-12-18T09:22:00.000Z' },
      { id: 1, name: 'Carlos', coffees: 1, date: '2026-11-12T10:00:00.000Z' },
    ]);
    expect(handle).toMatchObject({ name: '@as_voltas_do_sapo', url: 'https://www.instagram.com/as_voltas_do_sapo/', message: 'Olá' });
    expect(plain).not.toHaveProperty('url');
  });

  it('keeps the link of a hand-added supporter', () => {
    const [own, handle] = supporterList(
      { supporters: [{ name: '@one', date: '2026-11-02', url: 'https://example.com/one' }, { name: '@two', date: '2026-11-01' }] },
      [],
    );
    expect(own.url).toBe('https://example.com/one');
    expect(handle.url).toBe('https://www.instagram.com/two/');
  });
});
