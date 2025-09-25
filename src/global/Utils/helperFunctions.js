export const formatDateOnly = (date) => {
  if (date.format) {
    return date.format("YYYY-MM-DD");
  }

  if (typeof date === "string") {
    return date.split("T")[0];
  }

  return null;
};
