// ===== فتح وإغلاق الأسئلة الشائعة =====
let questions = document.querySelectorAll(".faq-question");

questions.forEach(function(q){
  q.addEventListener("click", function(){
    let answer = q.nextElementSibling;
    let icon = q.querySelector("span");

    if(answer.style.display === "block"){
      answer.style.display = "none";
      icon.textContent = "+";
    } else {
      answer.style.display = "block";
      icon.textContent = "-";
    }
  });
});

// ===== التكبير والتصغير =====
let zoomLevel = 1;

document.getElementById("zoom-in").onclick = function () {
  zoomLevel += 0.1;
  if (zoomLevel > 2) zoomLevel = 2; // حد أقصى
  document.body.style.transform = `scale(${zoomLevel})`;
  document.body.style.transformOrigin = "top left";
};

document.getElementById("zoom-out").onclick = function () {
  zoomLevel -= 0.1;
  if (zoomLevel < 0.5) zoomLevel = 0.5; // حد أدنى
  document.body.style.transform = `scale(${zoomLevel})`;
  document.body.style.transformOrigin = "top left";
};

// ===== دالة لإظهار رسالة نجاح (Toast) =====
function showSuccessToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.classList.add('toast');
  toast.innerHTML = message;

  container.appendChild(toast);

  // عرض الرسالة مع تأثير
  setTimeout(() => toast.classList.add('show'), 100);

  // إزالة الرسالة بعد 4 ثواني
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 500);
  }, 4000);
}

// ===== مثال: عند الضغط على زر أو إرسال نموذج =====
const contactForm = document.querySelector('form');
if(contactForm){
  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    showSuccessToast('🎉 تم الحجز بنجاح! نتطلع لرؤيتك وكلبك سعيد ❤️🐶');
    contactForm.reset();
  });
}
