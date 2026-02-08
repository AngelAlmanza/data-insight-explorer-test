export const parseStringBoolean = (value: string | undefined) => {
  if (!value) return false;
  return value === "true";
};
