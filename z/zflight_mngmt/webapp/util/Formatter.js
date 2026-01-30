sap.ui.define([], function () {
    "use strict";

    return {
        /**
         * Format date to DD.MM.YYYY format
         * @param {Date|string} oDate - Date object or date string
         * @returns {string} Formatted date string
         */
        formatDate: function (oDate) {
            if (!oDate) {
                return "";
            }

            var date = oDate;
            if (typeof oDate === "string") {
                date = new Date(oDate);
            }

            if (!(date instanceof Date) || isNaN(date)) {
                return "";
            }

            var day = date.getDate().toString().padStart(2, "0");
            var month = (date.getMonth() + 1).toString().padStart(2, "0");
            var year = date.getFullYear();

            return day + "." + month + "." + year;
        },

        /**
         * Format time to HH:MM format
         * @param {Date|string} oTime - Time object or time string
         * @returns {string} Formatted time string
         */
        formatTime: function (oTime) {
            if (!oTime) {
                return "";
            }

            var time = oTime;
            if (typeof oTime === "string") {
                time = new Date(oTime);
            }

            if (!(time instanceof Date) || isNaN(time)) {
                return "";
            }

            var hours = time.getHours().toString().padStart(2, "0");
            var minutes = time.getMinutes().toString().padStart(2, "0");

            return hours + ":" + minutes;
        },

        /**
         * Format boolean value to Yes/No
         * @param {boolean|string} bValue - Boolean value
         * @returns {string} "Yes" or "No"
         */
        formatBoolean: function (bValue) {
            if (bValue === true || bValue === "X" || bValue === "1") {
                return "Yes";
            }
            return "No";
        },

        /**
         * Format class type with description
         * @param {string} sClass - Class type (F/B/E)
         * @returns {string} Formatted class description
         */
        formatClass: function (sClass) {
            switch (sClass) {
                case "F":
                    return "First Class";
                case "B":
                    return "Business Class";
                case "E":
                    return "Economy Class";
                default:
                    return sClass;
            }
        },

        /**
         * Format price with currency
         * @param {number} fPrice - Price value
         * @param {string} sCurrency - Currency code
         * @returns {string} Formatted price with currency
         */
        formatPrice: function (fPrice, sCurrency) {
            if (!fPrice) {
                return "";
            }
            var formattedPrice = parseFloat(fPrice).toFixed(2);
            return formattedPrice + " " + (sCurrency || "");
        }
    };
});
