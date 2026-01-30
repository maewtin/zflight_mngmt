sap.ui.define([
    "sap/ui/model/json/JSONModel"
], function (JSONModel) {
    "use strict";

    return {
        initializeFlightBookingModel: function (oView) {
            // Fetch data from OData service
            var oComponent = oView.getController().getOwnerComponent();
            var oODataModel = oComponent ? oComponent.getModel() : oView.getModel();
            
            if (!oODataModel || !oODataModel.getServiceMetadata()) {
                console.warn("OData model not found, using mock data");
                // Fallback to mock data
                var aFlightBookingData = [
                    { ID: "FB001", DAT: new Date(2026, 0, 15), SEATNO: "12A", FIRSTNAME: "John", LASTNAME: "Smith", FL_SMOKER: false, CLASSF: "X", CLASSB: "", CLASSE: "", MEAL: "Vegetarian", SERVICE: "Standard Service", DISCOUT: 10 },
                    { ID: "FB002", DAT: new Date(2026, 0, 16), SEATNO: "15B", FIRSTNAME: "Sarah", LASTNAME: "Johnson", FL_SMOKER: false, CLASSF: "", CLASSB: "X", CLASSE: "", MEAL: "Standard", SERVICE: "Premium Service", DISCOUT: 15 },
                    { ID: "FB003", DAT: new Date(2026, 0, 17), SEATNO: "23C", FIRSTNAME: "Michael", LASTNAME: "Brown", FL_SMOKER: false, CLASSF: "", CLASSB: "", CLASSE: "X", MEAL: "Special", SERVICE: "Standard Service", DISCOUT: 5 },
                    { ID: "FB004", DAT: new Date(2026, 0, 18), SEATNO: "8A", FIRSTNAME: "Emma", LASTNAME: "Davis", FL_SMOKER: false, CLASSF: "X", CLASSB: "", CLASSE: "", MEAL: "Vegetarian", SERVICE: "VIP Service", DISCOUT: 20 },
                    { ID: "FB005", DAT: new Date(2026, 0, 19), SEATNO: "31D", FIRSTNAME: "James", LASTNAME: "Wilson", FL_SMOKER: false, CLASSF: "", CLASSB: "X", CLASSE: "", MEAL: "Standard", SERVICE: "Premium Service", DISCOUT: 12 },
                    { ID: "FB006", DAT: new Date(2026, 0, 20), SEATNO: "42E", FIRSTNAME: "Olivia", LASTNAME: "Martinez", FL_SMOKER: false, CLASSF: "", CLASSB: "", CLASSE: "X", MEAL: "Standard", SERVICE: "Standard Service", DISCOUT: 8 },
                    { ID: "FB007", DAT: new Date(2026, 0, 21), SEATNO: "5B", FIRSTNAME: "William", LASTNAME: "Anderson", FL_SMOKER: false, CLASSF: "X", CLASSB: "", CLASSE: "", MEAL: "Special", SERVICE: "VIP Service", DISCOUT: 25 },
                    { ID: "FB008", DAT: new Date(2026, 0, 22), SEATNO: "18C", FIRSTNAME: "Sophia", LASTNAME: "Taylor", FL_SMOKER: false, CLASSF: "", CLASSB: "X", CLASSE: "", MEAL: "Vegetarian", SERVICE: "Premium Service", DISCOUT: 18 },
                    { ID: "FB009", DAT: new Date(2026, 0, 23), SEATNO: "27F", FIRSTNAME: "Benjamin", LASTNAME: "Thomas", FL_SMOKER: false, CLASSF: "", CLASSB: "", CLASSE: "X", MEAL: "Standard", SERVICE: "Standard Service", DISCOUT: 7 },
                    { ID: "FB010", DAT: new Date(2026, 0, 24), SEATNO: "10A", FIRSTNAME: "Ava", LASTNAME: "Jackson", FL_SMOKER: false, CLASSF: "X", CLASSB: "", CLASSE: "", MEAL: "Special", SERVICE: "VIP Service", DISCOUT: 22 }
                ];
                oView.setModel(new JSONModel(aFlightBookingData), "flightBooking");
                return;
            }
            
            var oJSONModel = new JSONModel();
            oView.setModel(oJSONModel, "flightBooking");

            oODataModel.read("/FLIGHTBSet", {
                success: function (oData) {
                    oJSONModel.setData(oData.results);
                    oJSONModel.refresh(true);
                },
                error: function (oError) {
                    console.error("Error loading flight booking data:", oError);
                }
            });
        },

        initializeFlightMasterModel: function (oView) {
            var aFlightMasterData = [
                { ID: "FM001", FCITY: "Bangkok", ACITY: "Singapore", DTIME: new Date(2026, 0, 15, 10, 30), CAP: 180, LINE: "A", CHARTER: false, PRICE: 5500.00, CURR: "THB" },
                { ID: "FM002", FCITY: "Bangkok", ACITY: "Tokyo", DTIME: new Date(2026, 0, 16, 14, 15), CAP: 250, LINE: "B", CHARTER: false, PRICE: 12000.00, CURR: "THB" },
                { ID: "FM003", FCITY: "Bangkok", ACITY: "London", DTIME: new Date(2026, 0, 17, 23, 45), CAP: 300, LINE: "A", CHARTER: false, PRICE: 28000.00, CURR: "THB" },
                { ID: "FM004", FCITY: "Phuket", ACITY: "Hong Kong", DTIME: new Date(2026, 0, 18, 8, 0), CAP: 150, LINE: "C", CHARTER: true, PRICE: 8500.00, CURR: "THB" },
                { ID: "FM005", FCITY: "Bangkok", ACITY: "Seoul", DTIME: new Date(2026, 0, 19, 16, 30), CAP: 200, LINE: "B", CHARTER: false, PRICE: 10500.00, CURR: "THB" },
                { ID: "FM006", FCITY: "Chiang Mai", ACITY: "Taipei", DTIME: new Date(2026, 0, 20, 11, 20), CAP: 180, LINE: "A", CHARTER: false, PRICE: 9000.00, CURR: "THB" },
                { ID: "FM007", FCITY: "Bangkok", ACITY: "Sydney", DTIME: new Date(2026, 0, 21, 22, 0), CAP: 350, LINE: "B", CHARTER: false, PRICE: 32000.00, CURR: "THB" },
                { ID: "FM008", FCITY: "Bangkok", ACITY: "Dubai", DTIME: new Date(2026, 0, 22, 2, 30), CAP: 280, LINE: "A", CHARTER: false, PRICE: 18000.00, CURR: "THB" },
                { ID: "FM009", FCITY: "Phuket", ACITY: "Kuala Lumpur", DTIME: new Date(2026, 0, 23, 9, 45), CAP: 120, LINE: "C", CHARTER: true, PRICE: 4500.00, CURR: "THB" },
                { ID: "FM010", FCITY: "Bangkok", ACITY: "Frankfurt", DTIME: new Date(2026, 0, 24, 1, 15), CAP: 320, LINE: "B", CHARTER: false, PRICE: 30000.00, CURR: "THB" }
            ];
            oView.setModel(new JSONModel(aFlightMasterData), "flightMaster");
        },

        initializeFlightPlanModel: function (oView) {
            var aFlightPlanData = [
                { ID: "FP001", DAT: new Date(2026, 0, 15), BOOKING: 156 },
                { ID: "FP002", DAT: new Date(2026, 0, 16), BOOKING: 203 },
                { ID: "FP003", DAT: new Date(2026, 0, 17), BOOKING: 287 },
                { ID: "FP004", DAT: new Date(2026, 0, 18), BOOKING: 142 },
                { ID: "FP005", DAT: new Date(2026, 0, 19), BOOKING: 178 },
                { ID: "FP006", DAT: new Date(2026, 0, 20), BOOKING: 165 },
                { ID: "FP007", DAT: new Date(2026, 0, 21), BOOKING: 312 },
                { ID: "FP008", DAT: new Date(2026, 0, 22), BOOKING: 245 },
                { ID: "FP009", DAT: new Date(2026, 0, 23), BOOKING: 98 },
                { ID: "FP010", DAT: new Date(2026, 0, 24), BOOKING: 289 }
            ];
            oView.setModel(new JSONModel(aFlightPlanData), "flightPlan");
        },

        initializeFlightStaffModel: function (oView) {
            var aFlightStaffData = [
                { ID: "FS001", DAT: new Date(2026, 0, 15), PILOT: "Capt. Robert Smith", COPILOT: "F/O Emily Chen", ATTEND1: "Jane Anderson", ATTEND2: "Michael Lee", ATTEND3: "Sarah Wilson", ATTEND4: "David Kim" },
                { ID: "FS002", DAT: new Date(2026, 0, 16), PILOT: "Capt. Jennifer Wong", COPILOT: "F/O Mark Davis", ATTEND1: "Lisa Brown", ATTEND2: "Tom Harris", ATTEND3: "Amy Zhang", ATTEND4: "Chris Johnson" },
                { ID: "FS003", DAT: new Date(2026, 0, 17), PILOT: "Capt. James Taylor", COPILOT: "F/O Susan Park", ATTEND1: "Rachel Green", ATTEND2: "Kevin White", ATTEND3: "Monica Lewis", ATTEND4: "Ross Martin" },
                { ID: "FS004", DAT: new Date(2026, 0, 18), PILOT: "Capt. Maria Garcia", COPILOT: "F/O Peter Chang", ATTEND1: "Linda Moore", ATTEND2: "Steve Clark", ATTEND3: "Nancy Rodriguez", ATTEND4: "Paul Allen" },
                { ID: "FS005", DAT: new Date(2026, 0, 19), PILOT: "Capt. William Brown", COPILOT: "F/O Amanda Liu", ATTEND1: "Carol Miller", ATTEND2: "Brian Scott", ATTEND3: "Jessica Turner", ATTEND4: "Andrew Baker" },
                { ID: "FS006", DAT: new Date(2026, 0, 20), PILOT: "Capt. Patricia Lee", COPILOT: "F/O Daniel Kim", ATTEND1: "Michelle Wang", ATTEND2: "Richard Chen", ATTEND3: "Karen Davis", ATTEND4: "George Wilson" },
                { ID: "FS007", DAT: new Date(2026, 0, 21), PILOT: "Capt. Charles Wilson", COPILOT: "F/O Laura Martinez", ATTEND1: "Betty Thompson", ATTEND2: "Frank Anderson", ATTEND3: "Dorothy Garcia", ATTEND4: "Henry Thomas" },
                { ID: "FS008", DAT: new Date(2026, 0, 22), PILOT: "Capt. Barbara Jones", COPILOT: "F/O Jason Nguyen", ATTEND1: "Sandra White", ATTEND2: "Matthew Brown", ATTEND3: "Ashley Lee", ATTEND4: "Joshua Park" },
                { ID: "FS009", DAT: new Date(2026, 0, 23), PILOT: "Capt. Thomas Rodriguez", COPILOT: "F/O Helen Kim", ATTEND1: "Donna Harris", ATTEND2: "Ryan Clark", ATTEND3: "Kimberly Lewis", ATTEND4: "Justin Martin" },
                { ID: "FS010", DAT: new Date(2026, 0, 24), PILOT: "Capt. Elizabeth Chen", COPILOT: "F/O Timothy Wang", ATTEND1: "Sharon Lopez", ATTEND2: "Brandon Hill", ATTEND3: "Deborah Young", ATTEND4: "Nicholas Green" }
            ];
            oView.setModel(new JSONModel(aFlightStaffData), "flightStaff");
        },

        // OLD LOGIC - Backup
        // initializeMealOptionsModel: function (oView) {
        //     var aMealOptions = [
        //         { key: "Standard", text: "Standard" },
        //         { key: "Vegetarian", text: "Vegetarian" },
        //         { key: "Special", text: "Special" },
        //         { key: "Halal", text: "Halal" },
        //         { key: "Kosher", text: "Kosher" }
        //     ];
        //     oView.setModel(new JSONModel(aMealOptions), "mealOptions");
        // },
        //
        // initializeServiceOptionsModel: function (oView) {
        //     var aServiceOptions = [
        //         { key: "Standard Service", text: "Standard Service" },
        //         { key: "Premium Service", text: "Premium Service" },
        //         { key: "VIP Service", text: "VIP Service" },
        //         { key: "Economy Service", text: "Economy Service" },
        //         { key: "Business Service", text: "Business Service" }
        //     ];
        //     oView.setModel(new JSONModel(aServiceOptions), "serviceOptions");
        // }

        initializeMealAndServiceOptions: function (oView) {
            var oComponent = oView.getController().getOwnerComponent();
            var oODataModel = oComponent ? oComponent.getModel() : oView.getModel();
            
            if (!oODataModel || !oODataModel.getServiceMetadata()) {
                console.warn("OData model not found, using mock data for options");
                oView.setModel(new JSONModel([
                    { key: "Standard", text: "Standard" },
                    { key: "Vegetarian", text: "Vegetarian" },
                    { key: "Special", text: "Special" }
                ]), "mealOptions");
                oView.setModel(new JSONModel([
                    { key: "Standard Service", text: "Standard Service" },
                    { key: "Premium Service", text: "Premium Service" },
                    { key: "VIP Service", text: "VIP Service" }
                ]), "serviceOptions");
                return;
            }

            var oPayload = {
                FLIGHTMEAL: [],
                FLIGHTSERVICE: []
            };

            oODataModel.create("/FLIGHTCONFSet", oPayload, {
                success: function (oData) {
                    // var aMealOptions = (oData.FLIGHTMEAL.results || []).map(function(item) {
                    //     return { key: item.KEY, text: item.TEXT };
                    // });
                    // var aServiceOptions = (oData.FLIGHTSERVICE.results || []).map(function(item) {
                    //     return { key: item.KEY, text: item.TEXT };
                    // });
                    
                    var aMealOptions = (oData.FLIGHTMEAL.results || []).map(function(item) {
                        return { KEY: item.KEY, TEXT: item.TEXT };
                    });
                    var aServiceOptions = (oData.FLIGHTSERVICE.results || []).map(function(item) {
                        return { KEY: item.KEY, TEXT: item.TEXT };
                    });

                    oView.setModel(new JSONModel(aMealOptions), "mealOptions");
                    oView.setModel(new JSONModel(aServiceOptions), "serviceOptions");
                },
                error: function (oError) {
                    console.error("Error loading meal and service options:", oError);
                    oView.setModel(new JSONModel([]), "mealOptions");
                    oView.setModel(new JSONModel([]), "serviceOptions");
                }
            });
        }
    };
});
