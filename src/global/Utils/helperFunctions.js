export const formatDateOnly = (date) => {
    console.log(date)

  // if it's a dayjs object
  if (date.format) {
    return date.format("YYYY-MM-DD");
  }

  if (typeof date === "string") {
    return date.split("T")[0];
  }

  return null;
};

