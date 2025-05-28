import React from "react";
import { Card, Button, Divider, Tag } from "antd";
import {
  CheckOutlined,
  CrownOutlined,
  RocketOutlined,
  StarOutlined,
} from "@ant-design/icons";

const PricingPage = () => {
  const primaryColor = " #004792";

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

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        {pricingTiers.map((tier) => (
          <Card
            key={tier.name}
            style={{
              width: "350px",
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
                  style={{ fontSize: "16px", color: "#666", marginTop: "5px" }}
                >
                  {tier.priceYearly}
                </div>
              )}
            </div>

            <Divider />

            <ul style={{ marginBottom: "25px", paddingLeft: "20px" }}>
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
            >
              Choisir ce forfait
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default PricingPage;
