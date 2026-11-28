class ExpressError extends Error {
    constructor(stutusCode, message) {
        super();
        this.stutusCode = stutusCode;
        this.message = message;
    }
}
module.exports = ExpressError;