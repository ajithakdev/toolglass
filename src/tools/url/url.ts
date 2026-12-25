export function convertUrl(input: string, mode: 'encode' | 'decode', batch: boolean): string {
  const convert = (value: string) => {
    try {
      return mode === 'encode' ? encodeURIComponent(value) : decodeURIComponent(value);
    } catch (e) {
      return `Error: ${(e as Error).message}`;
    }
  };

  return batch ? input.split(/\r?\n/).map(convert).join('\n') : convert(input);
}
