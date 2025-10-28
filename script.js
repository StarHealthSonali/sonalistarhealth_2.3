// 🕓 Remove welcome overlay after animation completes
setTimeout(() => {
    const overlay = document.getElementById('welcomeOverlay');
    if (overlay) {
        overlay.style.opacity = '0';
        setTimeout(() => {
            overlay.style.display = 'none';
        }, 1000);
    }
}, 4000);

// 📋 Copy to clipboard function
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        // Add small popup instead of alert for better UX
        const popup = document.createElement('div');
        popup.textContent = `Copied: ${text}`;
        popup.style.position = 'fixed';
        popup.style.bottom = '20px';
        popup.style.right = '20px';
        popup.style.background = 'rgba(0, 0, 0, 0.7)';
        popup.style.color = '#fff';
        popup.style.padding = '10px 15px';
        popup.style.borderRadius = '8px';
        popup.style.fontSize = '14px';
        popup.style.zIndex = '9999';
        popup.style.transition = 'opacity 0.5s ease';
        document.body.appendChild(popup);

        setTimeout(() => {
            popup.style.opacity = '0';
            setTimeout(() => popup.remove(), 500);
        }, 1500);
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
}

// 💫 Hover animation for contact items
const contactItems = document.querySelectorAll('.contact-item');
contactItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateY(-5px) scale(1.03)';
        item.style.transition = 'all 0.3s ease';
    });

    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateY(0) scale(1)';
    });
});

// 📄 Download PDF when clicking an image
function downloadPDF(filename) {
    const link = document.createElement('a');
    link.href = filename; // File should be in same folder as HTML
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
function sendWhatsApp() {
    const name = document.getElementById('userName').value.trim();
    const email = document.getElementById('userEmail').value.trim();
    const number = document.getElementById('userNumber').value.trim();
    const message = document.getElementById('userMessage').value.trim();

    if(!name || !email || !number || !message){
        alert("Please fill all fields!");
        return;
    }

    const whatsappNumber = '918975785211'; // Your WhatsApp number
    const text = `Name: ${name}\nEmail: ${email}\nNumber: ${number}\nMessage: ${message}`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

    window.open(url, '_blank');
}
function changeLanguage() {
    const lang = document.getElementById('languageSelect').value;

    const elements = document.querySelectorAll('[data-key]');
    elements.forEach(el => {
        const key = el.getAttribute('data-key');
        if(translations[lang] && translations[lang][key]){
            if(el.placeholder !== undefined) {
                el.placeholder = translations[lang][key]; // for inputs/textarea
            } else {
                el.innerText = translations[lang][key]; // for div, p, h1, button, etc.
            }
        }
    });
}


