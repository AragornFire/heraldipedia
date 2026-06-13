const wall = document.getElementById("wall");
wall.style.width = '85vw';

const extradomain = "/heraldipedia";

const colors = {
	direct: "#e74c3c",
	soundalike: "#217185",
	allusive: "#f1c40f",
	blank: "#d0d0d0"
}

async function getdata () {
	const metadata = await fetch(`${extradomain}/canting.json`).then(r => r.json());
	return metadata;
}

async function main () {
	const metadata = await getdata();

	metadata.data.forEach((item) => {
		const brick = document.createElement("div");
		brick.classList.add("brick");

		if (item.href ?? null) {
			const img = document.createElement("img");
			img.src = `${extradomain}/src/canting/${item.href}`;
			img.style.width = '100%';
			brick.appendChild(img);
		}

		if (item.title ?? null) {
			const title = document.createElement("h1");
			title.textContent = item.title;
			brick.appendChild(title);
		}

		if (item.description ?? null) {
			const desc = document.createElement("p");
			desc.textContent = item.description;
			brick.appendChild(desc);
		}
		
		// Color the background
		const kleurs = [];
		for (const tag of item.tags ?? ["blank"]) {
			kleurs.push(colors[tag]);
		}
		if (kleurs.length === 0) {
			kleurs.push("#d0d0d0")
		}

		let gradient = [];
		let offset = 0;
		kleurs.forEach((color) => {
			gradient.push(`${color} ${offset}px`);
			offset += 20;
			gradient.push(`${color} ${offset}px`);
		});
		brick.style.background = `repeating-linear-gradient(45deg, ${gradient.join(', ')})`;

		if (item.multiple ?? null) {
			brick.classList.add("multiple");
		}

		wall.appendChild(brick);
	});
}

main();
