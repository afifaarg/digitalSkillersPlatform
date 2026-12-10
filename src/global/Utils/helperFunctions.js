export const formatDateOnly = (date) => {
	if (date?.format) {
		return date?.format("YYYY-MM-DD");
	} else {
		return date.split("T")[0];
	}
};
