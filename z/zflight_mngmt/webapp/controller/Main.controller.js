sap.ui.define([
    "zflightmngmt01/controller/BaseController",
    "sap/m/MessageToast",
    "zflightmngmt01/util/Formatter",
    "zflightmngmt01/model/FlightInfo",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
],
    function (BaseController, MessageToast, Formatter, FlightInfo, Filter, FilterOperator) {
        "use strict";

        return BaseController.extend("zflightmngmt01.controller.Main", {

            _formatter: Formatter,
            _flightInfo: FlightInfo,

            onInit: function () {
                var oRouter = this.getRouter();
                oRouter.getRoute("RouteMain").attachPatternMatched(this._onRouteMatched, this);
            },

            _onRouteMatched: function () {
                var oView = this.getView();

                // Initialize all flight models
                this._flightInfo.initializeFlightBookingModel(oView);

                this.setModelToComponent("flightBooking");

                this._flightInfo.initializeFlightMasterModel(oView);
                this._flightInfo.initializeFlightPlanModel(oView);
                this._flightInfo.initializeFlightStaffModel(oView);

                MessageToast.show(this.getResourceBundle().getText("ui5HelloWorldTitle"), {
                    duration: 5000
                });
            },

            onSearch: function (oEvent) {
                var sQuery = oEvent.getParameter("query") || oEvent.getParameter("newValue");
                var that = this;

                // Server-side filtering with OData
                var oComponent = this.getOwnerComponent();
                var oODataModel = oComponent ? oComponent.getModel() : this.getView().getModel();

                var oTable = this.byId("page").getContent()[0].getItems()[0];
                var oBinding = oTable.getBinding("rows");
                var aFilters = [];

                // Check if OData service is available by testing metadata
                if (!oODataModel || !oODataModel.getServiceMetadata()) {
                    console.warn("OData service not available, using client-side filter");

                    if (sQuery) {
                        aFilters.push(new Filter({
                            filters: [
                                new Filter("ID", FilterOperator.Contains, sQuery),
                                new Filter("SEATNO", FilterOperator.Contains, sQuery),
                                new Filter("FIRSTNAME", FilterOperator.Contains, sQuery),
                                new Filter("LASTNAME", FilterOperator.Contains, sQuery),
                                new Filter("MEAL", FilterOperator.Contains, sQuery),
                                new Filter("SERVICE", FilterOperator.Contains, sQuery)
                            ],
                            and: false
                        }));
                    }
                    oBinding.filter(aFilters);
                    return;
                }

                oBinding.filter(aFilters);
                var aFilters = [];
                if (sQuery) {
                    aFilters.push(new Filter({
                        filters: [
                            new Filter("ID", FilterOperator.Contains, sQuery),
                            new Filter("SEATNO", FilterOperator.Contains, sQuery),
                            new Filter("FIRSTNAME", FilterOperator.Contains, sQuery),
                            new Filter("LASTNAME", FilterOperator.Contains, sQuery),
                            new Filter("MEAL", FilterOperator.Contains, sQuery),
                            new Filter("SERVICE", FilterOperator.Contains, sQuery)
                        ],
                        and: false
                    }));
                }

                var oJSONModel = this.getView().getModel("flightBooking");
                oODataModel.read("/FLIGHTBSet", {
                    filters: aFilters,
                    success: function (oData) {
                        oJSONModel.setData(oData.results);
                        oJSONModel.refresh(true);
                    },
                    error: function (oError) {
                        console.error("Error filtering flight booking data, falling back to client-side:", oError);
                        // Fallback to client-side filter on error
                        var oTable = that.byId("page").getContent()[0].getItems()[0];
                        var oBinding = oTable.getBinding("rows");
                        oBinding.filter(aFilters);
                    }
                });
            },

            onExport: function () {
                var oModel = this.getView().getModel("flightBooking");
                var aData = oModel.getData();

                var csv = "Flight ID,Seat Number,First Name,Last Name,Smoker,First Class,Business Class,Economy Class,Meal,Service,Discount\n";

                aData.forEach(function (row) {
                    csv += row.ID + "," +
                        row.SEATNO + "," +
                        row.FIRSTNAME + "," +
                        row.LASTNAME + "," +
                        (row.FL_SMOKER ? "Yes" : "No") + "," +
                        row.CLASSF + "," +
                        row.CLASSB + "," +
                        row.CLASSE + "," +
                        row.MEAL + "," +
                        row.SERVICE + "," +
                        row.DISCOUT + "\n";
                });

                var blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
                var link = document.createElement("a");
                link.href = URL.createObjectURL(blob);
                link.download = "FlightBookings.csv";
                link.click();

                MessageToast.show("Export completed");
            },

            onCreateBooking: function () {
                this.getRouter().navTo("RouteCreateBooking");
            },

            onNavToUpdateDetail: function (oEvent) {
                var oContext = oEvent.getParameters().row.getBindingContext("flightBooking");
                var sPath = oContext.getPath();
                var oData = oContext.getModel().getProperty(sPath);

                var sDAT = oData.DAT;
                if (oData.DAT instanceof Date) {
                    var oDate = oData.DAT;
                    var sYear = oDate.getFullYear();
                    var sMonth = String(oDate.getMonth() + 1).padStart(2, '0');
                    var sDay = String(oDate.getDate()).padStart(2, '0');
                    sDAT = sYear + "-" + sMonth + "-" + sDay;
                }

                this.getRouter().navTo("RouteUpdateBooking", {
                    ID: oData.ID,
                    DAT: sDAT,
                    SEATNO: oData.SEATNO
                });
            }
        });
    });
