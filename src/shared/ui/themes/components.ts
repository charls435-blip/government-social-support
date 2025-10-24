export const componentOverrides = {
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: "8px",
        textTransform: "none",
        fontWeight: 500,
        fontSize: "0.875rem",
        padding: "8px 16px",
        transition: "all 0.2s ease-in-out",
        boxShadow: "none",
        border: "1px solid transparent",

        "&:hover": {
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
          transform: "translateY(-1px)",
        },

        "&:active": {
          transform: "translateY(0)",
        },
      },

      contained: {
        background: "linear-gradient(135deg, #D4B368 0%, #A7822F 100%)",
        border: "1px solid #A7822F",
        color: "#ffffff",

        "&:hover": {
          background: "linear-gradient(135deg, #A7822F 0%, #775D22 100%)",
          border: "1px solid #775D22",
        },

        "&:disabled": {
          background: "#E5E7EB",
          border: "1px solid #D1D5DB",
          color: "#9CA3AF",
        },
      },

      outlined: {
        border: "1px solid #D4B368",
        color: "#D4B368",
        background: "transparent",

        "&:hover": {
          border: "1px solid #A7822F",
          background: "rgba(212, 179, 104, 0.08)",
          color: "#A7822F",
        },
      },

      text: {
        color: "#D4B368",
        background: "transparent",

        "&:hover": {
          background: "rgba(212, 179, 104, 0.08)",
          color: "#A7822F",
        },
      },
    },
  },
  MuiTextField: {
    styleOverrides: {
      root: {
        "& .MuiOutlinedInput-root": {
          borderRadius: "8px",
          transition: "all 0.2s ease-in-out",

          "& fieldset": {
            borderColor: "#D1D5DB",
            borderWidth: "1px",
            transition: "all 0.2s ease-in-out",
          },

          "&:hover fieldset": {
            borderColor: "#D4B368",
            borderWidth: "1px",
          },

          "&.Mui-focused fieldset": {
            borderColor: "#D4B368",
            borderWidth: "2px",
            boxShadow: "0 0 0 3px rgba(212, 179, 104, 0.1)",
          },

          "&.Mui-error fieldset": {
            borderColor: "#D92D20",
            borderWidth: "1px",
          },

          "&.Mui-error.Mui-focused fieldset": {
            borderColor: "#D92D20",
            borderWidth: "2px",
            boxShadow: "0 0 0 3px rgba(217, 45, 32, 0.1)",
          },
        },
      },
    },
  },

  MuiSelect: {
    styleOverrides: {
      root: {
        borderRadius: "8px",
        transition: "all 0.2s ease-in-out",

        "& .MuiOutlinedInput-notchedOutline": {
          borderColor: "#E5E7EB",
          borderWidth: "1px",
          transition: "all 0.2s ease-in-out",
        },

        "&:hover .MuiOutlinedInput-notchedOutline": {
          borderColor: "#D4B368",
          borderWidth: "1px",
        },

        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          borderColor: "#D4B368",
          borderWidth: "2px",
          boxShadow: "0 0 0 3px rgba(212, 179, 104, 0.1)",
        },

        "&.Mui-error .MuiOutlinedInput-notchedOutline": {
          borderColor: "#D92D20",
          borderWidth: "1px",
        },

        "&.Mui-error.Mui-focused .MuiOutlinedInput-notchedOutline": {
          borderColor: "#D92D20",
          borderWidth: "2px",
          boxShadow: "0 0 0 3px rgba(217, 45, 32, 0.1)",
        },
      },
    },
  },

  MuiMenu: {
    styleOverrides: {
      paper: {
        borderRadius: "12px",
        boxShadow:
          "0 10px 25px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05)",
        border: "1px solid #E5E7EB",
        marginTop: "4px",
      },
    },
  },

  MuiMenuItem: {
    styleOverrides: {
      root: {
        borderRadius: "6px",
        margin: "2px 4px",
        transition: "all 0.15s ease-in-out",

        "&:hover": {
          background: "rgba(212, 179, 104, 0.08)",
        },

        "&.Mui-selected": {
          background: "rgba(212, 179, 104, 0.12)",
          color: "#A7822F",

          "&:hover": {
            background: "rgba(212, 179, 104, 0.16)",
          },
        },
      },
    },
  },

  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: "12px",
        border: "1px solid #E5E7EB",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
        transition: "all 0.2s ease-in-out",

        "&:hover": {
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
          transform: "translateY(-2px)",
        },
      },
    },
  },

  MuiPaper: {
    styleOverrides: {
      root: {
        borderRadius: "8px",
        border: "1px solid #E5E7EB",
      },
    },
  },

  MuiDialog: {
    styleOverrides: {
      paper: {
        borderRadius: "16px",
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)",
        border: "1px solid #E5E7EB",
      },
    },
  },

  MuiAvatar: {
    styleOverrides: {
      root: {
        border: "2px solid #E5E7EB",
        transition: "all 0.2s ease-in-out",

        "&:hover": {
          border: "2px solid #D4B368",
          transform: "scale(1.05)",
        },
      },
    },
  },

  MuiChip: {
    styleOverrides: {
      root: {
        borderRadius: "6px",
        border: "1px solid #E5E7EB",
        transition: "all 0.2s ease-in-out",

        "&:hover": {
          border: "1px solid #D4B368",
          background: "rgba(212, 179, 104, 0.08)",
        },
      },
    },
  },

  MuiFormControl: {
    styleOverrides: {
      root: {
        "& .MuiInputLabel-root": {
          color: "#6B7280",
          transition: "all 0.2s ease-in-out",

          "&.Mui-focused": {
            color: "#D4B368",
          },
        },
      },
    },
  },

  MuiInputLabel: {
    styleOverrides: {
      root: {
        color: "#6B7280",
        transition: "all 0.2s ease-in-out",

        "&.Mui-focused": {
          color: "#D4B368",
        },

        "&.Mui-error": {
          color: "#D92D20",
        },
      },
    },
  },

  MuiFormHelperText: {
    styleOverrides: {
      root: {
        fontSize: "0.75rem",
        marginTop: "4px",
        transition: "all 0.2s ease-in-out",

        "&.Mui-error": {
          color: "#D92D20",
        },
      },
    },
  },

  MuiDatePicker: {
    styleOverrides: {
      root: {
        "& .MuiOutlinedInput-root": {
          borderRadius: "8px",
          transition: "all 0.2s ease-in-out",

          "& fieldset": {
            borderColor: "#D1D5DB",
            borderWidth: "1px",
            transition: "all 0.2s ease-in-out",
          },

          "&:hover fieldset": {
            borderColor: "#D4B368",
            borderWidth: "1px",
          },

          "&.Mui-focused fieldset": {
            borderColor: "#D4B368",
            borderWidth: "2px",
            boxShadow: "0 0 0 3px rgba(212, 179, 104, 0.1)",
          },

          "&.Mui-error fieldset": {
            borderColor: "#D92D20",
            borderWidth: "1px",
          },

          "&.Mui-error.Mui-focused fieldset": {
            borderColor: "#D92D20",
            borderWidth: "2px",
            boxShadow: "0 0 0 3px rgba(217, 45, 32, 0.1)",
          },
        },
      },
    },
  },

  MuiPickersDay: {
    styleOverrides: {
      root: {
        "&.Mui-selected": {
          backgroundColor: "#D4B368",
          color: "#ffffff",
          "&:hover": {
            backgroundColor: "#A7822F",
          },
        },
        "&.MuiPickersDay-today": {
          border: "1px solid #D4B368",
          color: "#D4B368",
        },
      },
    },
  },

  MuiPickersCalendarHeader: {
    styleOverrides: {
      root: {
        "& .MuiIconButton-root": {
          color: "#D4B368",
        },
      },
    },
  },

  MuiRadioGroup: {
    styleOverrides: {
      root: {
        "& .MuiFormControlLabel-root": {
          marginRight: "16px",
        },
        "& .MuiRadio-root": {
          color: "#D4B368",
          "&.Mui-checked": {
            color: "#D4B368",
          },
          "&:hover": {
            backgroundColor: "rgba(212, 179, 104, 0.08)",
          },
        },
      },
    },
  },
};

export default componentOverrides;
