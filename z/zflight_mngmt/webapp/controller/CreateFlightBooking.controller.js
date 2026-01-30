sap.ui.define([
    "zflightmngmt01/controller/BaseController",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/model/json/JSONModel",
    "zflightmngmt01/model/FlightInfo",
    "zflightmngmt01/util/Validator"
],
    function (BaseController, MessageToast, MessageBox, JSONModel, FlightInfo, Validator) {
        "use strict";

        return BaseController.extend("zflightmngmt01.controller.CreateFlightBooking", {

            _flightInfo: FlightInfo,
            _validator: Validator,

            onInit: function () {
                this._flightInfo.initializeMealOptionsModel(this.getView());
                this._flightInfo.initializeServiceOptionsModel(this.getView());

                var oRouter = this.getRouter();
                oRouter.getRoute("RouteCreateBooking").attachPatternMatched(this._onRouteMatched, this);
            },

            _onRouteMatched: function () {
                var oNewBooking = {
                    ID: "",
                    DAT: "",
                    SEATNO: "",
                    FIRSTNAME: "",
                    LASTNAME: "",
                    FL_SMOKER: false,
                    CLASSF: false,
                    CLASSB: false,
                    CLASSE: false,
                    MEAL: "",
                    SERVICE: "",
                    DISCOUT: 0
                };
                var oModel = new JSONModel(oNewBooking);
                this.getView().setModel(oModel, "newBooking");
            },

            onNavBack: function () {
                this.getRouter().navTo("RouteMain");
            },

            onCancel: function () {
                this.getRouter().navTo("RouteMain");
            },

            onCreate: function () {
                var that = this;
                var oView = this.getView();
                var oModel = oView.getModel("newBooking");
                var oData = oModel.getData();

                MessageBox.confirm("Do you want to create this Flight Booking?", {
                    onClose: function (sAction) {
                        if (sAction === MessageBox.Action.OK) {
                            that._createBooking(oData, oView);
                        }
                    }
                });
            },

            _createBooking: function (oData, oView) {
                var that = this;
                var oODataModel = this.getView().getModel();

                if (!this._validator.validateMandatoryFields(oData)) {
                    MessageBox.error("Please enter the mandatory fields!");
                    return;
                }

                if (!this._validator.validateDiscount(oData.DISCOUT)) {
                    MessageBox.error("Discount must be a number between 0 and 100");
                    return;
                }

                var oPayload = {
                    ID: oData.ID,
                    DAT: oData.DAT,
                    SEATNO: oData.SEATNO,
                    FIRSTNAME: oData.FIRSTNAME,
                    LASTNAME: oData.LASTNAME,
                    FL_SMOKER: oData.FL_SMOKER ? "X" : "",
                    CLASSF: oData.CLASSF ? "X" : "",
                    CLASSB: oData.CLASSB ? "X" : "",
                    CLASSE: oData.CLASSE ? "X" : "",
                    MEAL: oData.MEAL,
                    SERVICE: oData.SERVICE,
                    DISCOUT: oData.DISCOUT
                };

                oODataModel.create("/FLIGHTBSet", oPayload, {
                    success: function (oResponse) {
                        MessageBox.success("Flight Booking created successfully!", {
                            onClose: function () {
                                that.getRouter().navTo("RouteMain");
                            }
                        });
                    },
                    error: function (oError) {
                        var sErrorMsg = "Error creating Flight Booking";
                        try {
                            var oErrorResponse = JSON.parse(oError.responseText);
                            sErrorMsg = oErrorResponse.error.message.value;
                        } catch (e) {
                            sErrorMsg = oError.message || sErrorMsg;
                        }
                        MessageBox.error(sErrorMsg);
                    }
                });
            }
        });
    });
