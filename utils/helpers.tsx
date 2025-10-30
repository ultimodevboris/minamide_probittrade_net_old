export const formatNum = (numArg: number, floatLen: number = 2) => {
  try {
    return numArg.toLocaleString('en-US', {
      minimumFractionDigits: floatLen,
      maximumFractionDigits: floatLen,
    });
  } catch (err) {
    console.error('formatNum:', err);
    return `${numArg}`;
  }
};

export const capital1stChar = (text: string) => {
  try {
    if (!text) return '';
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  } catch (err) {
    console.error('capital1stChar:', err);
    return String(text);
  }
};
