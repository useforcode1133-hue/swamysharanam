const shell = document.querySelector('.invitation-shell');
const cover = document.querySelector('#open-invitation');
const languageToggle = document.querySelector('#language-toggle');
const languageControl = document.querySelector('.language-control');
const translations = {
  te: {
    pageTitle: 'శ్రీహరిహరపుత్ర అయ్యప్ప స్వామి మహా పడిపూజ ఆహ్వానం', langTe: 'తెలుగు', langEn: 'English', languageControl: 'భాష మార్చు',
    description: 'శ్రీహరిహరపుత్ర అయ్యప్ప స్వామి మహా పడిపూజ ఆహ్వానం — 19-12-2026, శనివారం ఉదయం 10:15 గంటలకు.',
    auspicious: 'శ్రీరస్తు  శుభమస్తు  అవిఘ్నమస్తు', sriAstu: 'శ్రీరస్తు', subhamastu: 'శుభమస్తు', avighnamastu: 'అవిఘ్నమస్తు',
    coverTitle: 'శ్రీహరిహరపుత్ర అయ్యప్ప స్వామి', coverSubtitle: 'మహా పడిపూజ ఆహ్వానం', openPrompt: 'ఆహ్వాన పత్రికను చూడండి', openCard: 'ఆహ్వాన పత్రికను తెరవండి',
    title: 'శ్రీహరిహరపుత్ర అయ్యప్ప స్వామి మహా పడిపూజ ఆహ్వానం', date: 'తేదీ', day: 'వారం', saturday: 'శనివారం', time: 'సమయం', timeValue: 'ఉదయం 10:15', hours: 'గంటలకు',
    dateAria: 'పూజ తేదీ మరియు సమయం',
    messageOne: 'స్వస్తిశ్రీ పరాభవ నామ సంవత్సర, దక్షిణాయన, మార్గశిర మాస, శుక్ల దశమి, తేదీ 19-12-2026, శనివారం రోజున, రేవతి నక్షత్రంలో ఉదయం 10:15 గంటలకు అయ్యప్ప స్వామి వారి మహా పడిపూజ కార్యక్రమం నిర్వహించబడును.',
    messageTwo: 'కావున అయ్యప్ప స్వాములు మరియు భక్తులు అధిక సంఖ్యలో విచ్చేసి, అయ్యప్ప స్వామి వారి దివ్య ఆశీస్సులతో పాటు తీర్థప్రసాదాలను స్వీకరించవలసిందిగా మనస్ఫూర్తిగా ఆహ్వానిస్తున్నాము.',
    hostName: 'బ్రహ్మశ్రీ వై. భాస్కర శర్మ', closingHosts: 'Sheri Yadagiri - Jyothi', hostRole: 'గురుస్వామి (జ్యోతిర్వాస్తు స్మార్త వేద పండితులు)', hostStudy: 'శ్రీవిద్య ఉపాసకులు', cell: 'సెల్:', inviting: 'ఆహ్వానించువారు', maps: 'Google Maps', share: 'వాట్సాప్‌లో పంచుకోండి', directions: 'వేదికకు దారి',
    swamyAlt: 'పుష్పాలంకరణతో అలంకరించిన అయ్యప్ప స్వామి వారి చిత్రం', malaAlt: 'అయ్యప్ప మాల ధరించిన స్వామి వారి చిత్రం', guruDetails: 'గురుస్వామి వివరాలు', familyAlt: 'కుటుంబ సభ్యులతో స్వామి వారి చిత్రం', hostAlt: 'అయ్యప్ప మాల ధరించిన గురుస్వామి వారి చిత్రం',
    shareText: 'శ్రీహరిహరపుత్ర అయ్యప్ప స్వామి మహా పడిపూజ ఆహ్వానం',
    shareDetails: 'తేదీ: 19-12-2026, శనివారం\nసమయం: ఉదయం 10:15 గంటలకు'
  },
  en: {
    pageTitle: 'Sri Hariharaputra Ayyappa Swamy Maha Padipooja Invitation', langTe: 'Telugu', langEn: 'English', languageControl: 'Change language',
    description: 'A heartfelt invitation to Sri Hariharaputra Ayyappa Swamy Maha Padipooja on Saturday, 19-12-2026 at 10:15 AM.',
    auspicious: 'Auspicious · Blessed · Peaceful', sriAstu: 'Auspicious', subhamastu: 'Blessed', avighnamastu: 'Peaceful',
    coverTitle: 'Sri Hariharaputra Ayyappa Swamy', coverSubtitle: 'Maha Padipooja Invitation', openPrompt: 'View Invitation', openCard: 'Open the invitation',
    title: 'Sri Hariharaputra Ayyappa Swamy Maha Padipooja Invitation', date: 'Date', day: 'Day', saturday: 'Saturday', time: 'Time', timeValue: '10:15 AM', hours: '',
    dateAria: 'Pooja date and time',
    messageOne: 'In the Parabhava Nama year, during Dakshinayana, in the month of Margashira, on Shukla Dashami, Saturday, 19-12-2026, under Revati Nakshatra, the Maha Padipooja of Ayyappa Swamy will be performed at 10:15 in the morning.',
    messageTwo: 'Ayyappa Swamys and devotees are cordially invited to attend in large numbers and receive the divine blessings of Ayyappa Swamy along with theertha prasadam.',
    hostName: 'Brahmashri Y. Bhaskara Sharma', closingHosts: 'Sheri Yadagiri - Jyothi', hostRole: 'Guruswamy (Jyotirvastu Smarta Veda Pandit)', hostStudy: 'Srividya Upasaka', cell: 'Cell:', inviting: 'With regards', maps: 'Get Directions', share: 'Share on WhatsApp', directions: 'Get Directions',
    swamyAlt: 'Ayyappa Swamy adorned with flowers', malaAlt: 'Swamy wearing the Ayyappa mala', guruDetails: 'Guru Swamy details', familyAlt: 'Swamy with family members', hostAlt: 'Guru Swamy portrait',
    shareText: 'Sri Hariharaputra Ayyappa Swamy Maha Padipooja Invitation',
    shareDetails: 'Date: Saturday, 19-12-2026\nTime: 10:15 AM'
  }
};

let currentLanguage = 'te';
function setLanguage(language, remember = true) {
  currentLanguage = language === 'en' ? 'en' : 'te';
  const copy = translations[currentLanguage];
  document.documentElement.lang = currentLanguage;
  document.title = copy.pageTitle;
  document.querySelector('meta[name="description"]').content = copy.description;
  document.querySelector('meta[property="og:title"]').content = copy.pageTitle;
  document.querySelector('meta[property="og:description"]').content = copy.description;
  document.querySelector('meta[name="twitter:title"]').content = copy.pageTitle;
  document.querySelector('meta[name="twitter:description"]').content = copy.description;
  document.querySelectorAll('[data-i18n]').forEach((element) => { element.textContent = copy[element.dataset.i18n]; });
  document.querySelectorAll('[data-i18n-aria]').forEach((element) => { element.setAttribute('aria-label', copy[element.dataset.i18nAria]); });
  document.querySelectorAll('[data-i18n-title]').forEach((element) => { element.title = copy[element.dataset.i18nTitle]; });
  document.querySelectorAll('[data-i18n-alt]').forEach((element) => { element.alt = copy[element.dataset.i18nAlt]; });
  languageToggle.checked = currentLanguage === 'en';
  languageToggle.setAttribute('aria-checked', String(languageToggle.checked));
  languageToggle.setAttribute('aria-label', currentLanguage === 'en' ? 'English language selected' : 'Switch to English');
  languageControl.classList.toggle('is-english', currentLanguage === 'en');
  languageControl.classList.toggle('is-telugu', currentLanguage === 'te');
  if (remember) {
    try { sessionStorage.setItem('invitationLanguage', currentLanguage); } catch { /* Keep language switching available when storage is restricted. */ }
  }
}

let savedLanguage = 'te';
try { savedLanguage = sessionStorage.getItem('invitationLanguage') || 'te'; } catch { /* Telugu remains the default when session storage is unavailable. */ }
setLanguage(savedLanguage, false);
languageToggle.addEventListener('change', () => {
  setLanguage(languageToggle.checked ? 'en' : 'te');
});

cover.addEventListener('click', () => {
  shell.classList.add('is-open');
  document.body.classList.add('invitation-open');
  cover.setAttribute('aria-expanded', 'true');
});

const share = document.querySelector('#share-invitation');
share.addEventListener('click', (event) => {
  event.preventDefault();
  const invitation = translations[currentLanguage];
  const publicPageUrl = /^https?:$/.test(window.location.protocol) ? window.location.href : '';
  const message = `${invitation.shareText}${publicPageUrl ? ` — ${publicPageUrl}` : ''}\n${invitation.shareDetails}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});
