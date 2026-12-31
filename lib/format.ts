const number = new Intl.NumberFormat("en-PK");
export const rupees = (value: number) => `Rs ${number.format(value)}`;
