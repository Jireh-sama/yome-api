import z from "zod";

export const WaifuSchema = z.object({
	name: z.string().min(1, "Name must be at least 1 character"),
	anime: z.string().min(1, "Anime be at least 1 character"),
	traits: z
		.array(z.string().min(1, "Trait must have at least 1 character"))
		.min(1, "At least one trait is required"),
	popularity: z.number().min(0, "Popularity must be non-negative"),
	description: z
		.string()
		.min(1, "Description is required")
		.max(200, "Description can only contain up to 200 characters"),
	imageUrl: z.string().min(1, "Image URL is required"),
});

export const PatchWaifuSchema = WaifuSchema.partial();
