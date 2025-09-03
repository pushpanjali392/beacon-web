 const profiles = document.querySelectorAll('.profile');
    const content = document.getElementById('testimonial-content');
    const slider = document.getElementById('profile-slider');
    const prev = document.getElementById('prev');
    const next = document.getElementById('next');

    const testimonials = [
      {
        text: "I was planning on doing a DIY project at home since I had more time now and didn’t want people visiting. The experts ordered the materials, guided me step by step, and even solved my issue on a quick call. I saved $2400 and learned a new skill!",
        author: "Rita Brown",
        designation: "VP Marketing at Bowl"
      },
      {
        text: "The service was seamless! I didn’t have to worry about materials or support. Everything was handled quickly and professionally. I highly recommend them!",
        author: "John Carter",
        designation: "Product Designer"
      },
      {
        text: "The experts really care about helping customers succeed. They walked me through everything patiently and saved me both time and money!",
        author: "Sophia Lee",
        designation: "Entrepreneur"
      },
      {
        text: "Fantastic experience! Everything was clear and professional. The guidance I received was excellent.",
        author: "David Smith",
        designation: "Engineer"
      },
      {
        text: "Absolutely amazing service! They went above and beyond to make sure I was happy.",
        author: "Emma Watson",
        designation: "Freelancer"
      }
    ];

    let activeIndex = 0;

    function updateTestimonial(index) {
      profiles.forEach(p => p.classList.remove('active'));
      profiles[index].classList.add('active');
      content.innerHTML = `
        <p>${testimonials[index].text}</p>
        <div class="author">${testimonials[index].author}</div>
        <div class="designation">${testimonials[index].designation}</div>
      `;
    }

    profiles.forEach(profile => {
      profile.addEventListener('mouseenter', () => {
        activeIndex = parseInt(profile.dataset.index);
        updateTestimonial(activeIndex);
      });
    });

    prev.addEventListener('click', () => {
      activeIndex = (activeIndex > 0) ? activeIndex - 1 : profiles.length - 1;
      profiles[activeIndex].scrollIntoView({behavior: "smooth", inline: "center"});
      updateTestimonial(activeIndex);
    });

    next.addEventListener('click', () => {
      activeIndex = (activeIndex < profiles.length - 1) ? activeIndex + 1 : 0;
      profiles[activeIndex].scrollIntoView({behavior: "smooth", inline: "center"});
      updateTestimonial(activeIndex);
    });