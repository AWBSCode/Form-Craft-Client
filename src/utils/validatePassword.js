/**
 * 
 * @param {string} password 
 * @returns {
        minLength: bool,
        minLength: bool
        hasUpperCase: bool
        hasLowerCase: bool
        hasNumber: bool
        hasSpecialChar: bool
 * }
 */
const validatePassword = function (password = "") {
    const MIN_LENGTH = 8;

    return {
        length: {
            message: `The password length should be ${MIN_LENGTH} characters or more.`,
            isValid: password.length >= MIN_LENGTH,
        },
        // hasUpperCase: {
        //     message:
        //         "The password should contain at least one uppercase letter.",
        //     isValid: /[A-Z]/.test(password),
        // },
        // hasLowerCase: {
        //     message:
        //         "The password should contain at least one lowercase letter.",
        //     isValid: /[a-z]/.test(password),
        // },
        // hasNumber: {
        //     message: "The password should contain at least one number.",
        //     isValid: /\d/.test(password),
        // },
        // hasSpecialChar: {
        //     message:
        //         "The password should contain at least one special character.",
        //     isValid: /[!@#$%^&*(),.?":{}|<>]/.test(password),
        // },
    };
};

export default validatePassword;
