import React, { useState } from "react";
import { Card, Button, Divider, Tag, Modal, message, Row, Col } from "antd";
import {
  CheckOutlined,
  CrownOutlined,
  RocketOutlined,
  StarOutlined,
  WhatsAppOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const PricingPage = () => {
  const primaryColor = "#004792";
  const [selectedTier, setSelectedTier] = useState(null);
  const [proofFile, setProofFile] = useState(null);
  const [customQuoteModalVisible, setCustomQuoteModalVisible] = useState(false);

  const pricingTiers = [
    {
      name: "Pack Essentiel",
      icon: <StarOutlined style={{ fontSize: "24px", color: primaryColor }} />,
      priceMonthly: "4 900 DA/mois",
      priceYearly: null,
      description: "Accès basique, publication de missions",
      features: [
        "Publication illimitée de missions",
        "Accès aux demandeurs de service",
        "Notifications par email",
        "Support de base",
      ],
      featured: false,
      color: primaryColor,
    },
    {
      name: "Pack Pro",
      icon: (
        <RocketOutlined style={{ fontSize: "24px", color: primaryColor }} />
      ),
      priceMonthly: "10 000 DA/mois",
      priceYearly: "100 000 DA/an (16% d'économie)",
      description: "Matching IA, Suivi de projet, messagerie, facturation",
      features: [
        "Toutes fonctionnalités du Pack Essentiel",
        "Matching intelligent par IA",
        "Suivi complet de projets",
        "Messagerie intégrée",
        "Facturation automatisée",
        "Support prioritaire",
      ],
      featured: true,
      color: primaryColor,
    },
    {
      name: "Pack Elite",
      icon: <CrownOutlined style={{ fontSize: "24px", color: primaryColor }} />,
      priceMonthly: "25 000 DA/mois",
      priceYearly: "250 000 DA/an (16% d'économie)",
      description:
        "Matching IA, Gestion multi-projets, équipe dédiée, visibilité accrue",
      features: [
        "Toutes fonctionnalités du Pack Pro",
        "Gestion de multiples projets",
        "Équipe de support dédiée",
        "Visibilité accrue sur la plateforme",
        "Statistiques avancées",
        "Formations exclusives",
      ],
      featured: false,
      color: primaryColor,
    },
  ];

  const handleChoosePlan = (tier) => {
    setSelectedTier(tier);
  };

  const handlePaymentProofUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProofFile(file);
      message.success("Fichier de preuve téléchargé avec succès");
    }
  };

  const handleSubmitPayment = () => {
    if (!proofFile) {
      message.warning("Veuillez télécharger la preuve de paiement");
      return;
    }
    message.success("Votre paiement est en cours de vérification");
    setSelectedTier(null);
    setProofFile(null);
  };

  const handleWhatsAppRedirect = () => {
    const phoneNumber = "213123456789";
    const message = `Bonjour, je suis intéressé par le ${selectedTier?.name} sur votre plateforme. Pouvez-vous m'aider avec le processus d'achat?`;
    window.open(
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
    setSelectedTier(null);
  };

  const handleCustomQuoteWhatsApp = () => {
    const phoneNumber = "213123456789";
    const message = `Bonjour, je suis intéressé par un devis personnalisé pour votre plateforme. Pouvez-vous m'aider?`;
    window.open(
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
    setCustomQuoteModalVisible(false);
  };
  const navigate = useNavigate();
  return (
    <div
      className="pricing-page"
      style={{ padding: "40px 20px", maxWidth: "1200px", margin: "0 auto" }}
    >
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1 style={{ fontSize: "36px", fontWeight: "600", color: "#333" }}>
          Choisissez le forfait qui vous convient
        </h1>
        <p
          style={{
            fontSize: "18px",
            color: "#666",
            maxWidth: "700px",
            margin: "0 auto",
          }}
        >
          Sélectionnez un forfait adapté à vos besoins pour maximiser votre
          expérience sur notre plateforme de mise en relation.
        </p>
      </div>

      {/* Custom Quote Section - Moved before plans */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "30px",
          padding: "20px",
          backgroundColor: "#f9f9f9",
          borderRadius: "8px",
        }}
      >
        <p style={{ fontSize: "18px", marginBottom: "10px" }}>
          Vous voulez un devis personnalisé?{" "}
          <a
            onClick={() => setCustomQuoteModalVisible(true)}
            style={{ color: primaryColor, cursor: "pointer" }}
          >
            Contactez notre service commercial
          </a>
        </p>
      </div>

      {/* Pricing Cards */}
      <Row gutter={[24, 24]} justify="center">
        {pricingTiers.map((tier) => (
          <Col xs={24} sm={12} lg={8} key={tier.name}>
            <Card
              style={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                borderColor: tier.featured ? tier.color : "#f0f0f0",
                borderWidth: tier.featured ? "2px" : "1px",
                boxShadow: tier.featured
                  ? `0 4px 12px ${tier.color}40`
                  : "0 2px 8px rgba(0,0,0,0.1)",
                position: "relative",
                overflow: "hidden",
              }}
              hoverable
            >
              {tier.featured && (
                <Tag
                  color={tier.color}
                  style={{
                    position: "absolute",
                    top: "10px",
                    right: "-30px",
                    transform: "rotate(45deg)",
                    width: "120px",
                    textAlign: "center",
                    fontWeight: "bold",
                  }}
                >
                  Recommandé
                </Tag>
              )}

              <div style={{ textAlign: "center", marginBottom: "20px" }}>
                <div style={{ marginBottom: "10px" }}>{tier.icon}</div>
                <h2
                  style={{
                    fontSize: "24px",
                    fontWeight: "600",
                    color: tier.color,
                  }}
                >
                  {tier.name}
                </h2>
                <p style={{ color: "#666", marginBottom: "5px" }}>
                  {tier.description}
                </p>
              </div>

              <div style={{ textAlign: "center", marginBottom: "20px" }}>
                <div
                  style={{ fontSize: "28px", fontWeight: "700", color: "#333" }}
                >
                  {tier.priceMonthly}
                </div>
                {tier.priceYearly && (
                  <div
                    style={{
                      fontSize: "16px",
                      color: "#666",
                      marginTop: "5px",
                    }}
                  >
                    {tier.priceYearly}
                  </div>
                )}
              </div>

              <Divider />

              <div style={{ flex: 1, marginBottom: "20px" }}>
                <ul style={{ paddingLeft: "20px" }}>
                  {tier.features.map((feature, index) => (
                    <li
                      key={index}
                      style={{
                        marginBottom: "10px",
                        listStyleType: "none",
                        display: "flex",
                        alignItems: "flex-start",
                      }}
                    >
                      <CheckOutlined
                        style={{
                          color: tier.color,
                          marginRight: "8px",
                          marginTop: "4px",
                        }}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ marginTop: "auto" }}>
                <Button
                  type="primary"
                  size="large"
                  block
                  style={{
                    backgroundColor: tier.color,
                    borderColor: tier.color,
                    height: "45px",
                    fontSize: "16px",
                    fontWeight: "500",
                  }}
                  onClick={() => handleChoosePlan(tier)}
                >
                  Choisir ce forfait
                </Button>
              </div>
            </Card>
          </Col>
        ))}
      </Row>
      <Button
        onClick={() => {
          navigate("/employer/dashboard");
        }}
      >
        Acces to dashboard
      </Button>

      {/* Payment Modal */}
      <Modal
        title={`Acheter ${selectedTier?.name}`}
        open={!!selectedTier}
        onCancel={() => setSelectedTier(null)}
        footer={null}
      >
        {selectedTier && (
          <div>
            <div style={{ marginBottom: "24px" }}>
              <h4 style={{ marginBottom: "12px", color: primaryColor }}>
                Informations de paiement
              </h4>
              <div style={{ marginBottom: "8px" }}>
                <strong>Montant:</strong> {selectedTier.priceMonthly}
              </div>
              <div style={{ marginBottom: "8px" }}>
                <strong>Titulaire du compte:</strong> VOTRE NOM D'ENTREPRISE
              </div>
              <div style={{ marginBottom: "8px" }}>
                <strong>RIB:</strong> XXXX XXXX XXXX XXXX
              </div>
              <div>
                <strong>Banque:</strong> VOTRE BANQUE
              </div>
            </div>

            <Divider />

            <div>
              <h4 style={{ marginBottom: "12px", color: primaryColor }}>
                Téléverser la preuve de paiement
              </h4>
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={handlePaymentProofUpload}
                style={{ display: "block", marginBottom: "8px" }}
              />
              {proofFile && (
                <p style={{ color: "#666", fontSize: "14px" }}>
                  Fichier sélectionné: {proofFile.name}
                </p>
              )}
            </div>
            <Divider />
            <div className="flex align-center gap-3">
              <Button key="back" onClick={() => setSelectedTier(null)}>
                Annuler
              </Button>
              <Button
                key="whatsapp"
                icon={<WhatsAppOutlined />}
                onClick={handleWhatsAppRedirect}
                style={{ backgroundColor: "#25D366", color: "white" }}
              >
                Contacter sur WhatsApp
              </Button>
              <Button
                key="submit"
                type="primary"
                onClick={handleSubmitPayment}
                style={{ backgroundColor: primaryColor }}
              >
                Soumettre le paiement
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Custom Quote Modal */}
      <Modal
        title="Devis personnalisé"
        open={customQuoteModalVisible}
        onCancel={() => setCustomQuoteModalVisible(false)}
        footer={[
          <Button key="back" onClick={() => setCustomQuoteModalVisible(false)}>
            Annuler
          </Button>,
          <Button
            key="whatsapp"
            type="primary"
            icon={<WhatsAppOutlined />}
            onClick={handleCustomQuoteWhatsApp}
            style={{ backgroundColor: "#25D366", color: "white" }}
          >
            Contact commercial sur WhatsApp
          </Button>,
        ]}
      >
        <div style={{ marginBottom: "16px" }}>
          <p>
            Vous serez redirigé vers WhatsApp pour discuter de votre besoin
            spécifique avec notre service commercial.
          </p>
          <p>
            Notre équipe vous préparera un devis personnalisé selon vos
            exigences.
          </p>
        </div>
      </Modal>
    </div>
  );
};

export default PricingPage;
