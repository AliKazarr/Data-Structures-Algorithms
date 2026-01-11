// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import DataStructurePage from "./pages/DataStructurePage";
import AlgorithmPage from "./pages/AlgorithmPage";
import Container from "react-bootstrap/Container";

// Not: pages klasörünü henüz oluşturmadık, bir sonraki adımda yapacağız.

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        {" "}
        {/* Sayfa içeriği ve footer'ı düzenlemek için */}
        <Header />
        {/* Ana İçerik Alanı: min-vh-100'den Header ve Footer'ın boyutunu çıkararak esnek alanı kaplar */}
        <main className="flex-grow-1 py-4">
          <Container>
            <Routes>
              {/* Tanımlanan Yönlendirme Rotaları */}
              <Route path="/" element={<HomePage />} />
              <Route path="/veriyapilari" element={<DataStructurePage />} />
              <Route path="/algoritmalar" element={<AlgorithmPage />} />

              {/* Detay sayfaları için dinamik rota örnekleri */}
              <Route
                path="/veriyapilari/:topicName"
                element={<DataStructurePage isDetail={true} />}
              />
              <Route
                path="/algoritmalar/:topicName"
                element={<AlgorithmPage isDetail={true} />}
              />
            </Routes>
          </Container>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
