/* =====================================================
   DEVFOLIO-AI — LEGAL CONFIGURATION
===================================================== */

export const LEGAL_VERSIONS = Object.freeze({
  terms: "1.0",
  privacy: "1.0",
});

/* =====================================================
   VALIDATE LEGAL ACCEPTANCE
===================================================== */

export const hasAcceptedLegalTerms = (value) => {
  return value === true;
};

/* =====================================================
   CREATE LEGAL ACCEPTANCE RECORD
===================================================== */

export const createLegalAcceptance = (method) => {
  if (!["local", "google"].includes(method)) {
    throw new Error("Invalid legal acceptance method.");
  }

  const acceptedAt = new Date();

  return {
    termsAcceptedAt: acceptedAt,
    termsVersion: LEGAL_VERSIONS.terms,

    privacyAcknowledgedAt: acceptedAt,
    privacyPolicyVersion: LEGAL_VERSIONS.privacy,

    legalAcceptanceMethod: method,
  };
};

/* =====================================================
   CHECK CURRENT LEGAL ACCEPTANCE
===================================================== */

export const hasCurrentLegalAcceptance = (user) => {
  return Boolean(
    user?.termsAcceptedAt &&
    user?.privacyAcknowledgedAt &&
    user?.termsVersion === LEGAL_VERSIONS.terms &&
    user?.privacyPolicyVersion === LEGAL_VERSIONS.privacy
  );
};