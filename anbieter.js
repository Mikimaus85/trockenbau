/* Anbieter-Angaben für Impressum und Datenschutzerklärung der App.
   Auf GitHub ändern: Datei antippen → Stift-Symbol → Werte zwischen den '…' ersetzen → „Commit changes“.
   Pflicht für den Verkauf (§ 5 DDG): vollständige Anschrift und E-Mail-Adresse.
   phone: Neben der E-Mail-Adresse verlangt § 5 DDG einen zweiten schnellen Kontaktweg. Am sichersten ist eine Telefonnummer.
   ustid / widnr: nur eintragen, wenn du eine USt-IdNr. oder Wirtschafts-Identifikationsnummer hast. Dann ist die Angabe Pflicht. */
window.TB_VENDOR={
  name:'Miroslav Bojanic',
  street:'Auf den Hirtenwiesen 7',
  city:'63165 Mühlheim am Main',
  mail:'bojanicm041285@gmail.com',
  phone:'01520 9028681',
  ustid:'',
  widnr:''
};
(function(){var V=window.TB_VENDOR;if(typeof document==='undefined')return;document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('[data-v]').forEach(function(e){var k=e.getAttribute('data-v');if(V[k])e.textContent=V[k];else{var r=e.closest('[data-row]');if(r)r.remove()}})})})();
