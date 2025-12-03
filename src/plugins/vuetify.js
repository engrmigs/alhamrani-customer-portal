/**
 * plugins/vuetify.js
 *
 * Framework documentation: https://vuetifyjs.com`
 */
// Styles
import "@mdi/font/css/materialdesignicons.css";
import "vuetify/styles";
// Composables
import { createVuetify } from "vuetify";
// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  theme: {
    themes: {
      light: {
        colors: {
          'dark-blue': '#052674',
          'light-blue': '#ebeeff',
          'light-gray': "rgba(221, 223, 226, 1)",
          primary: "#3C4FF8",
          secondary: "#000",
          "skin-red": "#fbd2d2",
          "skin-blue": "#264B96",
          "shadow-blue": "#1D2B53",
          "deep-shadow-blue": "#363F50",
          "primary-blue": "#031855",
          "secondary-blue": "#2E66AA",
          "primary-light-blue": "#48A2D2",
          "primary-teal": "#0196A6",
          "primary-cyan": "#35EEFD",
          "skin-white": "#FFF",
          "primary-teal": "#47A8AF",
          "secondary-teal-21": "#48AAB11F",
          "primary-gray": "#7F7f7F",
          "primary-red": "#EB4335",
          "primary-yellow": "#EFC532",
          purple: "#A32ABB",
          'blue-purple': '#C2C9FF',
          // 'light-blue': '#C2C9FF',
          'grey-blue': '#DDDFE2',
          'grey-brown': '#EEEEEE',
          'light-brown': '#F7F7F7',
          'dark-grey': '#F3F5F8',
        },
        variables: {
          "shadow-key-umbra-opacity": "rgba(0, 0, 0, 0.05)",
          "shadow-key-penumbra-opacity": "rgba(0, 0, 0, 0.05)",
          "tab-slider-size": "10px",
        },
      },
    },
  },
});
