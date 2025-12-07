// Navbar toggle
document.querySelector('.nav-toggle')?.addEventListener('click',()=>{
  const links=document.querySelector('.nav-links');
  links.style.display=links.style.display==='flex'?'none':'flex';
  links.style.flexDirection='column';
});

// Ticker Slide
const slides=[
  "📞 0702782850",
  "📧 jeffdesignshub@gmail.com",
  "📷 IG: @jeffdesignshub",
  "👍 Facebook: Jeff Hub",
  "💻 Web Design & Development",
  "🎨 Graphic Design & Branding",
  "🛒 E-commerce Websites",
  "🎬 Video Editing Services",
  "📱 Social Media Management"
];
let currentIndex=0;
const ticker=document.getElementById('tickerSlide');
function showNextSlide(){
  currentIndex=(currentIndex+1)%slides.length;
  ticker.style.opacity=0;
  setTimeout(()=>{ticker.textContent=slides[currentIndex];ticker.style.opacity=1;},500);
}
setInterval(showNextSlide,5000);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then(
      reg => console.log('Service Worker Registered', reg),
      err => console.log('Service Worker Registration Failed', err)
    );
  });
}
