const wall = document.getElementById("wall");
wall.style.width = '85vh';

const extradomain = "/heraldipedia";

const colors = {
	direct: "#e74c3c",
	soundalike: "#217185",
	allusive: "#f1c40f"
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

		const img = document.createElement("img");
		img.src = `${extradomain}/src/canting/${item.href}`;
		img.style.width = '100%';
		brick.appendChild(img);

		const title = document.createElement("h1");
		title.textContent = item.title;
		brick.appendChild(title);

		const desc = document.createElement("p");
		desc.textContent = item.description;
		brick.appendChild(desc);
		
		// Color the background
		const kleurs = [];
		for (const tag of item.tags) {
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

		if (item.multiple) {
			brick.classList.add("multiple");
		}

		wall.appendChild(brick);
	});
}

main();
