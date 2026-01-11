// src/components/CodeRunner.jsx

import React, { useState, useEffect } from "react";
import Editor from "@monaco-editor/react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

// Monaco Editor'e yüklenecek başlangıç kodu için şablon
// Bu şablon, alınan codeExample'ı bir test fonksiyonu içine sarar.
const createCodeTemplate = (codeExample, algorithmTitle) => `
/*******************************************************
 * ÖRNEK ALGORİTMA KODU: ${algorithmTitle}
 * Kodu buradan inceleyebilir, değiştirebilir ve test edebilirsiniz.
 *******************************************************/

${codeExample}

// --- KODUNUZU AŞAĞIDAKİ ALANDA TEST EDİN ---

function runTest() {
    const testData = [5, 2, 8, 1, 9, 3];
    console.log("Test Başlangıç Verisi:", testData);
    
    // Algoritmanızı burada çağırın. Örn: quickSort(testData);
    // console.log("Test Sonucu:", testData); 

    console.log("\\nİPUCU: Test fonksiyonunuza gerekli verileri sağlamayı unutmayın.");
}

// runTest(); 
// Fonksiyonu çalıştırmak için bu satırın başındaki yorum işaretini kaldırın (//)
`;

// Props:
// initialCode: data.js'den gelen kod örneği
// title: algoritmanın başlığı
function CodeRunner({ initialCode, title }) {
  const [code, setCode] = useState("");
  const [output, setOutput] = useState("");

  // initialCode değiştiğinde (yani algoritma sayfası değiştiğinde) kodu yenile
  useEffect(() => {
    if (initialCode) {
      setCode(createCodeTemplate(initialCode, title));
      setOutput(""); // Yeni koda geçince çıktıyı temizle
    }
  }, [initialCode, title]);

  // Kodu Çalıştırma İşlevi
  const runCode = () => {
    setOutput("Çalıştırılıyor...\n");
    let capturedOutput = "";

    // Geçici olarak console.log işlevini değiştirme
    const originalConsoleLog = console.log;
    console.log = (...args) => {
      capturedOutput += args.join(" ") + "\n";
    };

    try {
      // Güvenli olmayan basit çalıştırma yöntemi: Function constructor
      new Function(code)();
      setOutput(capturedOutput);
    } catch (error) {
      // Hata yakalandığında çıktıya ekle
      setOutput(`Hata:\n${error.toString()}\n\n---\\n${capturedOutput}`);
    } finally {
      // console.log işlevini eski haline getirme
      console.log = originalConsoleLog;
    }
  };

  return (
    <div className="my-5">
      <h2 className="mt-4">💻 Etkileşimli Kod Editörü</h2>
      <p className="text-muted">
        Kodu düzenleyin ve çalıştırmak için butona basın. Konsol çıktıları
        aşağıda görünecektir.
      </p>

      <div className="border rounded mb-3">
        {code ? (
          <Editor
            height="40vh"
            defaultLanguage="javascript"
            value={code}
            onChange={setCode}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              scrollBeyondLastLine: false,
            }}
          />
        ) : (
          <div
            style={{
              height: "40vh",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            Kod yükleniyor...
          </div>
        )}
      </div>

      <Button
        variant="success"
        onClick={runCode}
        className="mb-3 w-100"
        disabled={!code}
      >
        ▶️ Kodu Çalıştır
      </Button>

      {/* Konsol Çıktı Alanı */}
      <Card className="bg-dark text-white">
        <Card.Header className="text-warning">Konsol Çıktısı</Card.Header>
        <Card.Body>
          <pre className="mb-0 text-break" style={{ whiteSpace: "pre-wrap" }}>
            {output || "Çıktı yok. Kodu çalıştırmayı deneyin."}
          </pre>
        </Card.Body>
      </Card>
    </div>
  );
}

export default CodeRunner;
