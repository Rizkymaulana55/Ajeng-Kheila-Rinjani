document.addEventListener('DOMContentLoaded', () => {
  const openBtn = document.getElementById('open-btn');
  const welcomeScreen = document.getElementById('welcome-screen');
  const mainContent = document.getElementById('main-content');
  const bgMusic = document.getElementById('bg-music');
  const wishBtn = document.getElementById('wish-btn');
  const wishMessage = document.getElementById('wish-message');

  // Membuka Hadiah & Memutar Musik
  openBtn.addEventListener('click', () => {
    welcomeScreen.classList.add('hidden');
    mainContent.classList.remove('hidden');
    
    // Putar musik latar
    bgMusic.play().catch(error => {
      console.log("Autoplay musik terhalang oleh browser:", error);
    });
  });

  // Tombol Make a Wish
  wishBtn.addEventListener('click', () => {
    wishMessage.classList.remove('hidden');
    wishBtn.classList.add('hidden');
  });
});