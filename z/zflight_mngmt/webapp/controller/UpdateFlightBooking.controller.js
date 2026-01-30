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

        return BaseController.extend("zflightmngmt01.controller.UpdateFlightBooking", {

            _flightInfo: FlightInfo,
            _validator: Validator,

            onInit: function () {
                this.getModelFromComponent("flightBooking");
                // this._flightInfo.initializeMealOptionsModel(this.getView());
                // this._flightInfo.initializeServiceOptionsModel(this.getView());
                this._flightInfo.initializeMealAndServiceOptions(this.getView());

                var oRouter = this.getRouter();
                oRouter.getRoute("RouteUpdateBooking").attachPatternMatched(this._onRouteMatched, this);
            },

            _onRouteMatched: function (oEvent) {
                var that = this;
                var oArgs = oEvent.getParameter("arguments");
                var sID = oArgs.ID;
                var sDAT = oArgs.DAT;
                var sSEATNO = oArgs.SEATNO;

                var oView = this.getView();
                var oODataModel = this.getView().getModel();

                // Backup: Old code using JSONModel
                // var oDateFromURL = null;
                // if (sDAT) {
                //     var aParts = sDAT.split("-");
                //     if (aParts.length === 3) {
                //         oDateFromURL = new Date(parseInt(aParts[0]), parseInt(aParts[1]) - 1, parseInt(aParts[2]));
                //     }
                // }
                // var oFlightBookingModel = oView.getModel("flightBooking");
                // var aData = oFlightBookingModel.getData();
                // var oBooking = aData.find(function (item) {
                //     var bDateMatch = false;
                //     if (oDateFromURL && item.DAT instanceof Date) {
                //         bDateMatch = item.DAT.getTime() === oDateFromURL.getTime();
                //     } else if (item.DAT === sDAT) {
                //         bDateMatch = true;
                //     }
                //     return item.ID === sID && bDateMatch && item.SEATNO === sSEATNO;
                // });
                // if (oBooking) {
                //     var oUpdateData = {
                //         ID: oBooking.ID,
                //         DAT: oBooking.DAT,
                //         SEATNO: oBooking.SEATNO,
                //         FIRSTNAME: oBooking.FIRSTNAME,
                //         LASTNAME: oBooking.LASTNAME,
                //         FL_SMOKER: oBooking.FL_SMOKER === "X",
                //         CLASSF: oBooking.CLASSF === "X",
                //         CLASSB: oBooking.CLASSB === "X",
                //         CLASSE: oBooking.CLASSE === "X",
                //         MEAL: oBooking.MEAL,
                //         SERVICE: oBooking.SERVICE,
                //         DISCOUT: oBooking.DISCOUT
                //     };
                //     var oModel = new JSONModel(oUpdateData);
                //     oView.setModel(oModel, "updateBooking");
                // }

                // Remove hyphens from date for backend call
                var sFormattedDAT = sDAT.replace(/-/g, "");

                var sKey = oODataModel.createKey("/FLIGHTBSet", {
                    ID: sID,
                    DAT: sFormattedDAT,
                    SEATNO: sSEATNO
                });

                oODataModel.read(sKey, {
                    success: function (oData) {
                        var oUpdateData = {
                            ID: oData.ID,
                            DAT: oData.DAT,
                            SEATNO: oData.SEATNO,
                            FIRSTNAME: oData.FIRSTNAME,
                            LASTNAME: oData.LASTNAME,
                            FL_SMOKER: oData.FL_SMOKER === "X",
                            CLASSF: oData.CLASSF === "X",
                            CLASSB: oData.CLASSB === "X",
                            CLASSE: oData.CLASSE === "X",
                            MEAL: oData.MEAL,
                            SERVICE: oData.SERVICE,
                            DISCOUT: oData.DISCOUT
                        };
                        var oModel = new JSONModel(oUpdateData);
                        oView.setModel(oModel, "updateBooking");
                    },
                    error: function (oError) {
                        MessageBox.error("Error loading Flight Booking data");
                    }
                });

            },

            onNavBack: function () {
                this.getRouter().navTo("RouteMain");
            },

            onCancel: function () {
                this.getRouter().navTo("RouteMain");
            },

            onUpdate: function () {
                var that = this;
                var oView = this.getView();
                var oModel = oView.getModel("updateBooking");
                var oData = oModel.getData();

                MessageBox.confirm("Do you want to update this Flight Booking?", {
                    onClose: function (sAction) {
                        if (sAction === MessageBox.Action.OK) {
                            that._updateBooking(oData, oView);
                        }
                    }
                });
            },

            onDelete: function () {
                var that = this;
                var oView = this.getView();
                var oModel = oView.getModel("updateBooking");
                var oData = oModel.getData();

                MessageBox.confirm("Do you want to delete this Flight Booking?", {
                    onClose: function (sAction) {
                        if (sAction === MessageBox.Action.OK) {
                            that._deleteBooking(oData, oView);
                        }
                    }
                });
            },

            onServiceValueHelpRequest: function () {
                var oView = this.getView();
                if (!this._serviceDialog) {
                    this._serviceDialog = sap.ui.xmlfragment("zflightmngmt01.fragment.ServiceValueHelp", this);
                    oView.addDependent(this._serviceDialog);
                }
                this._serviceDialog.open();
            },

            onServiceValueHelpSearch: function (oEvent) {
                var sValue = oEvent.getParameter("value");
                // var oFilter = new sap.ui.model.Filter("text", sap.ui.model.FilterOperator.Contains, sValue);
                var oFilter = new sap.ui.model.Filter("TEXT", sap.ui.model.FilterOperator.Contains, sValue);
                oEvent.getSource().getBinding("items").filter([oFilter]);
            },

            onServiceValueHelpClose: function (oEvent) {
                var oSelectedItem = oEvent.getParameter("selectedItem");
                if (oSelectedItem) {
                    var oInput = this.byId("inputSERVICE");
                    oInput.setValue(oSelectedItem.getTitle());
                }
            },

            onUserManual: function () {
                var sUrl = "/sap/opu/odata/sap/ZFLIGHT_MNGMT01_SRV/FLIGHTDOCSet(0)/$value";
                window.open(sUrl, "_blank");
            },

            _updateBooking: function (oData, oView) {
                var that = this;
                var oODataModel = this.getView().getModel();

                if (!this._validator.validateMandatoryFields(oData)) {
                    MessageBox.error("Please enter the mandatory fields!");
                    return;
                }

                // Remove hyphens from date if it's a string
                var sDAT = oData.DAT;
                if (typeof sDAT === "string") {
                    sDAT = sDAT.replace(/-/g, "");
                }

                var sKey = oODataModel.createKey("/FLIGHTBSet", {
                    ID: oData.ID,
                    DAT: sDAT,
                    SEATNO: oData.SEATNO
                });

                var oPayload = {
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

                oODataModel.update(sKey, oPayload, {
                    success: function (oResponse) {
                        MessageBox.success("Flight Booking updated successfully!", {
                            onClose: function () {
                                that.getRouter().navTo("RouteMain");
                            }
                        });
                    },
                    error: function (oError) {
                        var sErrorMsg = "Error updating Flight Booking";
                        try {
                            var oErrorResponse = JSON.parse(oError.responseText);
                            sErrorMsg = oErrorResponse.error.message.value;
                        } catch (e) {
                            sErrorMsg = oError.message || sErrorMsg;
                        }
                        MessageBox.error(sErrorMsg);
                    }
                });
            },

            _deleteBooking: function (oData, oView) {
                var that = this;
                var oODataModel = this.getView().getModel();

                // Remove hyphens from date if it's a string
                var sDAT = oData.DAT;
                if (typeof sDAT === "string") {
                    sDAT = sDAT.replace(/-/g, "");
                }

                var sKey = oODataModel.createKey("/FLIGHTBSet", {
                    ID: oData.ID,
                    DAT: sDAT,
                    SEATNO: oData.SEATNO
                });

                oODataModel.remove(sKey, {
                    success: function (oResponse) {
                        MessageBox.success("Flight Booking deleted successfully!", {
                            onClose: function () {
                                that.getRouter().navTo("RouteMain");
                            }
                        });
                    },
                    error: function (oError) {
                        var sErrorMsg = "Error deleting Flight Booking";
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
