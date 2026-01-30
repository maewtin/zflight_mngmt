sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "zcalculator/controller/BaseController",
], (Controller) => {
    "use strict";

    return Controller.extend("zcalculator.controller.Calculator", {
        onInit() {

          var oSimpleModel = { AA: "100", BB: "200" };
          this.getView().setModel(new sap.ui.model.json.JSONModel(oSimpleModel), "SimpleModel");
          
          this.getView().getModel("SimpleModel").setProperty("/CC", "TestCC");

        }
    });
});