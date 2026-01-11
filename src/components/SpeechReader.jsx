// src/components/SpeechReader.jsx
import React, { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";

function SpeechReader({ text }) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Teknik terimleri Türkçeleştiren yardımcı fonksiyon
  const normalizeForTurkish = (rawText) => {
    return rawText
      .replace(/\$O\(n\^2\)\$/g, "o en kare")
      .replace(/\$O\(n \\log n\)\$/g, "o en logaritma en")
      .replace(/\$O\(n\)\$/g, "o en")
      .replace(/Big O/gi, "big o")
      .replace(/Bubble Sort/gi, "babıl sort")
      .replace(/Quick Sort/gi, "kuik sort");
  };

  const handleSpeak = () => {
    if (window.responsiveVoice) {
      if (isSpeaking) {
        window.responsiveVoice.cancel();
        setIsSpeaking(false);
      } else {
        setIsSpeaking(true);

        window.responsiveVoice.speak(
          normalizeForTurkish(text),
          "Turkish Female",
          {
            rate: 1, // Okuma hızı
            pitch: 1, // Ses tonu
            onend: () => setIsSpeaking(false), // Bittiğinde butonu eski haline getir
          }
        );
      }
    } else {
      console.error("ResponsiveVoice yüklenemedi!");
      alert("Ses motoru şu an hazır değil, lütfen sayfayı yenileyin.");
    }
  };

  // Sayfadan ayrılınca sesi kes
  useEffect(() => {
    return () => {
      if (window.responsiveVoice) window.responsiveVoice.cancel();
    };
  }, []);

  return (
    <Button
      variant={isSpeaking ? "danger" : "outline-info"}
      onClick={handleSpeak}
      className="d-flex align-items-center gap-2 px-4 shadow-sm"
      style={{ borderRadius: "20px" }}
    >
      {isSpeaking ? <>⏹️ Seslendirmeyi Durdur</> : <>🔊 Metni Dinle (HD)</>}
    </Button>
  );
}

export default SpeechReader;
