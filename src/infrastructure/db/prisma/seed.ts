import { prismaClient } from "./client";

async function main() {
	console.log("🌱 Seeding Database...");
	await prismaClient.waifu.createMany({
		data: [
			{
				name: "Rem",
				anime: "Re:Zero",
				traits: ["loyal", "kind", "strong"],
				popularity: 95,
				description: "A maid demon girl who is very devoted.",
				imageUrl: "https://example.com/rem.jpg",
			},
			{
				name: "Mikasa Ackerman",
				anime: "Attack on Titan",
				traits: ["brave", "protective", "skilled"],
				popularity: 90,
				description:
					"The strongest female soldier with unmatched combat ability.",
				imageUrl: "https://example.com/mikasa.jpg",
			},
			{
				name: "Zero Two",
				anime: "DARLING in the FRANXX",
				traits: ["playful", "enigmatic", "fierce"],
				popularity: 93,
				description: "A mysterious girl with horns and a daring attitude.",
				imageUrl: "https://example.com/zerotwo.jpg",
			},
		],
	});

	console.log("✅ Database Seeded Successfully");
}

main()
	.then(async () => await prismaClient.$disconnect())
	.catch(async (e) => {
		console.error(e);
		await prismaClient.$disconnect();
		process.exit(1);
	});
