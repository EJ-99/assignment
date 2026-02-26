export const formatCardNumber = (cardNumber: string) => {
  const cleaned = cardNumber.replace(/\D/g, '');

  const chunks: string[] = [];

  for (let i = 0; i < cleaned.length; i += 4) {
    let chunk = cleaned.slice(i, i + 4);

    if (i >= 8) {
      chunk = '•'.repeat(chunk.length);
    }

    chunks.push(chunk);
  }

  return chunks;
};
