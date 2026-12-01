// This file will contain the actual login operation.


import postRequest from "./apiController";

// Define the structure of the login response
interface LoginResponse {
    access_token: string;
    token_type: string;
}

// Login operation
const loginOperation = async (email: string, password: string) => {

    // Create form data
    const formData = new URLSearchParams();

    formData.append("username", email);
    formData.append("password", password);

    // Call the login API
    const response: LoginResponse = await postRequest("/login", formData);

    return response;
};

export default loginOperation;
