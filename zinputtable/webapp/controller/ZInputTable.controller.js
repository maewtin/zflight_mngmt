sap.ui.define([
    "zinputtable/controller/BaseController",
    "sap/m/MessageToast",
    "zinputtable/util/Formatter",
    "zinputtable/model/FlightInfo",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
],     
function (BaseController, MessageToast, Formatter, FlightInfo, Filter, FilterOperator) {
        "use strict";

        return BaseController.extend("zflightmngmt.controller.Main", {

            _formatter: Formatter,
            _flightInfo: FlightInfo,

            onInit: function () {                       //initialize function 
                var oView = this.getView();             //get the view object

                // Initialize all flight models
                this._flightInfo.initializeFlightBookingModel(oView); //call the function from FlightInfo.js
                this._flightInfo.initializeFlightMasterModel(oView);
                this._flightInfo.initializeFlightPlanModel(oView);
                this._flightInfo.initializeFlightStaffModel(oView);

                // Initialize input row model for adding new flight bookings
                var oInputModel = new sap.ui.model.json.JSONModel({
                    ID: "",                             // Flight ID input field
                    SEATNO: "",                         // Seat number input field
                    FIRSTNAME: "",                      // First name input field
                    LASTNAME: "",                       // Last name input field
                    MEAL: "",                           // Meal preference input field
                    SERVICE: "",                        // Service type input field
                    DISCOUT: ""                         // Discount percentage input field
                });
                oView.setModel(oInputModel, "inputRow"); // Set the model with name "inputRow"

              //  MessageToast.show(this.getResourceBundle().getText("ui5HelloWorldTitle"), {
              //      duration: 5000
              //  });
            },

            onSearch: function (oEvent) {
                var sQuery = oEvent.getParameter("query") || oEvent.getParameter("newValue");
                var oTable = this.byId("page").getContent()[0].getItems()[0];
                var oBinding = oTable.getBinding("rows");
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

                oBinding.filter(aFilters);
            },

            onExport: function () {
                var oModel = this.getView().getModel("flightBooking");

                // Get the table and its rows binding so we export only currently visible (filtered) rows
                var oTable = this.byId("page").getContent()[0].getItems()[0];
                var oBinding = oTable.getBinding("rows");
                var aData = [];

                var aContexts = oBinding ? oBinding.getContexts() : [];
                if (aContexts && aContexts.length) {
                    aContexts.forEach(function (ctx) {
                        aData.push(ctx.getObject());
                    });
                } else {
                    // fallback to full model data if no contexts (safety)
                    aData = oModel.getData();
                }

                var csv = "Flight ID,Seat Number,First Name,Last Name,Smoker,First Class,Business Class,Economy Class,Meal,Service,Discount\n";

                aData.forEach(function (row) {
                    csv += (row.ID || "") + "," +
                        (row.SEATNO || "") + "," +
                        (row.FIRSTNAME || "") + "," +
                        (row.LASTNAME || "") + "," +
                        (row.FL_SMOKER ? "Yes" : "No") + "," +
                        (row.CLASSF || "") + "," +
                        (row.CLASSB || "") + "," +
                        (row.CLASSE || "") + "," +
                        (row.MEAL || "") + "," +
                        (row.SERVICE || "") + "," +
                        (row.DISCOUT || "") + "\n";
                });

                var blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
                var link = document.createElement("a");
                link.href = URL.createObjectURL(blob);
                link.download = "FlightBookings.csv";
                link.click();

                MessageToast.show("Export completed");
            },

            onAddRow: function () {
                // Get the input model containing user entered values
                var oInputModel = this.getModel("inputRow");
                // Get the main flight booking model
                var oFlightModel = this.getModel("flightBooking");
                // Get the array of existing flight data
                var aData = oFlightModel.getData();

                // Get the new row data from input model
                var oNewRow = oInputModel.getData();
                // Validate that required fields are filled in
                if (!oNewRow.ID || !oNewRow.FIRSTNAME || !oNewRow.LASTNAME) {
                    MessageToast.show("Please fill in required fields");
                    return;
                }

                // Add the new row to the existing data array
                aData.push(oNewRow);
                // Update the model with the new data
                oFlightModel.setData(aData);

                // Reset all input fields to empty strings after adding row
                oInputModel.setData({
                    ID: "",
                    SEATNO: "",
                    FIRSTNAME: "",
                    LASTNAME: "",
                    MEAL: "",
                    SERVICE: "",
                    DISCOUT: ""
                });

                // Show success message to user
                MessageToast.show("Row added successfully");
            }
        });
    });
