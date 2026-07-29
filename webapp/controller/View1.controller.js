sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/model/json/JSONModel",
	"sap/m/MessageToast",
	"sap/ui/model/Filter",
	"sap/m/MessageBox"
], function(Controller, JSONModel, MessageToast, Filter, MessageBox) {
	"use strict";

	return Controller.extend("planesFlightsData.controller.View1", {
		onInit: function() {
			// var oJSONModel = new JSONModel();
			// this.getView().setModel(oJSONModel, "jsonmodel");
			// var sUrl = "/sap/opu/odata/sap/ZDP_FLIGHTS_SRV/";
			// var oModel = new sap.ui.model.odata.ODataModel(sUrl, true);
			// oModel.read("/airlineSet", {
			// 	success: function(data) {
			// 		oJSONModel.setData({
			// 			airlineSet: data.results
			// 		});
			// 	}
			// });
			var oJson = new JSONModel();
			oJson.setData({
				"oLocal": {
					"Carrid": "",
					"Carrname": "",
					"Currcode": "",
					"Url": ""
				}
			});

			this.getView().setModel(oJson, "airline");
		},

		createAirline: function(oEvent) {

			var oForm = sap.ui.xmlfragment("planesFlightsData.fragments.Form", this);
			this.getView().addDependent(oForm);

			oForm.setTitle("Create Airline");
			oForm.open();
			// this.getView().byId("_IDGenTable1").addContent(oForm);
		},

		updateAirline: function(oEvent) {
			// this.getView().byId("_IDGenTable1").getRows()[2].getCells()[1].getText();
			var i;

			var oBindingContext = oEvent.getSource().getParent().getBindingContext().getPath();
			var oSelectedRow = this.getView().byId("_IDGenTable1").getModel().getProperty(oBindingContext);

			var a = this.getView().getModel("airline");
			a.setData(oSelectedRow);

			var oForm = sap.ui.xmlfragment("planesFlightsData.fragments.Form", this);
			this.getView().addDependent(oForm);

			oForm.setTitle("Edit Airline");

			// Make Key fields non editable
			var contentControls = oForm.getContent()[0].getContent();
			var lvCount = oForm.getContent()[0].getContent().length;
			for (i = 0; i < lvCount; i++) {
				if (contentControls[i].getId() === "Carrid" || contentControls[i].getId() === "Carrname") {
					contentControls[i].setEditable(false);
				}
			}
			// oForm.setBindingContext(oBindingContext);
			oForm.open();
		},

		closeDialog: function(oEvent) {
			oEvent.getSource().destroy();
		},

		deleteAirline: function(oEvent) {
			var oBindingContext = oEvent.getSource().getParent().getBindingContext().getPath();
			var oModel = this.getView().getModel();

			oModel.remove(oBindingContext, {
				success: function() {
					MessageBox.success("Data successfully Deleted");
				},
				error: function() {
					MessageBox.success("Delete failed");
				}
			});
		},

		onOkPress: function(oEvent) {
			var calledAction = oEvent.getSource().getParent().getTitle();

			var oModel = this.getView().getModel();

			if (calledAction === "Create Airline") {
				var newEntry = {
					Carrid: sap.ui.getCore().byId("Carrid").getValue(),
					Carrname: sap.ui.getCore().byId("Carrname").getValue(),
					Currcode: sap.ui.getCore().byId("Currcode").getValue(),
					Url: sap.ui.getCore().byId("Url").getValue()
				};
				oModel.create("/airlineSet", newEntry, {
					success: function() {
						MessageBox.success("Data successfully created");
					},
					error: function() {
						MessageBox.error("Error while creating the data");
					}
				});
			} else if (calledAction === "Edit Airline") {
				// var ocarrid = Carrid=sap.ui.getCore().byId("Carrid").getValue();
				// var ocarrname = Carrname=sap.ui.getCore().byId("Carrname").getValue();
				// var keyValues = 'Carrid=ocarrid,
				// 				Carrname=sap.ui.getCore().byId("Carrname").getValue();

				// "/airlineSet(Carrid=,Carrname='test%20z3')"
				var oCarrid = sap.ui.getCore().byId("Carrid").getValue();
				var oCarrname = sap.ui.getCore().byId("Carrid").getValue();
				var updatedEntry = {};
				updatedEntry.Carrid = oCarrid;
				updatedEntry.Carrname = sap.ui.getCore().byId("Carrname").getValue();
				updatedEntry.Currcode = sap.ui.getCore().byId("Currcode").getValue();
				updatedEntry.Url = sap.ui.getCore().byId("Url").getValue();

				oModel.update("/airlineSet(Carrid='" + oCarrid + "',Carrname='" + oCarrname + "')", updatedEntry, {
					success: function(data, response) {
						MessageBox.success("Successfully Updated");
					},
					error: function(error) {
						MessageBox.error("Error while updating the data");
					}
				});
			}

			oEvent.getSource().getParent().close();
		},

		onCancelPress: function(oEvent) {
			oEvent.getSource().getParent().close();
		}
	});
});