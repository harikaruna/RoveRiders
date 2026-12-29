export const JWT_EXPIRES_IN = "30d";

export const getAuthCookieOptions = () => {
  const isProd = process.env.NODE_ENV === "production";
  return {
    maxAge: 30 * 24 * 60 * 60 * 1000,
    sameSite: isProd ? "none" : "strict",
    httpOnly: true,
    secure: isProd,
  };
};

export const getClearCookieOptions = () => {
  const { sameSite, httpOnly, secure } = getAuthCookieOptions();
  return { sameSite, httpOnly, secure };
};
