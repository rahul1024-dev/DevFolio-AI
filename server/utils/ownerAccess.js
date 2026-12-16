
export const isOwnerEmail = (email) => {
  const ownerEmails = (process.env.OWNER_EMAILS || "")
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);

  return ownerEmails.includes(
    String(email || "").trim().toLowerCase()
  );
};

export const getUserRole = (user) => {
  if (
    user?.emailVerified === true &&
    isOwnerEmail(user.email)
  ) {
    return "owner";
  }

  return "user";
};

export const getUserPermissions = (user) => {
  const role = getUserRole(user);
  const isOwner = role === "owner";

  return {
    role,
    isOwner,
    bypassSubscription: false,
    bypassFeatureRestrictions: isOwner,
    adminAccess: false,
  };
};
