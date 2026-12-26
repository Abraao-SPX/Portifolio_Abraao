export type DeliveryType = "all" | "production" | "opensource" | "paper";

export interface ProjectMeta {
  delivery: Exclude<DeliveryType, "all">;
  deliveryLabelPt: string;
  deliveryLabelEn: string;
  locationPt: string;
  locationEn: string;
  keyMetricPt: string;
  keyMetricEn: string;
}

export const PROJECT_META: Record<string, ProjectMeta> = {
  caronaju: {
    delivery: "paper",
    deliveryLabelPt: "Artigo SBC",
    deliveryLabelEn: "SBC Paper",
    locationPt: "Aracaju, SE · CLIHC-SDC 2026",
    locationEn: "Aracaju, BR · CLIHC-SDC 2026",
    keyMetricPt: "CLIHC-SDC 2026",
    keyMetricEn: "CLIHC-SDC 2026",
  },
  "transaction-event-processor": {
    delivery: "opensource",
    deliveryLabelPt: "Open-Source",
    deliveryLabelEn: "Open-Source",
    locationPt: "Back-end · Kafka + Redis",
    locationEn: "Back-end · Kafka + Redis",
    keyMetricPt: "6 partições · Sub-ms",
    keyMetricEn: "6 partitions · Sub-ms",
  },
  printweb: {
    delivery: "production",
    deliveryLabelPt: "Em Produção",
    deliveryLabelEn: "Live Production",
    locationPt: "Web · printweb.me",
    locationEn: "Web · printweb.me",
    keyMetricPt: "Online em printweb.me",
    keyMetricEn: "Live at printweb.me",
  },
  "incluedu-engine": {
    delivery: "opensource",
    deliveryLabelPt: "Open-Source",
    deliveryLabelEn: "Open-Source",
    locationPt: "Educação · Spring + IA",
    locationEn: "Education · Spring + AI",
    keyMetricPt: "Gestão PEI/PDI",
    keyMetricEn: "IEP Management",
  },
  "biometric-validation-api": {
    delivery: "production",
    deliveryLabelPt: "Container OCI",
    deliveryLabelEn: "OCI Container",
    locationPt: "OCI ARM64 · Cloudflare",
    locationEn: "OCI ARM64 · Cloudflare",
    keyMetricPt: "Container 864 MB",
    keyMetricEn: "864 MB container",
  },
  neuroflow: {
    delivery: "opensource",
    deliveryLabelPt: "Open-Source",
    deliveryLabelEn: "Open-Source",
    locationPt: "Mobile · Flutter + API",
    locationEn: "Mobile · Flutter + API",
    keyMetricPt: "Migrations versionadas",
    keyMetricEn: "Versioned migrations",
  },
};
