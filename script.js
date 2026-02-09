(() => {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  let index = 0;
  function showSlide(i) {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    slides[i].classList.add('active');
    dots[i].classList.add('active');
    index = i;
  }
  dots.forEach((dot, i) => dot.onclick = () => showSlide(i));
  setInterval(() => {
    index = (index + 1) % slides.length;
    showSlide(index);
  }, 5000);

  const hamburger = document.getElementById('hamburger');
  const menu = document.getElementById('menu');
  if(hamburger && menu) {
    hamburger.onclick = () => menu.classList.toggle('open');
  }

  const animatedItems = document.querySelectorAll('.animate, .animate-delay');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.classList.contains('animate-delay') ? 300 : 0;
        setTimeout(() => entry.target.classList.add('show'), delay);
      }
    });
  }, { threshold: 0.3 });
  animatedItems.forEach(item => observer.observe(item));

  document.querySelectorAll('.read-more, .scroll-top, .get-started').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  const modal = document.querySelector('.video-modal');
  const iframe = document.getElementById('vimeoPlayer');
  const playBtn = document.querySelector('.play-btn');
  const closeBtn = document.querySelector('.close');
  if(playBtn && modal && iframe && closeBtn){
    playBtn.onclick = () => {
      modal.style.display = 'flex';
      iframe.src = "https://player.vimeo.com/video/45830194?autoplay=1&muted=0";
    };
    closeBtn.onclick = () => {
      modal.style.display = 'none';
      iframe.src = "";
    };
  }


  const tabs = document.querySelectorAll('.tab');
  const text = document.getElementById('tabText');
  const data = {
    mission: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.",
    vision: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.",
    value: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean."
  };
  tabs.forEach(tab => {
    tab.onclick = () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      text.textContent = data[tab.dataset.tab];
      text.parentElement.style.animation = 'none';
      text.parentElement.offsetHeight;
      text.parentElement.style.animation = 'fade .4s ease';
    };
  });

  const counters = document.querySelectorAll('.counter');
  let started = false;
  window.addEventListener('scroll', () => {
    const section = document.querySelector('.counter-section');
    if(!section) return;
    const top = section.getBoundingClientRect().top;
    if(top < window.innerHeight && !started){
      counters.forEach(counter => {
        let target = +counter.dataset.target;
        let count = 0;
        let speed = target / 100;
        const update = () => {
          count += speed;
          if(count < target){
            counter.innerText = Math.ceil(count);
            requestAnimationFrame(update);
          } else {
            counter.innerText = target;
          }
        };
        update();
      });
      started = true;
    }
  });

  const head = document.querySelector('.select-head');
  const list = document.querySelector('.select-list');
  const selected = document.getElementById('selected');
  if(head && list && selected){
    head.addEventListener('click', () => list.style.display = list.style.display === 'block' ? 'none' : 'block');
    document.querySelectorAll('.select-list li').forEach(item => {
      item.addEventListener('click', () => {
        selected.innerText = item.innerText;
        list.style.display = 'none';
      });
    });
  }

  const consultForm = document.getElementById('consultForm');
  if(consultForm){
    consultForm.addEventListener('submit', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      location.reload();
    });
  }

  (() => {
    const section = document.getElementById("testimonials");
    if (!section) return;
    const track = section.querySelector("#slider");
    const dotsWrap = section.querySelector("#dots");
    const gap = 30;
    let isDragging = false, startX = 0, currentX = 0, prevX = 0;
    function visibleCards() {
      if (window.innerWidth <= 600) return 1;
      if (window.innerWidth <= 900) return 2;
      return 3;
    }
    let realCards = Array.from(track.querySelectorAll(".card"));
    const show = visibleCards();
    const startClones = realCards.slice(-show).map(c => c.cloneNode(true));
    const endClones = realCards.slice(0, show).map(c => c.cloneNode(true));
    startClones.forEach(c => track.insertBefore(c, track.firstChild));
    endClones.forEach(c => track.appendChild(c));
    let cards = Array.from(track.querySelectorAll(".card"));
    let index = show;
    function cardWidth() { return cards[0].offsetWidth + gap; }
    track.style.transform = `translateX(-${index * cardWidth()}px)`;
    track.style.userSelect = "none";
    track.style.cursor = "grab";
    function createDots() {
      if(!dotsWrap) return;
      dotsWrap.innerHTML = "";
      const totalDots = realCards.length - show + 1;
      for (let i = 0; i < totalDots; i++) {
        const dot = document.createElement("span");
        if (i === 0) dot.classList.add("active");
        dot.onclick = () => moveTo(i + show);
        dotsWrap.appendChild(dot);
      }
    }
    createDots();
    function updateDots() {
      if(!dotsWrap) return;
      const dots = dotsWrap.querySelectorAll("span");
      dots.forEach(d => d.classList.remove("active"));
      let dIndex = index - show;
      if (dIndex < 0) dIndex = dots.length - 1;
      if (dIndex >= dots.length) dIndex = 0;
      dots[dIndex].classList.add("active");
    }
    function moveTo(i){
      track.style.transition = "0.45s ease";
      index = i;
      track.style.transform = `translateX(-${index * cardWidth()}px)`;
      updateDots();
    }
    track.addEventListener("transitionend", () => {
      if(index >= realCards.length + show){
        track.style.transition = "none";
        index = show;
        track.style.transform = `translateX(-${index * cardWidth()}px)`;
      }
      if(index < show){
        track.style.transition = "none";
        index = realCards.length + show - 1;
        track.style.transform = `translateX(-${index * cardWidth()}px)`;
      }
    });
    track.addEventListener("mousedown", e => {
      isDragging = true;
      startX = e.clientX;
      prevX = -index * cardWidth();
      track.style.transition = "none";
      track.style.cursor = "grabbing";
    });
    window.addEventListener("mouseup", () => {
      if(!isDragging) return;
      isDragging = false;
      track.style.cursor = "grab";
      const moved = currentX - prevX;
      if(moved < -80) moveTo(index + 1);
      else if(moved > 80) moveTo(index - 1);
      else moveTo(index);
    });
    track.addEventListener("mousemove", e => {
      if(!isDragging) return;
      currentX = prevX + (e.clientX - startX);
      track.style.transform = `translateX(${currentX}px)`;
    });
    window.addEventListener("resize", () => {
      track.style.transition = "none";
      track.style.transform = `translateX(-${index * cardWidth()}px)`;
      createDots();
    });
  })();

  const card1 = document.querySelectorAll('.gallery-card');
  const modals = document.querySelector('.modal');
  const modalImg = document.querySelector('.modal-img');
  const closeGallery = document.querySelector('.gallery-close');
  let currentIndex = 0;
  const images = [...card1].map(card => card.querySelector('img').src);
  card1.forEach(card => {
    card.querySelector('.gallery-circle').addEventListener('click', e => {
      e.stopPropagation();
      currentIndex = card.dataset.index;
      if(modals && modalImg) openModal();
    });
  });
  function openModal(){
    modals.classList.add('active');
    modalImg.src = images[currentIndex];
  }
  if(modalImg){
    modalImg.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % images.length;
      modalImg.src = images[currentIndex];
    });
  }
  if(closeGallery) closeGallery.addEventListener('click', () => modals.classList.remove('active'));

  const icons = document.querySelectorAll('.footer-icons .icon');
  window.addEventListener('scroll', () => {
    const footer = document.querySelector('.footer');
    if(!footer) return;
    const footerTop = footer.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if(footerTop < windowHeight - 100){
      icons.forEach((icon, index) => {
        setTimeout(() => icon.classList.add('show'), index * 150);
      });
    }
  });

 const heroParallaxImage = document.querySelector(".hero-bg");
const scrollRevealItems = document.querySelectorAll(".scroll-fade");

window.addEventListener("scroll", () => {
  const scrollValue = window.scrollY;
  if (heroParallaxImage && window.innerWidth > 900) {
    heroParallaxImage.style.transform =
      `translateY(${scrollValue * 0.5}px)`;
  }
  scrollRevealItems.forEach(item => {
    if (item.getBoundingClientRect().top < window.innerHeight - 120) {
      item.classList.add("active");
    }
  });
});
window.addEventListener("resize", () => {
  if (window.innerWidth <= 1024 && heroParallaxImage) {
    heroParallaxImage.style.transform = "translateY(0)";
  }
});


  const heading = document.querySelectorAll('.pricing-heading p, .pricing-heading h2');
  const cards = document.querySelectorAll('.price-card');
  window.addEventListener('scroll', () => {
    const triggerBottom = window.innerHeight / 5 * 4;
    heading.forEach(el => {
      const elTop = el.getBoundingClientRect().top;
      if(elTop < triggerBottom) el.classList.add('show');
    });
    cards.forEach((card, i) => {
      const cardTop = card.getBoundingClientRect().top;
      if(cardTop < triggerBottom) setTimeout(() => card.classList.add('show'), i * 100);
    });
  });

const row1 = document.querySelectorAll('.row1');
const row2 = document.querySelectorAll('.row2');

window.addEventListener('scroll', () => {
  const trigger = window.innerHeight * 0.8;

  row1.forEach((card, i) => {
    const top = card.getBoundingClientRect().top;
    if(top < trigger){
      setTimeout(() => card.classList.add('show'), i * 150);
    }
  });

  row2.forEach((card, i) => {
    const top = card.getBoundingClientRect().top;
    if(top < trigger){
      setTimeout(() => card.classList.add('show'), 500 + i * 150);
    }
  });
});

document.querySelectorAll('.team-card').forEach(card=>{
  card.addEventListener('click',()=>{
    window.scrollTo({
      top:0,
      behavior:'smooth'
    });
  });
});

const section = document.querySelector('.container3');

window.addEventListener('scroll', () => {
  const triggerPoint = window.innerHeight * 0.8;
  const sectionTop = section.getBoundingClientRect().top;

  if(sectionTop < triggerPoint){
    section.classList.add('show');
  }
});

const observer3 = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("active");
      observer3.unobserve(entry.target);
    }
  });
},{ threshold: 0.3 });

document.querySelectorAll(".reveal").forEach(el => {
  observer3.observe(el);
});

document.querySelectorAll(".reveal-row").forEach((row, index) => {
  row.style.transitionDelay = `${index * 0.3}s`;
  observer3.observe(row);
});

document.querySelectorAll(".page-btn").forEach(btn => {
  btn.addEventListener("click", () => {

    document.querySelectorAll(".page-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});

const observer4 = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("active");
      observer4.unobserve(entry.target);
    }
  });
},{ threshold:0.3 });

document.querySelectorAll(".reveal-row").forEach((row,index)=>{
  row.style.transitionDelay = `${index * 0.3}s`;
  observer4.observe(row);
});

document.querySelectorAll(".title").forEach(title=>{
  title.addEventListener("click", e=>{
    e.preventDefault();
    window.scrollTo({
      top:0,
      behavior:"smooth"
    });
  });
});

document.querySelectorAll(".scroll-top").forEach(item => {
  item.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});

const currentPage =
  location.pathname.split("/").pop() || "index.html";

document.querySelectorAll("#menu li a").forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.parentElement.classList.add("active");
  }
});

const revealItems = document.querySelectorAll('.reveal-left, .reveal-right');

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  revealItems.forEach(item => {
    const itemTop = item.getBoundingClientRect().top;

    if (itemTop < windowHeight - 100) {
      item.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

document.querySelectorAll('.scroll-top').forEach(el => {
  el.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const main = document.querySelector('.reveal-left');
    main.classList.remove('active');

    setTimeout(() => {
      main.classList.add('active');
    }, 400);
  });
});

document.querySelectorAll('.scroll-top').forEach(btn => {
  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});

const replyButtons = document.querySelectorAll(".reply-btn");
replyButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});

window.addEventListener("load", function () {
  const loader = document.getElementById("page-loader");

  setTimeout(() => {
    loader.style.display = "none";
  }, 500);
});

})();
