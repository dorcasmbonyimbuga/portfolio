    // Année dynamique
    document.getElementById('year').textContent = new Date().getFullYear();

    // Charger la préférence
    if(localStorage.getItem("theme") === "light"){
    document.body.classList.add("light");
    }

    // Bouton toggle
    document.querySelector(".toggle-theme").addEventListener("click", () => {
    document.body.classList.toggle("light");
    localStorage.setItem("theme", document.body.classList.contains("light") ? "light" : "dark");
    });

    // Effet machine à écrire sur le rôle
    const words = ['Full‑stack','Web', 'Mobile'];
    const el = document.getElementById('typed');
    let wi = 0, i = 0, deleting = false;
    function type(){
      const word = words[wi];
      el.textContent = (deleting ? word.slice(0, i--) : word.slice(0, i++));
      if(!deleting && i > word.length){
        deleting = true;
        setTimeout(type, 1200);
      } else if(deleting && i < 0){
        deleting = false; wi = (wi + 1) % words.length; i = 0; setTimeout(type, 250);
      } else {
        setTimeout(type, deleting ? 60 : 110);
      }
    }
    type();

    // Activer le lien nav courant au scroll
    const sections = ['accueil','apropos','skills','projets','services','contact'];
    const navLinks = sections.map(id => ({ id, link: document.querySelector(`.nav-link[href="#${id}"]`) }));
    const observer = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        const id = entry.target.id;
        const active = document.querySelector(`.nav-link[href="#${id}"]`);
        if(entry.isIntersecting){
          document.querySelectorAll('.nav-link').forEach(a=>a.classList.remove('active'));
          active?.classList.add('active');
        }
      });
    }, {rootMargin: "-40% 0px -55% 0px", threshold: 0});
    sections.forEach(id=>observer.observe(document.getElementById(id)));

    // Formulaire (démo) – remplacez par un envoi réel (EmailJS, backend, etc.)
    function sendMessage(e){
      e.preventDefault();
      const data = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value,
      };
      console.log('Message:', data);
      const btn = e.submitter; btn.disabled = true; btn.innerHTML = 'Envoi…';
      setTimeout(()=>{
        btn.disabled = false; btn.innerHTML = '<i class="bi bi-send me-2"></i>Envoyer';
        alert('Merci ! Votre message a été simulé (démo). Intégrez votre service d\'envoi.');
        e.target.reset();
      }, 900);
    }
