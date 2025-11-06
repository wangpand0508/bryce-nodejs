"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.main_handler = void 0;
const main_handler = async (event, context) => {
    console.log("Hello World11111");
    console.log(event);
    console.log(event["non-exist"]);
    console.log(context);
    return event;
};
exports.main_handler = main_handler;
