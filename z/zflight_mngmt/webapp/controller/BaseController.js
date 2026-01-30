sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History"
], function (Controller, History) {
    "use strict";

    return Controller.extend("zflightmngmt01.controller.BaseController", {
        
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
        // Additional methods to set and get models from the component
        setModelToComponent: function (sModelName) {
            var oComponent = this.getOwnerComponent();
            var oModel = this.getView().getModel(sModelName);
            if (oModel) {
                oComponent.setModel(oModel, sModelName);
            }
        },
        // Additional methods to set and get models from the component
        getModelFromComponent: function (sModelName) {
            var oComponent = this.getOwnerComponent();
            var oModel = oComponent.getModel(sModelName);
            if (oModel) {
                this.getView().setModel(oModel, sModelName);
            }
        },

        onNavBack: function () {
            var oHistory = History.getInstance();
            var sPreviousHash = oHistory.getPreviousHash();

            if (sPreviousHash !== undefined) {
                window.history.go(-1);
            } else {
                this.getRouter().navTo("RouteempInfoList", {}, true);
            }
        }
    });
});
