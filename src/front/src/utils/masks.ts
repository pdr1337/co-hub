export const maskPhone = (value: string) => {
  const digits = value.replace(/\D/g, "");
  if (digits.length <= 10) {
    return digits
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{4})(\d)/, "$1-$2")
      .substring(0, 14);
  }
  return digits
    .replace(/(\d{2})(\d)/, "($1) $2")
    .replace(/(\d{5})(\d)/, "$1-$2")
    .substring(0, 15);
};

export const maskCPFCNPJ = (value: string) => {
  if (value.length <= 14) {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})/, "$1-$2")
      .replace(/(-\d{2})\d+?$/, "$1");
  } else {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{2})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1/$2")
      .replace(/(\d{4})(\d)/, "$1-$2")
      .replace(/(-\d{2})\d+?$/, "$1");
  }
};

export const clearMask = (value: string) => {
  return value.replace(/\D/g, "");
};

export const maskCurrency = (value: string) => {
  const digits = value.replace(/\D/g, "");
  if (!digits) return "";
  
  const amount = (parseFloat(digits) / 100).toFixed(2);
  const [integer, decimal] = amount.split(".");
  
  const formattedInteger = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  
  return `R$ ${formattedInteger},${decimal}`;
};
