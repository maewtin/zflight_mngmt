sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History"
], function (Controller, History) {
    "use strict";

    return Controller.extend("zcalculator.controller.BaseController", {
        
        getRouter: function () {
            return this.getOwnerComponent().getRouter();
        },

        getModel: function (sName) {
            return this.getView().getModel(sName);
        },

        setModel: function (oModel, sName) {
            return this.getView().setModel(oModel, sName);
        },

        getResourceBundle: function () {
            return this.getOwnerComponent().getModel("i18n").getResourceBundle();
        },

        onNavBack: function () {
            var oHistory = History.getInstance();
            var sPreviousHash = oHistory.getPreviousHash();

            if (sPreviousHash !== undefined) {
                window.history.go(-1);
            } else {
                this.getRouter().navTo("RouteempInfoList", {}, true);
            }
        },

        onCalculate: function () {
            var oModel = this.getModel("SimpleModel");
            var input1 = parseFloat(oModel.getProperty("/input1"));
            var input2 = parseFloat(oModel.getProperty("/input2"));

            if (isNaN(input1) || isNaN(input2)) {
                sap.m.MessageToast.show("Please enter valid numbers");
                return;
            }

            var result = input1 + input2;
            oModel.setProperty("/input3", result.toString());
        }
    });
});
