export const getTextFromValue = (
  arr: {
    text: string;
    value: string;
  }[],
  value: string | undefined
) => arr.find((item) => item.value === value)?.text;
