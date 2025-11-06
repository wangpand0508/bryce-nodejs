export const main_handler = async (event: any, context: object) => {
    console.log("Hello World11111")
    console.log(event)
    console.log(event["non-exist"])
    console.log(context)
    return event
};