// src/pages/AlgorithmPage.jsx

import React from "react"; // <<< DEĞİŞTİRİLDİ: useState ve useEffect kaldırıldı
import { useParams } from "react-router-dom";
import { algorithms } from "../data";
import CodeRunner from "../components/CodeRunner"; // <<< YENİ: CodeRunner bileşeni eklendi
import TopicCard from "../components/TopicCard";

// Diğer Bootstrap bileşenleri
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Alert from "react-bootstrap/Alert";
import Badge from "react-bootstrap/Badge";
import ListGroup from "react-bootstrap/ListGroup";
import Container from "react-bootstrap/Container";
import SpeechReader from "../components/SpeechReader";

function AlgorithmPage({ isDetail = false }) {
  const { topicName } = useParams();

  // --- DETAY SAYFASI GÖRÜNÜMÜ ---
  if (isDetail) {
    const topic = algorithms.find((algo) => algo.path === topicName);

    if (!topic) {
      return (
        <Alert variant="danger" className="mt-4">
          Üzgünüz, bu algoritma bulunamadı: **{topicName}**
        </Alert>
      );
    }

    const { detail } = topic;

    return (
      <Container className="p-0">
        <Card className="p-4 shadow-lg">
          <h1 className="text-info mb-3">
            <span role="img" aria-label="Algoritma">
              ⚙️
            </span>{" "}
            {topic.title}
          </h1>
          <p className="lead border-bottom pb-3 text-muted">{topic.summary}</p>

          {/* 1. Görselleştirme Alanı ve Animasyon */}
          <h2 className="mt-5">✨ Algoritma Görselleştirmesi</h2>
          <div className="mb-4 text-center py-3 bg-light rounded border">
            {detail.animation && (
              <>
                <p className="lead px-3">{detail.animation.description}</p>
                {/* Animasyon görseli */}
                {detail.animation.url && (
                  <div className="d-flex justify-content-center mb-3">
                    {detail.animation.url.endsWith(".gif") ? (
                      <img
                        src={detail.animation.url}
                        alt={`${topic.title} Animasyonu`}
                        className="img-fluid rounded shadow"
                        style={{ maxWidth: "80%", height: "auto" }}
                      />
                    ) : (
                      <video
                        src={detail.animation.url}
                        alt={`${topic.title} Animasyonu`}
                        className="img-fluid rounded shadow"
                        controls
                        loop
                        muted
                        style={{ maxWidth: "80%", height: "auto" }}
                      >
                        Tarayıcınız video etiketini desteklemiyor.
                      </video>
                    )}
                  </div>
                )}
              </>
            )}

            {!detail.animation && (
              <p className="text-muted fst-italic">
                Bu algoritma için görsel simülasyon yakında eklenecektir.
              </p>
            )}
          </div>

          {/* 2. Teorik Detaylar */}
          <div className="mt-5 d-flex justify-content-between align-items-center flex-wrap">
            <h2>💡 Teorik Detaylar</h2>

            {/* SESLENDİRME BİLEŞENİ BURAYA EKLENDİ */}
            <SpeechReader text={detail.content} />
          </div>
          <p className="fs-5">{detail.content}</p>

          {/* 3. Karmaşıklık Analizi, Avantajlar ve Dezavantajlar */}
          <Row className="g-4 mb-4">
            {detail.timeComplexity && (
              <Col md={6}>
                <Card className="h-100 border-info">
                  <Card.Header className="bg-info text-white">
                    <h5>Zaman Karmaşıklığı (Big O)</h5>
                  </Card.Header>
                  <ListGroup variant="flush">
                    {Object.entries(detail.timeComplexity).map(
                      ([key, value]) => (
                        <ListGroup.Item
                          key={key}
                          className="d-flex justify-content-between align-items-center"
                        >
                          <strong className="text-capitalize">
                            {key === "bestCase" && "En İyi Durum"}
                            {key === "average" && "Ortalama Durum"}
                            {key === "worstCase" && "En Kötü Durum"}
                            {key === "space" && "Yer/Alan (Space)"}
                            {key === "standard" && "Standart"}
                            {key === "priorityQueue" && "Öncelik Kuyruğu ile"}
                          </strong>
                          <Badge bg="secondary" className="fs-6">
                            {value}
                          </Badge>
                        </ListGroup.Item>
                      )
                    )}
                  </ListGroup>
                </Card>
              </Col>
            )}

            {(detail.advantages || detail.disadvantages) && (
              <Col md={6}>
                <Row className="g-4">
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

          {/* 4. Kategori / Türler */}
          {detail.category && (
            <div className="mb-4">
              <h3 className="mt-3 text-secondary">
                Kategoriler / Kullanım Alanları
              </h3>
              <div>
                {detail.category.map((type, index) => (
                  <Badge key={index} bg="dark" className="me-2 p-2 fs-6">
                    {type}
                  </Badge>
                ))}
              </div>
            </div>
          )}
          <h2 className="mt-4">🛠️ Kod Uygulaması</h2>
          <pre className="bg-dark text-white p-3 rounded border">
            <code className="language-javascript">{detail.codeExample}</code>
          </pre>
          <CodeRunner initialCode={detail.codeExample} title={topic.title} />
          {/* 6. Video Anlatımı (YouTube Embed) */}
          {detail.video && detail.video.url && (
            <>
              <h2 className="mt-4">🎬 Video Anlatımı</h2>
              {detail.video.title && (
                <p className="lead text-muted">{detail.video.title}</p>
              )}
              <div className="ratio ratio-16x9 mb-3">
                <iframe
                  src={detail.video.url}
                  title={detail.video.title || `${topic.title} Video Anlatımı`}
                  allowFullScreen
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                ></iframe>
              </div>
            </>
          )}
        </Card>
      </Container>
    );
  }

  // --- LİSTELEME SAYFASI GÖRÜNÜMÜ ---
  return (
    <div>
      <h1 className="text-center mb-5 display-3 text-info">
        Algoritmalar Dünyası
      </h1>
      <p className="lead text-center mb-5 text-secondary">
        Kodun sınırlarını zorlayın ve performansın zirvesine ulaşın! Verimliliği
        sanata dönüştüren en temel algoritmaların büyüleyici çalışma mantığını
        derinlemesine inceleyin. Karmaşık problemleri zekice çözümlerle
        basitleştirin ve yazdığınız her satırın hızla nasıl devleştiğini
        keşfedin. Mantığı kavrayın, performansa hükmedin!
      </p>
      <Row xs={1} md={2} lg={3} className="g-4">
        {algorithms.map((algo) => (
          <Col key={algo.path}>
            <TopicCard
              title={algo.title}
              summary={algo.summary}
              linkPath={`/algoritmalar/${algo.path}`}
            />
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default AlgorithmPage;
