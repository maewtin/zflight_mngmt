sap.ui.define([], function () {
    "use strict";

    return {

        /**
         * Validate mandatory fields for booking
         * @param {object} oData - Booking data object
         * @returns {boolean} - true if all mandatory fields are filled
         */
        validateMandatoryFields: function (oData) {
            return !!(oData.ID && oData.DAT && oData.SEATNO && oData.FIRSTNAME && oData.LASTNAME);
        },

        /**
         * Validate first name and last name are not empty
         * @param {string} sFirstName - First name
         * @param {string} sLastName - Last name
         * @returns {boolean} - true if both names are provided
         */
        validateNames: function (sFirstName, sLastName) {
            return !!(sFirstName && sFirstName.trim() && sLastName && sLastName.trim());
        },

        /**
         * Validate discount is a valid number between 0 and 100
         * @param {string|number} vDiscount - Discount value
         * @returns {boolean} - true if discount is valid
         */
        validateDiscount: function (vDiscount) {
            if (!vDiscount && vDiscount !== 0) {
                return true; // Optional field
            }
            var nDiscount = parseFloat(vDiscount);
            return !isNaN(nDiscount) && nDiscount >= 0 && nDiscount <= 100;
        }
    };
});
