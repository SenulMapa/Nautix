const environment = Bun.env.APP_ENV;

if (!environment) {
    throw new Error("APP_ENV is missing");
}
console.log("Current environment:", environment);
