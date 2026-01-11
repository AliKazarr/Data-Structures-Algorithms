// src/pages/HomePage.jsx
import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div>
      {/* Jumbotron Benzeri Alan (Bootstrap'te artık Card veya div ile yapılır) */}
      <Card className="bg-primary text-white text-center mb-5 p-5 shadow-lg">
        <Card.Body>
          <h1 className="display-4">
            Veri Yapıları ve Algoritmalar Kütüphanesi
          </h1>
          <p className="lead">
            Dijital evrenin DNA’sını keşfedin! Bilgisayar bilimlerinin temel
            taşı olan Veri Yapıları ve Algoritmaları; büyüleyici görsel
            simülasyonlar, derinlemesine analizler ve profesyonel kod
            örnekleriyle ustalıkla öğrenin. Teoriyi pratiğe dökün, sadece kod
            yazmakla kalmayın; mantığın ve verimliliğin gerçek mimarı olun!
          </p>
          <hr className="my-4 bg-white" />
          <p>
            Hemen keşfetmeye başlayın ve yazılım mühendisliği becerilerinizi
            zirveye taşıyın.
          </p>
          <Button
            variant="light"
            size="lg"
            as={Link}
            to="/veriyapilari"
            className="me-3"
          >
            Veri Yapılarını Keşfet
          </Button>
          <Button
            variant="outline-light"
            size="lg"
            as={Link}
            to="/algoritmalar"
          >
            Algoritmaları Gör
          </Button>
        </Card.Body>
      </Card>

      {/* Konu Bölümleri */}
      <h2 className="text-center mb-4">📚 Neler Öğreneceksiniz?</h2>
      <Row className="g-4">
        <Col md={6}>
          <Card className="h-100 border-success shadow-sm">
            <Card.Body>
              <h5 className="card-title text-success">Veri Yapıları</h5>
              <p className="card-text">
                Yazılımın kalbine, algoritmaların sihirli dünyasına adım at!
                Diziler ile performansın sınırlarını zorla, Bağlı Listeler ile
                hafızayı özgürce yönet. Ağaçların hiyerarşik düzeni ve
                Grafiklerin sonsuz bağlarıyla veriyi yeniden inşa et. Hash
                Tabloları sayesinde milyonlarca veri arasından aradığını anında
                yakala! Yığın (Stack) ve Kuyruk (Queue) ile sistem disiplinini
                kavrarken, tertemiz kod uygulamalarıyla ustalığa yüksel. Hazır
                ol; veriye hükmetmek, geleceği inşa etmektir!
              </p>

              <Button
                variant="success"
                className="mt-3"
                as={Link}
                to="/veriyapilari"
              >
                Veri Yapıları
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="h-100 border-info shadow-sm">
            <Card.Body>
              <h5 className="card-title text-info">Algoritmalar</h5>
              <p className="card-text">
                Algoritmaların gücüyle kaosu düzene dönüştür! Sıralama (Sorting)
                ile veriyi saniyeler içinde hizaya sok, Arama (Searching) ile
                devasa veri yığınları arasında aradığını göz açıp kapayıncaya
                kadar bul. Graf Algoritmaları (Dijkstra, BFS, DFS) sayesinde
                ağların haritasını çıkar ve hedefine giden en kısa yolu bir usta
                gibi belirle. Dinamik Programlama ile en zorlu problemleri
                parçala, bir kez çöz ve hafızanın gücüyle imkansızı başar! Tüm
                bu süreçleri Big O (Kompleksite) analiziyle taçlandırarak,
                kodunun performansını matematiksel bir kesinlikle kanıtla. Hazır
                ol; algoritma kurmak, mantığın sınırlarını zorlamaktır!
              </p>

              <Button
                variant="info"
                className="mt-3"
                as={Link}
                to="/algoritmalar"
              >
                Algoritmalar
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default HomePage;
