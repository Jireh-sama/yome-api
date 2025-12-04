import { prismaClient } from "./client";

async function main() {
	console.log("🌱 Seeding Database...");

	const animeSeed = [
		{
			name: "Sword Art Online",
			slug: "sword-art-online",
			releaseDate: new Date(2012, 6, 8),
		},
		{
			name: "Re:Zero − Starting Life in Another World",
			slug: "rezero",
			releaseDate: new Date(2016, 3, 4),
		},
		{
			name: "Attack on Titan",
			slug: "attack-on-titan",
			releaseDate: new Date(2013, 3, 7),
		},
	];

	const animeCollection = await Promise.all(
		animeSeed.map(async (anime) => prismaClient.anime.create({ data: anime })),
	);

	const animeMap = animeCollection.reduce(
		(acc, anime) => {
			acc[anime.name] = anime.id;
			return acc;
		},
		{} as Record<string, string>,
	);

	const waifuSeed = [
		{
			slug: "asuna-yuuki",
			name: "Asuna Yuuki",
			birthday: new Date(2001, 8, 30),
			traits: ["kind", "swordswoman", "leader"],
			popularity: 95,
			description:
				"A skilled swordswoman and one of the first players trapped in Sword Art Online.",
			imageUrl: "https://example.com/images/asuna.jpg",
			animeId: animeMap["Sword Art Online"],
		},
		{
			slug: "rem",
			name: "Rem",
			birthday: new Date(2001, 1, 2),
			traits: ["devoted", "demon", "maid"],
			popularity: 98,
			description:
				"A devoted oni maid who becomes one of Subaru's closest allies.",
			imageUrl: "https://example.com/images/rem.jpg",
			animeId: animeMap["Re:Zero − Starting Life in Another World"],
		},
		{
			slug: "mikasa-ackerman",
			name: "Mikasa Ackerman",
			birthday: new Date(1999, 1, 10),
			traits: ["strong", "silent", "protector"],
			popularity: 97,
			description: "A highly skilled soldier fiercely protective of Eren.",
			imageUrl: "https://example.com/images/mikasa.jpg",
			animeId: animeMap["Attack on Titan"],
		},
	];

	await prismaClient.waifu.createMany({
		data: waifuSeed,
	});

	console.log("✅ Seeding Complete");
}

main()
	.then(async () => await prismaClient.$disconnect())
	.catch(async (e) => {
		console.error(e);
		await prismaClient.$disconnect();
		process.exit(1);
	});
