// src/pages/DataStructurePage.jsx
import React from "react";
import { useParams } from "react-router-dom";
import { dataStructures } from "../data"; // Güncel veri yapısı verilerini içermeli
import TopicCard from "../components/TopicCard";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import ListGroup from "react-bootstrap/ListGroup";
import Badge from "react-bootstrap/Badge";
import Alert from "react-bootstrap/Alert";
import CodeRunner from "../components/CodeRunner";
import SpeechReader from "../components/SpeechReader";

function DataStructurePage({ isDetail = false }) {
  const { topicName } = useParams();

  // --- DETAY SAYFASI GÖRÜNÜMÜ ---
  if (isDetail) {
    const topic = dataStructures.find((ds) => ds.path === topicName);

    if (!topic) {
      return (
        <Alert variant="danger" className="mt-4">
          Üzgünüz, bu veri yapısı bulunamadı: **{topicName}**
        </Alert>
      );
    }

    const { detail } = topic;

    return (
      <Card className="p-4 shadow-lg">
        <h1 className="text-primary mb-4">{topic.title}</h1>
        <p className="lead border-bottom pb-3">{topic.summary}</p>

        {/* Veri Yapısı Görselleştirmesi - (Buraya gerçek görselleştirmeler eklenecektir) */}
        <div className="mb-4 text-center">
          {topic.path === "dizi" && (
            <h2>Diziler (Arrays) - [Görselleştirme]</h2>
          )}
          {topic.path === "bagli-liste" && (
            <h2>Bağlı Listeler - [Görselleştirme]</h2>
          )}
          {topic.path === "stack" && <h2>Stack - [Görselleştirme]</h2>}
          {topic.path === "queue" && <h2>Queue - [Görselleştirme]</h2>}
          {topic.path === "hash-table" && (
            <h2>Hash Table - [Görselleştirme]</h2>
          )}
        </div>

        {/* 1. Teorik Detaylar */}
        <div className="mt-5 d-flex justify-content-between align-items-center flex-wrap">
          <h2>💡 Teorik Detaylar</h2>

          {/* SESLENDİRME BİLEŞENİ BURAYA EKLENDİ */}
          <SpeechReader text={detail.content} />
        </div>
        <p className="fs-5">{detail.content}</p>

        {/* 2. Karmaşıklık Analizi, Avantajlar ve Dezavantajlar */}
        <Row className="g-4 mb-4">
          {/* Karmaşıklık Analizi */}
          {detail.timeComplexity && (
            <Col md={6}>
              <Card className="h-100 border-info">
                <Card.Header className="bg-info text-white">
                  <h5>Zaman Karmaşıklığı (Big O)</h5>
                </Card.Header>
                <ListGroup variant="flush">
                  {Object.entries(detail.timeComplexity).map(([key, value]) => (
                    <ListGroup.Item
                      key={key}
                      className="d-flex justify-content-between align-items-center"
                    >
                      <strong className="text-capitalize">
                        {key === "access" && "Erişim (Access)"}
                        {key === "search" && "Arama (Search)"}
                        {key === "insert" && "Ekleme (Insert)"}
                        {key === "delete" && "Silme (Delete)"}
                        {/* Diğer key'leri ekleyebilirsiniz */}
                      </strong>
                      <Badge bg="secondary" className="fs-6">
                        {value}
                      </Badge>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card>
            </Col>
          )}

          {/* Avantajlar ve Dezavantajlar */}
          {(detail.advantages || detail.disadvantages) && (
            <Col md={6}>
              <Row className="g-4">
                {/* Avantajlar */}
                {detail.advantages && (
                  <Col sm={12}>
                    <Card className="border-success h-100">
                      <Card.Header className="bg-success text-white">
                        <span role="img" aria-label="Artı">
                          ➕
                        </span>{" "}
                        Avantajlar
                      </Card.Header>
                      <ListGroup variant="flush">
                        {detail.advantages.map((item, index) => (
                          <ListGroup.Item key={index}>{item}</ListGroup.Item>
                        ))}
                      </ListGroup>
                    </Card>
                  </Col>
                )}
                {/* Dezavantajlar */}
                {detail.disadvantages && (
                  <Col sm={12}>
                    <Card className="border-danger h-100">
                      <Card.Header className="bg-danger text-white">
                        <span role="img" aria-label="Eksi">
                          ➖
                        </span>{" "}
                        Dezavantajlar
                      </Card.Header>
                      <ListGroup variant="flush">
                        {detail.disadvantages.map((item, index) => (
                          <ListGroup.Item key={index}>{item}</ListGroup.Item>
                        ))}
                      </ListGroup>
                    </Card>
                  </Col>
                )}
              </Row>
            </Col>
          )}
        </Row>

        {/* 3. Çeşitler / Türler (Örn: Bağlı Liste Türleri) */}
        {detail.types && (
          <div className="mb-4">
            <h3 className="mt-3 text-secondary">Veri Yapısı Çeşitleri</h3>
            <div>
              {detail.types.map((type, index) => (
                <Badge key={index} bg="secondary" className="me-2 p-2 fs-6">
                  {type}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* 4. Kod Örneği */}
        <h2 className="mt-4">🛠️ Kod Uygulaması</h2>
        <pre className="bg-dark text-white p-3 rounded border">
          <code className="language-javascript">{detail.codeExample}</code>
        </pre>
        <CodeRunner initialCode={detail.codeExample} title={topic.title} />
        {/* 5. Video Anlatımı - YENİLENEN BÖLÜM */}
        {detail.video &&
          detail.video.url && ( // detail.video nesnesinin ve url'sinin varlığını kontrol eder
            <>
              <h2 className="mt-4">🎬 Video Anlatımı</h2>

              {/* Videonun başlığını ekliyoruz */}
              {detail.video.title && (
                <p className="lead text-muted">{detail.video.title}</p>
              )}

              <div className="ratio ratio-16x9 mb-3">
                <iframe
                  src={detail.video.url} // Yeni URL yapısını kullanır
                  title={detail.video.title || `${topic.title} Video Anlatımı`}
                  allowFullScreen
                  // Videonun direkt sayfada açılması için iframe kullanılır
                ></iframe>
              </div>
            </>
          )}
      </Card>
    );
  }

  // --- LİSTELEME SAYFASI GÖRÜNÜMÜ ---
  return (
    <div>
      <h1 className="text-center mb-5 display-3 text-info">
        Veri Yapıları Dünyası
      </h1>
      <p className="lead text-center mb-5 text-secondary">
        Dijital dünyanın mimarisini baştan yazın ve verinin ham gücüne hükmedin!
        Yazılımın iskeletini oluşturan en temel veri yapılarının büyüleyici
        organizasyon mantığını derinlemesine keşfedin. Karmaşık veri yığınlarını
        zekice kurgulanmış yapılarla düzene sokun ve her bir veri parçasının
        doğru yerde nasıl devasa bir verimliliğe dönüştüğünü deneyimleyin.
        Dizilerin sarsılmaz düzeninden Bağlı Listelerin esnekliğine, Ağaçların
        hiyerarşik zekasından Grafiklerin sonsuz bağlantı gücüne kadar tüm
        yapıları ustalıkla yönetin. Stratejinizi belirleyin, verinizi optimize
        edin ve dijital evrenin gerçek mimarı olun!
      </p>
      <Row xs={1} md={2} lg={3} className="g-4">
        {dataStructures.map((ds) => (
          <Col key={ds.path}>
            <TopicCard
              title={ds.title}
              summary={ds.summary}
              linkPath={`/veriyapilari/${ds.path}`}
            />
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default DataStructurePage;
