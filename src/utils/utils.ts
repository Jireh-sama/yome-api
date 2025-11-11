// Regex to check for a valid 24-character hex string (standard MongoDB ObjectId format)
export const isObjectIdValid = (id: string): boolean => {
	return /^[0-9a-fA-F]{24}$/.test(id);
};
