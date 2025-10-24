const baseFont =
  "'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

export const typographyConfig = {
  fontFamily: baseFont,

  h1: {
    fontFamily: baseFont,
    fontWeight: 700,
    fontSize: "2.5rem",
    lineHeight: 1.2,
    letterSpacing: "-0.02em",
  },
  h2: {
    fontFamily: baseFont,
    fontWeight: 700,
    fontSize: "2rem",
    lineHeight: 1.25,
    letterSpacing: "-0.01em",
  },
  h3: {
    fontFamily: baseFont,
    fontWeight: 600,
    fontSize: "1.5rem",
    lineHeight: 1.3,
    letterSpacing: "0em",
  },
  h4: {
    fontFamily: baseFont,
    fontWeight: 600,
    fontSize: "1.25rem",
    lineHeight: 1.4,
    letterSpacing: "0em",
  },
  h5: {
    fontFamily: baseFont,
    fontWeight: 600,
    fontSize: "1.125rem",
    lineHeight: 1.4,
    letterSpacing: "0em",
  },
  h6: {
    fontFamily: baseFont,
    fontWeight: 600,
    fontSize: "1rem",
    lineHeight: 1.5,
    letterSpacing: "0em",
  },

  body1: {
    fontFamily: baseFont,
    fontWeight: 400,
    fontSize: "1rem",
    lineHeight: 1.6,
    letterSpacing: "0em",
  },
  body2: {
    fontFamily: baseFont,
    fontWeight: 400,
    fontSize: "0.875rem",
    lineHeight: 1.5,
    letterSpacing: "0em",
  },

  subtitle1: {
    fontFamily: baseFont,
    fontWeight: 500,
    fontSize: "1rem",
    lineHeight: 1.5,
    letterSpacing: "0em",
  },
  subtitle2: {
    fontFamily: baseFont,
    fontWeight: 500,
    fontSize: "0.875rem",
    lineHeight: 1.4,
    letterSpacing: "0em",
  },

  button: {
    fontFamily: baseFont,
    fontWeight: 500,
    fontSize: "0.875rem",
    lineHeight: 1.4,
    letterSpacing: "0.02em",
    textTransform: "none" as const,
  },

  caption: {
    fontFamily: baseFont,
    fontWeight: 400,
    fontSize: "0.75rem",
    lineHeight: 1.4,
    letterSpacing: "0em",
  },
  overline: {
    fontFamily: baseFont,
    fontWeight: 500,
    fontSize: "0.75rem",
    lineHeight: 1.4,
    letterSpacing: "0.1em",
    textTransform: "uppercase" as const,
  },
};

export const customTypographyVariants = {
  display: {
    fontFamily: baseFont,
    fontWeight: 800,
    fontSize: "3rem",
    lineHeight: 1.1,
    letterSpacing: "-0.03em",
  },

  large: {
    fontFamily: baseFont,
    fontWeight: 600,
    fontSize: "1.25rem",
    lineHeight: 1.4,
    letterSpacing: "0em",
  },

  small: {
    fontFamily: baseFont,
    fontWeight: 400,
    fontSize: "0.75rem",
    lineHeight: 1.4,
    letterSpacing: "0em",
  },

  error: {
    fontFamily: baseFont,
    fontWeight: 400,
    fontSize: "0.875rem",
    lineHeight: 1.4,
    letterSpacing: "0em",
  },

  success: {
    fontFamily: baseFont,
    fontWeight: 400,
    fontSize: "0.875rem",
    lineHeight: 1.4,
    letterSpacing: "0em",
  },
};

export default typographyConfig;
