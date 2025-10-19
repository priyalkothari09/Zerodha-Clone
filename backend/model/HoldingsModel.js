const { model } = require("mongoose");
const { HoldingsSchema } = require("../schemas/HoldingsSchema");

// ✅ Call model() directly, do NOT use `new`
const HoldingsModel = model("holding", HoldingsSchema);

module.exports = HoldingsModel;   // export directly
