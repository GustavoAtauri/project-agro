document.addEventListener('DOMContentLoaded', () => {
    startSlideshow();
});

function startSlideshow() {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;

    let currentSlide = 0;

    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 7000);
}

function handleDepoimentos() {
    const hiddenCards = document.querySelectorAll('.card-depoimento.hidden');
    const btn = document.getElementById('btnToggleDepoimentos');
    
    if (!btn) return;

    const estaExpandido = btn.classList.contains('expandido');

    if (!estaExpandido) {
        hiddenCards.forEach(card => {
            card.style.display = 'block';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 10);
        });
        btn.textContent = "Ver Menos";
        btn.classList.add('expandido');
    } else {
        hiddenCards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 500);
        });
        btn.textContent = "Ver Mais Comentários";
        btn.classList.remove('expandido');
        
        const sectionDepoimentos = document.getElementById('depoimentos');
        if(sectionDepoimentos) {
            sectionDepoimentos.scrollIntoView({ behavior: 'smooth' });
        }
    }
}

document.querySelectorAll('.card-servico').forEach(card => {
    card.onmousemove = e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    };
});

const form = document.querySelector('.contato-form');
if(form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        const originalText = btn.textContent;
        
        btn.textContent = "Enviando...";
        btn.style.opacity = "0.7";
        
        setTimeout(() => {
            btn.textContent = "Mensagem Enviada!";
            btn.style.backgroundColor = "#55a37a";
            btn.style.color = "#fff";
            form.reset();
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.opacity = "1";
            }, 3000);
        }, 1500);
    });
}