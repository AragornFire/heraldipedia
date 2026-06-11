const wall = document.getElementById("wall");
wall.style.width = '85vh';

async function getdata () {
	const metadata = await fetch("/heraldipedia/canting.json").then(r => r.json());
	return metadata;
}

async function main () {

const metadata = await getdata();

metadata.data.forEach((item) => {
	const brick = document.createElement("div");

	const img = document.createElement("img");
	img.src = `/heraldipedia/src/canting/${item.href}`;
	img.style.width = '100%';
	brick.appendChild(img);

	const title = document.createElement("h1");
	title.textContent = item.title;
	brick.appendChild(title);

	wall.appendChild(brick);
});
}

main();
