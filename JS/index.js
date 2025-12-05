// Top 10 India Languages
const indiaLanguages = ["Hindi", "Bengali", "Telugu", "Marathi", "Tamil", "Urdu", "Gujarati", "Kannada", "Malayalam", "Odissa","English"];
const languageSelect = document.getElementById('language');

// Populate dropdown
indiaLanguages.forEach(lang => {
  const option = document.createElement('option');
  option.value = lang.toLowerCase();
  option.textContent = lang;
  languageSelect.appendChild(option);
});

// Language dictionary
const translations = {
  "hindi": {
    "title": "🌾फार्म फ़्रेंजि",
    "nav-home": "मुख पृष्ठ",
    "nav-logout": "लॉग आउट",
    "welcome-heading": "फार्म फ़्रेंजि में आपका स्वागत है",
    "tagline": "स्मार्ट कृषि, स्मार्ट भविष्य।"
  },
  "bengali": {
    "title": "🌾ফার্ম ফ্রেঞ্জি",
    "nav-home": "হোম",
    "nav-logout": "লগ আউট",
    "welcome-heading": "ফার্ম ফ্রেঞ্জিতে স্বাগতম",
    "tagline": "স্মার্ট কৃষি, স্মার্ট ভবিষ্যৎ।"
  },
  "telugu": {
    "title": "🌾ఫార్మ్ ఫ్రెంజీ",
    "nav-home": "హోమ్",
    "nav-logout": "లాగ్ అవుట్",
    "welcome-heading": "ఫార్మ్ ఫ్రెంజీలోకి స్వాగతం",
    "tagline": "స్మార్ట్ వ్యవసాయం, స్మార్ట్ భవిష్యత్తు."
  },
  "marathi": {
    "title": "🌾फार्म फ्रेंझी",
    "nav-home": "मुख्य पृष्ठ",
    "nav-logout": "लॉग आउट",
    "welcome-heading": "फार्म फ्रेंझी मध्ये आपले स्वागत आहे",
    "tagline": "स्मार्ट कृषी, स्मार्ट भविष्य."
  },
  "tamil": {
    "title": "🌾பார்ம் ஃப்ரெஞ்சி",
    "nav-home": "முகப்பு",
    "nav-logout": "வெளியேறு",
    "welcome-heading": "பார்ம் ஃப்ரெஞ்சிக்கு வரவேற்கிறோம்",
    "tagline": "ஸ்மார்ட் விவசாயம், ஸ்மார்ட் எதிர்காலம்."
  },
  "urdu": {
    "title": "🌾فارم فرینزی",
    "nav-home": "ہوم",
    "nav-logout": "لاگ آوٹ",
    "welcome-heading": "فارم فرینزی میں خوش آمدید",
    "tagline": "اسمارٹ زراعت، اسمارٹ مستقبل۔"
  },
  "gujarati": {
    "title": "🌾ફાર્મ ફ્રેન્ઝી",
    "nav-home": "હોમ",
    "nav-logout": "લોગ આઉટ",
    "welcome-heading": "ફાર્મ ફ્રેન્ઝીમાં આપનું સ્વાગત છે",
    "tagline": "સ્માર્ટ કૃષિ, સ્માર્ટ ભવિષ્ય."
  },
  "kannada": {
    "title": "🌾ಫಾರ್ಮ್ ಫ್ರೆಂಜಿ",
    "nav-home": "ಮನೆ",
    "nav-logout": "ಲಾಗ್ ಔಟ್",
    "welcome-heading": "ಫಾರ್ಮ್ ಫ್ರೆಂಜಿಗೆ ಸ್ವಾಗತ",
    "tagline": "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ, ಸ್ಮಾರ್ಟ್ ಭವಿಷ್ಯ."
  },
  "malayalam": {
    "title": "🌾ഫാർം ഫ്രെൻസി",
    "nav-home": "ഹോം",
    "nav-logout": "ലോഗ് ഔട്ട്",
    "welcome-heading": "ഫാർം ഫ്രെൻസിയിൽ സ്വാഗതം",
    "tagline": "സ്മാർട്ട് കൃഷി, സ്മാർട്ട് ഭാവി."
  },
  "odissa": {
    "title": "🌾ଫାର୍ମ ଫ୍ରେନ୍ଜି",
    "nav-home": "ହୋମ୍",
    "nav-logout": "ଲଗ୍ ଆଉଟ୍",
    "welcome-heading": "ଫାର୍ମ ଫ୍ରେନ୍ଜିକୁ ସ୍ୱାଗତ",
    "tagline": "ସ୍ମାର୍ଟ କୃଷି, ସ୍ମାର୍ଟ ଭବିଷ୍ୟତ।"
  },
  "english": {
    "title": "🌾Farm Frenzy",
    "nav-home": "Home",
    "nav-logout": "Logout",
    "welcome-heading": "Welcome to Farm Frenzy",
    "tagline": "Smart Farming, Smart Future."
}

};

// Function to update page language
function updateLanguage(lang) {
  const elements = document.querySelectorAll('[data-key]');
  elements.forEach(el => {
    const key = el.getAttribute('data-key');
    if(translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
}

// Event listener for language change
languageSelect.addEventListener('change', function() {
  updateLanguage(this.value);
});

// AI box click animation + redirect
const aiBox = document.getElementById('aiBox');
aiBox.addEventListener('click', function() {
  this.style.transform = 'scale(0.95)';
  setTimeout(() => {
    this.style.transform = 'scale(1.05)';
    setTimeout(() => {
      this.style.transform = 'scale(1)';
      window.location.href = "dd.html";
    }, 150);
  }, 100);
});

// Logout button functionality
const logoutBtn = document.getElementById('logoutBtn');
logoutBtn.addEventListener('click', async function(e) {
  e.preventDefault();
  try {
    const response = await fetch('/api/logout', { method: 'POST' });
    if (response.ok) {
      window.location.href = '/login';
    } else {
      alert("Logout failed!");
    }
  } catch (err) {
    alert("Error logging out!");
  }
});

// Optional: Personalize welcome message if username available
// window.addEventListener('load', async function() {
//   try {
//     const response = await fetch('/api/auth-status');
//     const data = await response.json();
//     if (!data.authenticated) {
//       window.location.href = '/login';
//       return;
//     }
//     const welcomeHeading = document.querySelector('[data-key="welcome-heading"]');
//     if (welcomeHeading && data.username) {
//       welcomeHeading.textContent = `Welcome back, ${data.username}!`;
//     }
//   } catch (error) {
//     window.location.href = '/login';
//   }
// });
