import z from "zod";

export const WaifuSchema = z.object({
	slug: z.string().min(1, "Slug field is required"),
	name: z.string().min(1, "Name must be at least 1 character"),
	birthday: z.date(),
	traits: z
		.array(z.string().min(1, "Trait must have at least 1 character"))
		.min(1, "At least one trait is required"),
	popularity: z.number().min(0, "Popularity must be non-negative"),
	description: z
		.string()
		.min(1, "Description is required")
		.max(200, "Description can only contain up to 200 characters"),
	imageUrl: z.string().min(1, "Image URL is required"),
	animeId: z.string().min(1, "Anime ID is required"),
});

export const PatchWaifuSchema = WaifuSchema.partial();
