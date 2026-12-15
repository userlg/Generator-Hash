/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"Segoe UI"',
          "system-ui",
          "-apple-system",
          "Roboto",
          '"Helvetica Neue"',
          "Arial",
          "sans-serif",
        ],
        mono: [
          "Consolas",
          '"Cascadia Mono"',
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      // Catppuccin Mocha
      colors: {
        crust: "#11111b",
        mantle: "#181825",
        base: "#1e1e2e",
        surface: {
          0: "#313244",
          1: "#45475a",
          2: "#585b70",
        },
        overlay: {
          0: "#6c7086",
          1: "#7f849c",
          2: "#9399b2",
        },
        subtext: {
          0: "#a6adc8",
          1: "#bac2de",
        },
        text: "#cdd6f4",
        mauve: "#cba6f7",
        blue: "#89b4fa",
        green: "#a6e3a1",
        red: "#f38ba8",
      },
    },
  },
  plugins: [],
};
