console.log("TESTING")
// scroll animation
const observer = new IntersectionObserver((entries) => {
	entries.forEach(entry => {
		if (entry.isIntersecting) {
		entry.target.classList.add('show');}
		});
},{
	threshold: 0.2
});

document.querySelectorAll('.s-animate').forEach(el => {
	observer.observe(el)
})

// sidebar
	
		const menu = document.getElementById('menu')
	menu.addEventListener("click", () => {
		const sidebar = document.querySelector('.sidebar')
		sidebar.classList.toggle('active')
		console.log("testing sidebar")
		document.querySelector('.navigation').classList.add('click')
	})
	
	
	const anav = document.getElementById('anav')
	anav.addEventListener("click", () =>{
		const sidebar = document.querySelector('.sidebar')
		sidebar.classList.remove('active')
		document.querySelector('.navigation').classList.remove('click')
	})