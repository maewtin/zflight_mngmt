/*global QUnit*/

sap.ui.define([
	"zinputtable/controller/ZInputTable.controller"
], function (Controller) {
	"use strict";

	QUnit.module("ZInputTable Controller");

	QUnit.test("I should test the ZInputTable controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
