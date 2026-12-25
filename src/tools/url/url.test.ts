import { describe, expect, it } from 'vitest';
import { convertUrl } from './url';

describe('convertUrl', () => {
  it('encodes a single component and round-trips Unicode and delimiters', () => {
    const input = 'café /?a=1&b=+';
    const encoded = 'caf%C3%A9%20%2F%3Fa%3D1%26b%3D%2B';
    expect(convertUrl(input, 'encode', false)).toBe(encoded);
    expect(convertUrl(encoded, 'decode', false)).toBe(input);
  });

  it('leaves literal plus signs alone when decoding', () => {
    expect(convertUrl('a+b%20c', 'decode', false)).toBe('a+b c');
  });

  it('treats newlines as input outside batch mode', () => {
    expect(convertUrl('a\r\nb', 'encode', false)).toBe('a%0D%0Ab');
  });

  it('keeps empty and trailing lines and normalizes CRLF in batch mode', () => {
    expect(convertUrl('a b\r\n\r\nc/d\n', 'encode', true)).toBe('a%20b\n\nc%2Fd\n');
    expect(convertUrl('', 'decode', true)).toBe('');
    expect(convertUrl('', 'encode', false)).toBe('');
  });

  it('reports malformed escapes on their own line and continues decoding', () => {
    const lines = convertUrl('a%20b\n%ZZ\n%2F', 'decode', true).split('\n');
    expect(lines).toEqual(['a b', expect.stringMatching(/^Error: .+/), '/']);
  });
});
